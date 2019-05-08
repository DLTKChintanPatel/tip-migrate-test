// LINT_TAG CAA85B410930B5E728ACB75F919478664E8C2810E56CDB24664FA4E4853CB48F
'use strict';
import $log from 'hlog';
import RoutingController from '../mdManufacturingPlanRouting.controller';

class RoutingApprovalsController extends RoutingController {
    constructor(dataService, $state, mdManufacturingPlanDomain, routingApprovalsService, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super('routingApprovals', dataService, mdManufacturingPlanDomain, routingApprovalsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        super.activate();
        this.domain = mdManufacturingPlanDomain;
        this.qyeryButton = false;
        this.routingApprovalsGridContainer = this.enums.OPERATION_CODE_LIST_GRID_CONTAINER;
        this.routingApprovalsGenericName = this.enums.OPERATION_CODE_LIST_GENERIC_NAME;
        this.routingApprovalsGridCanEdit = false;
        this.routingApprovalsGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.vari = this.dataService.returnLanguage();
        let self1 = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });

        this.dataService = dataService;

        this.moduleInfo = {
            "planItem":     'ROUTING',
            "planNumber":   this.domain.currentSelectedRecord.planNumber,
            "planRevision": this.domain.currentSelectedRecord.revision,
            "businessUnit": this.dataService.getUser().getUserData().businessUnit,
            "url":          'app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingapprovals',
            "parentUrl":    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting',
            "listUrl":      'app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingroute'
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

export default RoutingApprovalsController;
