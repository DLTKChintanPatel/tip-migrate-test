// LINT_TAG B2146602A8375EFBDE17E727AAA368BB59A8C07A2BD0BDD1CFEC59D572185B13
'use strict';
import $log from 'hlog';
import { openPartNumberFindForm } from '../common/partNumberFindForm/partNumberFindForm.controller';
import { openRouteCodeFindForm } from '../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openWorkOrderFindForm } from '../common/workOrderFindForm/workOrderFindForm.controller';
import ComponentController from '../components.controller';
import { openMassUpdateRoute } from './workInstructionModals/massUpdateRoute/massUpdateRoute.controller';
import { openMassUpdateWorkOrder } from './workInstructionModals/massUpdateWorkOrder/massUpdateWorkOrder.controller';
import GridController, { gridDoubleClick } from '../grid/grid.controller';
import { getGridInstance, initGridStateStoring } from '../grid/grid.controller';
import { openStepOrderFindForm } from "../common/stepOrderFindForm/stepOrderFindForm.controller";
import { downloadFileFromServer } from '../common/downloadFile/downloadFile.controller';
import lodash from 'lodash';
class WorkInstructionController extends ComponentController {
    constructor ( dataService, workinstructiondomain, workInstructionService, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService ) {
        super( 'workInstruction', dataService, $state, $q, $scope, workinstructiondomain );
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.domain = workinstructiondomain;
        this.workInstructionService = workInstructionService;
        this.timeout = $timeout;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.workOrderMRUValues = [];
        this.routeCodeMRUValues = [];
        this.partNumberMRUValues = [];
        this.planApprovalTypes = [];
        this.scope = $scope;
        this.travelerReportSelectedSteps = [];

        if (this.displayDetail == null) {
            this.displayDetail = false;
        }

        if ( !this.domain.workInstructions ) {
            this.domain.workInstructions = {};
            this.domain.workInstructions.header = {};
            this.clearSpecificInstructionDomain();
        }

        if (this.objectIsEmpty(this.domain.ipSetup) || !this.$state.previousState.name.includes('workinstruction')) {
            this.getIpSetup();
        }

        this.activate();

        var self = this;
        $scope.$on( 'OPERATION_CHANGED', function () {
            self.activate();
        } );
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        if (!$state.previousState.name.includes("app.workinstruction")) {
            this.getSfeSetup();
        }

        // set moduleSetup parameter
        this.workInstructionService.getCanUserModifyWorkOrder(this.userData.businessUnit, this.userData.loginId)
            .then(result => {
                //this.domain.screenIsViewOnly = !result;
                this.domain.moduleSetupCanEdit = result;
            });

        if (this.userData.menuAccessMap.SFEfrmSfeWorkInstructions822 && this.userData.menuAccessMap.SFEfrmSfeWorkInstructions822.accessType == 'E') {
            this.domain.screenIsViewOnly = false;
        } else {
            this.domain.screenIsViewOnly = true;
        }
        this.validateUnAuthorizedAccess("SFEfrmSfeWorkInstructions822");
    }

    activate () {
        this.workOrderMRUValues = this.dataService.getMRUList( 'workOrderMRU' );
        this.routeCodeMRUValues = this.dataService.getMRUList( 'routeCodeMRU' );
        this.partNumberMRUValues = this.dataService.getMRUList( 'partNumberMRU' );
        this.dataService.getPlanningApprovalTypeList({
            "businessUnit": this.userData.businessUnit,
            "active":       true
        })
            .then(data => {
                this.planApprovalTypes = data.data.approvalList
                    .map(approval => approval.planningApprovalType)
                    .sort();
            });
    }

