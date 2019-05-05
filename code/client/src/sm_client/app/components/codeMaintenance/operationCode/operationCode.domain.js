// LINT_TAG 597A7FA18C3B0BFF64779F7CEED401695194362D9D38F758382356072BEBCC79

import $log from 'hlog';

const OC = new WeakMap();

class OperationCodeDomain {
    constructor() {
        OC.set(this, {});
        this.operationCodeGridData = [];
        this.currentSelectedOperationRecord = {};
        this.currentRecordIndex = 0;
        this.currentOperationCodeGridResults = [];
        this.firstLoad = true;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.accessType = "";
        //DATA FOR GENERIC APPROVAL TAB
        this.caData = {};
        this.caPwadmin = {};
        this.isStateFromCaUIConfig = false;
        this.selectedListRow = null;
        this.currentCaRecordIndex = 0;
        this.currentGridResults = [];
        this.caList = [];
        this.isCAFromAM = false;
        this.processEnabled = false;
        this.reassignEnabled = false;
        this.readyToUpdateHeader = false;
        this.caReturnState = null;
        this.showDetailed = false;
        this.userHasEditAccess = true;
    }

    clearDomain() {
        this.operationCodeGridData = [];
        this.currentSelectedOperationRecord = {};
        this.currentRecordIndex = 0;
        this.currentOperationCodeGridResults = [];
        this.firstLoad = true;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        //DATA FOR GENERIC APPROVAL TAB
        this.caData = {};
        this.caPwadmin = {};
        this.isStateFromCaUIConfig = false;
        this.selectedListRow = null;
        this.currentCaRecordIndex = 0;
        this.currentGridResults = [];
        this.caList = [];
        this.isCAFromAM = false;
        this.processEnabled = false;
        this.reassignEnabled = false;
        this.readyToUpdateHeader = false;
        this.caReturnState = null;
        this.showDetailed = false;
        this.userHasEditAccess = true;
    }

    dumpToLog() {
        $log.info('operationCodeDomain', OC.get(this));
    }

    // FUNCTIONS FOR GENERIC APPROVAL TAB
    setCaData ( result ) {
        this.caData = result;
    }

    getCaData () {
        return this.caData;
    }

    setCaRecord ( caRecord ) {
        this.caData.caResults = caRecord;
    }

    getCaRecord () {
        return this.caData.caResults;
    }

    // Object that holds the current selected grid row data
    getSelectedListRow () {
        return this.selectedListRow;
    }

    setSelectedListRow ( selectedListRow ) {
        this.selectedListRow = selectedListRow;
    }

    // Object that holds the current list grid data
    setCurrentGridResults ( results ) {
        this.currentGridResults = results;
    }

    getCurrentGridResults () {
        return this.currentGridResults;
    }

    // users PwAdmin security priv information
    setCaPwadmin ( caPwadmin ) {
        this.caPwadmin = caPwadmin;
    }

    getCaPwadmin () {
        return this.caPwadmin;
    }

    // accessors to CaType object
    setCaType ( caType ) {
        this.caData.caTypes = caType;
    }

    getCaType () {
        return this.caData.caTypes;
    }

    setIsCaCreating ( value ) {
        this.caData.isCaCreating = value;
    }

    getIsCaCreating () {
        return ( this.caData.isCaCreating ? this.caData.isCaCreating : false );
    }

    setIsCaUpdating ( value ) {
        this.caData.isCaUpdating = value;
    }

    getIsCaUpdating () {
        return ( this.caData.isCaUpdating ? this.caData.isCaUpdating : false );
    }

    setIsStateFromCaUIConfig ( value ) {
        this.isStateFromNcUIConfig = value;
    }

    getIsStateFromCaUIConfig () {
        return this.isStateFromNcUIConfig;
    }

    getMemoText ( keyString ) {
        if ( this.memoMap.has( keyString ) ) {
            return this.memoMap.get( keyString );
        } else {
            return null;
        }
    }

    setMemoText ( keyString, keyValue ) {
        this.memoMap.set( keyString, keyValue );
    }

    clearMemoText () {
        this.memoMap.clear();
    }

    setSelectedViewOnlyStatus ( isViewOnly ) {
        this.caData.isCaViewOnly = isViewOnly;
    }

    getProcessEnabled () {
        return this.processEnabled;
    }

    setProcessEnabled ( processEnabled ) {
        this.processEnabled = processEnabled;
    }

    getReassignEnabled () {
        return this.reassignEnabled;
    }

    setReassignEnabled ( reassignEnabled ) {
        this.reassignEnabled = reassignEnabled;
    }

    getCaReturnState() {
        return this.caReturnState;
    }

    setCaReturnState(caReturnState) {
        console.log(`SETTING RETURN STATE: ${caReturnState}`);
        this.caReturnState = caReturnState;
    }
    //

    static factory () {
        return new OperationCodeDomain();
    }
}

export default OperationCodeDomain;
