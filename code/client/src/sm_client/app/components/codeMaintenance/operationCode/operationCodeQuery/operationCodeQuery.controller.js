// LINT_TAG AE35E594617161D3C93C98F7D6A9DAB3C250E7DFA40ADF09A68E488B91B690D6
'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../../grid/grid.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class OperationCodeQueryController extends OperationCodeController {
    constructor(operationCodeQueryService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout, datasegmentservice, mdManufacturingPlanDomain, messageDialogBoxService ) {
        super('operationCodeQuery', dataService, operationcodedomain, operationCodeQueryService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService, $timeout, $location);
        super.activate();
        this.operationCodeQueryService = operationCodeQueryService;
        this.dataSegmentService = datasegmentservice;
        this.domain = operationcodedomain;
        this.$stateParams = $stateParams;
        this.warningMessage = "";
        if (!this.$state.previousState.name.includes("app.operationcode")) {
            this.domain.clearDomain();
        }
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.initializeVariables();

        let self1 = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });

        if ($stateParams.operationCode) {
            this.operationCode = $stateParams.operationCode;
            if ($stateParams.planNumber) {
                this.planNumber = $stateParams.planNumber;
                this.planRevision = $stateParams.planRevision;
            }
            this.performQuery();
        }
    }

    initializeVariables() {
        this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        this.segmentTypeList = this.segmentTypeList.sort((a, b) => (a.name > b.name) ? 1 : -1);
        this.operationMethodList = {
            "":  this.vari[0].BLANK,
            "I": this.vari[0].IN_PROCESS_INSPECTION,
            "S": this.vari[0].SIMPLE_TEST_INSPECTION,
            "N": this.vari[0].NORMAL_MANUFACTURING,
        };
        this.reqSfeWitnessList = [
            { "value": '', "name": '' },
            { "value": 'N', "name": this.vari[0].NMP_NO_MESSAGE },
            { "value": 'M', "name": this.vari[0].WARNING_MESSAGE },
            { "value": 'P', "name": this.vari[0].PREVENT_MESSAGE }
        ];
        this.launchExternalType = "";
        this.activeRecords = true;
        this.appliesToIp = undefined;
        this.appliesToNc = undefined;
        this.appliesToRouting = undefined;
        this.appliesToSpc = undefined;
        this.appliesToTc = undefined;
        this.appliesToMfg = undefined;
        this.useAsDevhistRec = undefined;
        this.opControlFromHost = undefined;
        this.opControlInspection = undefined;
        this.opControlManufacturing = undefined;
        this.opControlOsp = undefined;
        this.reworkStep = undefined;
        this.customDataCaptureEnabled = undefined;
        this.operationCode = "";
        this.operationDesc = "";
        this.routeCode = "";
        this.useForFaiProcessing = undefined;
        this.segmentType = "";
        this.segmentName = "";
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = false;
        this.allowProcessPreReleaseTcm = undefined;
        this.allowGroupOpCompletion = undefined;
        this.reqSfeWitness = "";
        this.planNumber = undefined;
        this.commonOperation = undefined;
        this.cloneAssociatedSpecInst = undefined;
        this.approvalGroup = "";
        this.inspectApprovalGrp = "";
        this.alwProcOpenActionItem = "";
        this.usingChildren = false;
    }

    performQuery() {
        let params = {
            "operationCode":             this.operationCode ? this.operationCode.toUpperCase() : "",
            "operationDesc":             this.operationDesc,
            "rStatus":                   this.activeRecords == true ? 'A' : (this.activeRecords == false ? 'I' : this.activeRecords),
            "appliesToIp":               this.appliesToIp == true ? 'T' : (this.appliesToIp == false ? 'F' : this.appliesToIp),
            "appliesToRouting":          this.appliesToRouting == true ? 'T' : (this.appliesToRouting == false ? 'F' : this.appliesToRouting),
            "customDataCaptureEnabled":  this.customDataCaptureEnabled == true ? 'T' : (this.customDataCaptureEnabled == false ? 'F' : this.customDataCaptureEnabled),
            "segmentType":               this.segmentType ? this.segmentType.id : "",
            "segmentName":               this.segmentName,
            "appliesToNc":               this.appliesToNc == true ? 'T' : (this.appliesToNc == false ? 'F' : this.appliesToNc),
            "appliesToTc":               this.appliesToTc == true ? 'T' : (this.appliesToTc == false ? 'F' : this.appliesToTc),
            "appliesToMfg":              this.appliesToMfg == true ? 'T' : (this.appliesToMfg == false ? 'F' : this.appliesToMfg),
            "businessUnit":              this.userData.businessUnit,
            "useAsDevhistRec":           this.useAsDevhistRec == true ? 'T' : (this.useAsDevhistRec == false ? 'F' : this.useAsDevhistRec),
            "routeCode":                 this.routeCode,
            "launchExternalType":        this.launchExternalType,
            "opControlFromHost":         this.opControlFromHost == true ? 'T' : (this.opControlFromHost == false ? 'F' : this.opControlFromHost),
            "opControlInspection":       this.opControlInspection == true ? 'T' : (this.opControlInspection == false ? 'F' : this.opControlInspection),
            "opControlManufacturing":    this.opControlManufacturing == true ? 'T' : (this.opControlManufacturing == false ? 'F' : this.opControlManufacturing),
            "opControlOsp":              this.opControlOsp == true ? 'T' : (this.opControlOsp == false ? 'F' : this.opControlOsp),
            "reworkStep":                this.reworkStep == true ? 'T' : (this.reworkStep == false ? 'F' : this.reworkStep),
            "useForFaiProcessing":       this.useForFaiProcessing == true ? 'T' : (this.useForFaiProcessing == false ? 'F' : this.useForFaiProcessing),
            "reqSfeWitness":             this.reqSfeWitness,
            "planNumber":                this.planNumber,
            "planRevision":              this.planRevision,
            "commonOperation":           this.commonOperation === true ? 'T' : (this.commonOperation === false ? 'F' : this.commonOperation),
            "cloneAssociatedSpecInst":   this.cloneAssociatedSpecInst === true ? 'T' : (this.cloneAssociatedSpecInst === false ? 'F' : this.cloneAssociatedSpecInst),
            "allowProcessPreReleaseTcm": this.allowProcessPreReleaseTcm === true ? 'T' : (this.allowProcessPreReleaseTcm === false ? 'F' : this.allowProcessPreReleaseTcm),
            "allowGrpOpCompletion":      this.allowGroupOpCompletion === true ? 'T' : (this.allowGroupOpCompletion === false ? 'F' : this.allowGroupOpCompletion),
            "approvalGroup":             this.approvalGroup,
            "queryLbu":                  this.usingChildren,
            "inspectApprovalGrp":        this.inspectApprovalGrp,
            "alwProcOpenActionItem":     this.alwProcOpenActionItem
        };
        this.operationCodeQueryService.getOperationCodeQueryResult(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#operationCodeQueryWarningModal").modal("show");
            } else {
                if (data.operationCodeList) {
                    this.domain.operationCodeGridData = data.operationCodeList;
                } else {
                    this.domain.operationCodeGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.gridSettings = null;
                this.domain.currentSelectedOperationRecord = {};
                this.domain.showCurrentOperationSelected = false;
                if (this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
                    if (this.domain.operationCodeGridData.length == 1) {
                        this.domain.currentSelectedOperationRecord = this.domain.operationCodeGridData[0];
                        this.domain.currentRecordIndex = 0;
                        this.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedetails", {}, { "reload": true });
                    } else {
                        this.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist");
                    }
                } else if (this.$stateParams.operationCode && this.domain.operationCodeGridData.length > 0) {
                    this.domain.currentSelectedOperationRecord = this.domain.operationCodeGridData[0];
                    this.domain.currentRecordIndex = 0;
                    setTimeout(() => {
                        this.$state.go("app.operationcode.operationcodedetails");
                    }, 0);
                } else {
                    this.$state.go("app.operationcode.operationcodelist");
                }
            }
        });
    }

    clear() {
        this.initializeVariables();
    }

    operationMethodSet() {
        if (this.launchExternalType != 'N') {
            this.reqSfeWitness = "";
        }
    }
    openRouteCode() {
        angular.element("#routeCodeQuery").modal("show");
        openRouteCodeFindForm(this);
    }

    routeCodeFindFormGridClickOK(routeCodeSelectedRow) {
        this.routeCode = routeCodeSelectedRow.routeCode;
    }

    openOperationFindForm() {
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.disableAllAppliesToFields = "T";
        openOperationFindForm(this, findFormParams);
        setTimeout(() => {
            angular.element("#OperationFind").modal("show");
        }, 0);
    }

    selectOperationFind(selectRow) {
        angular.element("#OperationFind").modal("hide");
        if (selectRow && selectRow.length > 0) {
            this.operationCode = selectRow[0].operationCode;
        }
    }

    openApprovalGroupFindForm(field) {
        this.approvalGrpField = field;
        openPersonApprovalGroupModal(this, "APPROVAL_FIND_FORM", true);
    }

    approvalGroupClickOk(data) {
        this[this.approvalGrpField] = data.apprGrp;
    }
}

export default OperationCodeQueryController;
