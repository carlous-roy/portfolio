// Experience, newest employer first. Each employer lists its roles newest
// first; `tone` picks the text token for a role title (tx, su or mu) and `dot`
// the bullet opacity. `client` names the company an employer contracted the
// work to, `unit` the part of the organisation the role sits in.

export const EMPLOYERS = [
  {
    employer: 'Maryland Department of Planning',
    unit: 'State Data & Analysis Center',
    note: 'Contract',
    period: 'Dec 2026 – Present',
    roles: [
      {
        title: 'Data Analyst (Planner II)',
        period: 'Dec 2026 – Present',
        tone: 'tx',
        dot: 0.3,
        bullets: [
          "Data analysis on Maryland's Census and population data, and making the center's data and dashboards easier to find and use",
        ],
      },
    ],
  },
  {
    employer: 'HCLTech',
    client: 'Teradyne',
    note: 'Contractor',
    period: 'Jan 2022 – Aug 2024',
    roles: [
      {
        title: 'Senior Software Engineer',
        period: 'Jan 2024 – Aug 2024',
        tone: 'tx',
        dot: 0.3,
        bullets: [
          'Ran the Power BI defect dashboards in client reviews, showing mean time to resolution and defect clusters by platform, module and instrument, to set code-review and staffing priorities with the client manager',
          'Wrote command-line Python that compares dotTrace profiler reports across nightly IG-XL builds to flag memory and execution-time regressions, and pulls call stacks out of Windows dump files with cdb.exe',
          'Triaged the defect backlog across the modules ported in the IG-XL .NET migration from C++ to C#/.NET, and profiled memory and runtime of the ported paths against the original build before release. Zero production stoppers on the releases I managed',
          "Sole escalation point for production-stopping driver issues raised by Teradyne's end customers on UltraFLEX and UltraFLEXplus testers, where a driver defect stops a fab's production line",
        ],
      },
      {
        title: 'Software Engineer',
        period: 'Aug 2022 – Dec 2023',
        tone: 'su',
        dot: 0.15,
        bullets: [
          'Resolved about 100 defects end to end in the analog instrument drivers, a C++ core with a C#/.NET layer over a COM boundary, tracing failures through automated acceptance-test logs and captured measurement data',
          'Wrote and repaired the unit and acceptance suites behind the drivers, and managed branches and merges in VersionVault (ClearCase) across the Analog, Core and Digital codebases on an Agile team spread across the US, Europe and Asia-Pacific',
          'Added IG-XL language nodes for analog instruments, extending automated test coverage to hardware that had needed manual configuration, and ported the C#/.NET tooling layer around the drivers off legacy C++ utilities',
        ],
      },
      {
        title: 'Graduate Engineer Trainee',
        period: 'Jan 2022 – Jul 2022',
        tone: 'mu',
        dot: 0.1,
        bullets: [
          "Built the team's first Power BI dashboard on a SQL Server mirror of Jira, tracking defect velocity and backlog age",
          "Triaged and reproduced about 50 defects reported by Teradyne's end customers on the DC30 and UVI80, writing VBT in IG-XL to recreate the failing voltage and relay sequences, and handed the logs to senior engineers",
        ],
      },
    ],
  },
]
