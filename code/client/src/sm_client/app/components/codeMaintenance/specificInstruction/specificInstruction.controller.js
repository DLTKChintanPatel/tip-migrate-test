// LINT_TAG DCA064A18C0871B8C8DFDA45D99A8F4FB0CF335DE1AF226BB91476146E4FE582
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openRouteCodeFindForm } from '../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { hideFirstPane, showFirstPane } from '../../splitter/splitter';
import GridController, { getGridInstance } from '../../grid/grid.controller';
import lodash from 'lodash';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class SpecificInstructionController extends ComponentController {
    constructor(name, dataService, specificInstructionDomain, specificInstructionService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, specificInstructionDomain);
        this.state = $state;
        this.mdManufacturingPlanDomain = mdManufacturingPlanDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.specificInstructionScope = $scope;
        this.domain = specificInstructionDomain;
        this.specificInstructionService = specificInstructionService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.$scope = $scope;
        this.domain.allAttachmentBarSettings = [];
        if (this.displayDetail == null) {
            this.displayDetail = true;
        }
        if (!this.userData.menuAccessMap.SNfrmSnSpecInstruct218 && !this.userData.menuAccessMap.SFEfrmSnSpecInstruct828) {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_SPECIFIC_INSTRUCTIONS;
            this.$state.go('error', { "data": this.warningMessage });
        }
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");

        let currentAccessVariable = this.userData.moduleId === 'SFE'
            ? this.userData.menuAccessMap.SFEfrmSnSpecInstruct828 : this.userData.menuAccessMap.SNfrmSnSpecInstruct218;// Needs to be checked when iFrame module is implemented

        this.domain.accessType = currentAccessVariable && currentAccessVariable.accessType === "E" ? 'E' : 'V';
        this.domain.isNew = false;
        this.operationStepsGridContainer = "specInstSplitScreenOpStepGridContainer";
        this.operationStepsGridGenericName = "specInstSplitScreenOpStepGridGenericName";
        this.operationStepsGridConfig = this.getOperationStepsGridConfig();

        this.isFromMfgPlan = this.$state.current.name
            .includes('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions');

        this.approvalStateUrl = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionapprovals";
        if (!this.isFromMfgPlan) {
            this.approvalStateUrl = "app.codemaintenance.specificinstructionapprovals";
        }

        this.hideRefreshBtn = false;
        if (!this.isInMfgPlanSpecificInstruction()) {
            this.hideRefreshBtn = true;
            this.hideAddToPlan = true;
            this.mdManufacturingPlanDomain = {};
            this.hideCurrentOpFilter = true;
            hideFirstPane('specificInstructionSplitter');
        } else {
            this.displayDetail = false;
        }

        this.initStateForManufacturingPlan();
        if (!(this.$state.previousState == 'app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions'
            || this.$state.previousState == 'app.codemaintenance.specificinstruction')) {
            this.getSfeSetup();
        }

        let self = this;
        $scope.$on('HIDE_HEADER', function (event, data) {
            self.displayDetail = false;
        });
    }

    refreshSpecificInstructionsList() {
        this.specificInstructionScope.$broadcast('MANUFACTURING_PLAN_RECORD_CHANGED');
    }

    isInMfgPlanSpecificInstruction() {
        let currentUrl = this.state.current.name;
        return !(currentUrl.includes('app.codemaintenance.specificinstruction'));
    }

    canCurrentSelectedRecordBeDeleted() {
        return lodash.get(this, "domain.currentSelectedSpecificInstructionRecord.specInstSn", null) != null && lodash.get(this, "domain.currentSelectedSpecificInstructionRecord.RStatus", 'A') == 'A';
    }

    initStateForManufacturingPlan() {
        if (this.isInMfgPlanSpecificInstruction()) {
            this.domain.hideField = {
                "routingNumber":  true,
                "planNumber":     false,
                "approvalStatus": false,
                "approvalType":   false,
                "planRevision":   false
            };

            this.urlNavigateToQuery = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionquery";
            this.urlNavigateToList = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist";
            this.urlNavigateToDetails = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails";
        } else {
            this.domain.hideField = {
                "routingNumber":  false,
                "planNumber":     true,
                "approvalStatus": true,
                "approvalType":   true,
                "planRevision":   true
            };

            this.urlNavigateToQuery = "app.codemaintenance.specificinstruction.specificinstructionquery";
            this.urlNavigateToList = "app.codemaintenance.specificinstruction.specificinstructionlist";
            this.urlNavigateToDetails = "app.codemaintenance.specificinstruction.specificinstructiondetails";
        }
        this.domain.createNewDisable = !this.canCreateSpecificInstruction();
    }

    canCreateSpecificInstruction() {
        return !(
            this.domain.accessType != 'E' ||
            lodash.get(this.domain, 'currentSelectedSpecificInstructionRecord.RStatus', 'A') == 'I' ||
            (this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', 'NEW') != 'NEW') ||
            (this.isFromMfgPlan && (!this.userData.menuAccessMap.SFEfrmManufacturingPlan822 || this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E')) ||
            (this.isFromMfgPlan && !this.mdManufacturingPlanDomain.ifMfgPlanLatest())
        ) && (!this.isFromMfgPlan || this.canEditSpecInstBasedOnSfeParam());
    }

    canEditSpecInst() {
        return this.canEditSpecInstBasedOnSfeParam();
    }

    canEditSpecInstBasedOnSfeParam() {
        let record = this.isFromMfgPlan ? this.domain.selectedStep : this.domain.currentSelectedSpecificInstructionRecord;
        return !this.domain.alwEditRouteInspStepOnly
                || this.domain.allowedOpMethods.includes(lodash.get(record, "launchExternalType", ""));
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

    setRecord(record) {
        this.domain.currentSelectedSpecificInstructionRecord = record;
        setTimeout(() => {
            this.$scope.$apply(() => {
                this.specificInstructionScope.$broadcast('SPECIFIC_INSTRUCTION_RECORD_CHANGED');
            });
        }, 0);
        if (this.domain.syncOperationStepSelection) {
            this.selectOperationStepBasedOnSelectedInstructionRecord();
        }
    }

    auditTrail() {
        this.specificInstructionScope.$broadcast('AUDIT_TRAIL');
    }

    copyHeader() {
        this.specificInstructionScope.$broadcast('COPY_HEADER');
    }

    // Navigation
    prevEnabled() {
        let result = false;
        if ( this.domain.currentSpecificInstructionGridResults && this.domain.currentRecordIndex > 0 && !this.domain.isDataModified) {
            result = true;
        }
        return result;
    }

    nextEnabled() {
        let result = false;
        if ( this.domain.currentSpecificInstructionGridResults && this.domain.currentRecordIndex < this.domain.currentSpecificInstructionGridResults.length - 1 && this.domain.currentRecordIndex >= 0 && !this.domain.isDataModified) {
            result = true;
        }
        return result;
    }

    prevRecord() {
        if (this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.domain.syncOperationStepSelection = (this.isInMfgPlanSpecificInstruction() && !this.domain.showCurrentOperationSelected);
            this.setRecord(this.domain.currentSpecificInstructionGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    nextRecord() {
        if (this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentSpecificInstructionGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.domain.syncOperationStepSelection = (this.isInMfgPlanSpecificInstruction() && !this.domain.showCurrentOperationSelected);
            this.setRecord(this.domain.currentSpecificInstructionGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    firstRecord() {
        if (this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.domain.syncOperationStepSelection = (this.isInMfgPlanSpecificInstruction() && !this.domain.showCurrentOperationSelected);
            this.setRecord(this.domain.currentSpecificInstructionGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    lastRecord() {
        if (this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentSpecificInstructionGridResults.length - 1;
            this.domain.syncOperationStepSelection = (this.isInMfgPlanSpecificInstruction() && !this.domain.showCurrentOperationSelected);
            this.setRecord(this.domain.currentSpecificInstructionGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    createNewSpecificInstruction() {
        if (this.isInMfgPlanSpecificInstruction()) {
            this.displayDetail = true;
        }
        this.specificInstructionScope.$broadcast('CREATE_SPECIFIC_INSTRUCTION');
    }

    deleteSpecificInstruction() {
        this.specificInstructionScope.$broadcast('DELETE_SPECIFIC_INSTRUCTION');
    }

    reactivateSpecificInstruction() {
        this.specificInstructionScope.$broadcast('REACTIVATE_SPECIFIC_INSTRUCTION');
    }

    saveData() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.specificInstructionScope.$broadcast('SAVE_DATA');
        });
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.isInMfgPlanSpecificInstruction()) {
                this.displayDetail = false;
            }
            this.specificInstructionScope.$broadcast('CANCEL_CHANGES');
        });
    }

    openPartNumber() {
        openPartNumberFindForm(this);
    }

    partNumberFindFormGridClickOK(partNumberSelectedRows) {
        angular.element("#partNumberQuery").modal("hide");
        if (partNumberSelectedRows.length > 0) {
            this.domain.currentSelectedSpecificInstructionRecord.partNumber = partNumberSelectedRows[0].partNumber;
        }
    }

    openOperationFindForm() {
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push( "APPLIES_TO_ROUTING" );
        if (this.domain.alwEditRouteInspStepOnly) {
            findFormParams.launchExternalTypeList = this.domain.allowedOpMethods;
        }
        angular.element("#OperationFind").modal("show");
        openOperationFindForm( this, findFormParams );
    }

    selectOperationFind(selectRow) {
        angular.element("#OperationFind").modal("hide");
        this.domain.currentSelectedSpecificInstructionRecord.operationCode = selectRow[0].operationCode;
    }

    openWorkOrderFindForm () {
        angular.element("#WorkOrderFind").modal("show");
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind ( selectedRow ) {
        angular.element("#WorkOrderFind").modal("hide");
        this.domain.currentSelectedSpecificInstructionRecord.workOrder = selectedRow.workOrder;
    }

    openRouteCodeFindForm() {
        angular.element('#routeCodeQuery').modal('show');
        openRouteCodeFindForm(this);
    }

    routeCodeFindFormGridClickOK(selectedRow) {
        angular.element('#routeCodeQuery').modal('hide');
        this.domain.currentSelectedSpecificInstructionRecord.routeCode = selectedRow.routeCode;
        this.domain.currentSelectedSpecificInstructionRecord.routeNumber = selectedRow.routeNumber;
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if ( goingToState == "app.codemaintenance.specificinstruction.specificinstructiondetails" ) {
            return false;
        }
        return true;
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

    openOperationCodeDetails() {
        let stateParams = null;
        let stateInfoObj = this.getStateInfoForOpCodeRedirection();
        let { state, accessType } = stateInfoObj;
        if (this.domain.selectedStep && this.domain.selectedStep.operationCode) {
            stateParams = {
                "accessType":    accessType,
                "operationCode": (this.domain.selectedStep ? this.domain.selectedStep.operationCode : null),
                "planNumber":    lodash.get(this, "domain.selectedStep.planNumber", null),
                "planRevision":  lodash.get(this, "domain.selectedStep.planRevision", null),
            };
        } else {
            stateParams = {
                "accessType":    accessType,
                "operationCode": (this.domain.currentSelectedSpecificInstructionRecord ? this.domain.currentSelectedSpecificInstructionRecord.operationCode : null),
                "planNumber":    lodash.get(this, "domain.currentSelectedSpecificInstructionRecord.planNumber", null),
                "planRevision":  lodash.get(this, "domain.currentSelectedSpecificInstructionRecord.planRevision", null),
            };
        }
        this.$state.go( state, stateParams);
    }

    getStateInfoForOpCodeRedirection() {
        if (this.isFromMfgPlan) {
            return this.getMfgPlanOpCodeStateInfo();
        } else {
            return this.getGeneralOpCodeStateInfo();
        }
    }

    getMfgPlanOpCodeStateInfo() {
        return {
            "state":      "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodequery",
            "accessType": this.userData.menuAccessMap.SFEfrmManufacturingPlan822 ? this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType : "N"
        };
    }

    getGeneralOpCodeStateInfo() {
        return {
            "state": "app.operationcode.operationcodequery"
        };
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    addSpecificInstructionToPlan() {
        this.showWarningMessage("ADD_SPECIFIC_INSTRUCTION_TO_PLAN_WARNING", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                if (this.isInMfgPlanSpecificInstruction()) {
                    this.displayDetail = true;
                }
                this.domain.isSpecficInstructionAddToPlan = true;
                this.specificInstructionScope.$broadcast('CREATE_SPECIFIC_INSTRUCTION');
            }
        });
    }

    disableAddToPlan () {
        let isDisable = (
            (this.objectIsEmpty(this.domain.currentSelectedSpecificInstructionRecord) || !this.domain.currentSelectedSpecificInstructionRecord.businessUnit)
        || (this.objectIsEmpty(this.mdManufacturingPlanDomain))
        || (this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord))
        || (this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus != "NEW"));

        if (!this.objectIsEmpty(this.domain.currentSelectedSpecificInstructionRecord)
            && !this.objectIsEmpty(this.mdManufacturingPlanDomain)
            && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber == this.domain.currentSelectedSpecificInstructionRecord.planNumber) {
            isDisable = true;
        }

        return isDisable;
    }

    goToRoutingOperationSteps() {
        this.mdManufacturingPlanDomain.currentSelectedSpecificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord;
        this.mdManufacturingPlanDomain.selectedRouteStepForNavigationPurpose = this.domain.selectedStep;
        this.$state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingopstep');
    }

    getOperationStepsOfRoutingUnderMFGPlan() {
        if (this.isInMfgPlanSpecificInstruction()
         && this.domain.reloadOpSteps) {
            this.domain.reloadOpSteps = false;
            if (this.mdManufacturingPlanDomain) {
                let params = {
                    "planNumber":   this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber,
                    "planRevision": this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision,
                    "businessUnit": this.userData.businessUnit
                };
                if (params.planNumber && params.planRevision && params.businessUnit) {
                    this.dataService.getManufacturingPlanRouteCode(params).then(data=> {
                        console.log(data);
                        if (data.data.message) {
                            this.warningMessage = data.data.message;
                            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            if (!data.data) {
                                data.data = {};
                            }
                            this.domain.operationStepsGridData = data.data.operationSteps ? data.data.operationSteps : [];
                            if (this.domain.operationStepsGridData.length > 0) {
                                this.domain.selectedStep = this.domain.operationStepsGridData[0];
                                this.domain.createNewDisable = !this.canCreateSpecificInstruction();
                                this.domain.deleteDisable = !this.canEditSpecInst();
                                this.domain.operationStepsLoaded = true;
                                let dataGrid = getGridInstance(this.operationStepsGridContainer);
                                if (dataGrid) {
                                    dataGrid.refresh();
                                }
                            }
                        }
                    });
                }
            } else {
                this.domain.operationStepsGridData = [];
            }
        }
    }

    getSplitScreenOpStepsGridColums(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'stepOrder',
            "caption":   lang.STEP_ORDER
        },
        {
            "alignment": 'center',
            "dataField": 'stepOrderDesc',
            "caption":   lang.STEP_ORDER_DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'stepOrderSub',
            "caption":   lang.SUB_STEP_ORDER
        },
        {
            "alignment": 'center',
            "dataField": 'operationCode',
            "caption":   lang.OPERATION_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'operationDesc',
            "caption":   lang.OPERATION_CODE_DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'launchExternalType',
            "caption":   lang.OPERATION_METHOD
        }
        ];
        return columns;
    }

    getOperationStepsGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        //When user reload the page then vari is null that's why we are passing empty object to prevent exception
        gridConfig.columns = this.getSplitScreenOpStepsGridColums(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['selection'] = { "mode": 'single' };
        gridConfig.bindingOptions = {
            "dataSource": "vm.results"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            if ((!e.selectedRowsData || (e.selectedRowsData && e.selectedRowsData.length < 1)) && !self.objectIsEmpty(self.domain.selectedStep)) {
                let selectedIndex = self.domain.operationStepsGridData.indexOf(self.domain.selectedStep);
                e.component.selectRowsByIndexes([ selectedIndex ]);
            }
            let selectedOperationStepInPlanRouting = lodash.get(this, 'mdManufacturingPlanDomain.selectedRouteStepForNavigationPurpose', null);
            if (this.domain.operationStepsLoaded && selectedOperationStepInPlanRouting) {
                let indexOfSelectedStep = e.component.getVisibleRows()
                    .filter(row => row.rowType == 'data')
                    .findIndex(row => row.data.stepOrder == selectedOperationStepInPlanRouting.stepOrder
                        && row.data.stepOrderSub == selectedOperationStepInPlanRouting.stepOrderSub
                        && row.data.operationCode == selectedOperationStepInPlanRouting.operationCode);
                if (indexOfSelectedStep > -1) {
                    e.component.selectRowsByIndexes([ indexOfSelectedStep ]);
                    lodash.set(this, 'mdManufacturingPlanDomain.selectedRouteStepForNavigationPurpose', null);
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            let selectedIndex = self.domain.operationStepsGridData.indexOf(e.selectedRowsData[0]);
            self.domain.selectedStep = self.domain.operationStepsGridData[selectedIndex];
            // e.component.selectRowsByIndexes([selectedIndex]);
            self.domain.syncSpecificInstructionSelection = (self.isInMfgPlanSpecificInstruction()
                && !self.domain.showCurrentOperationSelected
                && !self.domain.syncOperationStepSelection);
            self.domain.createNewDisable = !self.canCreateSpecificInstruction();
            self.domain.deleteDisable = !self.canEditSpecInst();
            self.specificInstructionScope.$broadcast('OPERATION_STEP_SELECTION_CHANGED');
            self.domain.syncOperationStepSelection = false;
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        return gridConfig;
    }

    toggleShowCurrentOperation() {
        this.domain.showCurrentOperationSelected = !this.domain.showCurrentOperationSelected;
        this.specificInstructionScope.$broadcast('CURRENT_OPERATION_SWITCH_TOGGLED');
    }

    broadCastToRefreshSpecList() {
        this.domain.goToFormViewWithSingleInst = true;
        this.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist");
    }

    setCurrentOpFilter(flag) {
        this.domain.showCurrentOperationSelected  = flag;
    }

    triggerDelete() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSpecificInstruction();
            }
        });
    }

    toggleHeader() {
        this.displayDetail = !this.displayDetail;
    }

    selectOperationStepBasedOnSelectedInstructionRecord() {
        if (this.isInMfgPlanSpecificInstruction() && this.domain.isListCreatedOutsideOfPlan) {
            return;
        }

        let curSpecificInst = this.domain.currentSelectedSpecificInstructionRecord;
        let selectedRowsData = this.getMatchedOperationStepRows(curSpecificInst);
        if (selectedRowsData && selectedRowsData.length > 0) {
            let selectedIndex = this.domain.operationStepsGridData.indexOf(selectedRowsData[0]);
            this.domain.selectedStep = this.domain.operationStepsGridData[selectedIndex];
            let dataGrid = getGridInstance(this.operationStepsGridContainer);
            dataGrid.selectRows(this.domain.selectedStep, false);
        } else {
            this.domain.selectedStep = {};
            this.deselectAllOperationStepRows();
        }
        this.domain.createNewDisable = !this.canCreateSpecificInstruction();
        this.domain.deleteDisable = !this.canEditSpecInst();
        this.domain.syncOperationStepSelection = false;
    }

    getMatchedOperationStepRows(curSpecificInst) {
        let selectedRowsData = this.domain.operationStepsGridData.filter(item => item.operationCode == curSpecificInst.operationCode
            && item.stepOrder == curSpecificInst.stepOrder
            && item.stepOrderSub == curSpecificInst.stepOrderSub);

        if (this.isNullOrEmpty(curSpecificInst.stepOrder) && this.isNullOrEmpty(curSpecificInst.stepOrderSub) && selectedRowsData.length == 0) {
            selectedRowsData = this.domain.operationStepsGridData.filter(item => item.operationCode == curSpecificInst.operationCode);
        }
        return selectedRowsData;
    }

    deselectAllOperationStepRows() {
        let dataGrid = getGridInstance(this.operationStepsGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        dataGrid.deselectRows(keys);
    }

    isCreateButtonDisabled() {
        return this.domain.accessType != 'E' || this.domain.createNewDisable || this.isDisabledFromMfgPlan();
    }

    isDeleteButtonDisabled() {
        return this.domain.accessType != 'E' || this.domain.deleteDisable || this.isDisabledFromMfgPlan() || !this.canCurrentSelectedRecordBeDeleted();
    }

    isDisabledFromMfgPlan() {
        return (this.isFromMfgPlan && (lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', null) != 'NEW'
            || lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.rStatus', null) != 'A'
            || lodash.get(this, 'userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType', null) != 'E'));
    }
}

export default SpecificInstructionController;
