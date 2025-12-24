import * as React from 'react';
import { Dropdown, IDropdownOption } from '@fluentui/react/lib/Dropdown';
import { DatePicker } from '@fluentui/react/lib/DatePicker';

const underwritingTypeOptions: IDropdownOption[] = [
  { key: 'facultative', text: 'Facultative' },
  { key: 'treaty', text: 'Treaty' },
  { key: 'other', text: 'Other' },
];
const brokerNameOptions: IDropdownOption[] = [
  { key: 'broker1', text: 'Broker 1' },
  { key: 'broker2', text: 'Broker 2' },
  { key: 'broker3', text: 'Broker 3' },
];
const methodOfPlacementOptions: IDropdownOption[] = [
  { key: 'direct', text: 'Direct' },
  { key: 'reinsurance', text: 'Reinsurance' },
  { key: 'other', text: 'Other' },
];
const brokerCodeOptions: IDropdownOption[] = [
  { key: 'code1', text: 'Code 1' },
  { key: 'code2', text: 'Code 2' },
  { key: 'code3', text: 'Code 3' },
];

export const GeneralSection: React.FC = () => {
  const [underwritingType, setUnderwritingType] = React.useState<string | number | undefined>();
  const [brokerName, setBrokerName] = React.useState<string | number | undefined>();
  const [inceptionDate, setInceptionDate] = React.useState<Date | null>(null);
  const [methodOfPlacement, setMethodOfPlacement] = React.useState<string | number | undefined>();
  const [brokerCode, setBrokerCode] = React.useState<string | number | undefined>();

  return (
    <div className="general-section">
      <h2 className="section-heading">Partial entry</h2>
      <div className="section-subheading">General Record Data</div>
      
      <div className="table-container">
        <div className="table-row">
          <div className="table-cell">
            <Dropdown
              label="Underwriting Type"
              placeholder="Select Underwriting Type"
              options={underwritingTypeOptions}
              selectedKey={underwritingType}
              onChange={(_, o) => setUnderwritingType(o?.key)}
            />
          </div>
          <div className="table-cell">
            <Dropdown
              label="Broker Name"
              placeholder="Select Broker Name"
              options={brokerNameOptions}
              selectedKey={brokerName}
              onChange={(_, o) => setBrokerName(o?.key)}
              className="dropdown-style"
            />
          </div>
          <div className="table-cell">
            <DatePicker
              label="Inception Date"
              placeholder="Select a date"
              value={inceptionDate || undefined}
              onSelectDate={(date) => setInceptionDate(date ?? null)}
              className="datepicker-style"
            />
          </div>
        </div>
        <div className="table-row">
          <div className="table-cell">
            <Dropdown
              label="Method of placement"
              placeholder="Select Method of placement"
              options={methodOfPlacementOptions}
              selectedKey={methodOfPlacement}
              onChange={(_, o) => setMethodOfPlacement(o?.key)}
              className="dropdown-style"
            />
          </div>
          <div className="table-cell">
            <Dropdown
              label="Broker code"
              placeholder="Select Broker code"
              options={brokerCodeOptions}
              selectedKey={brokerCode}
              onChange={(_, o) => setBrokerCode(o?.key)}
              className="dropdown-style"
            />
          </div>
          <div className="table-cell"></div>
        </div>
      </div>
    </div>
  );
};
