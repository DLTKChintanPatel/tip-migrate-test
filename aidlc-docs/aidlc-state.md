---
project:
  name: "TipQA (TIP Technologies Quality Assurance)"
  type: "brownfield"
  workspace_root: "C:/TipGit4/TIP"
  organization: "TIP Technologies, Inc. (Deltek)"

current_stage: "requirements_analysis"
current_phase: "inception"

inception:
  workspace_detection: "complete"
  reverse_engineering: "complete"
  requirements_analysis: "in_progress"
  user_stories: "pending"
  workflow_planning: "pending"
  application_design: "pending"
  units_generation: "pending"

construction:
  units: []
  build_and_test: "pending"

workspace_summary:
  detected_type: "brownfield"
  server:
    language: "Java 16"
    build_tool: "Maven"
    framework: "Spring Framework 6.1.10 / Spring Security 6.3.1"
    orm: "Hibernate (HBM XML mappings)"
    modules:
      - "TipQADataModel"
      - "TipQAServices"
      - "TipQAWeb"
    testing: "JUnit 5, Mockito, AssertJ, TestContainers, H2"
  client:
    language: "JavaScript"
    build_tool: "Custom (dx.override.json)"
    location: "code/client/src/sm_client"
  tools:
    - "CleanDBTool"
    - "CryptoUtility"
    - "DbUpdater"
    - "SQLViewUtilty"
