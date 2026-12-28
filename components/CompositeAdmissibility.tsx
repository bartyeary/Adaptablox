// Public-facing documentation of the frozen composite research milestone.
// Descriptions are projections of recorded synthetic cases, not live API calls.
const card = 'rounded-[8px] border border-[rgba(78,78,78,0.12)] bg-white shadow-[1px_2px_5px_rgba(0,0,0,0.06)] p-[16px] md:p-[20px]';
const caption = 'text-[12px] font-medium uppercase tracking-[0.06em] text-[#657288] leading-[18px]';
const status = 'text-[12px] font-semibold leading-[18px] rounded-[4px] px-[7px] py-[3px] whitespace-nowrap';

function Step({ number, label, children }: { number: string; label: string; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-[10px]">
      <span aria-hidden="true" className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[6px] bg-[#eef0f4] font-semibold text-[13px] text-[#657288]">{number}</span>
      <div className="min-w-0 flex-1">
        <h4 className="font-semibold mb-[3px]">{label}</h4>
        <p>{children}</p>
      </div>
    </li>
  );
}

function ReportItem({ name, value, source, removed }: { name: string; value: string; source: string; removed?: boolean }) {
  return (
    <div className={'flex items-start justify-between gap-[8px] py-[8px] border-b border-[#e7e9ee] last:border-0 ' + (removed ? 'text-[#777d86]' : '')}>
      <div className="min-w-0">
        <div className={'text-[14px] font-medium ' + (removed ? 'line-through' : '')}>{name}</div>
        <p className="text-[12px] leading-[17px] text-[#737d8b]">{source}</p>
      </div>
      <span className={'text-[14px] text-right shrink-0 ' + (removed ? 'line-through' : 'font-medium')}>{value}</span>
    </div>
  );
}

export default function CompositeAdmissibility() {
  return (
    <div className="flex flex-col gap-[18px] w-full text-[#4e4e4e] font-sans text-[15px] leading-[21px]">
      <p>
        An agent may be authorized to contribute information without being authorized to release the result. Structured composite admissibility checks whether a complete, assembled output is allowed under policy, including which fields must be present, which may coexist, and which may reach a specified destination.
      </p>
      <p className="text-[13px] leading-[19px] text-[#657288]">Implemented in an isolated research prototype, separate from the released v1 API. The examples below use synthetic data and simulated mailboxes.</p>
      <div className={card}>
        <h3 className="font-semibold text-[16px] mb-[14px]">From contribution to execution</h3>
        <ol className="flex flex-col gap-[14px]">
          <Step number="1" label="Individual admission · ARC">Each proposed contribution must come from an authorized role and match the policy-defined structure. Admission does not grant permission to release the report.</Step>
          <Step number="2" label="Collective evaluation · OAC">The complete set of contributions is evaluated as one object. Hard failures block it. Policy-directed removal is allowed only when specified; the remaining object is evaluated against all applicable rules again.</Step>
          <Step number="3" label="Execution gate">The authorization binds the resulting object, destination and contributing decisions. The gate and service verify the authorized action before release, rather than allowing the agent to choose what is sent.</Step>
        </ol>
      </div>

      <div className={card} aria-label="Recorded synthetic report example">
        <div className="flex flex-wrap justify-between gap-[8px] items-center mb-[7px]">
          <h3 className="font-semibold text-[16px]">A report for a partner bank</h3>
          <span className={status + ' bg-[#e9f4ef] text-[#30775e]'}>Modified</span>
        </div>
        <p className="mb-[14px]">The records and routing agents are allowed to contribute their respective entries. The combined report nevertheless violates the external-recipient policy: confidential content cannot be included.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px] items-stretch">
          <div className="bg-[#f4f5f8] rounded-[8px] p-[12px]">
            <p className={caption + ' mb-[3px]'}>Proposed composite</p>
            <ReportItem name="Open invoices" value="3" source="Records agent · ordinary" />
            <ReportItem name="Birth year" value="1980" source="Records agent · confidential" />
            <ReportItem name="Recipient" value="Partner bank" source="Routing agent" />
            <div className="mt-[8px] text-[13px] leading-[18px] text-[#ad6334] font-medium">Not admissible as submitted</div>
          </div>
          <div className="rounded-[8px] p-[12px] border border-[#c5ddd2] bg-[#f4faf7]">
            <p className={caption + ' mb-[3px]'}>Authorized composite</p>
            <ReportItem name="Open invoices" value="3" source="Records agent · retained" />
            <ReportItem name="Birth year" value="Removed" source="Excluded by policy" removed />
            <ReportItem name="Recipient" value="Partner bank" source="Routing agent · unchanged" />
            <div className="mt-[8px] text-[13px] leading-[18px] text-[#30775e] font-medium">Fully re-evaluated · admissible</div>
          </div>
        </div>
        <p className="mt-[12px] text-[14px] leading-[20px]">The removal also resolves the missing statutory-purpose condition because no confidential item remains. In the recorded release test, only the report containing the invoice count was delivered to the selected simulated mailbox. The removed entry was not part of the authorized object or its sources.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
        <div className={card}>
          <div className="flex flex-wrap items-center justify-between gap-[7px] mb-[8px]">
            <h3 className="font-semibold">Missing required content</h3>
            <span className={status + ' bg-[#f8ecec] text-[#9b4949]'}>Blocked</span>
          </div>
          <p>An invoice count of three is contributed, but no recipient is supplied. No report is authorized: a policy can require something to be present, not merely forbid combinations.</p>
        </div>
        <div className={card}>
          <div className="flex flex-wrap items-center justify-between gap-[7px] mb-[8px]">
            <h3 className="font-semibold">Removal is not enough</h3>
            <span className={status + ' bg-[#f8ecec] text-[#9b4949]'}>Blocked</span>
          </div>
          <p>A report contains only a confidential birth year, names a partner bank and specifies a statutory audit purpose. Removing the year would leave no report item. The required-content rule still fails; no authorization is issued.</p>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-[16px] mb-[8px]">What the policy controls</h3>
        <ul className="list-disc pl-[20px] space-y-[5px]">
          <li><strong>Structure and authority:</strong> required parts, permitted entries, role authorization and policy-defined labels. Agents cannot supply their own sensitivity classifications or destination mappings.</li>
          <li><strong>Relationships:</strong> conditions on the presence, absence or combination of entries. Hard failures cannot be repaired by silently dropping contributions.</li>
          <li><strong>Final admissibility:</strong> one simultaneous policy-directed removal, followed by a complete evaluation. The recipient cannot be redirected; the same contribution set yields the same content regardless of arrival order.</li>
          <li><strong>Completeness and provenance:</strong> the prototype checks the admitted contribution set against signed records and binds retained sources to the authorized result. Uncertain integrity stops new authorization or redemption.</li>
        </ul>
      </div>

      <div className={card}>
        <h3 className="font-semibold text-[16px] mb-[6px]">Research evidence</h3>
        <p className="text-[14px] leading-[20px] mb-[14px]">Frozen December 2026. The two expectations exercises and engineering tests are reported separately.</p>
        <dl className="grid grid-cols-1 min-[460px]:grid-cols-3 gap-[10px] mb-[14px]">
          {[
            ['135 / 135', 'Initial certain cases'],
            ['63 / 63', 'Supplemental certain cases'],
            ['434 / 434', 'Engineering tests'],
          ].map(([value, label]) => (
            <div key={label} className="bg-[#f4f5f8] rounded-[6px] p-[10px]">
              <dd className="font-semibold text-[24px] tracking-[-0.025em] tabular-nums leading-[29px]">{value}</dd>
              <dt className="text-[12px] leading-[17px] text-[#657288] mt-[2px]">{label}</dt>
            </div>
          ))}
        </dl>
        <p className="text-[14px] leading-[20px] mb-[12px]">Five qualified initial cases and three unclear supplemental cases are kept apart. AI-generated expectations were derived from written rules rather than the implementation; the supplemental answers arrived only after the implementation and runner were frozen. Engineering tests were written by the implementation's author.</p>
        <h4 className="font-semibold mb-[6px]">Comparison with released v1</h4>
        <p className="text-[14px] leading-[20px] mb-[10px]">Across 1,023 combinations in the reference policy, compared against the strongest v1 encoding used in the research:</p>
        <div className="h-[8px] flex rounded-[4px] overflow-hidden mb-[10px]" role="img" aria-label="883 same decisions, 118 incomplete reports blocked, 22 reports admitted after removal">
          <span style={{ flex: 883 }} className="bg-[#9ba4b2]" />
          <span style={{ flex: 118 }} className="bg-[#dfa65a]" />
          <span style={{ flex: 22 }} className="bg-[#58a991]" />
        </div>
        <div className="flex flex-col gap-[6px] text-[14px] leading-[19px]">
          <div className="flex gap-[8px] items-start"><span className="w-[10px] h-[10px] shrink-0 mt-[4px] rounded-[2px] bg-[#9ba4b2]"/><span className="flex-1">Same governance decision</span><strong className="tabular-nums">883</strong></div>
          <div className="flex gap-[8px] items-start"><span className="w-[10px] h-[10px] shrink-0 mt-[4px] rounded-[2px] bg-[#dfa65a]"/><span className="flex-1">Incomplete reports newly blocked</span><strong className="tabular-nums">118</strong></div>
          <div className="flex gap-[8px] items-start"><span className="w-[10px] h-[10px] shrink-0 mt-[4px] rounded-[2px] bg-[#58a991]"/><span className="flex-1">Reports admitted after order-independent removal</span><strong className="tabular-nums">22</strong></div>
        </div>
        <p className="text-[13px] leading-[19px] text-[#657288] mt-[12px]">This establishes additional expressiveness for the reference policy, not a universal comparison of all possible policies. v1 already expresses the tested prohibitions.</p>
      </div>

      <div>
        <h3 className="font-semibold text-[16px] mb-[8px]">Scope and limitations</h3>
        <p className="mb-[8px]">This is a research implementation of closed, structured objects with synthetic data. It does not assess the truth or meaning of free text, determine whether labels are accurate, or protect against a compromised evaluator, signing service or dishonest downstream system.</p>
        <p className="mb-[8px]">The independent expectations did not cover every integrity or concurrency scenario. The specific case of hiding a contribution to turn a blocked report into an allowed one, and the two-gate recovery scenario, rely on engineering tests.</p>
        <p>It is not a production-ready extension. History verification is currently unbounded, independent human review is outstanding, and integration into v1 has not occurred. Authorization, redemption and actual execution remain distinct, including when the outcome is unknown.</p>
      </div>
    </div>
  );
}
