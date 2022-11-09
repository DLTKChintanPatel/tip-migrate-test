// LINT_TAG DABD5A7B2EF3AE95814E48277B7D4A9D793D269FC3B0BABC1EFB14F789E7D49A
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import {
    openSpecificInstructionsForm
} from "../specificInstruction/specificInstructionQuery/specificInstructionQuery.controller";
import { initGridStateStoring, getGridInstance, getToolBarConfig } from '../../grid/grid.controller';

class OperationCodeController extends ComponentController {
    constructor(name, dataService, operationcodedomain, operationcodeservice, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = operationcodedomain;
        this.opCodeScope = $scope;
        this.Scope = $scope.vm;
        this.mdManufacturingPlanDomain = mdManufacturingPlanDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        // if(!this.userData.menuAccessMap.SFEfrmGOperation828){
        //     this.warningMessage = "You are not authorized to access operation Codes";
        //     this.$state.go('error', {data: this.warningMessage });
        // } else if(this.userData.menuAccessMap.SFEfrmGOperation828.accessType == "E"){
        //     this.screenViewOnly = false;
        // } else if (this.userData.menuAccessMap.SFEfrmGOperation828.accessType =="V"){
        //     this.screenViewOnly = true;
        // }
        this.vari = this.dataService.returnLanguage();
        // if (!this.vari) {
        //     this.initLanguage($timeout);
        // }

        if (this.displayDetail == null) {
            this.displayDetail = true;
        }

        this.nmpOptions = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];

        let self = this;

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        let mdMenuAccess = this.userData &&  this.userData.menuAccessMap.MDfrmOperation953
            ? this.userData.menuAccessMap.MDfrmOperation953.accessType : "N";

        let sfeMenuAccess = this.userData && this.userData.menuAccessMap.SFEfrmGOperation828
            ? this.userData.menuAccessMap.SFEfrmGOperation828.accessType : "N";

        //As operation code menu item can be accessed from both sfe and md
        //that's why if both the access is restricted, then redirect to the error state
        if (mdMenuAccess == "N" && sfeMenuAccess == "N") {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go( 'error', { "data": this.warningMessage } );
        }

        if (this.isNullOrEmpty(this.domain.accessType)) {
            if (this.userData.moduleId == "SFE") {
                this.domain.accessType = sfeMenuAccess;
            } else if (this.userData.moduleId == "TIPQA") {
                this.domain.accessType = mdMenuAccess;
            }
        }

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        this.operationCodeService = operationcodeservice;
        this.isFromMfgPlan = this.$state.current.name
            .includes('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode');

        this.approvalStateUrl = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodeapprovals";
        if (!this.isFromMfgPlan) {
            this.approvalStateUrl = "app.operationcode.operationcodeapprovals";
            this.mdManufacturingPlanDomain = {};
        } else {
            this.displayDetail = false;
            this.domain.accessType = this.userData.menuAccessMap.SFEfrmManufacturingPlan822 ? this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType : "N";
        }
        this.initializeStateVariables();
        this.operationCodeAuditTrailListGridContainer = this.enums.OPERATION_CODE_AUDIT_TRAIL_CONTAINER;
        this.operationCodeAuditTrailListGenericName = this.enums.OPERATION_CODE_AUDIT_TRAIL_GENERIC_NAME;

