import React, { useState, useRef } from 'react';
import { FileText, CheckSquare, Download, Upload, FileDown } from 'lucide-react';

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
            { label: 'Priority', placeholder: 'High / Medium / Low', type: 'text', id: 'priority' },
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
                { label: 'Operator (OP)', placeholder: 'e.g., Divided by, Sum, Average, Count', type: 'text', id: 'pi_operator' }
              ]
            },
            {
              subtitle: 'Key Figures (KG)',
              repeatable: true,
              fields: [
                { label: 'KG Name', placeholder: 'e.g., Total Duration of Rental Agreements', type: 'text', id: 'kg_name' },
                { label: 'Calculation Rules (RR)', placeholder: 'e.g., FirstNonEmptyValue(RentalAgreement.enddate, measurement_date) - RentalAgreement.startdate', type: 'textarea', id: 'kg_calculation' },
                { label: 'Business Rules (BR)', placeholder: 'e.g., RentalAgreement.startdate <= measurement_date', type: 'textarea', id: 'kg_business_rules' }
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

  const printToPDF = () => {
    window.print();
  };

  const currentTemplate = templates[activeTemplate];
  const Icon = currentTemplate.icon;
  const currentData = formData[activeTemplate] || {};

  const renderField = (field) => {
    const value = currentData[field.id] || '';
    
    if (field.type === 'textarea') {
      return (
        <div key={field.id} className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            {field.label}
          </label>
          <textarea
            placeholder={field.placeholder}
            rows={field.rows || 3}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      );
    }
    return (
      <div key={field.id} className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          {field.label}
        </label>
        <input
          type={field.type}
          placeholder={field.placeholder}
          value={value}
          onChange={(e) => handleInputChange(field.id, e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Ensior BI Requirements Templates</h1>
          <p className="text-gray-600">Standardized templates for requirement definition and UAT testing</p>
        </div>

        <div className="flex gap-4 mb-6 flex-wrap print:hidden">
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
              onClick={printToPDF}
              className="flex items-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
              title="Print to PDF (use browser's print dialog)"
            >
              <FileDown size={20} />
              Print PDF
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

              {section.fields && (
                <div className="ml-9">
                  {section.fields.map(field => renderField(field))}
                </div>
              )}

              {section.subsections && section.subsections.map((subsection, subIdx) => (
                <div key={subIdx} className="ml-9 mb-6">
                  <h4 className="text-md font-semibold text-gray-700 mb-3">{subsection.subtitle}</h4>
                  {subsection.repeatable && (
                    <p className="text-xs text-gray-500 italic mb-3">Repeat for each key figure</p>
                  )}
                  <div className="pl-4 border-l-2 border-gray-200">
                    {subsection.fields.map(field => renderField(field))}
                  </div>
                </div>
              ))}

              {section.repeatable && (
                <div className="ml-9 text-sm text-blue-600 italic">
                  + Add additional scenario (repeat this section as needed)
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 print:hidden">
          <h3 className="font-semibold text-blue-900 mb-2">Template Usage Notes</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• All requirements must reference the semantic model (PI, OP, KG, RR, BR)</li>
            <li>• UAT tests must use fixed datasets to ensure repeatability and regression testing</li>
            <li>• Document expected results with specific values for baseline comparison</li>
            <li>• Both functional and technical acceptance criteria are mandatory</li>
            <li>• Use "Print PDF" button and save as PDF in your browser's print dialog</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RequirementTemplates;