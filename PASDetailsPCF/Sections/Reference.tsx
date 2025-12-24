import * as React from 'react';
import { TextField, PrimaryButton } from '@fluentui/react';
import { Stack } from '@fluentui/react/lib/Stack';
import { Dropdown, IDropdownStyles, IDropdownOption } from '@fluentui/react/lib/Dropdown';

interface FieldTemplate {
  key: string;
  label: string;
  type: 'text' | 'dropdown';
  options?: IDropdownOption[];
}

const fieldTemplate: FieldTemplate[] = [
  { key: 'field1', label: 'Select Action', type: 'dropdown', options: [
    { key: 'A', text: 'Option A' },
    { key: 'B', text: 'Option B' },
    { key: 'C', text: 'Option C' }
  ] },
  { key: 'field2', label: 'PAS Reference ID', type: 'text' },
  { key: 'field3', label: 'Workbench ID', type: 'text' },
  { key: 'field4', label: 'Year of Account', type: 'dropdown', options: [
    { key: 'A', text: 'Option A' },
    { key: 'B', text: 'Option B' },
    { key: 'C', text: 'Option C' }
  ] },
  { key: 'field5', label: 'Parent reference', type: 'dropdown', options: [
    { key: 'A', text: 'Option A' },
    { key: 'B', text: 'Option B' },
    { key: 'C', text: 'Option C' }
  ] },
  { key: 'field6', label: 'Insured Name', type: 'text' },
  { key: 'field7', label: 'Submission Description', type: 'text' },
  { key: 'field8', label: 'Company', type: 'dropdown', options: [
    { key: 'X', text: 'Option X' },
    { key: 'Y', text: 'Option Y' },
    { key: 'Z', text: 'Option Z' }
  ] },
  { key: 'field9', label: 'Method of Acceptance', type: 'dropdown', options: [
    { key: 'X', text: 'Option X' },
    { key: 'Y', text: 'Option Y' },
    { key: 'Z', text: 'Option Z' }
  ] },
  { key: 'field10', label: 'Territorial/Geo Scope (Region)', type: 'dropdown', options: [
    { key: 'X', text: 'Option X' },
    { key: 'Y', text: 'Option Y' },
    { key: 'Z', text: 'Option Z' }
  ] },
  { key: 'field11', label: 'Territorial/Geo Scope (Country)', type: 'dropdown', options: [
    { key: 'X', text: 'Option X' },
    { key: 'Y', text: 'Option Y' },
    { key: 'Z', text: 'Option Z' }
  ] },
  { key: 'field12', label: 'Sub Class of Business', type: 'dropdown', options: [
    { key: 'X', text: 'Option X' },
    { key: 'Y', text: 'Option Y' },
    { key: 'Z', text: 'Option Z' }
  ] }
];

interface ReferenceGalleryProps {
  dropdownOptionsMap?: { [fieldKey: string]: IDropdownOption[] };
}

interface RowData {
  [key: string]: string;
}

