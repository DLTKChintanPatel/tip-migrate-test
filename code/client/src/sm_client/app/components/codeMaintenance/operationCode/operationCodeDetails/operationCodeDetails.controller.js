// LINT_TAG 22F0DD6299393F0AC041B0B1684354923FF8AC67AB11BBDD9C71934EA3719E6C
'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openOperationUpdateForm } from '../../../common/operationUpdateForm/operationUpdateForm.controller';
import { getToolBarConfig, initGridStateStoring, gridDoubleClick, getGridInstance } from '../../../grid/grid.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openAssetFamilyFindForm } from '../../../common/assetFamilyFindForm/assetFamilyFindForm.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';
class OperationCodeDetailsController extends OperationCodeController {
    constructor ( operationCodeDetailsService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout, mdManufacturingPlanDomain, messageDialogBoxService, $compile ) {
        super( 'operationCodeDetails', dataService, operationcodedomain, operationCodeDetailsService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService, $timeout, $location );
        super.activate();
        this.operationCodeDetailsService = operationCodeDetailsService;
        this.domain = operationcodedomain;
        this.operationCodeAuditTrailListGridContainer = this.enums.OPERATION_CODE_AUDIT_TRAIL_CONTAINER;
        this.operationCodeAuditTrailListGenericName = this.enums.OPERATION_CODE_AUDIT_TRAIL_GENERIC_NAME;
        this.operationCodeAuditTrailListGridData = [];
        this.routeCodeOrOpenWOUpdated = false;
        this.domain.createNewDisable = false;
        this.findFormLoaded = {};
        // this.openWorkOrderListGridConfig ={}
        // this.routeCodeTemplateListGridConfig ={}

        this.qyeryButton = false;
        let self1 = this;

        this.$compile = $compile;
        this.timeout = $timeout;
        this.scope = $scope;
        this.toolNumberBtnDisable = {
            "add":    true,
            "delete": true,
            "save":   true,
            "cancel": true
        };
        this.searchOnAssetType = "assetNumber";
        this.customEditField = {};
        this.requiredToolsEdit = false;
        this.requiredToolsList = [];
        this.requiredToolsGridContainer = this.enums.OPERATION_REQUIRED_TOOLS_GRID_CONTAINER;
        this.requiredToolsGenericName = this.enums.OPERATION_REQUIRED_TOOLS_GENERIC_NAME;
        this.requiredToolsGridConfig = this.requiredToolsListGridConfig(this);

        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'OPERATION_RECORD_CHANGED', function ( event, arg ) {
            self1.initializeVariables();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self1.saveData();
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self1.cancelChanges();
        } );
        $scope.$on( 'CREATE_OPERATION_CODE', function ( event, arg ) {
            // self1.domain.isNewOperationCodeMode = false;
            self1.createNewOperationCode();
        } );
        $scope.$on( 'DELETE_OPERATION_CODE', function ( event, arg ) {
            self1.deleteOperationCode();
        } );

        this.mdManufacturingPlanDomain = mdManufacturingPlanDomain;
        this.initializeVariables();

