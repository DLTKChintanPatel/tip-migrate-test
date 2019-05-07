// LINT_TAG F3A75BA36D307DFCBC6DDCBFFC5A98F18520F60259BD4F710E6F934730038A3F
'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class OperationCodeApprovalsController extends OperationCodeController {
    constructor(operationCodeApprovalsService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout, mdManufacturingPlanDomain, messageDialogBoxService ) {
        super('operationCodeApprovals', dataService, operationcodedomain, operationCodeApprovalsService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService, $timeout, $location);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.operationCodeApprovalsService = operationCodeApprovalsService;
        this.domain = operationcodedomain;
        this.qyeryButton = false;
        this.operationCodeListGridContainer = this.enums.OPERATION_CODE_LIST_GRID_CONTAINER;
        this.operationCodeListGenericName = this.enums.OPERATION_CODE_LIST_GENERIC_NAME;
        this.operationCodeListGridCanEdit = false;
        this.operationCodeListGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.vari = this.dataService.returnLanguage();
        let self1 = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });

        this.moduleInfo = {
            "planItem":     'OPERATION CODE',
            "planNumber":   this.domain.currentSelectedOperationRecord.planNumber,
            "planRevision": this.domain.currentSelectedOperationRecord.revision,
            "businessUnit": this.domain.currentSelectedOperationRecord.businessUnit,
            "url":          'app.operationcode.operationcodeapprovals',
            "parentUrl":    'app.operationcode',
            "listUrl":      'app.operationcode.operationcodelist'
        };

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

    clearData() {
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
}

export default OperationCodeApprovalsController;
