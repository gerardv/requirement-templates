import React, { useState, useRef } from 'react';
import { FileText, CheckSquare, Download, Upload, FileDown, Plus, X } from 'lucide-react';

const RequirementTemplates = () => {
  const [activeTemplate, setActiveTemplate] = useState('definition');
  const [formData, setFormData] = useState({});
  const fileInputRef = useRef(null);

  const templates = {
    definition: {
      title: 'Requirement Definition Template',
      icon: FileText,
      sections: [
        {
          title: '1. Requirement Identification',
          fields: [
            { label: 'Requirement ID', placeholder: 'REQ-YYYY-NNN', type: 'text', id: 'req_id' },
            { label: 'Requirement Title', placeholder: 'Brief descriptive title', type: 'text', id: 'req_title' },
            { label: 'Business Domain', placeholder: 'e.g., Logistics, Finance, HR', type: 'text', id: 'business_domain' },
            { label: 'Requested By', placeholder: 'Stakeholder name/department', type: 'text', id: 'requested_by' }
          ]
        },
        {
          title: '2. User Story',
          fields: [
            { label: 'As a...', placeholder: 'role/persona', type: 'text', id: 'user_story_role' },
            { label: 'I want to...', placeholder: 'action/capability', type: 'text', id: 'user_story_action' },
            { label: 'So that...', placeholder: 'business value/outcome', type: 'text', id: 'user_story_value' }
          ]
        },
        {
          title: '3. Semantic Model Definition',
          subsections: [
            {
              subtitle: 'Performance Indicator (PI)',
              fields: [
                { label: 'PI Name', placeholder: 'e.g., Average Duration of Rental Agreements', type: 'text', id: 'pi_name' },
                { label: 'PI Description', placeholder: 'Business meaning and purpose', type: 'textarea', id: 'pi_description' },
                { label: 'Operator (OP)', placeholder: 'e.g., ME1 / ( ME2 + ME3 ) or MAX( ME1, ME2 )', type: 'text', id: 'pi_operator' }
              ]
            },
            {
              subtitle: 'Metrics (ME)',
              repeatable: true,
              repeatableId: 'metrics',
              fields: [
                { label: 'ME Name', placeholder: 'e.g., Total Duration of Rental Agreements', type: 'text', id: 'me_name' },
                { label: 'Calculation Rules (RR)', placeholder: 'e.g., FirstNonEmptyValue(RentalAgreement.enddate, measurement_date) - RentalAgreement.startdate', type: 'textarea', id: 'me_calculation' },
                { label: 'Business Rules (BR)', placeholder: 'e.g., RentalAgreement.startdate <= measurement_date', type: 'textarea', id: 'me_business_rules' }
              ]
            }
          ]
        },
        {
          title: '4. Functional Acceptance Criteria',
          fields: [
            { label: 'Criteria List', placeholder: '• The user can filter by...\n• The report displays...\n• The dashboard refreshes when...', type: 'textarea', rows: 6, id: 'functional_criteria' }
          ]
        },
        {
          title: '5. Technical Acceptance Criteria',
          fields: [
            { label: 'Data Requirements', placeholder: '• Source tables/entities required\n• Data quality thresholds\n• Performance requirements', type: 'textarea', rows: 4, id: 'data_requirements' },
            { label: 'Calculation Accuracy', placeholder: '• Tolerance levels (e.g., ±0.01%)\n• Rounding rules\n• Handling of null/missing values', type: 'textarea', rows: 4, id: 'calculation_accuracy' },
            { label: 'Integration Requirements', placeholder: '• Data refresh frequency\n• Dependencies on other requirements\n• External system integrations', type: 'textarea', rows: 4, id: 'integration_requirements' }
          ]
        },
        {
          title: '6. Assumptions and Dependencies',
          fields: [
            { label: 'Assumptions', placeholder: 'List any assumptions made in defining this requirement', type: 'textarea', rows: 3, id: 'assumptions' },
            { label: 'Dependencies', placeholder: 'Other requirements, data sources, or systems this depends on', type: 'textarea', rows: 3, id: 'dependencies' }
          ]
        },
        {
          title: '7. Notes and Additional Information',
          fields: [
            { label: 'Additional Context', placeholder: 'Any other relevant information, business context, or implementation notes', type: 'textarea', rows: 4, id: 'additional_context' }
          ]
        }
      ]
    },
    uat: {
      title: 'UAT Test Template',
      icon: CheckSquare,
      sections: [
        {
          title: '1. Test Identification',
          fields: [
            { label: 'Test ID', placeholder: 'TEST-REQ-YYYY-NNN', type: 'text', id: 'test_id' },
            { label: 'Requirement ID', placeholder: 'REQ-YYYY-NNN', type: 'text', id: 'test_req_id' },
            { label: 'Requirement Title', placeholder: 'Title of the requirement being tested', type: 'text', id: 'test_req_title' },
            { label: 'Test Date', placeholder: 'DD-MM-YYYY', type: 'text', id: 'test_date' },
            { label: 'Tester Name', placeholder: 'Name of person performing UAT', type: 'text', id: 'tester_name' }
          ]
        },
        {
          title: '2. Test Environment',
          fields: [
            { label: 'Environment', placeholder: 'UAT / Staging / Production', type: 'text', id: 'environment' },
            { label: 'Data Version', placeholder: 'Fixed dataset identifier/version', type: 'text', id: 'data_version' },
            { label: 'Data Location', placeholder: 'Path or reference to test dataset', type: 'text', id: 'data_location' },
            { label: 'System Version', placeholder: 'Application/report version being tested', type: 'text', id: 'system_version' }
          ]
        },
        {
          title: '3. Test Scenarios',
          repeatable: true,
          repeatableId: 'test_scenarios',
          fields: [
            { label: 'Scenario ID', placeholder: 'TS-01', type: 'text', id: 'scenario_id' },
            { label: 'Scenario Description', placeholder: 'What is being tested', type: 'textarea', rows: 2, id: 'scenario_description' },
            { label: 'Test Steps', placeholder: '1. Action\n2. Action\n3. Action', type: 'textarea', rows: 4, id: 'test_steps' },
            { label: 'Expected Result', placeholder: 'Detailed expected outcome with specific values', type: 'textarea', rows: 3, id: 'expected_result' },
            { label: 'Actual Result', placeholder: 'Observed outcome (filled during test execution)', type: 'textarea', rows: 3, id: 'actual_result' },
            { label: 'Status', placeholder: 'Pass / Fail / Blocked', type: 'text', id: 'status' },
            { label: 'Deviation Notes', placeholder: 'If failed, describe the deviation', type: 'textarea', rows: 2, id: 'deviation_notes' }
          ]
        },
        {
          title: '4. Functional Test Cases',
          fields: [
            { label: 'Test Cases', placeholder: 'FC-01: User can apply date filter and results update correctly\nFC-02: Dashboard displays all required visualizations\nFC-03: Export functionality produces correct output', type: 'textarea', rows: 6, id: 'functional_test_cases' }
          ]
        },
        {
          title: '5. Technical Test Cases',
          fields: [
            { label: 'Calculation Verification', placeholder: 'TC-01: PI calculation matches expected value [specify exact numbers]\nTC-02: Aggregation logic produces correct totals\nTC-03: Business rules filter data correctly', type: 'textarea', rows: 5, id: 'calculation_verification' },
            { label: 'Data Quality Checks', placeholder: 'DQ-01: No null values in mandatory fields\nDQ-02: All records within expected date range\nDQ-03: Referential integrity maintained', type: 'textarea', rows: 4, id: 'data_quality_checks' },
            { label: 'Performance Tests', placeholder: 'PT-01: Query execution time < X seconds\nPT-02: Dashboard load time < Y seconds', type: 'textarea', rows: 3, id: 'performance_tests' }
          ]
        },
        {
          title: '6. Expected Results Documentation',
          fields: [
            { label: 'Baseline Values', placeholder: 'Document expected values for key metrics based on fixed test dataset:\n• PI: [metric name] = [expected value]\n• Count: [expected count]\n• Sum: [expected total]', type: 'textarea', rows: 6, id: 'baseline_values' },
            { label: 'Calculation Examples', placeholder: 'Show step-by-step calculation for sample records:\nRecord 1: [input values] → [calculation steps] → [result]', type: 'textarea', rows: 4, id: 'calculation_examples' }
          ]
        },
        {
          title: '7. Regression Test Notes',
          fields: [
            { label: 'Regression Baseline', placeholder: 'Document current test results as baseline for future regression testing', type: 'textarea', rows: 3, id: 'regression_baseline' },
            { label: 'Test Repeatability', placeholder: 'Confirm that test can be repeated with same dataset and should produce identical results', type: 'textarea', rows: 2, id: 'test_repeatability' }
          ]
        },
        {
          title: '8. Test Summary',
          fields: [
            { label: 'Total Scenarios', placeholder: 'Number', type: 'text', id: 'total_scenarios' },
            { label: 'Passed', placeholder: 'Number', type: 'text', id: 'passed' },
            { label: 'Failed', placeholder: 'Number', type: 'text', id: 'failed' },
            { label: 'Blocked', placeholder: 'Number', type: 'text', id: 'blocked' },
            { label: 'Overall Status', placeholder: 'Approved / Rejected / Conditional Approval', type: 'text', id: 'overall_status' },
            { label: 'Summary Comments', placeholder: 'Overall assessment and any conditions for approval', type: 'textarea', rows: 4, id: 'summary_comments' }
          ]
        },
        {
          title: '9. Issues and Clarifications',
          fields: [
            { label: 'Issues Found', placeholder: 'List any defects or issues discovered during testing', type: 'textarea', rows: 3, id: 'issues_found' },
            { label: 'Questions for Development', placeholder: 'Any clarifications needed from the development team', type: 'textarea', rows: 3, id: 'questions_for_dev' }
          ]
        }
      ]
    }
  };

  const getRepeatableCount = (repeatableId) => {
    const data = formData[activeTemplate] || {};
    const counts = data[`${repeatableId}_count`];
    return counts || 1;
  };

  const setRepeatableCount = (repeatableId, count) => {
    setFormData(prev => ({
      ...prev,
      [activeTemplate]: {
        ...prev[activeTemplate],
        [`${repeatableId}_count`]: count
      }
    }));
  };

  const addRepeatableInstance = (repeatableId) => {
    const currentCount = getRepeatableCount(repeatableId);
    setRepeatableCount(repeatableId, currentCount + 1);
  };

  const removeRepeatableInstance = (repeatableId, index) => {
    const currentCount = getRepeatableCount(repeatableId);
    if (currentCount > 1) {
      const data = formData[activeTemplate] || {};
      const newData = { ...data };
      
      const currentTemplate = templates[activeTemplate];
      let repeatableFields = [];
      
      currentTemplate.sections.forEach(section => {
        if (section.repeatable && section.repeatableId === repeatableId) {
          repeatableFields = section.fields;
        }
        if (section.subsections) {
          section.subsections.forEach(subsection => {
            if (subsection.repeatable && subsection.repeatableId === repeatableId) {
              repeatableFields = subsection.fields;
            }
          });
        }
      });
      
      repeatableFields.forEach(field => {
        for (let i = index; i < currentCount - 1; i++) {
          const currentKey = `${field.id}_${i}`;
          const nextKey = `${field.id}_${i + 1}`;
          if (newData[nextKey] !== undefined) {
            newData[currentKey] = newData[nextKey];
          }
        }
        delete newData[`${field.id}_${currentCount - 1}`];
      });
      
      setFormData(prev => ({
        ...prev,
        [activeTemplate]: newData
      }));
      
      setRepeatableCount(repeatableId, currentCount - 1);
    }
  };

  const handleInputChange = (fieldId, value) => {
    setFormData(prev => ({
      ...prev,
      [activeTemplate]: {
        ...prev[activeTemplate],
        [fieldId]: value
      }
    }));
  };

  const saveToJSON = () => {
    const dataStr = JSON.stringify(formData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `requirement-template-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const loadFromJSON = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const loaded = JSON.parse(e.target.result);
          setFormData(loaded);
        } catch (error) {
          alert('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    }
  };

  const exportToPDF = async () => {
    const jsPDF = (await import('jspdf')).default;
    await import('jspdf-autotable');
    
    const doc = new jsPDF();
    const currentTemplate = templates[activeTemplate];
    const currentData = formData[activeTemplate] || {};
    
    doc.setFontSize(16);
    doc.text(currentTemplate.title, 14, 20);
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 28);
    
    let yPos = 40;
    
    currentTemplate.sections.forEach(section => {
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.setFontSize(12);
      doc.setFont(undefined, 'bold');
      doc.text(section.title, 14, yPos);
      yPos += 8;
      doc.setFont(undefined, 'normal');
      doc.setFontSize(10);
      
      if (section.fields) {
        section.fields.forEach(field => {
          if (yPos > 270) {
            doc.addPage();
            yPos = 20;
          }
          const value = currentData[field.id] || '';
          doc.setFont(undefined, 'bold');
          doc.text(`${field.label}:`, 14, yPos);
          doc.setFont(undefined, 'normal');
          yPos += 6;
          const lines = doc.splitTextToSize(value || '[Not filled]', 180);
          doc.text(lines, 14, yPos);
          yPos += lines.length * 5 + 4;
        });
      }
      
      if (section.subsections) {
        section.subsections.forEach(subsection => {
          if (yPos > 260) {
            doc.addPage();
            yPos = 20;
          }
          doc.setFont(undefined, 'bold');
          doc.text(subsection.subtitle, 20, yPos);
          yPos += 6;
          doc.setFont(undefined, 'normal');
          
          if (subsection.repeatable) {
            const count = getRepeatableCount(subsection.repeatableId);
            for (let i = 0; i < count; i++) {
              if (count > 1) {
                doc.setFont(undefined, 'bold');
                doc.text(`Instance ${i + 1}:`, 20, yPos);
                yPos += 6;
                doc.setFont(undefined, 'normal');
              }
              
              subsection.fields.forEach(field => {
                if (yPos > 270) {
                  doc.addPage();
                  yPos = 20;
                }
                const fieldId = count > 1 ? `${field.id}_${i}` : field.id;
                const value = currentData[fieldId] || '';
                const lines = doc.splitTextToSize(`${field.label}: ${value || '[Not filled]'}`, 180);
                doc.text(lines, 20, yPos);
                yPos += lines.length * 5 + 2;
              });
              yPos += 4;
            }
          } else {
            subsection.fields.forEach(field => {
              if (yPos > 270) {
                doc.addPage();
                yPos = 20;
              }
              const value = currentData[field.id] || '';
              doc.text(`${field.label}: ${value || '[Not filled]'}`, 20, yPos);
              yPos += 6;
            });
          }
        });
      }
      
      if (section.repeatable) {
        const count = getRepeatableCount(section.repeatableId);
        for (let i = 0; i < count; i++) {
          if (count > 1) {
            if (yPos > 265) {
              doc.addPage();
              yPos = 20;
            }
            doc.setFont(undefined, 'bold');
            doc.text(`Instance ${i + 1}:`, 14, yPos);
            yPos += 6;
            doc.setFont(undefined, 'normal');
          }
          
          section.fields.forEach(field => {
            if (yPos > 270) {
              doc.addPage();
              yPos = 20;
            }
            const fieldId = count > 1 ? `${field.id}_${i}` : field.id;
            const value = currentData[fieldId] || '';
            doc.setFont(undefined, 'bold');
            doc.text(`${field.label}:`, 14, yPos);
            doc.setFont(undefined, 'normal');
            yPos += 6;
            const lines = doc.splitTextToSize(value || '[Not filled]', 180);
            doc.text(lines, 14, yPos);
            yPos += lines.length * 5 + 4;
          });
          yPos += 4;
        }
      }
      
      yPos += 6;
    });
    
    doc.save(`${activeTemplate}-template-${Date.now()}.pdf`);
  };

  const currentTemplate = templates[activeTemplate];
  const Icon = currentTemplate.icon;
  const currentData = formData[activeTemplate] || {};

  const renderField = (field, instanceIndex = null) => {
    const fieldId = instanceIndex !== null ? `${field.id}_${instanceIndex}` : field.id;
    const value = currentData[fieldId] || '';
    
    if (field.type === 'textarea') {
      return (
        <div key={fieldId} className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            {field.label}
          </label>
          <textarea
            placeholder={field.placeholder}
            rows={field.rows || 3}
            value={value}
            onChange={(e) => handleInputChange(fieldId, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      );
    }
    return (
      <div key={fieldId} className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          {field.label}
        </label>
        <input
          type={field.type}
          placeholder={field.placeholder}
          value={value}
          onChange={(e) => handleInputChange(fieldId, e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Ensior BI Requirements Templates</h1>
            <p className="text-gray-600">Standardized templates for requirement definition and UAT testing</p>
          </div>
          <div className="bg-transparant rounded px-6 py-4 text-gray-600 font-semibold flex items-center justify-center" style={{minWidth: '200px', minHeight: '80px'}}>
            <svg width="154" height="84" viewBox="0 0 154 84" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M130.338 50.6757H131.318V36.6959H130.338V50.6757Z" fill="#E5B34E"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M124.507 50.6757H125.682V36.6959H124.507V50.6757Z" fill="#E5B34E"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M128.257 50.6757H129.358V36.6959H128.257V50.6757Z" fill="#E5B34E"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M71.9054 50.6757H76.277V36.6959H71.9054V50.6757Z" fill="#D4EDF4"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M150.527 50.6757H151.622V36.6959H150.527V50.6757Z" fill="#D4EDF4"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M151.662 50.6757H152.453V36.6959H151.662V50.6757Z" fill="#F6E760"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M113.845 50.6757H116.365V36.6959H113.845V50.6757Z" fill="#B9E1ED"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M19.304 50.6757H21.9594V36.6959H19.304V50.6757Z" fill="#D4EDF4"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M11.9121 50.6757H15.3378V36.6959H11.9121V50.6757Z" fill="#D4EDF4"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M16.9527 50.6757H19.304V36.6959H16.9527V50.6757Z" fill="#00A3DA"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M15.3378 50.6757H15.7027V36.6959H15.3378V50.6757Z" fill="#CDCCC3"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M16.4121 50.6757H16.9527V36.6959H16.4121V50.6757Z" fill="#CDCCC3"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M15.7026 50.6757H16.412V36.6959H15.7026V50.6757Z" fill="#767772"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M21.9595 50.6757H22.723V36.6959H21.9595V50.6757Z" fill="#EB8B2D"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M67.1553 50.6757H68.8175V36.6959H67.1553V50.6757Z" fill="#D8127E"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M69.9121 50.6757H71.9053V36.6959H69.9121V50.6757Z" fill="#D8127E"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M76.2769 50.6757H79.9054V36.6959H76.2769V50.6757Z" fill="#D8127E"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M135.338 50.6757H137.959V36.6959H135.338V50.6757Z" fill="#D8232A"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M134.48 50.6757H135.338V36.6959H134.48V50.6757Z" fill="#FCD020"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M147.459 50.6757H150.527V36.6959H147.459V50.6757Z" fill="#802A27"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M139.291 50.6757H143.892V36.6959H139.291V50.6757Z" fill="#FCD020"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M137.959 50.6757H139.29V36.6959H137.959V50.6757Z" fill="#802A27"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M145.182 50.6757H147.459V36.6959H145.182V50.6757Z" fill="#D8232A"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M143.892 50.6757H145.182V36.6959H143.892V50.6757Z" fill="#EB8B2D"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M122.054 50.6757H123.405V36.6959H122.054V50.6757Z" fill="#FCD020"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M125.682 50.6757H128.257V36.6959H125.682V50.6757Z" fill="#802A27"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M129.358 50.6757H130.338V36.6959H129.358V50.6757Z" fill="#802A27"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M65.9053 50.6757H67.1553V36.6959H65.9053V50.6757Z" fill="#7E7EAF"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M55.3919 50.6757H56.8987V36.6959H55.3919V50.6757Z" fill="#7E7EAF"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M52.9053 50.6757H54.2973V36.6959H52.9053V50.6757Z" fill="#7E7EAF"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M49.7432 50.6757H52.9053V36.6959H49.7432V50.6757Z" fill="#4E124D"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M37.5202 50.6757H39.8108V36.6959H37.5202V50.6757Z" fill="#D4EDF4"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M40.9053 50.6757H41.7635V36.6959H40.9053V50.6757Z" fill="#D4EDF4"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M48.723 50.6757H49.7432V36.6959H48.723V50.6757Z" fill="#D4EDF4"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M35.5878 50.6757H36.8176V36.6959H35.5878V50.6757Z" fill="#D4EDF4"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M26.2635 50.6757H26.8378V36.6959H26.2635V50.6757Z" fill="#D2DB2F"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M23.4797 50.6757H24.7027V36.6959H23.4797V50.6757Z" fill="#D2DB2F"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M34.4864 50.6757H35.5878V36.6959H34.4864V50.6757Z" fill="#D2DB2F"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M131.318 50.6757H134.48V36.6959H131.318V50.6757Z" fill="#EB8B2D"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M59.6689 50.6757H61.0202V36.6959H59.6689V50.6757Z" fill="#C28EB4"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M62.1216 50.6757H62.7432V36.6959H62.1216V50.6757Z" fill="#C28EB4"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M79.9054 50.6757H88.7432V36.6959H79.9054V50.6757Z" fill="#AF2127"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M99.0338 50.6757H102.48V36.6959H99.0338V50.6757Z" fill="#AF2127"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M105.642 50.6757H107.02V36.6959H105.642V50.6757Z" fill="#AF2127"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M119.953 50.6757H122.013V36.6959H119.953V50.6757Z" fill="#AF2127"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M97.4392 50.6757H99.0338V36.6959H97.4392V50.6757Z" fill="#EB8B2D"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M95.7972 50.6757H96.3446V36.6959H95.7972V50.6757Z" fill="#EB8B2D"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M56.8986 50.6757H59.6689V36.6959H56.8986V50.6757Z" fill="#813D85"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M123.405 50.6757H124.507V36.6959H123.405V50.6757Z" fill="#D4EDF4"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M61.0202 50.6757H62.1216V36.6959H61.0202V50.6757Z" fill="#7DCCE7"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M54.2973 50.6757H55.3919V36.6959H54.2973V50.6757Z" fill="#368BBE"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M47.2162 50.6757H48.7229V36.6959H47.2162V50.6757Z" fill="#7E7EAF"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M45.7296 50.6757H46.1216V36.6959H45.7296V50.6757Z" fill="#7E7EAF"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M46.1216 50.6757H47.2162V36.6959H46.1216V50.6757Z" fill="#368BBE"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M39.8108 50.6757H40.9054V36.6959H39.8108V50.6757Z" fill="#368BBE"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M36.8175 50.6757H37.5202V36.6959H36.8175V50.6757Z" fill="#767772"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M68.8175 50.6757H69.9121V36.6959H68.8175V50.6757Z" fill="#E994B5"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M110.182 50.6757H113.845V36.6959H110.182V50.6757Z" fill="#9D5848"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M116.365 50.6757H119.953V36.6959H116.365V50.6757Z" fill="#9D5848"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M107.02 50.6757H110.182V36.6959H107.02V50.6757Z" fill="#EB8B2D"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M102.48 50.6757H105.642V36.6959H102.48V50.6757Z" fill="#D8232A"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M43.3851 50.6757H45.7297V36.6959H43.3851V50.6757Z" fill="#E4E4E3"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M33.8175 50.6757H34.4864V36.6959H33.8175V50.6757Z" fill="#126C43"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M29.8513 50.6757H30.5269V36.6959H29.8513V50.6757Z" fill="#126C43"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M31.108 50.6757H32.4864V36.6959H31.108V50.6757Z" fill="#126C43"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M28.5878 50.6757H29.0878V36.6959H28.5878V50.6757Z" fill="#126C43"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M41.7635 50.6757H42.1351V36.6959H41.7635V50.6757Z" fill="#CDCCC3"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M42.8445 50.6757H43.3851V36.6959H42.8445V50.6757Z" fill="#CDCCC3"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M42.1351 50.6757H42.8445V36.6959H42.1351V50.6757Z" fill="#767772"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M33.0675 50.6757H33.8175V36.6959H33.0675V50.6757Z" fill="#E8E4C7"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M30.5269 50.6757H31.108V36.6959H30.5269V50.6757Z" fill="#D2DB2F"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M32.4865 50.6757H33.0675V36.6959H32.4865V50.6757Z" fill="#D4EDF4"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M25.4662 50.6757H26.2635V36.6959H25.4662V50.6757Z" fill="#EFF1B6"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M24.7026 50.6757H25.4662V36.6959H24.7026V50.6757Z" fill="#DDCD21"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M22.723 50.6757H23.4797V36.6959H22.723V50.6757Z" fill="#DDCD21"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M29.0878 50.6757H29.8513V36.6959H29.0878V50.6757Z" fill="#DDCD21"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M152.453 50.6757H153.351V36.6959H152.453V50.6757Z" fill="#D2DB2F"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M96.3445 50.6757H97.4391V36.6959H96.3445V50.6757Z" fill="#F9C623"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M62.7432 50.6757H65.9053V36.6959H62.7432V50.6757Z" fill="#52C1E3"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M4.75668 50.6757H6.27019V36.6959H4.75668V50.6757Z" fill="#4E124D"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M7.36481 50.6757H8.75674V36.6959H7.36481V50.6757Z" fill="#4E124D"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M8.75674 50.6757H11.9122V36.6959H8.75674V50.6757Z" fill="#4E124D"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M0 50.6757H1.98645V36.6959H0V50.6757Z" fill="#C28EB4"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M1.98645 50.6757H4.7567V36.6959H1.98645V50.6757Z" fill="#813D85"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M6.2702 50.6757H7.36479V36.6959H6.2702V50.6757Z" fill="#368BBE"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M27.8107 50.6757H28.5877V36.6959H27.8107V50.6757Z" fill="#6CB644"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M26.8378 50.6757H27.8107V36.6959H26.8378V50.6757Z" fill="#D4EDF4"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M88.7432 50.6757H92.2635V36.6959H88.7432V50.6757Z" fill="#D8232A"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M92.2634 50.6757H95.7972V36.6959H92.2634V50.6757Z" fill="#D8232A"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M73.6351 30.2095C69.9459 30.2095 66.8378 29.5878 64.1757 26.9459L67.1486 23.9527C68.973 25.8311 71.4121 26.3176 73.6351 26.3176C76.3851 26.3176 78.5675 25.3378 78.5675 23.1892C78.5675 21.6689 77.7229 20.6892 75.5473 20.5135L71.9527 20.1959C67.7297 19.8378 65.2905 17.9189 65.2905 13.9459C65.2905 9.52702 69.0675 7.02026 73.7702 7.02026C77.1486 7.02026 80.0337 7.73648 82.1216 9.56756L79.277 12.473C77.8581 11.2635 75.8581 10.8176 73.723 10.8176C71.0135 10.8176 69.6351 12.027 69.6351 13.723C69.6351 15.0608 70.3445 16.0878 72.7499 16.3108L76.304 16.6216C80.527 16.9797 83.0135 18.9865 83.0135 23.0068C83.0135 27.7432 79.0135 30.1959 73.6419 30.1959" fill="#C4232A"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M111.878 12.3919C111.034 11.5405 109.878 11.0946 108.547 11.0946C107.216 11.0946 106.108 11.5405 105.257 12.3919C103.878 13.777 103.703 16.1419 103.703 18.6013C103.703 21.0608 103.878 23.4257 105.257 24.8108C106.101 25.6554 107.209 26.1486 108.547 26.1486C109.885 26.1486 111.034 25.6554 111.878 24.8108C113.257 23.4257 113.432 21.0608 113.432 18.6013C113.432 16.1419 113.257 13.777 111.878 12.3919ZM115.297 27.527C113.831 29.0473 111.608 30.2095 108.547 30.2095C105.486 30.2095 103.304 29.0473 101.838 27.527C99.7027 25.2905 99.1688 22.4392 99.1688 18.5946C99.1688 14.75 99.7027 11.9392 101.838 9.70946C103.304 8.19594 105.48 7.03378 108.547 7.03378C111.615 7.03378 113.831 8.19594 115.297 9.70946C117.432 11.9459 117.966 14.7973 117.966 18.5946C117.966 22.3919 117.432 25.2905 115.297 27.527Z" fill="#C4232A"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M54.723 29.8176V16.8446C54.723 13.3446 52.6013 11.7635 50.0608 11.7365C47.527 11.7635 45.4054 13.3446 45.4054 16.8446V29.8176H40.8108V16.5743C40.8108 16.1081 40.8446 15.6554 40.8852 15.223C40.9054 15.0135 40.9257 14.8108 40.9595 14.6081C40.9797 14.4527 41.0135 14.2905 41.0473 14.1351C41.0743 14.0203 41.0946 13.9122 41.1216 13.8041C42.196 8.99325 45.8311 6.76351 50.0608 6.71622C54.2905 6.76351 57.9324 8.99325 59 13.8041C59.027 13.9122 59.054 14.027 59.0743 14.1351C59.1013 14.2905 59.1351 14.4527 59.1621 14.6081C59.1959 14.8108 59.2162 15.0135 59.2364 15.223C59.2837 15.6554 59.3108 16.1014 59.3108 16.5676V29.8176H54.7162" fill="#C4232A"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M133.297 11.7365C130.763 11.7635 128.642 13.3446 128.642 16.8446V29.8176H124.047V16.5743C124.047 16.1081 124.081 15.6554 124.122 15.223C124.142 15.0135 124.162 14.8108 124.196 14.6081C124.216 14.4527 124.25 14.2905 124.284 14.1351C124.311 14.0203 124.331 13.9122 124.358 13.8041C125.432 8.99325 129.067 6.76351 133.297 6.71622H136.432V11.7162L133.297 11.7365Z" fill="#C4232A"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M88.6284 29.6892H93.223V6.72299H88.6284V29.6892Z" fill="#C4232A"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M93.1621 2.41892C93.1621 3.75676 92.081 4.83784 90.7567 4.83784C89.4324 4.83784 88.3513 3.75676 88.3513 2.41892C88.3513 1.08108 89.4256 0 90.7567 0C92.0878 0 93.1621 1.08108 93.1621 2.41892Z" fill="#C4232A"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M30.75 13.4797C30.0473 11.7973 28.4594 10.6419 26.3378 10.6419C24.2162 10.6419 22.5945 11.7973 21.885 13.4797C21.4458 14.5 21.3513 15.1622 21.3107 16.5405H31.3648C31.3175 15.1689 31.1892 14.5 30.75 13.4797ZM21.3107 19.6892C21.3107 23.5405 23.3378 25.9797 26.9999 25.9797C29.5134 25.9797 30.8378 25.2703 32.4256 23.6757L35.2905 26.3784C32.9932 28.6824 30.8378 29.8784 26.9121 29.8784C21.3107 29.8784 16.858 26.9122 16.858 18.3513C16.858 11.0811 20.6081 6.87161 26.3378 6.87161C32.0675 6.87161 35.8175 11.304 35.8175 17.6892V19.6824H21.3107V19.6892Z" fill="#C4232A"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M59.4931 62.8378V66.5946H61.581V79.9459H66.5877V62.8446H59.4931V62.8378ZM55.7364 63.2568H46.9729L41.9662 79.9459H46.9729L47.858 77.027H54.8445L55.7297 79.9459H60.7364L55.7297 63.2568H55.7364ZM53.7094 73.2635H48.9999L50.5201 68.2567H52.1891L53.7094 73.2635ZM77.5472 79.3378C78.5404 80.0338 80.135 80.3581 82.2229 80.3581C84.3107 80.3581 85.7972 80.054 86.858 79.3919C88.5404 78.3446 88.9999 75.6554 87.8783 74.027C87.081 72.8378 85.6418 72.3649 84.2702 72.277L81.4932 72.0946C81.2094 72.0743 80.6283 71.9865 80.6283 71.6013C80.6283 71.2162 81.331 71.1824 81.5946 71.1824H87.0134V67.4257H81.7499C80.0743 67.4257 78.7566 67.7365 77.7972 68.3649C75.9256 69.6081 75.9256 72.8784 77.4864 74.3649C78.2364 75.0608 79.2769 75.4527 80.6012 75.5405L83.3242 75.723C83.6823 75.7432 84.2161 75.8716 84.2161 76.3243C84.2161 76.8851 83.608 76.9797 83.1688 76.9797H81.9391C81.2972 76.9797 80.831 76.8176 80.6283 76.1689H75.9729C76.0269 77.5811 76.5473 78.6351 77.5405 79.3378H77.5472ZM102.027 80.3581C103.304 80.3581 104.554 79.9324 105.176 78.7567V79.9662H109.25V71.4324C109.25 68.8784 107.946 67.4257 105.351 67.4257H98.7094V71.1824H103.703C104.297 71.1824 104.75 71.5135 104.75 72.1419V72.5608H101.716C99.4121 72.5608 97.2431 73.6351 97.2431 76.1959C97.2431 78.7568 99.5608 80.3581 102.034 80.3581H102.027ZM104.743 74.9662H102.676C102.169 74.9662 101.865 75.5135 101.865 75.9594C101.865 76.4054 102.169 76.9797 102.676 76.9797H103.486C104.061 76.9797 104.426 76.4189 104.588 75.9324C104.689 75.6284 104.743 75.304 104.743 74.9662ZM115.824 72.1419C115.824 71.5135 116.27 71.1824 116.865 71.1824H119.784V67.4257H114.716C112.209 67.4257 110.818 68.8716 110.818 71.4324V79.9392H115.824V72.1419ZM69.9189 62.8378H74.9256V66.5946H69.9189V62.8378ZM74.9256 67.4257H67.831V71.1824H69.9189V79.9459H74.9256V67.4324V67.4257ZM90.3648 67.4257H88.4864V71.1824H90.3648V79.9459H95.3715V71.1824H97.2499V67.4257H95.3715V63.2568H90.3648V67.4257ZM27.5742 80.5878C27.1553 80.5878 26.7702 80.527 26.4256 80.4121C26.0945 80.2905 25.7972 80.1351 25.5337 79.9257C25.2837 79.723 25.0675 79.4865 24.8715 79.2297L24.804 79.1351V80.3649H23.7702V69.6892H24.8378V73.9459C25.1081 73.5067 25.4864 73.1486 25.9729 72.8784C26.4594 72.6013 27.0202 72.4595 27.6553 72.4595C28.4188 72.4595 29.0945 72.6351 29.6756 72.9797C30.2567 73.3108 30.7094 73.7905 31.0337 74.4189C31.3648 75.0338 31.5337 75.7365 31.5337 76.5203C31.5337 77.304 31.3648 78.0135 31.0337 78.6419C30.7026 79.2567 30.2297 79.7365 29.6283 80.0811C29.0337 80.4257 28.3513 80.6013 27.5742 80.6013V80.5878ZM28.027 79.5473C28.4797 79.5473 28.8918 79.4122 29.2567 79.1419C29.6215 78.8716 29.9121 78.5067 30.1283 78.0405C30.3445 77.5676 30.4526 77.054 30.4526 76.5067C30.4526 75.9594 30.3445 75.4527 30.1283 74.9865C29.9256 74.5203 29.635 74.1554 29.2567 73.8851C28.8918 73.6149 28.4864 73.4797 28.0405 73.4797H27.0067C26.608 73.4797 26.2432 73.5811 25.9053 73.7838C25.5742 73.9865 25.3039 74.277 25.1148 74.6419C24.9323 75 24.8378 75.4122 24.8378 75.8851V77.1284C24.8378 77.5811 24.9323 77.9932 25.1148 78.3581C25.2972 78.723 25.554 79.0135 25.8918 79.2297C26.2229 79.4324 26.5945 79.5338 26.9932 79.5338H28.027V79.5473ZM35.4594 80.3581H34.7634L31.8378 72.6757H32.9526L35.4931 79.3716H35.831L38.4189 72.6757H39.4729L35.4797 83.1081H34.4121L35.4662 80.3581H35.4594ZM126.655 71.1824V65.7567H121.23V62.8378H129.574V71.1824H126.655Z" fill="#011714"/>
              </svg>
          </div>
        </div>

        <div className="flex gap-4 mb-6 flex-wrap">
          <button
            onClick={() => setActiveTemplate('definition')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTemplate === 'definition'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <FileText size={20} />
            Requirement Definition
          </button>
          <button
            onClick={() => setActiveTemplate('uat')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTemplate === 'uat'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <CheckSquare size={20} />
            UAT Test Template
          </button>
          
          <div className="flex gap-2 ml-auto">
            <button
              onClick={saveToJSON}
              className="flex items-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
              title="Save form data to JSON file"
            >
              <Download size={20} />
              Save JSON
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-4 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
              title="Load form data from JSON file"
            >
              <Upload size={20} />
              Load JSON
            </button>
            <button
              onClick={exportToPDF}
              className="flex items-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
              title="Export to PDF"
            >
              <FileDown size={20} />
              Export PDF
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={loadFromJSON}
            className="hidden"
          />
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b">
            <Icon size={28} className="text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">{currentTemplate.title}</h2>
          </div>

          {currentTemplate.sections.map((section, idx) => (
            <div key={idx} className="mb-8">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <span className="bg-blue-100 text-blue-800 rounded-full w-7 h-7 flex items-center justify-center text-sm mr-2">
                  {section.title.split('.')[0]}
                </span>
                {section.title}
              </h3>

              {section.fields && !section.repeatable && (
                <div className="ml-9">
                  {section.fields.map(field => renderField(field))}
                </div>
              )}

              {section.repeatable && section.repeatableId && (
                <div className="ml-9">
                  {Array.from({ length: getRepeatableCount(section.repeatableId) }).map((_, i) => (
                    <div key={i} className="mb-6 p-4 border-2 border-gray-200 rounded-lg relative">
                      {getRepeatableCount(section.repeatableId) > 1 && (
                        <div className="flex justify-between items-center mb-4">
                          <h4 className="font-semibold text-gray-700">Instance {i + 1}</h4>
                          <button
                            onClick={() => removeRepeatableInstance(section.repeatableId, i)}
                            className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors text-sm"
                          >
                            <X size={16} />
                            Remove
                          </button>
                        </div>
                      )}
                      {section.fields.map(field => renderField(field, i))}
                    </div>
                  ))}
                  <button
                    onClick={() => addRepeatableInstance(section.repeatableId)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors font-medium"
                  >
                    <Plus size={18} />
                    Add Another {section.title.includes('Scenario') ? 'Scenario' : 'Instance'}
                  </button>
                </div>
              )}

              {section.subsections && section.subsections.map((subsection, subIdx) => (
                <div key={subIdx} className="ml-9 mb-6">
                  <h4 className="text-md font-semibold text-gray-700 mb-3">{subsection.subtitle}</h4>
                  
                  {subsection.repeatable && subsection.repeatableId ? (
                    <div>
                      {Array.from({ length: getRepeatableCount(subsection.repeatableId) }).map((_, i) => (
                        <div key={i} className="mb-4 p-4 border-2 border-gray-200 rounded-lg relative">
                          {getRepeatableCount(subsection.repeatableId) > 1 && (
                            <div className="flex justify-between items-center mb-4">
                              <h5 className="font-semibold text-gray-600">Metric {i + 1}</h5>
                              <button
                                onClick={() => removeRepeatableInstance(subsection.repeatableId, i)}
                                className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors text-sm"
                              >
                                <X size={16} />
                                Remove
                              </button>
                            </div>
                          )}
                          <div className="pl-4 border-l-2 border-gray-200">
                            {subsection.fields.map(field => renderField(field, i))}
                          </div>
                        </div>
                      ))}
                      <button
                        onClick={() => addRepeatableInstance(subsection.repeatableId)}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors font-medium"
                      >
                        <Plus size={18} />
                        Add Another Metric
                      </button>
                    </div>
                  ) : (
                    <div className="pl-4 border-l-2 border-gray-200">
                      {subsection.fields.map(field => renderField(field))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">Template Usage Notes</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• All requirements must reference the semantic model (PI, OP, ME, RR, BR)</li>
            <li>• UAT tests must use fixed datasets to ensure repeatability and regression testing</li>
            <li>• Document expected results with specific values for baseline comparison</li>
            <li>• Both functional and technical acceptance criteria are mandatory</li>
            <li>• Use "+ Add Another" buttons to add multiple Metrics or Test Scenarios</li>
          </ul>
        </div>

        <div className="mt-6 text-center text-sm text-gray-600">
          Copyright 2025 Ensior B.V. Powered by Alistar
        </div>
      </div>
    </div>
  );
};

export default RequirementTemplates;