export const ReferenceGallery: React.FC<ReferenceGalleryProps> = ({ dropdownOptionsMap }) => {
  const [columns, setColumns] = React.useState<RowData[]>([
    fieldTemplate.reduce((acc, field) => ({ ...acc, [field.key]: '' }), {}),
  ]);
  const [colStart, setColStart] = React.useState(0);
  const [selectedCols, setSelectedCols] = React.useState<number[]>([]);
  const maxCols = 3;
  const maxReferences = 10;

  const handleFieldChange = (colIdx: number, key: string, value: string) => {
    const newColumns = columns.map((col, idx) =>
      idx === colIdx ? { ...col, [key]: value } : col
    );
    setColumns(newColumns);
  };

  const addColumn = () => {
    if (columns.length < maxReferences) {
      setColumns([
        ...columns,
        fieldTemplate.reduce((acc, field) => ({ ...acc, [field.key]: '' }), {}),
      ]);
    }
  };

  const deleteColumn = () => {
    if (selectedCols.length > 0) {
      const newColumns = columns.filter((_, idx) => !selectedCols.includes(idx));
      setColumns(newColumns);
      setSelectedCols([]);
      if (colStart > newColumns.length - maxCols) {
        setColStart(Math.max(newColumns.length - maxCols, 0));
      }
    }
  };

  const handlePrevious = () => {
    setColStart((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setColStart((prev) => Math.min(prev + 1, columns.length - maxCols));
  };

  const handleColSelect = (colIdx: number) => {
    setSelectedCols((prev) =>
      prev.includes(colIdx)
        ? prev.filter((idx) => idx !== colIdx)
        : [...prev, colIdx]
    );
  };

  const visibleCols = columns.slice(colStart, colStart + maxCols);

  const dropdownStyles: Partial<IDropdownStyles> = {
    dropdown: { width: 300 },
  };

  const getDropdownOptions = (field: FieldTemplate) => {
    if (dropdownOptionsMap && dropdownOptionsMap[field.key]) {
      return dropdownOptionsMap[field.key];
    }
    return field.options || [];
  };

  const isPreviousDisabled = colStart === 0;
  const isNextDisabled = colStart + maxCols >= columns.length;

  return (
    <div>
      <div style={{ fontSize: '1.1em', color: '#666', marginBottom: 8, textAlign: 'left', fontWeight: 600 }}>
        Reference Creation Data
      </div>
      <Stack horizontal tokens={{ childrenGap: 8 }} style={{ marginTop: 16, justifyContent: 'flex-end', display: 'flex', border: 'none' }}>
        <PrimaryButton text="+ Add Policy Reference" onClick={addColumn} disabled={columns.length >= maxReferences} />
        <PrimaryButton
          text="Remove Policy Reference"
          iconProps={{ iconName: 'Delete' }}
          onClick={deleteColumn}
          disabled={selectedCols.length === 0}
        />
      </Stack>
      <div style={{ height: 20 }} />
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid #ccc', padding: '8px' }}>
          <button
            onClick={handlePrevious}
            disabled={isPreviousDisabled}
            style={{
              marginRight: 8,
              background: '#0078d4',
              color: '#fff',
              border: 'none',
              borderTopLeftRadius: '20px',
              borderBottomLeftRadius: '20px',
              padding: '10px 20px',
              cursor: 'pointer',
              minWidth: '90px',
              textAlign: 'center',
              opacity: isPreviousDisabled ? 0.5 : 1,
            }}
          >
            Previous
          </button>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '8px 0' }}>
            {Array.from({ length: Math.max(1, columns.length - maxCols + 1) }, (_, i) => (
              <button
                key={i}
                onClick={() => setColStart(i)}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  border: colStart === i ? '2px solid #0078d4' : '1px solid #ccc',
                  background: colStart === i ? '#0078d4' : '#fff',
                  color: colStart === i ? '#fff' : '#333',
                  margin: '0 4px',
                  fontWeight: colStart === i ? 700 : 400,
                  cursor: 'pointer',
                  outline: 'none',
                  fontSize: '14px',
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={isNextDisabled}
            style={{
              marginLeft: 8,
              background: '#0078d4',
              color: '#fff',
              border: 'none',
              borderTopRightRadius: '20px',
              borderBottomRightRadius: '20px',
              padding: '10px 20px',
              cursor: 'pointer',
              minWidth: '90px',
              textAlign: 'center',
              opacity: isNextDisabled ? 0.5 : 1,
            }}
          >
            Next
          </button>
        </div>
      </div>

      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ccc', padding: 8, width: `${100 / (maxCols + 1)}%` }}></th>
            {visibleCols.map((_, colIdx) => (
              <th key={colStart + colIdx} style={{ border: '1px solid #ccc', padding: 8, width: `${100 / (maxCols + 1)}%` }}>
                <input
                  type="checkbox"
                  checked={selectedCols.includes(colStart + colIdx)}
                  onChange={() => handleColSelect(colStart + colIdx)}
                  style={{ marginLeft: 6, paddingRight: '9px', width: 'auto', marginRight: 8 }}
                />
                <span>Reference {colStart + colIdx + 1}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {fieldTemplate.map((field) => (
            <tr key={field.key}>
              <td style={{ border: '1px solid #ccc', padding: 8, width: `${100 / (maxCols + 1)}%` }}>{field.label}</td>
              {visibleCols.map((col, colIdx) => (
                <td
                  key={colStart + colIdx}
                  style={{
                    border: '1px solid #ccc',
                    padding: 8,
                    width: `${100 / (maxCols + 1)}%`,
                    background: selectedCols.includes(colStart + colIdx) ? '#e0e0e0' : undefined,
                  }}
                >
                  {field.type === 'text' ? (
                    <TextField
                      value={col[field.key]}
                      onChange={(_, v) => handleFieldChange(colStart + colIdx, field.key, v || '')}
                      styles={{ root: { width: '100%' } }}
                    />
                  ) : (
                    <Dropdown
                      placeholder="Select an option"
                      options={getDropdownOptions(field)}
                      selectedKey={col[field.key]}
                      onChange={(_, o) => handleFieldChange(colStart + colIdx, field.key, o?.key as string || '')}
                      styles={{ dropdown: { width: '100%' } }}
                    />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
