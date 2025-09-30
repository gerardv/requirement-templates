import React, { useState } from 'react';
import { FileText, CheckSquare } from 'lucide-react';

const RequirementTemplates = () => {
  const [activeTemplate, setActiveTemplate] = useState('definition');

  const templates = {
    definition: {
      title: 'Requirement Definition Template',
      icon: FileText,
      sections: [
        {
          title: '1. Requirement Identification',
          fields: [
            { label: 'Requirement ID', placeholder: 'REQ-YYYY-NNN', type: 'text' },
            { label: 'Requirement Title', placeholder: 'Brief descriptive title', type: 'text' },
            { label: 'Business Domain', placeholder: 'e.g., Logistics, Finance, HR', type: 'text' },
            { label: 'Priority', placeholder: 'High / Medium / Low', type: 'text' },
            { label: 'Requested By', placeholder: 'Stakeholder name/department', type: 'text' }
          ]
        },
        {
          title: '2. User Story',
          fields: [
            { 
              label: 'As a...', 
              placeholder: 'role/persona', 
              type: 'text' 
            },
            { 
              label: 'I want to...', 
              placeholder: 'action/capability', 
              type: 'text' 
            },
            { 
              label: 'So that...', 
              placeholder: 'business value/outcome', 
              type: 'text' 
            }
          ]
        },
        {
          title: '3. Semantic Model Definition',
          subsections: [
            {
              subtitle: 'Performance Indicator (PI)',
              fields: [
                { label: 'PI Name', placeholder: 'e.g., Average Duration of Rental Agreements', type: 'text' },
                { label: 'PI Description', placeholder: 'Business meaning and purpose', type: 'textarea' },
                { label: 'Operator (OP)', placeholder: 'e.g., Divided by, Sum, Average, Count', type: 'text' }
              ]
            },
            {
              subtitle: 'Key Figures (KG)',
              repeatable: true,
              fields: [
                { label: 'KG Name', placeholder: 'e.g., Total Duration of Rental Agreements', type: 'text' },
                { label: 'Calculation Rules (RR)', placeholder: 'e.g., FirstNonEmptyValue(RentalAgreement.enddate, measurement_date) - RentalAgreement.startdate', type: 'textarea' },
                { label: 'Business Rules (BR)', placeholder: 'e.g., RentalAgreement.startdate <= measurement_date', type: 'textarea' }
              ]
            }
          ]
        },
        {
          title: '4. Functional Acceptance Criteria',
          fields: [
            { 
              label: 'Criteria List', 
              placeholder: '• The user can filter by...\n• The report displays...\n• The dashboard refreshes when...', 
              type: 'textarea',
              rows: 6
            }
          ]
        },
        {
          title: '5. Technical Acceptance Criteria',
          fields: [
            { 
              label: 'Data Requirements', 
              placeholder: '• Source tables/entities required\n• Data quality thresholds\n• Performance requirements', 
              type: 'textarea',
              rows: 4
            },
            { 
              label: 'Calculation Accuracy', 
              placeholder: '• Tolerance levels (e.g., ±0.01%)\n• Rounding rules\n• Handling of null/missing values', 
              type: 'textarea',
              rows: 4
            },
            { 
              label: 'Integration Requirements', 
              placeholder: '• Data refresh frequency\n• Dependencies on other requirements\n• External system integrations', 
              type: 'textarea',
              rows: 4
            }
          ]
        },
        {
          title: '6. Assumptions and Dependencies',
          fields: [
            { 
              label: 'Assumptions', 
              placeholder: 'List any assumptions made in defining this requirement', 
              type: 'textarea',
              rows: 3
            },
            { 
              label: 'Dependencies', 
              placeholder: 'Other requirements, data sources, or systems this depends on', 
              type: 'textarea',
              rows: 3
            }
          ]
        },
        {
          title: '7. Notes and Additional Information',
          fields: [
            { 
              label: 'Additional Context', 
              placeholder: 'Any other relevant information, business context, or implementation notes', 
              type: 'textarea',
              rows: 4
            }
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
            { label: 'Test ID', placeholder: 'TEST-REQ-YYYY-NNN', type: 'text' },
            { label: 'Requirement ID', placeholder: 'REQ-YYYY-NNN', type: 'text' },
            { label: 'Requirement Title', placeholder: 'Title of the requirement being tested', type: 'text' },
            { label: 'Test Date', placeholder: 'DD-MM-YYYY', type: 'text' },
            { label: 'Tester Name', placeholder: 'Name of person performing UAT', type: 'text' }
          ]
        },
        {
          title: '2. Test Environment',
          fields: [
            { label: 'Environment', placeholder: 'UAT / Staging / Production', type: 'text' },
            { label: 'Data Version', placeholder: 'Fixed dataset identifier/version', type: 'text' },
            { label: 'Data Location', placeholder: 'Path or reference to test dataset', type: 'text' },
            { label: 'System Version', placeholder: 'Application/report version being tested', type: 'text' }
          ]
        },
        {
          title: '3. Test Scenarios',
          repeatable: true,
          fields: [
            { label: 'Scenario ID', placeholder: 'TS-01', type: 'text' },
            { label: 'Scenario Description', placeholder: 'What is being tested', type: 'textarea', rows: 2 },
            { label: 'Test Steps', placeholder: '1. Action\n2. Action\n3. Action', type: 'textarea', rows: 4 },
            { label: 'Expected Result', placeholder: 'Detailed expected outcome with specific values', type: 'textarea', rows: 3 },
            { label: 'Actual Result', placeholder: 'Observed outcome (filled during test execution)', type: 'textarea', rows: 3 },
            { label: 'Status', placeholder: 'Pass / Fail / Blocked', type: 'text' },
            { label: 'Deviation Notes', placeholder: 'If failed, describe the deviation', type: 'textarea', rows: 2 }
          ]
        },
        {
          title: '4. Functional Test Cases',
          fields: [
            { 
              label: 'Test Cases', 
              placeholder: 'FC-01: User can apply date filter and results update correctly\nFC-02: Dashboard displays all required visualizations\nFC-03: Export functionality produces correct output', 
              type: 'textarea',
              rows: 6
            }
          ]
        },
        {
          title: '5. Technical Test Cases',
          fields: [
            { 
              label: 'Calculation Verification', 
              placeholder: 'TC-01: PI calculation matches expected value [specify exact numbers]\nTC-02: Aggregation logic produces correct totals\nTC-03: Business rules filter data correctly', 
              type: 'textarea',
              rows: 5
            },
            { 
              label: 'Data Quality Checks', 
              placeholder: 'DQ-01: No null values in mandatory fields\nDQ-02: All records within expected date range\nDQ-03: Referential integrity maintained', 
              type: 'textarea',
              rows: 4
            },
            { 
              label: 'Performance Tests', 
              placeholder: 'PT-01: Query execution time < X seconds\nPT-02: Dashboard load time < Y seconds', 
              type: 'textarea',
              rows: 3
            }
          ]
        },
        {
          title: '6. Expected Results Documentation',
          fields: [
            { 
              label: 'Baseline Values', 
              placeholder: 'Document expected values for key metrics based on fixed test dataset:\n• PI: [metric name] = [expected value]\n• Count: [expected count]\n• Sum: [expected total]', 
              type: 'textarea',
              rows: 6
            },
            { 
              label: 'Calculation Examples', 
              placeholder: 'Show step-by-step calculation for sample records:\nRecord 1: [input values] → [calculation steps] → [result]', 
              type: 'textarea',
              rows: 4
            }
          ]
        },
        {
          title: '7. Regression Test Notes',
          fields: [
            { 
              label: 'Regression Baseline', 
              placeholder: 'Document current test results as baseline for future regression testing', 
              type: 'textarea',
              rows: 3
            },
            { 
              label: 'Test Repeatability', 
              placeholder: 'Confirm that test can be repeated with same dataset and should produce identical results', 
              type: 'textarea',
              rows: 2
            }
          ]
        },
        {
          title: '8. Test Summary',
          fields: [
            { label: 'Total Scenarios', placeholder: 'Number', type: 'text' },
            { label: 'Passed', placeholder: 'Number', type: 'text' },
            { label: 'Failed', placeholder: 'Number', type: 'text' },
            { label: 'Blocked', placeholder: 'Number', type: 'text' },
            { label: 'Overall Status', placeholder: 'Approved / Rejected / Conditional Approval', type: 'text' },
            { 
              label: 'Summary Comments', 
              placeholder: 'Overall assessment and any conditions for approval', 
              type: 'textarea',
              rows: 4
            }
          ]
        },
        {
          title: '9. Issues and Clarifications',
          fields: [
            { 
              label: 'Issues Found', 
              placeholder: 'List any defects or issues discovered during testing', 
              type: 'textarea',
              rows: 3
            },
            { 
              label: 'Questions for Development', 
              placeholder: 'Any clarifications needed from the development team', 
              type: 'textarea',
              rows: 3
            }
          ]
        }
      ]
    }
  };

  const currentTemplate = templates[activeTemplate];
  const Icon = currentTemplate.icon;

  const renderField = (field) => {
    if (field.type === 'textarea') {
      return (
        <div key={field.label} className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            {field.label}
          </label>
          <textarea
            placeholder={field.placeholder}
            rows={field.rows || 3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      );
    }
    return (
      <div key={field.label} className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          {field.label}
        </label>
        <input
          type={field.type}
          placeholder={field.placeholder}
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

        <div className="flex gap-4 mb-6">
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

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">Template Usage Notes</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• All requirements must reference the semantic model (PI, OP, KG, RR, BR)</li>
            <li>• UAT tests must use fixed datasets to ensure repeatability and regression testing</li>
            <li>• Document expected results with specific values for baseline comparison</li>
            <li>• Both functional and technical acceptance criteria are mandatory</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RequirementTemplates;