    getSfeSetup() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        return this.dataService.getSFEPwAdmin(params)
            .then(result => result.data)
            .then(data => {
                this.domain.sfeSetup = data.sfePwAdmin;
                this.domain.alwEditRouteInspStepOnly = lodash.get(this.domain, "sfeSetup.alwEditRouteInspStepOnly", "F") == "T";
            });
    }

    allowApprovalTab() {
        if (this.$state.current.name.includes('app.workinstruction.workinstructionquery')) {
            return false;
        }
        if (this.domain.workInstructions.queryType == 'routing') {
            if (this.domain.workInstructions.selectedRouting && this.domain.workInstructions.selectedRouting.planNumber) {
                return true;
            } else {
                return false;
            }
        } else {
            if (this.domain.workInstructions.selectedWo && this.domain.workInstructions.selectedWo.planNumber) {
                return true;
            } else {
                return false;
            }
        }
    }

    setHeader () {
        // this.domain.workInstructions.header = {};
        switch ( this.domain.workInstructions.queryType ) {
            case "routing":
                if ( this.domain.workInstructions.selectedRouting ) {
                    this.domain.workInstructions.header.routeCode = angular.copy(this.domain.workInstructions.selectedRouting.routeCode);
                    this.domain.workInstructions.header.partRevision = angular.copy(this.domain.workInstructions.selectedRouting.partRevision);
                    this.domain.workInstructions.header.partNumber = angular.copy(this.domain.workInstructions.selectedRouting.partNumber);
                    this.domain.workInstructions.header.routingNumber = angular.copy(this.domain.workInstructions.selectedRouting.routeNumber);
                    this.domain.workInstructions.header.routingSequenceId = angular.copy(this.domain.workInstructions.selectedRouting.routingSequenceId);
                }
                break;
            case "workOrder":
                if ( this.domain.workInstructions.selectedWo ) {
                    this.domain.workInstructions.header.workOrder = angular.copy(this.domain.workInstructions.selectedWo.workOrder);
                    this.domain.workInstructions.header.partNumber = angular.copy(this.domain.workInstructions.selectedWo.partNumber);
                    this.domain.workInstructions.header.partRevision = angular.copy(this.domain.workInstructions.selectedWo.partRevision);
                    this.domain.workInstructions.header.planNumber = angular.copy(this.domain.workInstructions.selectedWo.planNumber);
                    this.domain.workInstructions.header.planRevision = angular.copy(this.domain.workInstructions.selectedWo.planRevision);
                    this.domain.workInstructions.header.approvalStatus = angular.copy(this.domain.workInstructions.selectedWo.planApprovalStatus);
                    this.domain.workInstructions.header.changeEventNum = angular.copy(this.domain.workInstructions.selectedWo.changeEventNum);
                    this.domain.planningApprovalType = this.domain.workInstructions.selectedWo.woPlanningApprovalType ? angular.copy(this.domain.workInstructions.selectedWo.woPlanningApprovalType) : angular.copy(this.domain.workInstructions.selectedWo.planningApprovalType);
                    this.domain.workInstructions.header.holdStepOrder = angular.copy(this.domain.workInstructions.selectedWo.holdStepOrder);
                    this.domain.workInstructions.header.holdStepOrderSub = angular.copy(this.domain.workInstructions.selectedWo.holdStepOrderSub);
                }
                break;
            default:
                $log.info( "We somehow have not picked a queryType.");
                break;
        }
    }

    navigateToListTab () {
        this.$state.go( 'app.workinstruction.workinstructionlist' );
    }

    navigateToOpStepTab () {
        // this.$state.go( 'app.workinstruction.workinstructionsteprelation');
        this.$state.go('app.workinstruction.workinstructionsteprelation', {}, { "reload": 'app.workinstruction.workinstructionsteprelation' });
    }

    navigateToSpecificInstructionTab () {
        if (this.$state.current.name.includes("app.workinstruction.workinstructionsteprelation")) {
            this.$state.go( 'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionslist' );
        } else if (this.$state.current.name.includes("app.workinstruction.workordersteprelation")) {
            this.$state.go('app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderstepspecificinstructionslist');
        } else if (this.$state.current.name.includes("app.workinstruction.workinstructionlist")) {
            if (this.domain.workInstructions.queryType == "routing") {
                this.$state.go( 'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionslist' );
            } else {
                this.$state.go('app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderstepspecificinstructionslist');
            }
        }
    }

    navigationToIpSpecificCriteriaTab() {
        if (this.$state.current.name.includes("app.workinstruction.workinstructionsteprelation")) {
            this.$state.go( 'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritlist' );
        } else if (this.$state.current.name.includes("app.workinstruction.workordersteprelation")) {
            this.$state.go('app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritlist');
        }
    }

    getRoutingStepRelation ( req ) {
        let deferred = this.$q.defer();
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         req.routeCode,
            // "routeRev":             req.routeRev,
            "routeNumber":       req.routeNumber,
            "routingSequenceId": req.routingSequenceId,
            "planNumber":        req.planNumber,
            "planRevision":      req.planRevision,
            "mrpRouteRev":       req.mrpRouteRev
        };
        this.dataService.getRoutingStepRelation( params )
            .then( data => {
                $log.info( 'routingStep: ', data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#generalWorkInstructionWarningModal' ).modal( 'show' );
                    deferred.reject(false);
                } else {
                    this.domain.workInstructions.opListGridData = data.data.operationSteps;
                    this.domain.workInstructions.header.routingNumber = data.data.gRouteCode ? data.data.gRouteCode.routeNumber : null;
                    // setTimeout(function(){$("#routingNumber").val(this.domain.workInstructions.header.routingNumber)},100);
                    // this.navigateToOpStepTab();
                    deferred.resolve(true);
                }
            } );
        return deferred.promise;
    }

    getWoStepRelation ( req ) {
        let deferred = this.$q.defer();
        let params = {
            "workOrder":    req.workOrder,
            // "routeRev":     req.routeRev,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getWoOpStepRel( params )
            .then( data => {
                $log.info( 'operationList: ', data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#generalWorkInstructionWarningModal' ).modal( 'show' );
                    deferred.reject(false);
                } else {
                    this.domain.workInstructions.opListGridData = data.data.woOpStepList;
                    this.scope.$broadcast('OP_STEP_LIST_CHANGED');
                    // this.navigateToOpStepTab();
                    deferred.resolve(true);
                }
            } );
        return deferred.promise;
    }

    clearSpecificInstructionDomain () {
        this.domain.workInstructions.recordEdited = false;
        this.domain.workInstructions.specificInstructionsIndex = 0;
        this.domain.workInstructions.specificInstructions = [];
        this.domain.workInstructions.specificInstructionsHeader = {};
        this.domain.workInstructions.specificInstructionsText = "";
        this.domain.workInstructions.specificInstructionsHeaderText = "";
    }

    getSpecificInstructionList (selectedOpStep, navigate) {
        if (this.objectIsEmpty(selectedOpStep)) {
            return;
        }
        this.clearSpecificInstructionDomain();
        let selectedRecord = this.domain.workInstructions.header;
        let params = {
            "businessUnit":     this.userData.businessUnit,
            "operationCode":    selectedOpStep.operationCode,
            "partNumber":       selectedRecord ? selectedRecord.partNumber : null,
            "partRevision":     selectedRecord ? selectedRecord.partRevision : null,
            "workOrder":        selectedRecord ? selectedRecord.workOrder : null,
            "stepOrder":        selectedOpStep.stepOrder,
            "stepOrderSub":     selectedOpStep.stepOrderSub,
            "routeCode":        selectedRecord.routeCode,
            "routeNumber":      selectedRecord.routingNumber,
            'planNumber':       selectedOpStep ? selectedOpStep.planNumber : null,
            'planRevision':     selectedOpStep ? selectedOpStep.planRevision : null,
            'manageByRoute':    this.domain.workInstructions.queryType == 'routing' ? true : false,
            'opcodeRevision':   selectedOpStep.opcodeRevision,
            'goperationHistPk': selectedOpStep.goperationHistPk

        };
        this.dataService.getWorkInstructionList( params )
            .then( data => {
                $log.info( 'workInstruction: ', data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#generalWorkInstructionWarningModal' ).modal( 'show' );
                } else {
                    this.domain.workInstructions.specificInstructionList = data.data.specInstructionList;
                    if (this.objectIsEmpty(this.domain.workInstructions.specificInstructionList)
                        || this.domain.workInstructions.specificInstructionList.length == 0) {
                        if (this.domain.workInstructions.queryType == 'routing') {
                            params.routeCode = null;
                            params.routeNumber = null;
                            this.dataService.getWorkInstructionList(params).then(result => result.data)
                                .then(data2 => {
                                    this.domain.workInstructions.specificInstructionList = data2.specInstructionList;
                                    this.scope.$broadcast('OP_STEP_CHANGED');
                                    if (this.$state.current.name.includes("speccrit")) {
                                        this.navigationToIpSpecificCriteriaTab();
                                    } else {
                                        this.navigateToSpecificInstructionTab();
                                    }
                                    // if (navigate) {
                                    // }
                                });
                        } else {
                            params.workOrder = selectedRecord ? selectedRecord.workOrder : null;
                            params.routeCode = selectedRecord.templateRouteCodeUsed;
                            params.routeNumber = selectedRecord.templateRouteNumberUsed;
                            this.dataService.getWorkInstructionList(params).then(result => result.data)
                                .then(data2 => {
                                    this.domain.workInstructions.specificInstructionList = data2.specInstructionList;
                                    this.scope.$broadcast('OP_STEP_CHANGED');
                                    if (this.$state.current.name.includes("speccrit")) {
                                        this.navigationToIpSpecificCriteriaTab();
                                    } else {
                                        this.navigateToSpecificInstructionTab();
                                    }
                                    // if (navigate) {
                                    // }
                                });
                        }
                    } else {
                        this.scope.$broadcast( 'OP_STEP_CHANGED' );
                        if (this.$state.current.name.includes("speccrit")) {
                            this.navigationToIpSpecificCriteriaTab();
                        } else {
                            this.navigateToSpecificInstructionTab();
                        }
                        // if (navigate) {
                        // }
                    }
                }
            } );
    }

    openWorkOrderFindForm () {
        if ( this.domain.workInstructions.queryType == 'workOrder' ) {
            angular.element( '#WorkOrderFind' ).modal( 'show' );
            openWorkOrderFindForm( this, null, null );
        }
    }

    openRouteCodeFindForm () {
        if ( this.domain.workInstructions.queryType == 'routing' ) {
            angular.element( "#routeCodeQuery" ).modal( "show" );
            openRouteCodeFindForm( this );
        }
    }

    openPartNumberFindForm (routeCode, pnData) {
        if ( this.domain.workInstructions.queryType == 'routing' ) {
            this.pnData = [];
            if (routeCode) {
                this.pnQueryRouteCode = routeCode;
                this.pnData = pnData;
            }
            openPartNumberFindForm( this, true );
        }
    }

    selectWorkOrderFind ( row ) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
        if ( row ) {
            this.domain.workInstructions.header.workOrder = row.workOrder;
        }
    }

    routeCodeFindFormGridClickOK ( row ) {
        angular.element( "#routeCodeQuery" ).modal( "hide" );
        if ( row ) {
            this.domain.workInstructions.selectedRouting.routeCode = row.routeCode;
            this.setHeader();
        }
    }

    partNumberFindFormGridClickOK ( rows ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if ( rows && rows.length > 0 ) {
            this.domain.workInstructions.selectedRouting.partNumber = rows[0].partNumber;
            this.domain.workInstructions.selectedRouting.partRevision = rows[0].partRevision;
            this.setHeader();
        }
    }

    clear ( type ) {
        this.queryData = [];
        this.dataObject = [];
        this.domain.workInstructions = {};
        this.domain.workInstructions.header = {};
        this.domain.workInstructions.queryType = type;
        this.scope.$broadcast( 'WORK_INSTRUCTIONS_CLEARED' );
    }

    refresh ( type ) {
        let header = {
            "routeCode":         angular.copy( this.domain.workInstructions.header.routeCode ),
            "workOrder":         angular.copy( this.domain.workInstructions.header.workOrder ),
            "partNumber":        angular.copy( this.domain.workInstructions.header.partNumber ),
            "partRevision":      angular.copy( this.domain.workInstructions.header.partRevision ),
            "routingSequenceId": angular.copy( this.domain.workInstructions.header.routingSequenceId ),
            "routeNumber":       angular.copy( this.domain.workInstructions.header.routingNumber )
        };
        this.queryData = [];
        this.dataObject = [];
        // this.domain.workInstructions = {};
        // this.domain.workInstructions.header = {};

        this.domain.workInstructions.queryType = type;
        this.domain.workInstructions.header = header;

        if ( type == "workOrder" ) {
            this.domain.workInstructions.header.manufacturingPlanRequired = this.domain.workInstructions.selectedWo.manufacturingPlanRequired;
            this.domain.workInstructions.header.planApprovalStatus = this.domain.workInstructions.selectedWo.planApprovalStatus;
            this.domain.workInstructions.header.changeEventNum = this.domain.workInstructions.selectedWo.changeEventNum;
            this.domain.workInstructions.selectedWo = this.domain.workInstructions.header;
        } else {
            this.domain.workInstructions.selectedRouting = this.domain.workInstructions.header;
            this.domain.workInstructions.selectedRouting.routingSequenceId = this.domain.workInstructions.header.routingSequenceId;
        }
        header.businessUnit = this.userData.businessUnit;
        if (type == "routing") {
            this.getRoutingStepRelation(this.domain.workInstructions.selectedRouting).then(() =>{
                this.navigateToSpecificInstructionTab();
            });
        } else {
            this.getWoStepRelation(this.domain.workInstructions.selectedWo).then(() =>{
                this.navigateToSpecificInstructionTab();
            });
        }

        // this.dataService.getSpecificInstructionQueryResult( header )
        //     .then( data => {
        //         $log.info( 'workInstruction: ', data );
        //         if ( data.data.message ) {
        //             this.warningMessage = data.data.message;
        //             angular.element( '#generalWorkInstructionWarningModal' ).modal( 'show' );
        //         } else {
        //             this.domain.workInstructions.specificInstructionList = data.data.specificInstructionList;
        //             this.navigateToOpStepTab();
        //             // this.scope.$broadcast('REFRESHED_SPECIFIC_INSTRUCTION_LIST');
        //             // this.navigateToSpecificInstructionTab();
        //         }
        //     } );
    }

    // Mass Update
    massUpdate() {
        if (this.domain.workInstructions.queryType == 'workOrder') {
            openMassUpdateWorkOrder(this, this.domain.workInstructions.specificInstructionsHeader);
        } else if (this.domain.workInstructions.queryType == 'routing') {
            openRouteCodeFindForm(this, true, true, 0);
            angular.element('#routeCodeQuery').modal('show');
        }
    }

    routeCodeFindFormGridMultipleClickOK(data) {
        angular.element('#routeCodeQuery').modal('hide');
        openMassUpdateRoute(this, this.domain.workInstructions.specificInstructionsHeader, data);
    }

    isBlankField(field) {
        return this.isNullOrEmpty(field) || field == undefined || field == 'N/A';
    }

    massUpdateAllowed() {
        let flag = false;
        if (this.$state.current.name.includes('app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions') || this.$state.current.name.includes('app.workinstruction.workordersteprelation.workorderstepspecificinstructions' )) {
            if (!this.objectIsEmpty(this.domain.workInstructions.specificInstructionsHeader) &&
                !this.domain.workInstructions.recordEdited &&
                this.domain.accessType == 'E'
            ) {
                if (this.domain.workInstructions.queryType == 'workOrder' &&
                    !this.isBlankField(this.domain.workInstructions.specificInstructionsHeader.workOrder)) {
                    flag = true;
                } else if (this.domain.workInstructions.queryType == 'routing' &&
                    !this.isBlankField(this.domain.workInstructions.specificInstructionsHeader.routeCode)) {
                    flag = true;
                }
            }
            if (!this.objectIsEmpty(this.domain.workInstructions.header)
                    && (this.domain.workInstructions.header.approvalStatus == 'NEW'
                    || this.domain.workInstructions.header.planNumber != 0)) {
                flag = false;
            }
            // Mass update during Change event
            if (this.domain.workInstructions.selectedWo &&
                this.domain.workInstructions.queryType == 'workOrder' &&
                this.domain.workInstructions.selectedWo.planNumber != 0 &&
                this.domain.workInstructions.selectedWo.planApprovalStatus == "NEW" &&
                this.domain.workInstructions.selectedWo.manufacturingPlanRequired == "T" &&
                this.domain.workInstructions.selectedWo.changeEventParentWorkOrder == null) {
                this.changeEventMassUpdateData = {
                    "workOrder":         this.domain.workInstructions.selectedWo.workOrder,
                    "planNumber":        this.domain.workInstructions.selectedWo.planNumber,
                    "planRevision":      this.domain.workInstructions.selectedWo.planRevision,
                    "woMaxStepOrder":    this.domain.woMaxStepOrder,
                    "woMaxStepOrderSub": this.domain.woMaxStepOrderSub
                };
            } else {
                this.changeEventMassUpdateData = null;
            }
            if (this.changeEventMassUpdateData) {
                flag = true;
            }
        }
        return flag;
    }

    setWorkOrderApprovalStatus(status) {
        this.domain.workInstructions.header.approvalStatus = status;
        // if (status === "NEW") {
        //     this.domain.planningApprovalType = "TEST";
        // }
        if (this.domain.workInstructions.workOrderList && this.domain.workInstructions.workOrderList.length > 0) {
            this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex].planApprovalStatus =  status;
            this.domain.workInstructions.selectedWo.planApprovalStatus =  status;
        }
    }

    getWorkOrderSpecificInstructionList(selectedRecord) {
        this.clearSpecificInstructionDomain();
        let params = {
            "businessUnit": this.userData.businessUnit,
            "planNumber":   selectedRecord ? selectedRecord.planNumber : null,
            "planRevision": selectedRecord ? selectedRecord.planRevision : null,
            "workOrder":    selectedRecord ? selectedRecord.workOrder : null,
        };
        this.dataService.getWorkinstructionListForWorkOrder( params )
            .then( data => {
                $log.info( 'workInstruction: ', data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#generalWorkInstructionWarningModal' ).modal( 'show' );
                } else {
                    this.domain.workInstructions.specificInstructionList = data.data.specInstructionList;
                }
            } );
    }

    toggleHeader() {
        this.displayDetail = !this.displayDetail;
    }

    changeEventEnabled() {
        let disabled = true;
        if (this.domain.workInstructions.queryType != 'routing' && (this.domain.workInstructions.selectedWo &&
            this.domain.workInstructions.selectedWo.manufacturingPlanRequired == "T" && this.domain.workInstructions.selectedWo.planApprovalStatus == "APPROVED")) {
            disabled = false;
        }
        return disabled;
    }

    changeEvent() {
        let warningMessage = this.vari[0].DO_YOU_WISH_TO_INIT_CHANGE_EVENT;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.initChangeEvent();
                }
            });
    }

    cancelChangeEventEnabled() {
        let disabled = true;
        if (this.domain.workInstructions.queryType != 'routing' && (this.domain.workInstructions.selectedWo &&
            this.domain.workInstructions.selectedWo.manufacturingPlanRequired == "T" && this.domain.workInstructions.selectedWo.planApprovalStatus == "NEW") && !this.hasChangeEventParent()) {
            disabled = false;
        }
        return disabled;
    }

    cancelChangeEvent () {
        let message = this.getVariMessage('DO_YOU_WISH_TO_CANCEL_CHANGE_EVENT');
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let params = {
                    "planItem":     "WORK ORDER",
                    "planNumber":   this.domain.workInstructions.selectedWo.planNumber,
                    "planRevision": this.domain.workInstructions.selectedWo.planRevision,
                    "itemValue":    this.domain.workInstructions.selectedWo.workOrder,
                    "businessUnit": this.userData.businessUnit
                };
                this.dataService.cancelChangeEvent(params).then(result => result.data).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let fields = [];
                        for (let field in data.workOrder) {
                            fields.push(field);
                        }
                        for (let field of fields) {
                            if (field != "holdStepOrder" && field != "holdStepOrderSub" && data.workOrder[field] === null) {
                                delete data.workOrder[field];
                            }
                        }
                        this.handleUpdatedWorkOrders(data.approvedWorkOrders);
                        angular.merge(this.domain.workInstructions.selectedWo, data.workOrder);
                        this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex] = this.domain.workInstructions.selectedWo;
                        this.getWoStepRelation(this.domain.workInstructions.selectedWo);
                        this.getWorkOrderSpecificInstructionList(this.domain.workInstructions.selectedWo);
                        this.setHeader();
                        this.domain.screenIsViewOnly = false;
                        this.$state.go(this.$state.current.name, {}, { "reload": this.$state.current.name });
                    }
                });
            }
        });
    }

    initChangeEvent() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "qryResult":    this.domain.workInstructions.selectedWo
        };
        this.dataService.workInstChangeEvent( params )
            .then( data => {
                data = data.data;
                $log.info( 'workInstruction: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( '#generalWorkInstructionWarningModal' ).modal( 'show' );
                } else {
                    this.domain.workInstructions.selectedWo = data.workOrder;
                    this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex] = this.domain.workInstructions.selectedWo;
                    this.getWoStepRelation(this.domain.workInstructions.selectedWo);
                    this.getWorkOrderSpecificInstructionList(this.domain.workInstructions.selectedWo);
                    this.setHeader();
                    this.domain.screenIsViewOnly = false;
                    if (this.$state.current.name.includes("workorderstepspecificinstructionsdata")) {
                        this.$state.go('app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderstepspecificinstructionslist');
                    } else {
                        this.$state.go(this.$state.current.name, {}, { "reload": this.$state.current.name });
                    }
                }
            } );
    }

    cancelEventEnabled() {
        let disabled = true;
        if (this.domain.workInstructions.queryType != 'routing' && (this.domain.workInstructions.selectedWo &&
            this.domain.workInstructions.selectedWo.manufacturingPlanRequired == "T" && this.domain.workInstructions.selectedWo.planApprovalStatus != "APPROVED")) {
            disabled = false;
        }
        return disabled;
    }

    cancelEvent() {
        let warningMessage = this.vari[0].DO_YOU_WISH_TO_CANCEL_CHANGE_EVENT;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.initCancelEvent();
                }
            });
    }

    initCancelEvent() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "qryResult":    this.domain.workInstructions.selectedWo
        };
        this.dataService.workInstCancelEvent( params )
            .then( data => {
                data = data.data;
                $log.info( 'workInstruction: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( '#generalWorkInstructionWarningModal' ).modal( 'show' );
                } else {
                    if (data.workOrder) {
                        this.domain.workInstructions.selectedWo = data.workOrder;
                        this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex] = this.domain.workInstructions.selectedWo;
                        this.getWoStepRelation(this.domain.workInstructions.selectedWo);
                        this.getWorkOrderSpecificInstructionList(this.domain.workInstructions.selectedWo);
                        this.setHeader();
                        this.$state.go(this.$state.current.name, {}, { "reload": this.$state.current.name });
                    }
                }
            } );
    }

    changeReportEnabled() {
        let disabled = true;
        if (this.domain.workInstructions.queryType != 'routing' && (this.domain.workInstructions.selectedWo &&
            this.domain.workInstructions.selectedWo.manufacturingPlanRequired == "T" && this.domain.workInstructions.selectedWo.changeEventNum > 0)) {
            disabled = false;
        }
        return disabled;
    }

    changeReport() {
        // this.changeEventReportNumList = [];
        // for (var i = 0;i <= this.domain.workInstructions.selectedWo.changeEventNum; i++) {
        //     this.changeEventReportNumList.push(i);
        // }
        // this.changeEventReportNum = angular.copy(this.domain.workInstructions.selectedWo.changeEventNum);

        this.opGridContainer = 'sfeOperationsGridContainer';
        this.sfeOperationsGenericName = this.enums.SFE_OPERATIONS_LIST_GENERIC_NAME;
        this.opGridData = [];
        this.travelerReportGridConfig = this.getTravelerReportGridConfig(this);
        this.getChangeInstReportData();
        angular.element( '#travelerReportModal' ).modal( 'show' );
    }

    getTravelerReportGridConfig(self) {
        let travelerReportGridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        travelerReportGridConfig.filterRow  = {
            "applyFilter": 'auto',
            "visible":     true
        };
        travelerReportGridConfig.columns =  [
            {
                "alignment":      'center',
                "dataField":      'operationStatus',
                "caption":        this.vari[0].OPERATION_STATUS,
                "allowFiltering": false,
                "cellTemplate":   function (container, options) {
                    if ((options.data.openNcCount == 0) && (options.data.closedNcCount > 0)) {
                        container.addClass('tip-purple-background');
                    } else if ((options.data.openNcCount + options.data.closedNcCount) > 0 ) {
                        container.addClass('tip-red-background');
                    } else if (options.data.operationStatus == "W" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        container.addClass('tip-light-blue-background');
                    } else if (options.data.operationStatus == "C" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        container.addClass('tip-green-background');
                    } else if (options.data.operationStatus == "S" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        container.addClass('tip-yellow-background');
                    } else if (options.data.operationStatus == "S" && (options.data.openFailchainNcCount > 0 )) {
                        container.addClass('tip-orange-background');
                    }

                    if (options.data.rstatus == "I") {
                        container.addClass('strike');
                    }
                    container[0].innerText = options.data.operationStatus ? options.data.operationStatus : "";
                },
            },
            {
                "alignment":      'center',
                "dataField":      'stepOrder',
                "dataType":       "number",
                "caption":        self.vari[0].STEP_ORDER,
                "allowFiltering": false,
                "cellTemplate":   function (container, options) {
                    if (options.data.rstatus == "I") {
                        container.addClass('strike');
                    }
                    container[0].innerText = options.data.stepOrder ? options.data.stepOrder : null;
                }
            },
            {
                "alignment":      'center',
                "dataField":      'stepOrderSub',
                "dataType":       "number",
                "caption":        self.vari[0].SUB_STEP_ORDER,
                "allowFiltering": false,
                "cellTemplate":   function (container, options) {
                    if (options.data.rstatus == "I") {
                        container.addClass('strike');
                    }
                    container[0].innerText = options.data.stepOrderSub ? options.data.stepOrderSub : null;
                }
            },
            {
                "alignment":      'center',
                "dataField":      'stepOrderDesc',
                "caption":        self.vari[0].STEP_ORDER_DESC,
                "allowFiltering": false,
                "cellTemplate":   function (container, options) {
                    if (options.data.rstatus == "I") {
                        container.addClass('strike');
                    }
                    container[0].innerText = options.data.stepOrderDesc ? options.data.stepOrderDesc : "";
                }
            },
            {
                "alignment":      'center',
                "dataField":      'operationCode',
                "caption":        self.vari[0].OPERATION_CODE,
                "allowFiltering": false,
                "cellTemplate":   function (container, options) {
                    if (options.data.rstatus == "I") {
                        container.addClass('strike');
                    }
                    container[0].innerText = options.data.operationCode ? options.data.operationCode : "";
                }
            },
            {
                "alignment":      'center',
                "dataField":      'altOperation',
                "caption":        self.vari[0].OPERATION_METHOD,
                "allowFiltering": false,
                "cellTemplate":   function (container, options) {
                    if (options.data.rstatus == "I") {
                        container.addClass('strike');
                    }
                    container[0].innerText = options.data.altOperation ? options.data.altOperation : "";
                }
            },
            {
                "alignment":      'center',
                "dataField":      'changeEventNum',
                "dataType":       "number",
                "caption":        this.vari[0].CHANGE_EVENT,
                "allowFiltering": true
            }
        ];
        travelerReportGridConfig.height = 400;
        //travelerReportGridConfig['width'] = 600;
        travelerReportGridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        travelerReportGridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.travelerReportSelectedSteps = e.selectedRowsData;
        };
        travelerReportGridConfig.selection = {
            "mode": 'multiple'
        };
        travelerReportGridConfig.stateStoring = initGridStateStoring(self, self.domain.opGridContainer, self.domain.sfeOperationsGenericName);

        return travelerReportGridConfig;
    }

    getChangeInstReportData() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "workOrder":    this.domain.workInstructions.selectedWo.workOrder
        };
        this.dataService.getWorkInstructionChangeEvents( params ).then( data => {
            data = data.data;
            $log.info( 'workInstruction: ', data );
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.opGridData = data.opSteps;
                // let dataGrid = getGridInstance(this.opGridContainer);
                // dataGrid.selectAll();
            }
        } );
    }

    processTravelerReport() {
        // if (!this.domain.travelerReportSelectedSteps || this.domain.travelerReportSelectedSteps.length <= 0) {
        //     let warningMessage = this.vari[0].PLEASE_SELECT_AT_LEAST_ONE_OPERATION_STEP;
        //     this.domain.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
        //         angular.element('#travelerReportModal').modal('hide');
        //     });
        //     return;
        // }
        let dataGrid = getGridInstance(this.opGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        if (rows && rows.length > 0) {
            downloadFileFromServer('POST', 'workInstructionChangeEventReport', this.prepParamsForReport());
        } else {
            this.messageDialogBoxService.show("MUST_SELECT_A_ROW", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return;
    }

    cancelTravelerReport() {
        angular.element('#travelerReportModal').modal('hide');
    }

    // constructDownloadForm () {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + "workInstructionChangeEventReport";
    //     var form = document.createElement( "form" );
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm( form );

    //     document.body.appendChild( form );

    //     return form;
    // }
    // addFieldsToDownloadForm ( form ) {
    //     let params = this.prepParamsForReport();

    //     Object.keys( params ).forEach( function ( key ) {
    //         var value = params[key];

    //         var hiddenField = document.createElement( "input" );
    //         hiddenField.setAttribute( "type", "hidden" );
    //         hiddenField.setAttribute( "name", key );
    //         hiddenField.setAttribute( "value", value );

    //         form.appendChild( hiddenField );
    //     } );
    // }

    prepParamsForReport () {
        let params = {};
        params.workOrder = this.domain.workInstructions.selectedWo.workOrder ? this.domain.workInstructions.selectedWo.workOrder : "";
        params.businessUnit = this.domain.workInstructions.selectedWo.businessUnit;
        params.partNumber = this.domain.workInstructions.selectedWo.partNumber ? this.domain.workInstructions.selectedWo.partNumber : "";
        params.schCompleteDate = this.domain.workInstructions.selectedWo.schCompleteDate ? this.domain.workInstructions.selectedWo.schCompleteDate : "";
        params.partRevision = this.domain.workInstructions.selectedWo.partRevision ? this.domain.workInstructions.selectedWo.partRevision : "";
        params.project = this.domain.workInstructions.selectedWo.project ? this.domain.workInstructions.selectedWo.project : "";
        params.jobdate = this.domain.workInstructions.selectedWo.jobdate ? this.domain.workInstructions.selectedWo.jobdate : "";
        params.workCenter = this.domain.workInstructions.selectedWo.workCenter ? this.domain.workInstructions.selectedWo.workCenter : "";
        params.serialNums = [];
        params.printOneReportForEachSerial = this.printOneReportForEachSerial ? this.printOneReportForEachSerial : false;
        params.woRoutingTemplate = this.domain.workInstructions.selectedWo.woRoutingTemplate ? this.domain.workInstructions.selectedWo.woRoutingTemplate : "";
        params.selectedWorkOrderSteps = this.getSelectedWorkOrderSteps();
        params.changeEventNum = this.domain.workInstructions.selectedWo.changeEventNum;
        params.allStepCount = this.opGridData.length;
        return params;
    }

    getSelectedWorkOrderSteps() {
        let dataGrid = getGridInstance(this.opGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        let workOrderStepsString = JSON.stringify(rows);
        return workOrderStepsString;
    }

    planApprovalTypeChanged() {
        this.approvalTypeChanged = true;
    }

    planApprovalTypeSave() {
        //auto saving aplan approval type
        if (this.approvalTypeChanged) {
            this.domain.workInstructions.selectedWo.planningApprovalType = angular.copy(this.domain.planningApprovalType);
            let params = {
                "businessUnit": this.userData.businessUnit,
                "qryResult":    this.domain.workInstructions.selectedWo
            };
            this.dataService.workOrderPlanApprovalUpdate( params )
                .then( data => {
                    data = data.data;
                    $log.info( 'workInstruction: ', data );
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        angular.element( '#generalWorkInstructionWarningModal' ).modal( 'show' );
                    } else {
                        this.approvalTypeChanged = false;
                    }
                } );
        }
    }

    getIpSetup() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getIpSetup( params )
            .then( data => {
                $log.info( 'Get Ip Setup: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.domain.ipSetup = data.data.ipSetup;
                }
            } );
    }

    hasChangeEventParent() {
        return this.domain.workInstructions &&
               this.domain.workInstructions.selectedWo &&
               !this.isNullOrEmpty(this.domain.workInstructions.selectedWo.changeEventParentWorkOrder);
    }

    setWorkOrderMaxStepAndSubStep(opStepsList) {
        this.domain.woMaxStepOrder = 0;
        this.domain.woMaxStepOrderSub = 0;
        if (opStepsList && opStepsList.length > 0) {
            let tmpOpStepsList = angular.copy(opStepsList);
            tmpOpStepsList.sort((a, b) => {
                if (a.stepOrder == b.stepOrder) {
                    return a.stepOrderSub > b.stepOrderSub ? -1 : 1;
                } else {
                    return a.stepOrder > b.stepOrder ? -1 : 1;
                }
            });
            let opStep = tmpOpStepsList.find(item => item.operationStatus != 'W' && item.operationStatus != 'A');
            if (opStep) {
                this.domain.woMaxStepOrder = opStep.stepOrder;
                this.domain.woMaxStepOrderSub = opStep.stepOrderSub;
            }
        }
    }

    updateHoldStep(stepOrder, stepOrderSub) {
        let params = {
            "workOrder":        this.getCurrentWorkOrderCode(),
            "businessUnit":     this.userData.businessUnit,
            "holdStepOrder":    stepOrder,
            "holdStepOrderSub": stepOrderSub
        };

        this.dataService.updateWorkOrderHoldStep(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.handleUpdatedWorkOrders(data.updatedWorkOrderList);
                    this.updateCurrentWorkOrderData(data.workOrder);
                }
            });
    }

    updateWorkOrderData(targetWorkOrderObj, sourceWorkOrderObj) {
        if (targetWorkOrderObj && sourceWorkOrderObj) {
            let keysToUpdate = [ "holdStepOrder", "holdStepOrderSub", "routeRev", "workOrderRevision", "whoModifiedRouting", "dateModifiedRouting", "planApprovalStatus", "changeEventParentWorkOrder", "changeEventNum" ];
            let nullAllowed = new Set([ "holdStepOrder", "holdStepOrderSub", "changeEventParentWorkOrder" ]);
            keysToUpdate
                .filter(key => sourceWorkOrderObj[key] != null || nullAllowed.has(key))
                .forEach(key => targetWorkOrderObj[key] = sourceWorkOrderObj[key]);
        }
    }

    handleUpdatedWorkOrders(updatedWorkOrderList) { // this function has also been passed to mass update directive
        if (updatedWorkOrderList) {
            updatedWorkOrderList.forEach(wo => {
                let woInList = this.domain.workInstructions.workOrderList.find(r => r.workOrder == wo.workOrder);
                this.updateWorkOrderData(woInList, wo);
            });
        }
    }

    updateCurrentWorkOrderData(workOrderObj) {
        let selectedWo = lodash.get(this, "domain.workInstructions.selectedWo", null);
        if (selectedWo) {
            this.updateWorkOrderData(selectedWo, workOrderObj);
            // TODO: set extra fields, broadcast,
            this.getWoStepRelation(selectedWo);
            this.getWorkOrderSpecificInstructionList(selectedWo);
            this.setHeader();
            this.scope.$broadcast("UPDATE_WORK_ORDER_SELECTION");
        }
    }

    getCurrentWorkOrderCode() {
        return lodash.get(this, "domain.workInstructions.selectedWo.workOrder", null);
    }

    getCurrentApprovalStatus() {
        return lodash.get(this, "domain.workInstructions.selectedWo.planApprovalStatus", null);
    }

    openStepOrderFindForm() {
        openStepOrderFindForm(this, this.getCurrentWorkOrderCode(), null, {}, { "multipleSelection": false, "fromWorkOrderHoldStep": true });
    }

    stepOrderFindFormGridClickOK(selectedRows) {
        let holdStep = selectedRows[0];
        if (holdStep &&
            (holdStep.stepOrder != this.domain.workInstructions.selectedWo.holdStepOrder ||
                holdStep.stepOrderSub != this.domain.workInstructions.selectedWo.holdStepOrderSub)) {
            this.updateHoldStep(holdStep.stepOrder, holdStep.stepOrderSub);
        }
    }

    isHoldStepEditable() {
        return (!this.domain.screenIsViewOnly) && this.getCurrentApprovalStatus() == "NEW" && !this.domain.recordEdited && !lodash.get(this, "domain.workInstructions.selectedWo.changeEventParentWorkOrder", null);
    }

    isOperationStepOnHold(operationStep) {
        let holdStepOrder = lodash.get(this, "domain.workInstructions.selectedWo.holdStepOrder", null);
        let holdStepOrderSub = lodash.get(this, "domain.workInstructions.selectedWo.holdStepOrderSub", null);
        return holdStepOrder != null &&
            holdStepOrderSub != null &&
            operationStep &&
            (operationStep.stepOrder < holdStepOrder ||
                (operationStep.stepOrder == holdStepOrder && operationStep.stepOrderSub < holdStepOrderSub)
            );
    }

    headerPartNumberChanged() {
        let params = {
            "partNumber":   this.domain.workInstructions.header.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.workInstructionService.getPartNumberList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.gItemMasterList && data.gItemMasterList.length > 0) {
                this.domain.workInstructions.header.partRevision = data.gItemMasterList[0].partRevision;
            }
        });
    }
}

export default WorkInstructionController;
