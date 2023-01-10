// LINT_TAG E43EC38051677A71AEBA625534CF1ACA600F77B0E42E9F6C0B303CE447937FF3
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CorrectiveActionDomain {
    constructor () {
        AP.set( this, {} );
        this.caData = {};
        this.caPwadmin = {};
        this.isStateFromCaUIConfig = false;
        this.selectedListRow = null;
        this.currentCaRecordIndex = 0;
        this.currentGridResults = [];
        this.gridList = [];
        this.caList = [];
        this.mapSource = [];
        this.memoMap = new Map();
        this.isCAFromAM = false;
        this.processEnabled = false;
        this.reassignEnabled = false;
        this.readyToUpdateHeader = false;
        this.lockedSn = 0;
        this.caReturnState = null;
        this.showDetailed = false;
        this.amIdentificationParams = {};
        this.allowPreviousModule = false;
        this.queryArg = {};
        this.allSelectedListRows = [];
        this.allAttachmentBarSettings = [];
        this.caProcessTypeList = [];
        this.caTypeToCaProcessReportList = [];
        this.defaultContacts = [];
    }

    clear () {
        AP.set( this, {} );
        //this.setCAList({});
        //this.setDomainData({});
        this.isStateFromCaUIConfig = false;
        this.caData = {};
        this.allAttachmentBarSettings = [];
        this.clearMemoText();
    }

    dumpToLog () {
        $log.info( 'apDomain ', AP.get( this ) );
    }

    setAmIdentificationParams( data ) {
        this.amIdentificationParams = data;
        this.allowPreviousModule = true;
    }

    clearPreviousStateData() {
        this.amIdentificationParams = {};
        this.allowPreviousModule = false;
    }

    // Object that holds current CA being edited/viewed as returned from the DB, plus any associated vars
    //  ie. caRecord, caTypeObject, various CALines, isCaEditing, isCaCreating, etc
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

    setGridResults(results) {
        this.gridList = results;
    }

    getGridResults() {
        return this.gridList;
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
        return this.processEnabled && !this.lockedByOther;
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

    static factory () {
        return new CorrectiveActionDomain();
    }
}

export default CorrectiveActionDomain;