        if (this.domain.isNewOperationCodeMode) {
            this.domain.isNewOperationCodeMode = false;
            self1.createNewOperationCode();
        }
    }

    getCommonOperationMethods() {
        return {
            "I": this.vari[0].IN_PROCESS_INSPECTION,
            "S": this.vari[0].SIMPLE_TEST_INSPECTION
        };
    }

    getAllOperationMethods() {
        return  {
            ...this.getCommonOperationMethods(),
            "N": this.vari[0].NORMAL_MANUFACTURING,
            "P": this.vari[0].PARENT_OPERATION
        };
    }

    getOperationMethodForCurrentRecord() {
        return this.domain.alwEditRouteInspStepOnly && this.domain.isRecordEditableBasedOnOpMethod()
            ? this.getCommonOperationMethods()
            : this.getAllOperationMethods();
    }

    initializeVariables () {
        this.domain.createNewDisable = false;
        this.routeCodeOrOpenWOUpdated = false;
        this.domain.deleteDisable = false;
        this.isDataModified = false;
        this.domain.saveDataDisable = true;
        this.warningMessage = "";
        this.operationMethodList = this.getOperationMethodForCurrentRecord();
        this.reqSfeWitnessList = [ 'N', 'M', 'P' ];
        this.requiredToolsList = [];
        this.clonedRequiredToolList = [];
        this.operationRecord = this.domain.currentSelectedOperationRecord ? this.domain.currentSelectedOperationRecord : {};
        this.requiredToolChanged(false);
        if (this.operationRecord && this.operationRecord.commonOperation) {
            this.operationRecord.commonOperation = this.operationRecord.commonOperation == 'T' ? true : false;
        }

        if (this.operationRecord && this.operationRecord.cloneAssociatedSpecInst) {
            this.operationRecord.cloneAssociatedSpecInst = this.operationRecord.cloneAssociatedSpecInst == 'T' ? true : false;
        }

        if (this.operationRecord && this.operationRecord.allowEditPieceLevelData) {
            this.operationRecord.allowEditPieceLevelData = this.operationRecord.allowEditPieceLevelData == 'T' ? true : false;
        }

        this.dateModified = this.operationRecord.dateModified ? this.dateToFrmtDateDetailedWithoutAmPm( this.operationRecord.dateModified ) : null;
        this.originalOperationRecord = angular.copy( this.operationRecord );
        this.screenIsViewOnly = !this.domain.isRecordEditableBasedOnOpMethod();

        this.updateIsApprovalStatus();

        if ( this.operationRecord.rstatus == "I" || this.operationRecord.businessUnit != this.userData.businessUnit || this.domain.accessType == "V" || !this.domain.accessType || (!this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode") && this.domain.currentSelectedOperationRecord.planNumber)) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            if ( !this.domain.accessType ) {
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_G_OPERATION;
                this.$state.go( 'error', { "data": this.warningMessage } );
            } else if ( this.domain.accessType == "V" ) {
                this.domain.createNewDisable = true;
            }
        } else {
            if (this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
                if (!angular.equals(this.operationRecord, {})) {
                    //WR-2019-MFG-PLAN-0025.15
                    if (this.operationRecord.planApprovalStatus != "NEW") {
                        this.screenIsViewOnly = true;
                    } else {
                        if (!this.objectIsEmpty(this.mdManufacturingPlanDomain) && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
                            this.screenIsViewOnly = (this.domain.currentSelectedOperationRecord.planNumber == this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber
                            && this.mdManufacturingPlanDomain.currentSelectedRecord.rStatus == 'A') ? false : true;
                        }
                    }
                    this.screenIsViewOnly = this.screenIsViewOnly || !this.userData.menuAccessMap.SFEfrmManufacturingPlan822 || this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E';
                    this.screenIsViewOnly = this.screenIsViewOnly || !this.mdManufacturingPlanDomain.ifMfgPlanLatest() || this.viewOnlyCheckForMfgPlan() || !this.domain.isRecordEditableBasedOnOpMethod();
                }
            } else if (this.domain.currentSelectedOperationRecord.planNumber) {
                this.screenIsViewOnly = true;
            }
            this.domain.deleteDisable = !this.domain.isRecordEditableBasedOnOpMethod();
        }
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "useDmTemplate":       true,
            "excludeDocRev":       true
        };

        this.isNew = false;
        this.setupAttachBars(this.dmTemplateAttachmentSettings);
        this.initializeDmTemplate();
        if (!this.objectIsEmpty(this.domain.currentSelectedOperationRecord) && !!this.domain.currentSelectedOperationRecord.businessUnit) {
            this.getOpRequiredToolsGridList(this.domain.currentSelectedOperationRecord);
        }

        this.customDataCapture = [];

        if (this.operationRecord.goperationPk && this.operationRecord.goperationPk != 0
            && this.operationRecord.revision && this.operationRecord.revision != 0) {
            let params = {
                "moduleFk":   this.operationRecord.goperationPk,
                "moduleRev":  this.operationRecord.revision,
                "moduleName": "SN",
            };
            this.dataService.getAllCustomElements( params ).then(data => {
                let message = data.data.message;
                if (message) {
                    this.messageDialogBoxService.show(this.vari[0][message] ? this.vari[0][message] : message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.elements && data.data.elements.length > 0) {
                    this.customDataCapture = data.data.elements;
                    this.operationRecord.allowGroupOpCompletion = "F";
                }
            });
        }
    }

    getOpRequiredToolsGridList(record) {
        let params = {
            "operationCode": record.operationCode,
            "revision":      record.revision,
            "businessUnit":  record.businessUnit
        };
        this.operationCodeDetailsService.getOpRequiredToolsGridList(params).then(res => {
            if (res.message) {
                this.showWarningMessage(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.requiredToolsList = res.opCritRequiredToolList ? res.opCritRequiredToolList : [];
                this.clonedRequiredToolList = angular.copy(this.requiredToolsList);
            }
        });
    }

    createNewOperationCode () {
        this.domain.isNewOperationCodeMode = false;
        this.originalOperationRecord = this.domain.currentSelectedOperationRecord;
        this.operationRecord = {};
        this.domain.currentSelectedOperationRecord = this.operationRecord;
        this.operationRecord.GOperationPk = 0;
        this.operationRecord.operationCode = "";
        this.operationRecord.operationDesc = "";
        this.operationRecord.passFail = "F";
        this.operationRecord.warnOfOpenNc = "F";
        this.operationRecord.allowProWOpennc = "F";
        this.operationRecord.allowModsByUsr = "T";
        this.operationRecord.operationOffset = null;
        this.operationRecord.operationOrder = null;
        this.operationRecord.rstatus = "A";
        this.operationRecord.defectPopupSn = 0;
        this.operationRecord.appliesToIp = "F";
        this.operationRecord.appliesToRouting = "F";
        this.operationRecord.appliesToNc = "T";
        this.operationRecord.appliesToSpc = "F";
        this.operationRecord.appliesToTc = "F";
        this.operationRecord.appliesToMfg = "T";
        this.operationRecord.businessUnit = this.userData.businessUnit;
        this.operationRecord.useAsDevhistRec = "F";
        this.operationRecord.preventIfPriorIncomplete = "F";
        this.operationRecord.whoModified = this.userData.loginId;
        this.operationRecord.dateModified = null;
        this.operationRecord.snPopupType = "No Pop up";
        this.operationRecord.attachmentGrpTemplate = 0;
        this.operationRecord.routeCode = null;
        this.operationRecord.reqToolUsage = "F";
        this.operationRecord.minToolsRequired = 0;
        this.operationRecord.limitConfigAccess = "F";
        this.operationRecord.hostMrpType = null;
        this.operationRecord.hostOrganization = null;
        this.operationRecord.hostLastImportDate = null;
        this.operationRecord.opControlFromHost = "F";
        this.operationRecord.opControlInspection = "F";
        this.operationRecord.opControlManufacturing = "T";
        this.operationRecord.opControlOsp = "F";
        this.operationRecord.revision = 0;
        this.operationRecord.customPopupRevision = null;
        this.operationRecord.reworkStep = "F";
        this.operationRecord.isAttachmentGrpTemplateRevised = "F";
        this.operationRecord.useForFaiProcessing = "T";
        this.operationRecord.reqSfeWitness = "N";
        this.operationRecord.approvalGroup = "";
        this.requiredToolsList = [];

        this.operationRecord.planApprovalStatus = this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")
        && !this.objectIsEmpty(this.mdManufacturingPlanDomain)
        && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
        && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber != null ? "NEW" : "APPROVED";

        this.operationRecord.commonOperation = false;
        this.operationRecord.cloneAssociatedSpecInst = true;
        this.operationRecord.allowEditPieceLevelData = false;

        this.operationRecord.planNumber = this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")
        && !this.objectIsEmpty(this.mdManufacturingPlanDomain)
        && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
        && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber != null ? this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber : "";

        this.operationRecord.planRevision = this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")
        && !this.objectIsEmpty(this.mdManufacturingPlanDomain)
        && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
        && this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision != null ? this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision : "";

        this.operationRecord.planningApprovalType = this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")
        && !this.objectIsEmpty(this.mdManufacturingPlanDomain)
        && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord) ? this.mdManufacturingPlanDomain.currentSelectedRecord.planningApprovalType : "";

        this.operationRecord.allowGroupOpCompletion = "F";

        this.dateModified = "";

        this.domain.createNewDisable = true;
        this.routeCodeOrOpenWOUpdated = false;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = false;
        this.isDataModified = true;
        this.warningMessage = "";
        this.operationMethodList = this.domain.alwEditRouteInspStepOnly ? this.getCommonOperationMethods() : this.getAllOperationMethods();
        this.operationRecord.launchExternalType = this.getDefaultValueForLaunchExternalType();
        this.operationMethodChanged();
        this.screenIsViewOnly = false;
        this.isNew = true;
        this.updateIsApprovalStatus();
        this.initializeDmTemplate();
        this.requiredToolChanged(false);
    }

    getDefaultValueForLaunchExternalType() {
        return this.domain.alwEditRouteInspStepOnly ? "I" : "N";
    }

    requiredToolsListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.operationCodeDetailsService.getrequiredToolsGridColumns( this.vari[0] );
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'assetName') {
                    col.editCellTemplate = (container, options) => {
                        let templtet = `<div class="row"><div class="col-md-9 col-sm-9"><input type="text" class="form-control" style="height:30px"`;
                        // templtet += `class="form-control input-sm" `;
                        templtet += `ng-model="vm.customEditField.assetName" ng-disabled = "true"/>`;
                        templtet += `</div><div class="col-md-2 col-sm-2">`;
                        templtet += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                        style="pointer-events: auto;cursor: pointer;margin-top: 7px;margin-right: 6px; width:10px; font-size:14px" ng-click = "vm.openSearchOnTypeFindForm('show')">`;
                        templtet += `</i></div></div>`;
                        container.append(self.$compile(templtet)(self.scope));
                    };
                }
            });
        };

        gridConfig['editing'] = {
            "mode": 'column',
        };

        gridConfig.onRowInserted = (e) => {

        };

        gridConfig.onRowRemoved = (e) => {
        };

        gridConfig.onSelectionChanged = (e) => {

        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.reToolsEditRowIndex = e.rowIndex;
                if (this.operationRecord.reqToolUsage === 'F') return;
                if (gridDoubleClick(e)) {
                    this.requiredToolsEdit = true;
                    self.customEditField.assetName = e.data.assetName;
                    e.component.editRow(e.rowIndex);
                    this.toolNumberBtnDisable.add = true;
                    this.toolNumberBtnDisable.delete = true;
                    this.toolNumberBtnDisable.save = false;
                    this.toolNumberBtnDisable.cancel = false;
                }
            }
        };

        //Setup the data items
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };
        gridConfig.height = 300;
        gridConfig.pageSize = 10;

        return gridConfig;
    }

    addNewRequiredTool() {
        this.toolNumberBtnDisable.add = true;
        this.toolNumberBtnDisable.delete = true;
        this.toolNumberBtnDisable.save = false;
        this.toolNumberBtnDisable.cancel = false;
        this.customEditField.assetName = "";
        let datagrid = getGridInstance(this.requiredToolsGridContainer);
        datagrid.addRow();
    }

    deleteRequiredTool() {
        this.requiredToolsList.splice(this.reToolsEditRowIndex, 1);
        if (this.requiredToolsList.length == 0) this.toolNumberBtnDisable.delete = true;
    }

    saveRequiredToolRecord() {
        if (!this.requiredToolsEdit) {
            let NewRecord = {};
            NewRecord.assetName = this.customEditField.assetName;
            NewRecord.assetType = this.assetRecordType;
            NewRecord.saveItem = true;
            this.requiredToolsList.push(angular.copy(NewRecord));
            this.customEditField.assetName = '';
            this.assetRecordType = '';
            if (this.operationRecord.minToolsRequired < this.requiredToolsList.length) {
                this.operationRecord.minToolsRequired = this.operationRecord.minToolsRequired + 1;
            }
        } else {
            this.requiredToolsEdit = false;
            this.requiredToolsList[this.reToolsEditRowIndex].assetName = this.customEditField.assetName;
            this.requiredToolsList[this.reToolsEditRowIndex].assetType = this.assetRecordType;
            this.requiredToolsList[this.reToolsEditRowIndex].saveItem = true;
        }
        this.dataModified();
        this.cancelEdit();
    }

    cancelEdit() {
        let datagrid = getGridInstance(this.requiredToolsGridContainer);
        datagrid.cancelEditData();
        this.toolNumberBtnDisable.add = false;
        this.toolNumberBtnDisable.delete = false;
        this.toolNumberBtnDisable.save = true;
        this.toolNumberBtnDisable.cancel = true;
    }

    requiredToolChanged (triggerDataModified = true) {
        if ( this.operationRecord.reqToolUsage == "T" ) {
            if (this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.minToolsRequired) {
                this.operationRecord.minToolsRequired = this.domain.currentSelectedOperationRecord.minToolsRequired;
            } else {
                this.operationRecord.minToolsRequired = 1;
            }
            this.isToolNumberDisable = false;
            this.toolNumberBtnDisable.add = false;
            this.toolNumberBtnDisable.delete = false;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        } else {
            this.operationRecord.minToolsRequired = 0;
            this.isToolNumberDisable = true;
            this.toolNumberBtnDisable.add = true;
            this.toolNumberBtnDisable.delete = true;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        }
        if (triggerDataModified) {
            this.dataModified();
        }
    }

    openSearchOnTypeFindForm(showOrHide) {
        if (showOrHide == "hideOkay") {
            if (this.searchOnAssetType == "assetNumber") {
                this.findFormLoaded.tipAssetNumberFindForm = true;
                this.timeout(() => {
                    angular.element("#assetNumberQuery").modal("show");
                    openAssetNumberFindForm(this, false);
                }, 0);
            } else {
                this.findFormLoaded.tipAssetFamilyFindForm = true;
                this.timeout(() => {
                    angular.element("#assetFamilyQuery").modal("show");
                    openAssetFamilyFindForm(this, true);
                }, 0);
            }

            angular.element('#assetTypeModal').modal('hide');
        } else {
            if (showOrHide == "show") {
                this.searchOnAssetType = "assetNumber";
            }
            angular.element('#assetTypeModal').modal(showOrHide);
        }
    }

    handleAssetType() {
        if (this.searchOnAssetType == "assetNumber") {
            console.log('assetNumber');
            this.searchOnAssetNumber = true;
            this.searchOnAssetFamily = false;
        } else if (this.searchOnAssetType == "assetFamily") {
            console.log('assetFamily');
            this.searchOnAssetFamily = true;
            this.searchOnAssetNumber = false;
        }
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        angular.element('#assetNumberQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            if (this.requiredToolsList.filter((data)=> {
                return data.assetName === selectedRows[0].toolNum;
            }).length > 0) {
                this.warningMessage = this.vari[0].THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS;
                angular.element("#operationCodeDetailsWarningModal").modal("show");
                return;
            }
            this.customEditField.assetName = selectedRows[0].toolNum;
            this.assetRecordType = 'N';
        }
    }

    assetFamilyFindFormGridClickOK(selectedRows) {
        angular.element('#assetFamilyQuery').modal("hide");
        console.log('selected asset family: ', selectedRows);
        console.log('requiredToolsList: ', this.requiredToolsList);
        if (selectedRows && selectedRows.length > 0) {
            if (this.requiredToolsList.filter((data)=> {
                return data.assetName === selectedRows[0].toolFamily;
            }).length > 0) {
                this.warningMessage = this.vari[0].THE_SELECTED_ASSET_FAMILY_ALREADY_EXISTS;
                angular.element("#operationCodeDetailsWarningModal").modal("show");
                return;
            }
            this.customEditField.assetName = selectedRows[0].toolFamily;
            this.assetRecordType = 'F';
        }
    }
    initializeDmTemplate() {
        this.dmTemplateAttachmentSettings.businessUnit = this.operationRecord.businessUnit;
        this.dmTemplateAttachmentSettings.attachmentGrp = this.operationRecord.attachmentGrpTemplate;
        this.dmTemplateAttachmentSettings.isViewOnly = this.screenIsViewOnly;
    }

    dmTemplateAttachmentSaveEvent(attachmentGrp) {
        this.operationRecord.attachmentGrpTemplate = attachmentGrp;
        this.operationRecord.isAttachmentGrpTemplateRevised = "T";
        this.dataModified();
    }

    dataModified () {
        this.isDataModified = true;
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;

        //WR-2019-MFG-PLAN-0025.07
        if (this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")
            && !this.objectIsEmpty(this.mdManufacturingPlanDomain)
            && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
            && this.operationRecord.planNumber != null && !this.isNew ) {
            this.operationRecord.planApprovalStatus = "NEW";
        }
    }

    operationMethodChanged () {
        if (this.operationRecord.launchExternalType == 'P') {
            this.operationRecord.opControlFromHost = "F";
            this.operationRecord.opControlInspection = "F";
            this.operationRecord.opControlOsp = "F";
            this.operationRecord.opControlManufacturing = "T";
            this.operationRecord.allowGroupOpCompletion = "F";
        } else if ( this.operationRecord.launchExternalType != 'N' ) {
            this.operationRecord.reqSfeWitness == 'N';
            if (this.operationRecord.launchExternalType == 'S' || this.operationRecord.launchExternalType == 'I') {
                this.operationRecord.opControlInspection = "T";
            }
            this.operationRecord.allowGroupOpCompletion = "F";
            this.operationRecord.opControlManufacturing = "F";
        } else {
            this.operationRecord.opControlManufacturing = "T";
            this.operationRecord.opControlInspection = "F";
        }
        if (this.operationRecord.launchExternalType == 'I') {
            this.operationRecord.appliesToIp = 'T';
        } else {
            this.operationRecord.appliesToIp = 'F';
        }
        if (this.operationRecord.launchExternalType == 'S') {
            this.operationRecord.appliesToRouting = 'T';
        } else {
            this.operationRecord.appliesToRouting = 'F';
        }
    }

    cancelChanges () {
        this.operationRecord = angular.copy(this.originalOperationRecord);
        this.domain.currentSelectedOperationRecord = this.operationRecord;
        this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex] = this.operationRecord;
        this.isDataModified = false;
        this.domain.saveDataDisable = true;
        this.domain.deleteDisable = !this.domain.isRecordEditableBasedOnOpMethod();
        this.domain.createNewDisable = false;
        this.dateModified = this.operationRecord.dateModified ? this.dateToFrmtDateDetailedWithoutAmPm( this.operationRecord.dateModified ) : null;
        this.isNew = false;
        if ( angular.equals( this.operationRecord, {} ) ) {
            this.screenIsViewOnly = true;
        }
        this.screenIsViewOnly = this.screenIsViewOnly || !this.domain.isRecordEditableBasedOnOpMethod();
        if (this.clonedRequiredToolList) {
            this.requiredToolsList = angular.copy(this.clonedRequiredToolList);
        }
        this.operationMethodList = this.getOperationMethodForCurrentRecord();
        this.initializeDmTemplate();
        this.updateIsApprovalStatus();
        this.requiredToolChanged(false);
    }

    saveData () {
        if ( this.operationRecord && this.operationRecord.operationCode ) {
            if ( ( this.operationRecord.launchExternalType == "I" || this.operationRecord.launchExternalType == "S" ) && this.operationRecord.opControlInspection != "T" ) {
                this.warningMessage = this.vari[0].OPERATION_CODE_OPERATION_TYPE_NOT_SET_TO_INSPECTION_MUST_HAVE_AN_OPERATION_METHOD;
                angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
            } else if (this.operationRecord.opControlInspection === 'T' && !(this.operationRecord.launchExternalType == "I" || this.operationRecord.launchExternalType == "S")) {
                this.warningMessage = this.vari[0].OPERATION_CODE_WITH_OPERATION_CONTROL_SET_TO_INSPECTION_MUST_HAVE_DEFAULT_OPERATION_METHOD_I_OR_S;
                angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
            } else if (this.operationRecord.opControlManufacturing === 'F' && this.operationRecord.launchExternalType == "N") {
                this.warningMessage = this.vari[0].OPERATION_CODE_WITH_OPERATION_METHOD_SET_TO_MANUFACT_MUST_HAVE_DEFAULT_OPERATION_TYPE_MANU;
                angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
            } else {
                if ( this.isDataModified ) {
                    this.operationRecord.commonOperation = this.operationRecord.commonOperation == false ? "F" : "T";
                    this.operationRecord.cloneAssociatedSpecInst = this.operationRecord.cloneAssociatedSpecInst == false ? "F" : "T";
                    this.operationRecord.allowEditPieceLevelData = this.operationRecord.allowEditPieceLevelData == false ? "F" : "T";
                    this.operationRecord.reqSfeWitness = this.operationRecord.reqSfeWitness ? this.operationRecord.reqSfeWitness : "N";
                    this.operationRecord.operationCode = this.operationRecord.operationCode.toUpperCase();
                    let params = {
                        "isOperationCodeDetailUpdated":   true,
                        "isOpCodeToSkillLevelRelUpdated": false,
                        "isOpCodeToDefectCodeRelUpdated": false,
                        "operationRecord":                this.operationRecord,
                        "opeartionCodeToSkillLevelList":  [],
                        "operationCodeToDefectCodeList":  [],
                        "requiredToolsList":              this.requiredToolsList
                    };
                    this.operationCodeDetailsService.saveOrUpdateOperationCodeData( params ).then( data =>{
                        if ( data.message == "NO_DATA_CHANGES" ) {
                            this.isDataModified = false;
                        } else if ( data.message ) {
                            this.warningMessage = this.getVariMessage(data.message);
                            angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
                        } else {
                            this.operationRecord = data.operationRecord;
                            this.operationRecord.commonOperation = data.operationRecord.commonOperation == 'T' ? true : false;
                            this.operationRecord.cloneAssociatedSpecInst = data.operationRecord.cloneAssociatedSpecInst == 'T' ? true : false;
                            this.operationRecord.allowEditPieceLevelData = data.operationRecord.allowEditPieceLevelData == 'T' ? true : false;
                            this.dateModified = this.operationRecord.dateModified ? this.dateToFrmtDateDetailedWithoutAmPm( this.operationRecord.dateModified ) : null;
                            this.updateOperationCodeGridData();
                            this.requiredToolsList = data.requiredToolsList;
                            this.clonedRequiredToolList = angular.copy(this.requiredToolsList);
                            this.domain.currentSelectedOperationRecord = this.operationRecord;
                            this.originalOperationRecord = angular.copy( this.operationRecord );
                            this.isDataModified = false;
                            this.domain.saveDataDisable = true;
                            this.domain.deleteDisable = !this.domain.isRecordEditableBasedOnOpMethod();
                            this.domain.createNewDisable = false;
                            this.isNew = false;
                            this.updateIsApprovalStatus();
                            this.updateOperationRevisionForTemplates(this.operationRecord);
                            this.operationMethodList = this.getOperationMethodForCurrentRecord();
                        }
                    } );
                }
            }
        } else {
            if ( !this.operationRecord || !this.operationRecord.operationCode ) {
                this.warningMessage = this.vari[0].ENTER_OPERATION_CODE;
                angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
            }
        }
    }

    updateOperationRevisionForTemplates(operationRecord) {
        if (this.isFromMfgPlan && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber == operationRecord.planNumber
            && this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision == operationRecord.planRevision) {
            if (this.mdManufacturingPlanDomain.currentSelectedRecord.routeCode) {
                let params = {
                    "routeCodeTemplateList": [ this.mdManufacturingPlanDomain.currentSelectedRecord ],
                    "operationRecord":       operationRecord
                };
                this.dataService.updateRouteCodeTemplateList( params ).then( data =>{
                    if ( data.data.message ) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } );
            }
        } else if (!operationRecord.planNumber && !operationRecord.planRevision) { // checking both null and 0
            this.findFormLoaded.tipOperationUpdateForm = true;
            this.timeout(() => {
                let formParams = {
                    "isFromMfgPlan":   this.isFromMfgPlan,
                    "operationRecord": operationRecord
                };
                openOperationUpdateForm(this, formParams);
            }, 0);
        }
    }

    deleteOperationCode () {
        this.operationRecord.rstatus = "I";
        this.operationRecord.commonOperation = this.operationRecord.commonOperation == false ? "F" : "T";
        this.operationRecord.cloneAssociatedSpecInst = this.operationRecord.cloneAssociatedSpecInst == false ? "F" : "T";
        this.operationRecord.allowEditPieceLevelData = this.operationRecord.allowEditPieceLevelData == false ? "F" : "T";
        let params = {
            "isOperationCodeDetailUpdated":   true,
            "isOpCodeToSkillLevelRelUpdated": false,
            "isOpCodeToDefectCodeRelUpdated": false,
            "operationRecord":                this.operationRecord,
            "opeartionCodeToSkillLevelList":  [],
            "operationCodeToDefectCodeList":  []
        };
        this.operationCodeDetailsService.saveOrUpdateOperationCodeData( params ).then( data =>{
            if ( data.message == "DUPLICATE_OPERATION_CODE" ) {
                this.warningMessage = this.vari[0][data.message];
                angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
            } else if ( data.message == "HAS_ACTIVE_ROUTE_CODE_WITH_OPERATION_WARNING" ) {
                this.warningMessage = this.getVariMessage(data.message);
                this.warningMessage = this.warningMessage.replace("%1%",  this.mdManufacturingPlanDomain.currentSelectedRecord.routeCode );
                angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
            } else {
                if ( this.domain.operationCodeGridData && this.domain.operationCodeGridData.length > 0 ) {
                    let rowIndex = this.domain.operationCodeGridData.indexOf( this.domain.currentSelectedOperationRecord );
                    if ( rowIndex > -1 ) {
                        this.domain.operationCodeGridData.splice( rowIndex, 1 );
                    }
                }
                if ( this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 0 ) {
                    let rowIndex = this.domain.currentOperationCodeGridResults.indexOf( this.domain.currentSelectedOperationRecord );
                    if ( rowIndex > -1 ) {
                        this.domain.currentOperationCodeGridResults.splice( rowIndex, 1 );
                    }
                }
                this.domain.currentSelectedOperationRecord = {};
                if (this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
                    this.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist");
                } else {
                    this.$state.go( "app.operationcode.operationcodelist" );
                }
            }
        } );
    }

    updateOperationCodeGridData () {
        if ( this.operationRecord.revision > 1 ) {
            if ( this.domain.operationCodeGridData && this.domain.operationCodeGridData.length > 0 ) {
                let rowIndex = this.domain.operationCodeGridData.indexOf( this.domain.currentSelectedOperationRecord );
                if ( rowIndex > -1 ) {
                    this.domain.operationCodeGridData[rowIndex] = this.operationRecord;
                }
            }
            if ( this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 0 ) {
                let rowIndex = this.domain.currentOperationCodeGridResults.indexOf( this.domain.currentSelectedOperationRecord );
                if ( rowIndex > -1 ) {
                    this.domain.currentOperationCodeGridResults[rowIndex] = this.operationRecord;
                }
            }
        } else if ( this.operationRecord.revision == 1 ) {
            this.domain.operationCodeGridData.push( this.operationRecord );
        }
    }

    warningModalClickOk () {
        if ( this.warningMessage == this.vari[0].DUPLICATE_OPERATION_CODE ) {
            setTimeout( function () {
                $( "#operationCodeField" ).focus();
            }, 250 );
        } else if ( this.warningMessage == this.vari[0].INVALID_APPROVAL_GROUP ) {
            setTimeout( () => {
                $( "#approvalGroupField" ).focus();
            }, 250 );
        }
    }

    openRouteCode () {
        this.findFormLoaded.tipRouteCodeFindForm = true;
        this.timeout(() => {
            angular.element( "#routeCodeQuery" ).modal( "show" );
            openRouteCodeFindForm( this );
        }, 0);
    }

    routeCodeFindFormGridClickOK ( routeCodeSelectedRow ) {
        this.operationRecord.routeCode = routeCodeSelectedRow.routeCode;
        this.isDataModified = true;
        this.domain.saveDataDisable = false;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.isDataModified ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#operationCodeDetailsWarningModal' ).modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                super.cleanup();
                this.saveData();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    disableCommonOperation() {
        let disableCO = this.screenIsViewOnly || this.operationRecord.planNumber || this.isPlanApproved;
        if (this.$state.current.name.includes('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode')) {
            return this.isNew || disableCO;
        } else {
            return disableCO;
        }
    }

    updateIsApprovalStatus() {
        if (this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus == "APPROVED") {
            this.isPlanApproved = true;
        } else {
            this.isPlanApproved = false;
        }
    }

    disableGroupOpCompletion() {
        return this.screenIsViewOnly || this.operationRecord.launchExternalType != 'N'
        || (this.customDataCapture && this.customDataCapture.length > 0 && !this.isNew);
    }

    allowGroupOpCompToggled() {
        if (this.operationRecord.allowGroupOpCompletion === 'T') {
            this.operationRecord.reqSfeWitness = 'N';
        }
    }

    disableSfeOpWitnessRequired() {
        return this.operationRecord.launchExternalType != 'N' || this.screenIsViewOnly || this.isPlanApproved || this.operationRecord.allowGroupOpCompletion === 'T' || this.userData.businessUnitObj.activateOpWitness === 'F';
    }

    openApprovalGroupFindForm() {
        this.findFormLoaded.tipReassigneeFindForm = true;
        this.timeout(() => {
            openPersonApprovalGroupModal(this, "APPROVAL_FIND_FORM", true);
        }, 0);
    }

    approvalGroupClickOk(data) {
        this.operationRecord.approvalGroup = data.apprGrp;
        this.dataModified();
    }
}

export default OperationCodeDetailsController;
