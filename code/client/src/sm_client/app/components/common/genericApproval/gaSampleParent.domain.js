// LINT_TAG 64412D96CDA779B70A8ADE06BBF067EEBEB7C3DBEDE2AD37D22004E00EF64753
class SampleDomain {
  /*Need ModuleType. eg: CA */
  SampleDomain() {
    this.userHasEditAccess = true;
  }
  setProcessEnabled(processEnabled) {
    this.processEnabled = processEnabled;
  }

  getGaData() {
    return this.gaData;
  }

  getGaPwadmin() {
    return this.gaPwadmin;
  }

  getGaType() {
    return this.gaData.gaTypes;
  }

  setGaRecord(gaRecord) {
    this.gaData.gaResults = gaRecord;
  }

  getGaRecord() {
    return this.gaData.gaResults;
  }

  setGaReturnState(gaReturnState) {
    console.log(`SETTING RETURN STATE: ${gaReturnState}`);
    this.gaReturnState = gaReturnState;
  }

  setSelectedViewOnlyStatus(isViewOnly) {
    this.gaData.isGaViewOnly = isViewOnly;
  }

  setReassignEnabled(reassignEnabled) {
    this.reassignEnabled = reassignEnabled;
  }

  setSelectedListRow(selectedListRow) {
    this.selectedListRow = selectedListRow;
  }
}