        if (!(this.$state.previousState == 'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode'
            || this.$state.previousState == 'app.operationcode')) {
            this.getSfeSetup();
        }
    }

    getSfeSetup() {
        return this.getSfePwadmin(this.messageDialogBoxService)
            .then(data => {
                if (this.isNullOrEmptyString(data.message)) {
                    this.domain.sfeSetup = data.sfePwAdmin;
                    this.domain.alwEditRouteInspStepOnly = lodash.get(this.domain, "sfeSetup.alwEditRouteInspStepOnly", "F") == "T";
                }
            });
    }

    hideManufactureElements() {
        return this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode") ? false : true;
    }

    disabledRefreshBtn() {
        return this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist") ? false : true;
    }

    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        var str = "" + (date.getMonth() + 1);
        var pad = "00";
        var month = pad.substring(0, pad.length - str.length) + str;
        str = "" + date.getDate();
        var day = pad.substring(0, pad.length - str.length) + str;
        pad = "0000";
        str = "" + date.getFullYear();
        var year = pad.substring(0, pad.length - str.length) + str;
        let frmtDate = (month + '/' + day + '/' + year);
        return frmtDate;
    }

    setRecord(record, scope) {
        this.domain.currentSelectedOperationRecord = record;
        this.domain.commonOperationCheckbox = this.domain.currentSelectedOperationRecord.commonOperation == 'T';
        this.opCodeScope.$broadcast('OPERATION_RECORD_CHANGED');
    }

    // Navigation
    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex], this.Scope);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex], this.Scope);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex], this.Scope);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.currentOperationCodeGridResults.length - 1;
        this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex], this.Scope);
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 1 && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.saveDataDisable && this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentOperationCodeGridResults.length - 1;
    }
    // save data
    saveData() {
        this.opCodeScope.$broadcast('SAVE_DATA');
    }

    cancelData() {
        this.opCodeScope.$broadcast('CANCEL_DATA');
    }

    createNewOperationCode() {
        this.domain.isNewOperationCodeMode = true;
        this.opCodeScope.$broadcast('CREATE_OPERATION_CODE');
        if (this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
            this.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedetails");
        } else {
            this.$state.go("app.operationcode.operationcodedetails");
        }
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element("#operationCodeDeleteWarningModel").modal("show");
    }

    reactiveOperationCode() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].OPERATION_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.domain.currentSelectedOperationRecord.rstatus = "A";
                    this.deleteOrReactivateOperationCode();
                }
            });
    }

    openCopyOperationModal() {
        if (this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.operationCode) {
            this.newOperationCode = "";
            this.newOperationCodeDesc = "";
            if (!this.objectIsEmpty(this.mdManufacturingPlanDomain)
            && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
                this.newPlanNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
                this.newPlanRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision;
                this.newPlanApprovalStatus = "NEW";
            }
            angular.element("#copyOperationCodeModal").modal("show");
        }
    }

    copyOperation() {
        if ((this.domain.currentSelectedOperationRecord.operationCode != this.newOperationCode) && (this.newOperationCode != "")) {
            let params = {
                "businessUnit":          this.domain.currentSelectedOperationRecord.businessUnit,
                "oldOperationCode":      this.domain.currentSelectedOperationRecord.operationCode,
                "newOperationCode":      this.newOperationCode ? this.newOperationCode.toUpperCase() : "",
                "newOperationCodeDesc":  this.newOperationCodeDesc,
                "newPlanNumber":         this.newPlanNumber,
                "newPlanRevision":       this.newPlanRevision,
                "newPlanApprovalStatus": this.newPlanApprovalStatus,
                "oldPlanNumber":         this.domain.currentSelectedOperationRecord.planNumber,
                "oldPlanRevision":       this.domain.currentSelectedOperationRecord.planRevision
            };
            this.dataService.copyOperationCode(params).then(data =>{
                if (data.data.message == "DUPLICATE_OPERATION_CODE") {
                    this.warningMessage = this.vari[0].DUPLICATE_OPERATION_CODE;
                    angular.element("#copyOperationCodeModal").modal("hide");
                    angular.element("#operationCodeWarningModal").modal("show");
                } else if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#copyOperationCodeModal").modal("hide");
                    angular.element("#operationCodeWarningModal").modal("show");
                } else {
                    if (data.data.operationRecord) {
                        this.domain.operationCodeGridData.push(data.data.operationRecord);
                        this.domain.currentRecordIndex = this.domain.operationCodeGridData.indexOf(data.data.operationRecord);
                        // this.domain.currentOperationCodeGridResults.push(data.data.operationRecord)
                        this.domain.currentSelectedOperationRecord = data.data.operationRecord;
                        this.opCodeScope.$broadcast('OPERATION_RECORD_CHANGED');
                    }
                }
            });
        } else {
            if (this.domain.currentSelectedOperationRecord.operationCode == this.newOperationCode) {
                this.warningMessage = this.vari[0].DUPLICATE_OPERATION_CODE;
                angular.element("#copyOperationCodeModal").modal("hide");
                angular.element("#operationCodeWarningModal").modal("show");
            } else if (!this.newOperationCode || this.newOperationCode == "") {
                this.warningMessage = this.vari[0].ENTER_OPERATION_CODE;
                angular.element("#copyOperationCodeModal").modal("hide");
                angular.element("#operationCodeWarningModal").modal("show");
            }
        }
    }

    warningModalClickOk() {
        if (this.warningMessage == this.vari[0].DUPLICATE_OPERATION_CODE || this.warningMessage == this.vari[0].ENTER_OPERATION_CODE) {
            angular.element("#operationCodeWarningModal").modal("hide");
            angular.element("#copyOperationCodeModal").modal("show");
        }
    }

    openSpecificInstructions() {
        let state = null;
        if (this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
            state = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionquery";
        } else {
            state = "app.codemaintenance.specificinstruction.specificinstructionquery";
        }
        this.$state.go(  state,
            { "operationCode": (this.domain.currentSelectedOperationRecord ? this.domain.currentSelectedOperationRecord.operationCode : null) });
    }

    initializeStateVariables() {
        if (this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
            this.queryState = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodequery";
            this.listState = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist";
            this.codeDetailsState = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedetails";
            this.dataCaptureState = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedatacapture";
            this.skillLevelRelationState = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodeskilllevelrelation";
            this.defectCodeRelationState = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedefectcoderelation";
        } else {
            this.queryState = "app.operationcode.operationcodequery";
            this.listState = "app.operationcode.operationcodelist";
            this.codeDetailsState = "app.operationcode.operationcodedetails";
            this.dataCaptureState = "app.operationcode.operationcustomdatacapture";
            this.skillLevelRelationState = "app.operationcode.operationcodeskilllevelrelation";
            this.defectCodeRelationState = "app.operationcode.operationcodedefectrelation";
        }
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    addPlanToOperationCode() {
        this.showWarningMessage('WOULD_YOU_LIKE_TO_COPY_OPETATION_CODE_FOR_USE_IN_THE_MANUFACTURING_PLAN', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let params = {
                    "operation": {
                        ...this.domain.currentSelectedOperationRecord,
                        "planNumber":         this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber,
                        "planRevision":       this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision,
                        "planApprovalStatus": this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus,
                        "commonOperation":    this.domain.currentSelectedOperationRecord.commonOperation
                    },
                    "businessUnit": this.mdManufacturingPlanDomain.currentSelectedRecord.businessUnit
                };
                this.operationCodeService.addOperationCodeToPlan(params).then(data => {
                    if (data.message ) {
                        this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let currentOperationCode = this.domain.currentSelectedOperationRecord;
                        let index = this.domain.operationCodeGridData.indexOf(currentOperationCode);
                        if (index != -1) {
                            this.domain.operationCodeGridData[index] = data.operation;
                            this.domain.currentSelectedOperationRecord = this.domain.operationCodeGridData[index];
                            this.opCodeScope.$broadcast('PLAN_ADDED_TO_OPERATION_CODE');
                        }
                    }
                });
            }
        });
    }

    disableAddToPlan() {
        return angular.equals(this.domain.currentSelectedOperationRecord, {})
        || this.domain.currentSelectedOperationRecord == null
        || this.objectIsEmpty(this.mdManufacturingPlanDomain)
        || this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
        ||  this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus != "NEW"
        || this.domain.currentSelectedOperationRecord.planNumber != 0
        || this.domain.currentSelectedOperationRecord.commonOperation == "T"
        || (this.isFromMfgPlan && !this.mdManufacturingPlanDomain.ifMfgPlanLatest())
        || (this.isFromMfgPlan && (!this.userData.menuAccessMap.SFEfrmManufacturingPlan822 || this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E'))
        ;
    }

    disabledCopyOperation() {
        return this.domain.accessType != 'E'
        || angular.equals(this.domain.currentSelectedOperationRecord, {})
        || this.domain.currentSelectedOperationRecord == null
        || !this.domain.currentSelectedOperationRecord.operationCode
        || this.domain.currentSelectedOperationRecord.rstatus == 'I'
        || (this.objectIsEmpty(this.mdManufacturingPlanDomain) ? false : this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus != "NEW")
        || (this.isFromMfgPlan && !this.mdManufacturingPlanDomain.ifMfgPlanLatest())
        || (this.isFromMfgPlan && (!this.userData.menuAccessMap.SFEfrmManufacturingPlan822 || this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E'))
        ;
    }

    refreshList() {
        this.opCodeScope.$broadcast('REFRESH_OPERATION_CODE_LIST');
    }

    toggleShowCurrentOperation() {
        this.domain.showCurrentOperationSelected = !this.domain.showCurrentOperationSelected;
        this.opCodeScope.$broadcast('CHANGE_CURRENT_PLAN');
    }

    toggleHeader() {
        this.displayDetail = !this.displayDetail;
    }

    viewOnlyCheckForMfgPlan() {
        return this.isFromMfgPlan
        && !this.objectIsEmpty(this.mdManufacturingPlanDomain)
        && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
        && (this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus != "NEW"
        || this.mdManufacturingPlanDomain.currentSelectedRecord.rStatus == 'I');
    }

    openAuditTrailModal () {
        angular.element( "#operationCodeAuditTrailWarningModal" ).modal( "show" );
        let params = {
            "businessUnit":  this.domain.currentSelectedOperationRecord.businessUnit,
            "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
            "planNumber":    lodash.get(this.mdManufacturingPlanDomain, 'currentSelectedRecord.planNumber', 0),
            "planRevision":  lodash.get(this.mdManufacturingPlanDomain, 'currentSelectedRecord.planRevision', 0)
        };
        this.operationCodeService.getOperationCodeAuditTrail( params ).then( data =>{
            if ( data.message ) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.operationCodeAuditTrailListGridConfig = this.listAuditTrailGetGridConfig( this );
                if ( data.gOperationHistList ) {
                    this.operationCodeAuditTrailListGridData = data.gOperationHistList;
                } else {
                    this.operationCodeAuditTrailListGridData = [];
                }

                let dataGrid = getGridInstance(this.operationCodeAuditTrailListGridContainer);
                dataGrid.refresh();
                dataGrid.repaint();
            }
        } );
    }

    listAuditTrailGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.operationCodeService.getAuditTrailListGridColumns( this.vari[0] );
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        gridConfig.stateStoring = initGridStateStoring( self, self.operationCodeAuditTrailListGridContainer, self.operationCodeAuditTrailListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.operationCodeAuditTrailListGridContainer, self.operationCodeAuditTrailListGenericName, self.operationCodeAuditTrailListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    disableAuditTrail() {
        return this.objectIsEmpty(this.domain.currentSelectedOperationRecord);
    }

    deleteOperationCode() {
        this.domain.currentSelectedOperationRecord.rstatus = "I";
        this.deleteOrReactivateOperationCode();
    }

    deleteOrReactivateOperationCode() {
        this.prepareOperationCodeBeforeSaving();
        let params = {
            "isOperationCodeDetailUpdated":   true,
            "isOpCodeToSkillLevelRelUpdated": false,
            "isOpCodeToDefectCodeRelUpdated": false,
            "operationRecord":                this.domain.currentSelectedOperationRecord,
            "opeartionCodeToSkillLevelList":  [],
            "operationCodeToDefectCodeList":  []
        };
        this.dataService.saveOrUpdateOperationCodeData( params ).then( data =>{
            if ( data.data.message == "DUPLICATE_OPERATION_CODE" ) {
                this.warningMessage = this.vari[0][data.data.message];
                angular.element( "#operationCodeWarningModal" ).modal( "show" );
            } else if ( data.data.message == "HAS_ACTIVE_ROUTE_CODE_WITH_OPERATION_WARNING" ) {
                this.warningMessage = this.getVariMessage(data.data.message);
                this.warningMessage = this.warningMessage.replace("%1%",  data.data.concatenatedRouteCode );
                angular.element( "#operationCodeWarningModal" ).modal( "show" );
            } else {
                if ( this.domain.operationCodeGridData && this.domain.operationCodeGridData.length > 0 ) {
                    let rowIndex = this.domain.operationCodeGridData.findIndex(row =>
                        this.domain.currentSelectedOperationRecord.goperationPk == row.goperationPk);
                    if ( rowIndex > -1 ) {
                        this.domain.operationCodeGridData.splice( rowIndex, 1 );
                    }
                }
                if ( this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 0 ) {
                    let rowIndex = this.domain.currentOperationCodeGridResults.findIndex(row =>
                        this.domain.currentSelectedOperationRecord.goperationPk == row.goperationPk);
                    if ( rowIndex > -1 ) {
                        this.domain.currentOperationCodeGridResults.splice( rowIndex, 1 );
                    }
                }
                this.domain.currentSelectedOperationRecord = {};
                if (this.domain.currentOperationCodeGridResults.length > 0) {
                    this.domain.currentRecordIndex = this.domain.currentRecordIndex > 0 ? this.domain.currentRecordIndex - 1 : 0;
                    this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex], this.Scope);
                }
                if (this.domain.currentOperationCodeGridResults.length == 0) {
                    this.domain.clearDomain();
                    if (this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
                        this.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodequery");
                    } else {
                        this.$state.go( "app.operationcode.operationcodequery" );
                    }
                } else {
                    if (this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
                        this.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist");
                    } else {
                        this.$state.go( "app.operationcode.operationcodelist" );
                    }
                }
            }
        } );
    }

    prepareOperationCodeBeforeSaving () {
        let fieldsToConvert = [ 'allowEditPieceLevelData' ];

        fieldsToConvert.forEach(field => {
            if (typeof this.domain.currentSelectedOperationRecord[field] === 'boolean') {
                this.domain.currentSelectedOperationRecord[field] = this.domain.currentSelectedOperationRecord[field] ? "T" : "F";
            }
        });
    }
}

export default OperationCodeController;
