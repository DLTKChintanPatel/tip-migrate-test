// LINT_TAG 58226F384A9A8E62D518378EDAA25C4A74BBA2541CA2CC891DB4AA9FC3FB1460
'use strict';
import $log from 'hlog';
import TestInspectController from "../testInspect.Controller";
import { openWorkOrderFindForm } from "../../../common/workOrderFindForm/workOrderFindForm.controller";
import GridController, { getGridInstance } from "../../../grid/grid.controller";
import moment from 'moment';
import { openWorkOrderOperationStepsFindForm } from "../../../common/workOrderOperationStepsFindForm/workOrderOperationStepsFindForm.controller";
import { openPartNumberFindForm } from "../../../common/partNumberFindForm/partNumberFindForm.controller";
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
// import { openUidForm } from '../../../common/uidForm/uidForm.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openWorkCenterFindForm } from '../../../common/workCenterFind/workCenterFind.controller';
import { openNcWorkflowHoldStatusPrompt } from '../../../common/ncWorkflowHoldStatusPrompt/ncWorkflowHoldStatusPrompt.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';
import { downloadFileFromServer } from '../../../common/downloadFile/downloadFile.controller';
import lodash from 'lodash';

class TetsInspectionCreateController extends TestInspectController {
    constructor(testInspectCreateService, dataService, $state, testinpectdomain, $stateParams, $location, $q, $scope, $timeout, restService, messageDialogBoxService) {
        super('testinspectcreate', dataService, testinpectdomain, testInspectCreateService, $state, $stateParams, $q, $scope);
        this.vari = this.dataService.returnLanguage();
        this.shopToolsGridData = [];
        this.domain = testinpectdomain;
        this.timeout = $timeout;
        this.$stateParams = $stateParams;
        this.dataObject = {};
        this.findFormLoaded = {};
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.dataObject.defectCodeList = [];
        this.isMultiple = false;
        this.restService = restService;
        this.testInspectService = testInspectCreateService;
        this.multiDefectGridContainer = 'multiDefectGridContainer';
        this.shopToolsGridContainer = "shopToolsGridContainer";
        this.standardTextGridContainer = 'standardTextGridContainer';
        this.shopToolsGridData = [];
        this.multiDefectGridCanEdit = true;
        this.$q = $q;
        this.messageDialogBoxService = messageDialogBoxService;
        this.validateUnAuthorizedAccess('SNfrmSnTestInsp5');
        this.initProperties();
        this.initMiscObjects();
        this.loadData();
        this.testAccess = this.userData.menuAccessMap.SNfrmSnTestInsp5;
        this.hasCanceledAttachmentBars = false;
        this.isAfterNcCreation = false;
        if (this.testAccess.accessType === "V") {
            this.inspectionViewOnly = true;
        } else {
            this.inspectionViewOnly = false;
        }
        this.initAttachSettingsObjects();

        $scope.$on( 'tip:logout', () => {
            $log.info( "testInspectCreate tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        this.loadSnSetup();
    }

    loadSnSetup() {
        this.dataService.getSnSetup().then(results => {
            let data = results.data;
            if (data.snSetup) {
                this.domain.snSetup = data.snSetup;
            }
        });
    }

    initProperties() {
        this.dataObject = {};
        this.dataObject.loginId = this.userData.loginId;
        this.readOnlyPasswordField = true;
        this.dataObject.isPass = true;
        this.allSelected = false;
        this.allowSubmit = false;
        this.dataObject.selectedSerials = [];
        this.dataObject.component = [];
        this.dataObject.defectCodeList = [];
        this.isMultiple = false;
        this.isSerialized = false;
        this.dataObject.inspQty = null;
        this.standardRemarkModalValue = null;
        this.tiToolUsageGridConfiguration = null;
        this.parentSerialNumber = null;
        this.isRetest = false;
        this.uniqueId = 0;
        this.siteCodesList = [ "", " ", "  " ];
        this.lastSupplier = null;
        this.focusId = null;
        this.BOMRefDesList = null;
        this.BOMPartRev = null;
        this.BOMPartRevList = null;
        this.tiBomRefDesSubmitFn = 'vm.componentRefDesModalSubmit()';
        this.tiBomPartRevisionSubmitFn = 'componentPartRevModalSubmit()';
        this.tiRefDesRowSelected = 'false';
        this.tiPartRevSelected = 'false';
        this.fromGridRefDes = 'false';
        this.fromGridPartRev = 'false';
        this.needsFailChain = false;
        this.warningMessOkEvent = this.defaultWarningOkEvent;
        this.dateCodeEntry = {};
        this.currentDateCodeEntry = {};
        this.dataObject.inspQty = 0;
        this.dataObject.defectQty = 0;
        this.toggleSerialWorkOrder(true);
        this.validations = this.testInspectService.getValidationOjbect();
        this.dataObject.defectCodeList = [ { "defectCode": '0', "defLongDesc": 'No Defect', "forceFailChain": 'F' } ];
        this.dataObject.selectedDefectCode = JSON.stringify({ "defectCode": '0', "defLongDesc": 'No Defect', "forceFailChain": 'F' });
        this.dataObject.defectCodeDesc = 'No Defect';
    }

    initMiscObjects() {
        let miscObjects = this.testInspectService.getMiscObjects();
        this.componentDetails = miscObjects.componentDetails;
        this.componentItem = miscObjects.componentItem;
        this.toolNumEntry = miscObjects.toolNumEntry;
    }

    initAttachSettingsObjects() {
        let attachSettings = this.testInspectService.getAttachSettings(this.inspectionViewOnly);
        this.instructionAttachSettings = attachSettings.instructionAttachSettings;
        this.resultAttachSettings = attachSettings.resultAttachSettings;
        this.standardRemarkAttachSettings = attachSettings.standardRemarkAttachSettings;
        this.domain.allAttachmentBarSettings = [
            this.instructionAttachSettings,
            this.resultAttachSettings,
            this.standardRemarkAttachSettings
        ];
    }

    resultToggle(selected) {
        if (selected === "Pass") {
            this.dataObject.selectedDefectCode = JSON.stringify({ "defectCode": '0', "defLongDesc": 'No Defect' });
            this.dataObject.defectCodeDesc = 'No Defect';
            this.isMultiple = false;
            this.dataObject.defectQty = null;
            this.disabledNCCreate = true;
            this.disallowDefectFreeComments = this.dataObject.snSetup.allowCommentWithZeroDefect === "F";
        } else {
            this.dataObject.defectQty = 1;  //Defect qty will be 1 for each selected serial number
            this.disabledNCCreate = this.dataObject.snSetup.usingNcTrace !== "T";
            this.disallowDefectFreeComments = false;
        }
        this.resultAttachSettings.isViewOnly = this.disallowDefectFreeComments || this.recordIsViewOnly || this.inspectionViewOnly;
    }

    defectToggle(e) {
        this.dataObject.isSingleOrMultipleDefect = e;
    }

    loadData() {
        let params = {
            'businessUnit': this.userData.businessUnit,
        };
        this.dataService.getTestInspectionSetup(params).then(results => {
            let data = results.data;
            this.dataObject.defectCodeList = data.defectCodeList;
            this.dataObject.standardRemarksList = data.standardRemarksList;
            this.dataObject.snSetup = data.snSetup;
            this.BOMulPartRev = data.snSetup.substPartRev;
            if (data.defectCodeList.length > 0) {
                this.dataObject.selectedDefectCode = JSON.stringify(data.defectCodeList[0]);
                this.selectDefectCode();
            }
            // this.isSerialized = data.isSerialized;
            this.showImgPlus = data.snSetup.usingSpecInstructions !== "F";
            this.showSingleMultiple = data.snSetup.allowMultipleTiEntry === "T" && !data.isFailChain;
            this.hideWorkOrderPartRev = data.snSetup.showWoInfoOnInspection === 'F' || this.dataObject.isFailChain;
            this.hidePartRevision = data.snSetup.showItemMasterPartRev === 'F' || this.dataObject.isFailChain;
            this.hideSingle = data.snSetup.disableCompDetails === "T" && data.snSetup.forceCompDetailsByDefect === "F" && data.snSetup.reqCnfmDfctInfo === "F";
            this.allowPrintLabel = this.userData.businessUnitObj.printCsvLblFile === "C";
            this.hideComponentdetail = (data.snSetup.disableCompDetails === "T" && data.snSetup.reqCnfmDfctInfo === "F" && data.snSetup.useRefdesigCompFromBom === "F" && data.snSetup.forceCompDetailsByDefect === "F" && this.forceCompDetail === "F");
            // this.disableRetestCheckbox = this.isSerialized && data.snSetup.setRetstReinspct === "T" && data.snSetup.alwRetstReinspct === "T";
            this.hideGetSupplierBtn = this.dataObject.snSetup.supplierValidate === "D" || this.dataObject.snSetup.componentValidate === "D" || this.dataObject.snSetup.componentSnValidate === "D";
            this.hideDateCodeEntry = !(data.snSetup.allowDateCodeEntry === "T");
            this.disabledNCCreate = this.dataObject.isPass || this.dataObject.snSetup.usingNcTrace !== "T";
            this.multiDefectGridConfig = this.getGridConfiguration();
            this.setupAttachBars(this.resultAttachSettings);
            this.setupAttachBars(this.standardRemarkAttachSettings);
            this.updateDataGripdDefectCodeDropDown();
            this.tiBOMRefDesGridConfiguration = this.testInspectService.gettiBOMRefDesGridConfiguration(this);
            this.tiBOMPartRevGridConfiguration = this.testInspectService.gettiBOMPartRevGridConfiguration(this);
            if (this.$state.previousState.name.includes("app.nonconformance") ||
                this.$state.previousState.name.includes("app.testinspect.testinspectnccreate")) {
                this.componentDetails = this.domain.currentTestInspection.componentDetails;
                this.dataObject = this.domain.currentTestInspection.dataObject;
                this.ncCreationDone = true;
                this.operation = this.domain.operation;
                // this.isMultiple = this.domain.isMultiple;
                this.workOrder = this.domain.workOrder;

                if (!this.isNullOrUndefined(this.$stateParams.ncsn)
                    && this.$stateParams.ncsn > 0) {
                    this.dataObject.ncsn = this.$stateParams.ncsn;
                    this.isAfterNcCreation = true;
                    this.doTestInspectComplete();
                } else {
                    if (this.domain.snSetup.clearAllTiFields == 'T') {
                        this.clearPartial();
                    }
                    this.resetDefaultFlagsAfterNcCreation();
                }
            }
        });
    }

    resetDefaultFlagsAfterNcCreation() {
        this.dataObject.isPass = true;
        this.isMultiple = false;
        this.dataObject.defectQty = 0;
    }

    setupAttachBars(settings) {
        let user = this.getUser();
        let userData = user.getUserData();
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert === "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments === "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments === "T");
        if (!settings.businessUnit) {
            settings.businessUnit = userData.businessUnit;
        }
    }

    queryWorkOrder() {
        this.findFormLoaded.workOrderFindForm = true;
        this.timeout(() => {
            angular.element('#WorkOrderFind').modal('show');
            openWorkOrderFindForm(this);
        }, 0);
    }

    selectWorkOrderFind (data) {
        angular.element('#WorkOrderFind').modal('hide');
        this.workOrder = data;
        this.dataObject.workOrder = data.workOrder;
        this.dataObject.workOrderpartRevision = data.partRevision;
        this.lastWorkOrder = this.dataObject.workOrder;
        this.dataObject.partNumber = data.partNumber;
        this.dataObject.itemMasterPartRev = data.partRevision;
        this.lastPartNumber = this.dataObject.partNumber;
        // this.openWorkOrderOperationStepFindForm();
    }

    toggleSerialWorkOrder(value) {
        this.dataObject.isSerialOnly = value;
    }

    clickSelectSite() {
        if (this.componentDetails.supplier && this.componentDetails.supplier.length > 0 && this.componentDetails.supplier !== this.lastSupplier) {
            this.setSiteCodes();
        }
    }

    setSiteCodes(selectSiteCode) {
        this.lastSupplier = this.componentDetails.supplier;
        let parms = {
            "supplier":           this.componentDetails.supplier,
            "businessUnit":       this.userData.businessUnit,
            "masterBusinessUnit": this.userData.masterBusinessUnit
        };
        this.dataService.getSupplierSiteCodes(parms).then((results) => {
            this.siteCodesList = results.data.siteCodes || [];
            if (results.message) {
                if (results.message === "Invalid Supplier") {
                    if (this.dataObject.snSetup.supplierValidate === 'V' || this.dataObject.snSetup.supplierValidate === 'N') {
                        this.validationWarningMessage = this.vari[0].ENTER_VALID_SUPPLIER_SITECODE;
                        this.componentDetails.supplier = "";
                        this.supplierNumberField = true;
                        angular.element('#validationWarningMess').modal('show');
                        angular.element('#validationWarningMess').on('hidden.bs.modal', (e) => {
                            $('#supplier').focus();
                        });
                    }
                    if (this.dataObject.snSetup.supplierValidate === 'L') {
                        this.validationWarningMessage = this.vari[0].YES_NO_SUPPLIER_SITECODE;
                        this.supplierNumberField = true;
                        angular.element('#validationWarningMessYesNo').modal('show');
                    }
                } else {
                    this.validationWarningMessage = results.message;
                    this.supplierNumberField = true;
                    angular.element('#validationWarningMess').modal('show');
                    angular.element('#validationWarningMess').on('hidden.bs.modal', (e) => {
                        $('#supplier').focus();
                    });
                }
            } else {
                if (selectSiteCode) {
                    if (this.siteCodesList.indexOf(selectSiteCode) === -1) {
                        this.siteCodesList.push(selectSiteCode);
                    }
                    this.componentDetails.siteCode = selectSiteCode;
                }
            }
        });
    }

    getDefectCodeList() {
        if (this.dataObject.operationCode && this.dataObject.operationCode !== this.lastOperationCode) {
            let self = this;
            let params = {
                'snSetup':            this.dataObject.snSetup,
                'businessUnit':       this.userData.businessUnit,
                'operationCode':      this.dataObject.operationCode,
                'masterBusinessUnit': this.userData.masterBusinessUnit,
                'goperationHistPk':   this.dataObject.goperationHistPk
            };
            this.dataService.getDefectCodeListByOperation(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    self.dataObject.defectCodeList = data.data.defectCodesList;
                    self.operation = data.data.gOperation;
                    this.updateDataGripdDefectCodeDropDown();
                    if (self.dataObject.defectCodeList.length > 0) {
                        this.dataObject.selectedDefectCode = JSON.stringify(self.dataObject.defectCodeList[0]);
                        this.selectDefectCode();
                    } else {
                        let params1 = {
                            'businessUnit': this.userData.businessUnit,
                        };
                        this.dataService.getTestInspectionSetup(params1).then(results => {
                            this.dataObject.defectCodeList = results.data.defectCodeList;
                            if (results.data.defectCodeList.length > 0) {
                                this.dataObject.selectedDefectCode = JSON.stringify(results.data.defectCodeList[0]);
                                this.selectDefectCode();
                            }
                        });
                    }
                    this.lastOperationCode = this.dataObject.operationCode;
                }
            });
        }
    }

    okButtonClick() {
        if (this.isMultiple) {
            getGridInstance(this.multiDefectGridContainer).saveEditData();
        }
        if (this.isMissingCompSNPNForFailChain()) {
            this.warningMessage = 'The selected defect code requires a fail chain.  Component serial or part numbers are missing and are required to continue.';
            angular.element('#warningMess').modal('show');
        } else if (this.warnAboutMultipleSerialsForFailChain()) {
            this.warningMessage = 'The defect code selected requires that a fail chain be generated, however, a fail chain transaction cannot be generated on more than one serial number. If a failure chain is needed, then perform this operation on a single serial number.';
            angular.element('#warningMess').modal('show');
        } else if (!this.dataObject.inspQty) {
            this.warningMessage = this.vari[0].INSP_QTY_CAN_NOT_BE_BLANK_OR_ZERO;
            angular.element('#warningMess').modal('show');
        } else {
            this.preDoTestInspectComplete();
        }
    }

    isMissingCompSNPNForFailChain() {
        let missing = false;
        if (this.isNeedsFailChain()) {
            let componentArr = this.dataObject.component;
            if (!this.isMultiple) {
                componentArr = [ this.componentDetails ];
            }
            missing = componentArr.some(row => !row.partNumber || !row.serialNumber);
        }
        return missing;
    }

    isNeedsFailChain() {
        return (this.dataObject.selectedSerials && this.dataObject.selectedSerials.length === 1 && this.getDefectsForceFailChain());
    }

    warnAboutMultipleSerialsForFailChain() {
        return (this.dataObject.selectedSerials && this.dataObject.selectedSerials.length > 1 && this.getDefectsForceFailChain());
    }

    getDefectsForceFailChain() {
        if (this.isMultiple) {
            return this.dataObject.component.some(item => item.failChainRequired);
        } else {
            let tempCode = angular.fromJson(this.dataObject.selectedDefectCode);
            return tempCode && tempCode.forceFailChain === 'T';
        }
    }

    preDoTestInspectComplete() {
        let params = this.setBaseParams();
        this.dataService.validateTestInspect(params).then(validRtn => {
            this.validRtn = validRtn;
            this.isToolsValidationFail = validRtn.data.toolsValidationFail ? validRtn.data.toolsValidationFail : false;
            if (!validRtn.data.validated && (validRtn.data.message == "SERIAL_NUM_CANNOT_BE_TRANSACTED")) {
                let stringOfFailedSerials = "";
                for (let i = 0; i < validRtn.data.failedSerialNumList.length; i++) {
                    stringOfFailedSerials = stringOfFailedSerials + " " + validRtn.data.failedSerialNumList[i];
                }
                this.warningMessage = this.vari[0].SERIAL_NUM_CANNOT_BE_TRANSACTED;
                this.warningMessage = this.warningMessage.replace("%1%", stringOfFailedSerials);
                angular.element('#warningMess').modal('show');
            } else if (validRtn.data.validated && validRtn.data.askToContinue) {
                this.warningMessage = validRtn.data.message + "\rDo you wish to continue?";
                this.warningMessOkEvent = this.pre2DoTestInspectComplete;
                angular.element('#warningMessYesNo').modal('show');
            } else if (!validRtn.data.validated) {
                this.warningMessage = validRtn.data.message.includes("YES_NO") ? this.vari[0][validRtn.data.message] : validRtn.data.message;
                if (this.warningMessage.includes("?")) {
                    this.warningMessOkEvent = this.pre2DoTestInspectComplete;
                    angular.element('#warningMessYesNo').modal('show');
                } else {
                    angular.element('#warningMess').modal('show');
                }
            } else if (validRtn.data.message && validRtn.data.messageType == 'ERROR') {
                this.warningMessage = validRtn.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.pre2DoTestInspectComplete();
            }
        });
    }

    setBaseParams() {
        let componentArr = this.dataObject.component;
        if (!this.isMultiple) {
            let selectedDefectCode = JSON.parse(this.dataObject.selectedDefectCode);
            this.componentDetails.defectCode = selectedDefectCode ? selectedDefectCode.defectCode : null;
            this.componentDetails.defectQty = this.dataObject.defectQty;
            componentArr = [ this.componentDetails ];
            if (this.componentDetails.partNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.componentDetails.partNumber);
            }
            if (this.componentDetails.supplier) {
                this.dataService.addMRUEntry('supplierMRU', this.componentDetails.supplier);
            }
        }
        componentArr.forEach(row => {
            row.partNumber = row.partNumber ? row.partNumber.toUpperCase() : row.partNumber;
            row.serialNumber = row.serialNumber ? row.serialNumber.toUpperCase() : row.serialNumber;
            row.refDesignator = row.refDesignator ? row.refDesignator.toUpperCase() : row.refDesignator;
            row.dateCode = row.dateCode ? row.dateCode.toUpperCase() : row.dateCode;
            row.heatCode = row.heatCode ? row.heatCode.toUpperCase() : row.heatCode;
            row.lotCode = row.lotCode ? row.lotCode.toUpperCase() : row.lotCode;
            row.traceCode = row.traceCode ? row.traceCode.toUpperCase() : row.traceCode;
            row.supplier = row.supplier ? row.supplier.toUpperCase() : row.supplier;
            row.siteCode = row.siteCode ? row.siteCode.toUpperCase() : row.siteCode;
        });
        let temp = [];
        this.dataObject.toolUsageData = this.shopToolsGridData;
        this.dataObject.toolUsageData.forEach(function (item) {
            temp.push(item.toolNum);
        });

        if (this.dataObject.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.dataObject.partNumber);
        }
        if (this.dataObject.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.dataObject.workOrder);
        }

        this.dataObject.inspPartRevision = this.dataObject.inspPartRevision ? this.dataObject.inspPartRevision.toUpperCase() : "";
        return {
            "businessUnit":           this.userData.businessUnit,
            "masterBusinessUnit":     this.userData.masterBusinessUnit,
            "workOrder":              this.dataObject.workOrder,
            "operationCode":          this.dataObject.operationCode,
            "stepOrder":              this.dataObject.stepOrder,
            "stepOrderSub":           this.dataObject.stepOrderSub,
            "selectedSerials":        this.dataObject.selectedSerials,
            "components":             componentArr,
            "retestInsp":             this.isRetest,
            "partNumber":             this.dataObject.partNumber,
            "isPass":                 this.dataObject.isPass,
            "inspectionPartRev":      this.dataObject.inspPartRevision,
            "toolNums":               temp,
            //"operationCustomPopupDTO": customPopupData,
            "inspectionQty":          this.dataObject.inspQty,
            "skipPartValidation":     this.skipPartValidation ? this.skipPartValidation : false,
            "skipSupplierValidation": this.skipSupplierValidation ? this.skipSupplierValidation : false,
            "planNumber":             this.workOrder ? this.workOrder.planNumber : 0,
            "planRevision":           this.workOrder ? this.workOrder.planRevision : 0,
            "goperationHistPk":       null
        };
    }

    pre2DoTestInspectComplete() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if ((this.validRtn.data.createNc || this.getDefectsForceNC()) && !this.ncCreationDone) {
                if (this.validRtn.data.message && !this.validRtn.data.askToContinue) { //A message about Class K / Excessive Rework / Delidding Nonconformance needed.
                    this.warningMessage = this.validRtn.data.message;
                    this.warningMessOkEvent = this.doCreateNC;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.doCreateNC();
                }
            } else {
                this.doTestInspectComplete();
            }
        });
    }

    doTestInspectComplete() {
        this.needsFailChain = this.isNeedsFailChain();
        let customPopupRevision = 0;
        if (this.dataObject.operationCustomPopup) {
            customPopupRevision = this.dataObject.operationCustomPopup.revision ? this.dataObject.operationCustomPopup.revision : 0;
        }
        let params = this.setBaseParams();
        let extendParms = {
            "loginId":             this.dataService.getUser().getLoginId(),
            "ncsn":                this.dataObject.ncsn,
            "workCenter":          "",
            "specialInstructions": this.dataObject.specialInstructions,
            "snDefectPopupDTO":    this.dataObject.tIPopup,
            "isFailChain":         this.dataObject.isFailChain,
            "needsFailChain":      this.needsFailChain,
            "failureSn":           this.dataObject.failureSn,
            "failureGrouping":     this.dataObject.failureGrouping,
            "failureParent":       this.dataObject.failureParent,
            "attachmentGrp":       this.dataObject.resultAttachmentGrp,
            "isAttachmentRevised": (this.dataObject.resultAttachmentGrp > 0),
            "resultsMemo":         this.dataObject.resultRemarks,
            "inspectionQty":       this.dataObject.isTraceBySerialNumber ? 1 : this.dataObject.inspQty,
            "snPopupType":         this.operation ? this.operation.snPopupType : "",
            "customPopupRevision": customPopupRevision,
            "itemMasterPartRev":   this.dataObject.itemMasterPartRev,
            // "customElementsData": this.getCustomElementDataToSave(),
        };
        let fullParams = angular.merge(params, extendParms);
        this.saveTestInspect(fullParams);
    }

    saveTestInspect(params) {
        this.dataService.saveTestInspect(params).then(response => {
            response = response.data;
            let woCloseVerificationMsgPromise = Promise.resolve(this.enums.MESSAGE_DIALOG_BOX.OK);
            if (response && response && !this.isNullOrEmpty(response.woCloseVerificationMsg)) {
                woCloseVerificationMsgPromise = this.messageDialogBoxService.show(response.woCloseVerificationMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            woCloseVerificationMsgPromise.then(modalEndAction => {
                this.dataObject.ncsn = null; //Clear out any saved nonconformance.
                if (this.needsFailChain) { //TI record needs to generate a Fail Chain (FC)
                    if (this.isMultiple && !this.dataObject.isMultipleDefectFC) { //Multiple Defects and the parent can have multiple child FCs. Here we setup the first FC and the list of defects to generate the rest.
                        this.dataObject.isMultipleDefectFC = true;
                        this.dataObject.multipleDefectFCList = angular.copy(this.dataObject.component.filter(item => item.failChainRequired));
                        this.dataObject.multipleDefectFailureParentSN = response.failureSn;
                        this.dataObject.failureParent = this.dataObject.multipleDefectFailureParentSN;
                        this.dataObject.multipleDefectFailureParentSerialNumber = this.dataObject.selectedSerials[0]; //Only 1 serial number in a Fail Chain.
                        this.dataObject.multipleDefectFailureParentPartNumber = this.dataObject.partNumber;
                        this.dataObject.parentSerialNumber = this.dataObject.selectedSerials[0]; //Only 1 serial number in a Fail Chain.
                        this.dataObject.parentPartNumber = this.dataObject.partNumber;
                        this.dataObject.partNumber = this.dataObject.multipleDefectFCList[this.dataObject.defectFCChildNum].partNumber.toUpperCase();
                        this.dataObject.selectedSerials.length = 0;
                        this.dataObject.selectedSerials.push(this.dataObject.multipleDefectFCList[this.dataObject.defectFCChildNum].serialNumber.toUpperCase());
                        this.dataObject.defectFCChildNum++;
                    } else { //TI record is a single defect, thus only one FC child per parent.
                        this.dataObject.parentSerialNumber = this.dataObject.selectedSerials[0]; //Only 1 serial number in a Fail Chain.
                        this.dataObject.parentPartNumber = this.dataObject.partNumber;
                        this.dataObject.partNumber = this.componentDetails.partNumber ? this.componentDetails.partNumber.toUpperCase() : "";
                        this.dataObject.selectedSerials.length = 0;
                        this.dataObject.selectedSerials.push(this.componentDetails.serialNumber ? this.componentDetails.serialNumber.toUpperCase() : "");
                        this.dataObject.startingSerial = this.componentDetails.serialNumber ? this.componentDetails.serialNumber.toUpperCase() : "";
                        this.dataObject.endingSerial = this.componentDetails.serialNumber ? this.componentDetails.serialNumber.toUpperCase() : "";
                        this.dataObject.failureParent = response.failureSn;
                    }
                    this.dataObject.failureSn = response.failureSn;
                    this.dataObject.failureGrouping = response.failureGrouping;

                    this.dataObject.isFailChain = true;
                    this.dataObject.resultAttachmentGrp = 0;
                    this.dataObject.resultRemarks = '';
                    this.dataObject.orderNum = null;
                    this.dataObject.inspPartRevision = '';
                    this.dataObject.isPass = true;
                    this.isMultiple = false;
                    this.dataObject.isSingleOrMultipleDefect = "single";
                    //this.showSingleMultiple = false;
                    this.resultToggle("Pass");
                    // Only clear bottom components on failure chain
                    this.clearComponents();
                    // if (this.domain.snSetup.clearAllTiFields == 'T') {
                    //     this.clearPartial();
                    // } else {
                    //     this.clearComponents();
                    // }
                    this.clearPopups();
                    this.setRetestReinspect(this.dataObject.selectedSerials);
                    this.dataObject.toolUsageData = [];
                    this.hidePartRevision = true;
                    this.hideWorkOrderPartRev = true;
                    //clear serial list used to select on the modal screen.
                } else { //This TI does not need to generate another Fail Chain (FC).  If we are doing multiple FCs then generate the next FC defect.
                    if (this.dataObject.isMultipleDefectFC && this.dataObject.defectFCChildNum < this.dataObject.multipleDefectFCList.length) {
                        this.dataObject.parentSerialNumber = this.dataObject.multipleDefectFailureParentSerialNumber;
                        this.dataObject.parentPartNumber = this.dataObject.multipleDefectFailureParentPartNumber;
                        this.dataObject.partNumber = this.dataObject.multipleDefectFCList[this.dataObject.defectFCChildNum].partNumber.toUpperCase();
                        this.dataObject.selectedSerials.length = 0;
                        this.dataObject.selectedSerials.push(this.dataObject.multipleDefectFCList[this.dataObject.defectFCChildNum].serialNumber.toUpperCase());
                        this.dataObject.defectFCChildNum++;
                        this.dataObject.failureSn = response.failureSn;
                        this.dataObject.failureGrouping = response.failureGrouping;
                        this.dataObject.failureParent = this.dataObject.multipleDefectFailureParentSN;

                        this.dataObject.isFailChain = true;
                        this.dataObject.resultAttachmentGrp = 0;
                        this.dataObject.resultRemarks = '';
                        this.dataObject.orderNum = null;
                        this.dataObject.inspPartRevision = '';
                        this.dataObject.isPass = true;
                        this.isMultiple = false;
                        this.dataObject.isSingleOrMultipleDefect = "single";
                        this.showSingleMultiple = false;
                        this.resultToggle("Pass");
                        if (this.domain.snSetup.clearAllTiFields == 'T') {
                            this.clearPartial();
                        } else {
                            this.clearComponents();
                        }
                        this.clearPopups();
                        this.setRetestReinspect(this.dataObject.selectedSerials);
                        this.dataObject.toolUsageData = [];
                        this.hidePartRevision = true;
                        this.hideWorkOrderPartRev = true;
                    } else {
                        if (this.domain.snSetup.clearAllTiFields == 'T') {
                            this.clearAll();
                        } else {
                            this.clearComponents();
                            if (this.isAfterNcCreation) {
                                this.resetDefaultFlagsAfterNcCreation();
                            }
                            //if pass clear failure chain info
                            this.dataObject.failureSn = null;
                            this.dataObject.failureGrouping = null;
                            this.dataObject.isFailChain = false;
                            this.dataObject.parentSerialNumber = null;
                            this.dataObject.parentPartNumber = null;
                        }
                    }
                }
                this.isAfterNcCreation = false;
            });
            this.showCompletionModal();
            // this.$scope.$emit('UPDATE_OP_STATUS');
        });
    }

    showCompletionModal() {
        this.validationWarningMessage = this.vari[0].RECORD_UPDATED_SUCCESSFULLY;
        setTimeout(()=>{
            angular.element("#validationWarningMess").modal("show");
        }, 1000);
    }

    getDefectsForceNC() {
        if (this.isMultiple) {
            return this.dataObject.component.some(item => item.ncRequired);
        } else {
            let tempCode = angular.fromJson(this.dataObject.selectedDefectCode);
            return tempCode && tempCode.forceNcCreation === 'T';
        }
    }

    showSerials() {
        this.loadSerials();
        //angular.element("#serialCompletionModal").modal("show");
    }

    getSelectedSerials() {
        if (this.dataObject.startingSerial && this.dataObject.startingSerial != null && this.dataObject.startingSerial != "" && this.dataObject.workOrder && this.dataObject.workOrder != null && this.dataObject.workOrder != "") {
            let params = {
                "workOrder":      this.dataObject.workOrder,
                "businessUnit":   this.userData.businessUnit,
                "operation":      this.dataObject.operationCode,
                "stepOrder":      this.dataObject.stepOrder,
                "subStepOrder":   this.dataObject.stepOrderSub,
                "startingSerial": this.dataObject.startingSerial,
                "endingSerial":   this.dataObject.endingSerial,
                "partNumber":     this.dataObject.partNumber
            };

            this.dataService.getGSerialAssignRecords(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#warningMess").modal("show");
                } else {
                    if (data.data.gSerialSelectedList) {
                        this.dataObject.selectedSerials = data.data.gSerialSelectedList;
                        this.dataObject.inspQty = this.dataObject.selectedSerials.length;
                        let reinspect = false;
                        if (!data.data.gSerialUnassigned) {
                            data.data.gSerialUnassigned = [];
                        }
                        if (!this.dataObject.selectedSerials) {
                            this.dataObject.selectedSerials = [];
                        }
                        for (let i = 0; i < data.data.gSerialSelectedList.length; i++) {
                            if (!data.data.gSerialUnassigned.includes(data.data.gSerialSelectedList[i])) {
                                reinspect = true;
                            }
                        }
                        if (reinspect && this.domain.snSetup && this.domain.snSetup.setRetstReinspct == "T") {
                            this.isRetest = true;
                            this.disableRetestCheckbox = this.domain.snSetup.alwRetstReinspct == "T" ? true : false;
                        } else {
                            this.disableRetestCheckbox = false;
                            this.isRetest = false;
                        }
                    }
                }
            });
        } else {
            this.getWorkOrder();
            this.disableRetestCheckbox = false;
            this.isRetest = false;
        }
    }

    loadSerials() {
        let params = {
            "workOrder":    this.dataObject.workOrder,
            "businessUnit": this.userData.businessUnit,
            "operation":    this.dataObject.operationCode,
            "stepOrder":    this.dataObject.stepOrder,
            "subStepOrder": this.dataObject.stepOrderSub,
        };

        this.dataService.getGSerialAssignRecords(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#warningMess").modal("show");
            } else {
                angular.element("#serialCompletionModal").modal("show");
            }
            this.hasDestroyedSerial = false;
            if (data.data.serializedWorkOrder == true) {
                this.isSerialized = true;
                this.serialNumbers = [];
                this.assignedSerialNumbers = [];
                this.serialNumbers = data.data.gSerialUnassigned;
                this.scrapStatusBySerial = {};
                for (let key in data.data.gSerialAssignList) {
                    this.scrapStatusBySerial[data.data.gSerialAssignList[key].serialnum] = data.data.gSerialAssignList[key].isScrapped;
                }
                for (let key in this.scrapStatusBySerial) {
                    this.hasDestroyedSerial = this.hasDestroyedSerial ? this.hasDestroyedSerial : this.scrapStatusBySerial[key];
                }
                this.serialNumbersClickOK = this.allocateSerialNumbersCompletions;
                if (this.serialNumbers && this.serialNumbers.length > 0) {
                    if (this.serialNumbers.length == 1) {
                        this.assignedSerialNumbers = angular.copy(this.serialNumbers);
                        this.serialNumbers.splice(0);
                    }
                }
                if (this.dataObject.isTraceBySerialNumber) {
                    if (this.assignedSerialNumbers && this.assignedSerialNumbers.length > 0) {
                        this.dataObject.inspQty = this.assignedSerialNumbers.length;
                        if (this.dataObject.selectedSerials == undefined) {
                            this.dataObject.selectedSerials = [];
                        }
                        for (var i = 0; i < this.assignedSerialNumbers.length; i++) {
                            this.dataObject.selectedSerials.push(this.assignedSerialNumbers[i]);
                        }
                    } else {
                        this.dataObject.inspQty = 0;
                    }
                    if (this.assignedSerialNumbers.length == 0 && (!this.dataObject.selectedSerials || this.dataObject.selectedSerials.length == 0)) {
                        this.disOkButton = true;
                    }
                }
            }
            this.disableRetestCheckbox = this.isSerialized && this.dataObject.snSetup.setRetstReinspct === "T" && this.dataObject.snSetup.alwRetstReinspct === "T";
        });
    }

    clickGetSupplierFromReceiver() {
        if (this.componentDetails.serialNumber && this.componentDetails.serialNumber.length > 0 && this.componentDetails.partNumber && this.componentDetails.partNumber.length > 0) {
            let params = {
                "serialnum":    this.componentDetails.serialNumber.toUpperCase(),
                "partNumber":   this.componentDetails.partNumber.toUpperCase(),
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getSupplierFromReceiver(params).then(results => {
                this.componentDetails.supplier = results.data.supplier;
                this.setSiteCodes(results.data.siteCode);
            });
        } else {
            this.warningMessage = "You must enter both a Component Part Number and Component Serial Number to be able to pull in a Supplier and Supplier Site from a matching Receiver Number.";
            angular.element('#warningMess').modal('show');
        }
    }

    clearPartial() {
        //     $log.info('Reset Partial Data');
        //clearing fields one by one. commented out lines are fields,
        //this.dataObject.loginId; //operator
        //this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
        this.dataObject.serialNumberList = null; //this.serialNumberList[0] = null;
        //this.dataObject.password;
        //this.domain.currentOperationInfo.woOperationStepRecord.stepOrder
        //this.serialNumberList[this.serialNumberList.length-1] = null; //don't need if serialNumberList is being reset
        this.dataObject.workCenter = null;
        //this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub
        this.dataObject.partNumber = null;
        this.dataObject.resultRemarks = '';
        this.resultAttachSettings.attachmentGrp = 0;
        this.dataObject.itemMasterPartRev = null;
        this.dataObject.inspQty = 0;
        this.dataObject.defectQty = 0;
        this.dataObject.workOrder = null;
        // this.dataObject.operationCode = null;
        this.dataObject.stepOrderSub = null;
        this.dataObject.stepOrder = null;
        // this.operation = null;
        this.dataObject.selectedDefectCode = 0; //ng-change sets the codeDesc field
        this.selectDefectCode();
        this.dataObject.startingSerial = null;
        this.dataObject.endingSerial = null;
        this.dataObject.inspPartRevision = null;
        this.componentDetails.partNumber = null;
        this.componentDetails.serialNumber = null;
        this.componentDetails.operatorResponsible = null;
        this.componentDetails.refDesignator = null;
        this.componentDetails.dateCode = null;
        this.componentDetails.lotCode = null;
        this.componentDetails.traceCode = null;
        this.componentDetails.supplier = null;
        this.componentDetails.siteCode = null;

        this.isMultiple = false; //set to single Defect
        this.dataObject.isPass = true;
        this.dataObject.component = [];
        //TODO clearing dateCodeEntry, clear other values once this is saved properly.
        this.currentDateCodeEntry = {};
    }
    clearAll() {
        this.clearPartial();
        this.dataObject.loginId = this.userData.loginId;//set to current user
        this.dataObject.password = "";
        this.dataObject.operationCode = null;
        this.dataObject.stepOrderSub = null;
        this.dataObject.stepOrder = null;
        this.dataObject.failureSn = null;
        this.dataObject.failureGrouping = null;
        this.dataObject.isFailChain = false;
        this.dataObject.parentSerialNumber = null;
        this.dataObject.parentPartNumber = null;
        this.clearComponents();
    }

    clearComponents() {
        this.componentDetails.partNumber = null;
        this.componentDetails.serialNumber = null;
        this.componentDetails.refDesignator = null;
        this.componentDetails.dateCode = null;
        this.componentDetails.heatCode = null;
        this.componentDetails.lotCode = null;
        this.componentDetails.traceCode = null;
        this.componentDetails.supplier = null;
        this.componentDetails.siteCode = null;
        this.componentDetails.operatorResponsible = null;
        this.dataObject.selectedDefectCode = JSON.stringify({ "defectCode": '0', "defLongDesc": 'No Defect' });
        this.dataObject.defectCodeDesc = 'No Defect';
        this.dataObject.defectQty = null;
        this.dataObject.component = [];
    }

    okButtonDisable() {
        return !this.dataObject.workOrder || !this.dataObject.operationCode || !this.dataObject.partNumber;
    }

    selectDefectCode() {
        //$log.info("selectDefectCode::dataObject.selectedDefectCode", angular.fromJson(this.dataObject.selectedDefectCode));
        let tempCode = angular.fromJson(this.dataObject.selectedDefectCode);
        if (tempCode) {
            this.dataObject.defectCodeDesc = tempCode.defLongDesc;
        } else {
            this.dataObject.defectCodeDesc = '';
        }

        this.disallowDefectFreeComments = this.dataObject.snSetup.allowCommentWithZeroDefect === "F" && tempCode.defectCode === "0";
        this.resultAttachSettings.isViewOnly = this.disallowDefectFreeComments || this.recordIsViewOnly || this.inspectionViewOnly;
        this.setupRedborders(tempCode);
        if (tempCode) {
            this.setVisibleComponent(tempCode);
        }
        this.setStandardButton(tempCode);
    }

    setupRedborders(selectedDefect) {
        this.validations.inspPartRev.required = this.dataObject.snSetup.showInspectionPartRev === "T";
        this.validations.comSupplier.required = this.dataObject.snSetup.supplierValidate === "V";
        this.validations.comSiteCode.required = (this.dataObject.snSetup.supplierValidate === "V" && this.userData.businessUnitObj.activateSupplierBySiteCode === 'T');
        this.validations.defCode.required = this.dataObject.snSetup.defectValidate === "V";
        this.validations.reqTool.required = this.dataObject.snSetup.gageValidate === "V";

        if (selectedDefect) {
            this.validations.comPartNumber.required = (this.dataObject.snSetup.componentValidate === "V" || (selectedDefect.componentDefect === "T" && selectedDefect.forceCompDetails === "T"));
            this.validations.comRefDes.required = selectedDefect.componentDefect === "T" && selectedDefect.forceCompDetails === "T";
            this.validations.comSn.required = selectedDefect.componentDefect === "T" && selectedDefect.forceCompDetails === "T";
        } else {
            this.validations.comPartNumber.required = this.dataObject.snSetup.componentValidate === "V";
            this.validations.comRefDes.required = false;
            this.validations.comSn.required = false;
        }
    }

    //settings that need the selected defect for correct calculations
    setVisibleComponent(selectedDefect) {
        let compDefect = false;
        if (selectedDefect) {
            compDefect = selectedDefect.componentDefect === "F";
        }
        this.hideSingle = this.dataObject.snSetup.disableCompDetails === "T" && this.dataObject.snSetup.forceCompDetailsByDefect === "F" &&
            this.dataObject.snSetup.reqCnfmDfctInfo === "F" && compDefect;
    }

    setStandardButton(selectedDefect) {
        let compDefect = false;
        if (selectedDefect) {
            compDefect = selectedDefect.defectCode === "0";
        }
        this.disableStandardRemarkButton = this.dataObject.snSetup.allowCommentWithZeroDefect === "F" && compDefect;
    }

    printLabel() {
        this.messageDialogBoxService.show(this.getVariMessage('CSV_CREATED'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            downloadFileFromServer('POST', 'sn/downloadCSV', this.prepParamsForReport());
        });
    }

    // constructDownloadForm() {
    //     this.API_BASE_URL = this.restService.getUrl();
    //     var url = this.API_BASE_URL + '/sn/downloadCSV';
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm(form);

    //     document.body.appendChild(form);
    //     this.warningMessage = this.vari[0].CSV_CREATED;
    //     angular.element('#warningMess').modal('show');

    //     return form;
    // }

    // addFieldsToDownloadForm(form) {
    //     let params = this.prepParamsForReport();

    //     Object.keys(params).forEach(function (key) {
    //         var value = params[key];

    //         var hiddenField = document.createElement("input");
    //         hiddenField.setAttribute("type", "hidden");
    //         hiddenField.setAttribute("name", key);
    //         hiddenField.setAttribute("value", value);

    //         form.appendChild(hiddenField);
    //     });
    // }

    prepParamsForReport() {
        let params = {};
        params.operator = this.dataObject.loginId ? this.dataObject.loginId : "";
        params.operationCode = this.dataObject.operationCode ? this.dataObject.operationCode : "";
        params.serialNumber = (this.dataObject.serialNumberList && this.dataObject.startingSerial ) ? this.dataObject.startingSerial : "";
        params.partNumber = this.dataObject.partNumber ? this.dataObject.partNumber : "";
        params.defectCode = JSON.parse(this.dataObject.selectedDefectCode).defectCode ? JSON.parse(this.dataObject.selectedDefectCode).defectCode : "";
        params.defectDesc = JSON.parse(this.dataObject.selectedDefectCode).defLongDesc ? JSON.parse(this.dataObject.selectedDefectCode).defLongDesc : "";
        params.retest = this.isRetest;
        params.comments = this.dataObject.resultRemarks ? this.dataObject.resultRemarks : "";

        return params;
    }

    createTimeStamp() {
        let currentTime = moment().format("MMM DD, YYYY") + " at " + moment().format("h:mm:ss A");
        let userData = super.getUser().getUserData();
        let timeStamp = userData.firstName + ' ' + userData.lastName + ' ' + currentTime;
        let input = document.getElementById("resultsMemo");

        if (input === undefined) {
            return;
        }
        let scrollPos = input.scrollTop;
        let pos = 0; // holds current cursor position
        let browser = ((input.selectionStart || input.selectionStart == "0") ?
            "ff" : (document.selection ? "ie" : false));
        if (browser == "ie") { // pre IE9
            input.focus();
            let range = document.selection.createRange();
            range.moveStart("character", -input.value.length);
            pos = range.text.length;
        } else {
            pos = input.selectionStart;
        }

        // if the text in this.resultRemarks does not have a line break
        // at the end, put one there.
        let remarks = this.dataObject.resultRemarks;
        if (remarks && remarks.indexOf('\n') < remarks.length - 1) {
            remarks = remarks + '\n';
            if (pos != 0) {
                pos++; // add 1 to the cursor position for the line break
            }
        }
        var front = remarks ? remarks.substring(0, pos) : ''; // text before the cursor (plus \n)
        var back = remarks ? remarks.substring(pos, remarks.length) : ''; // text after the cursor
        input.value = front + timeStamp + "\n" + back; // new text with time stamp

        pos = pos + timeStamp.length;
        if (browser == "ie") { // pre IE9
            input.focus();
            let range = document.selection.createRange();
            range.moveStart("character", -input.value.length);
            range.moveStart("character", pos);
            range.moveEnd("character", 0);
            range.select();
        } else {
            // put cursor at next position after time stamp
            input.selectionStart = pos + 1;
            input.selectionEnd = pos + 1;
            input.focus();
        }
        input.scrollTop = scrollPos;
        // $log.info(angular.element(input).val());
        this.dataObject.resultRemarks = input.value || '';
    }

    launchTcDetail() {
        if (this.isMultiple) {
            getGridInstance(this.multiDefectGridContainer).saveEditData();
        }
        let params = {
            "fromState": 'app.testinspect.testinspectcreate',
            "serials":   this.dataObject.selectedSerials
        };
        this.$state.go('app.traceableconfiguration.tclist', { "data": params });
    }
    navToTCDetail() {
        this.launchTcDetail();
    }

    hideSerialBtn() {
        return !this.dataObject.workOrder || !this.dataObject.operationCode;
    }

    clickSubmitSN(allowOpenNc) {
        this.dataObject.serialNumberList = this.assignedSerialNumbers;
        this.openNcSnList = [];
        let params = {
            "workOrder":     this.dataObject.workOrder,
            "businessUnit":  this.userData.businessUnit,
            "serialNumbers": this.dataObject.serialNumberList,
        };
        this.dataService.getOpenNcSnList(params).then(result => {
            this.openNcSnList = result.data.openNcList;
            if (this.openNcSnList && this.openNcSnList.length == 0) {
                //if no openSn, just complete
                if (this.dataObject.serialNumberList) {
                    this.checkforNotCompeteSnOperations(this.dataObject.serialNumberList);
                }
            } else {
                //if warn is true and allowOpen is true, display warning modal to decide if they proceed.
                if (this.operation.warnOfOpenNc == "T" && this.operation.allowProWOpennc == "T" && !allowOpenNc) {
                    this.warningMessage = this.vari[0].WARN_MSG_WHEN_OPEN_NC.replace("%1%", this.openNcSnList.toString());
                    angular.element("#openNCSNproceedModal").modal("show");
                }   // eslint-disable-line
                //if warn is true allowOpen is false, show "not allowed" modal
                else if (this.operation.warnOfOpenNc == "T" && this.operation.allowProWOpennc == "F") {
                    this.warningMessage = this.vari[0].PREVENT_PROCESS_OPEN_NC_SN.replace("%1%", this.openNcSnList.toString());
                    angular.element("#openNCSNNotAllowedModal").modal("show");
                }  // eslint-disable-line
                //if allowOpen is still false show "not allowed" modal
                else if (this.domain.operation.warnOfOpenNc == "F" && this.operation.allowProWOpennc == "F") {
                    this.warningMessage = this.vari[0].PREVENT_PROCESS_OPEN_NC_SN.replace("%1%", this.openNcSnList.toString());
                    angular.element("#openNCSNNotAllowedModal").modal("show");
                }  // eslint-disable-line
                //if warn is false, and allow is true, just do it.
                else if ((this.operation.warnOfOpenNc == "F" && this.operation.allowProWOpennc == "T") || allowOpenNc) {
                    if (this.dataObject.serialNumberList) {
                        this.checkforNotCompeteSnOperations(this.dataObject.serialNumberList);
                    }
                }
            }
        });
    }

    checkforNotCompeteSnOperations(serialNumberList) {
        if ("T" == this.operation.preventIfPriorIncomplete) {
            let openParams = {
                "workOrder":     this.dataObject.workOrder,
                "routeRev":      this.routeRev,
                "businessUnit":  this.userData.businessUnit,
                "serialNumList": this.assignedSerialNumbers,
                "operationCode": this.dataObject.operationCode,
                "stepOrder":     this.dataObject.stepOrder,
                "stepOrderSub":  this.dataObject.stepOrderSub,
            };

            this.dataService.getNotCompleteSnOperations(openParams).then(result => {
                this.warningMessage = "";
                this.additionalDataMessage = "";
                if (result.data.snOperationList.length > 0) {
                    var snOpList = this.sortSerialNum(result.data.snOperationList);
                    for (var i = 0; i < snOpList.length; i++) {//go through the list
                        var serialNum = snOpList[i].serialNum;
                        var serialNumOpList = snOpList[i].operationList.length > 0 ? snOpList[i].operationList : null;
                        var message = "";
                        if (serialNumOpList) {
                            message += this.vari[0].SERIAL_NUMBER + " " + serialNum + ":\n";
                            for (var j = 0; j < serialNumOpList.length; j++) {
                                var opMessage = this.vari[0].OPERATION + ": " + serialNumOpList[j].operationCode
                                    + this.vari[0].STEP_ORDER + ": " + serialNumOpList[j].stepOrder
                                    + this.vari[0].SUB_STEP + ": " + serialNumOpList[j].stepOrderSub;
                                if (serialNumOpList[j].isNeedsOpControlInsp && !serialNumOpList[j].opControlInspection
                                    && serialNumOpList[j].isNeedsOpControlMfg && !serialNumOpList[j].opControlManufacturing) {
                                    opMessage += " " + this.vari[0].NEEDS_MFG_AND_INSPECTION_SIGNOFF;
                                } else if (serialNumOpList[j].isNeedsOpControlInsp && !serialNumOpList[j].opControlInspection) {
                                    opMessage += " " + this.vari[0].NEEDS_INSPECTION_SIGNOFF;
                                } else if (serialNumOpList[j].isNeedsOpControlMfg && !serialNumOpList[j].opControlManufacturing) {
                                    opMessage += " " + this.vari[0].NEEDS_MANUFACTURE_SIGNOFF;
                                } else {
                                    opMessage += " " + this.vari[0].NEEDS_TO_BE_COMPLETED;
                                }
                                opMessage += "\n";
                                message += opMessage;
                            }
                            this.additionalDataMessage += message;
                        }
                    }
                    if (this.additionalDataMessage != "") {
                        this.warningMessage += this.vari[0].SN_OPERATIONS_NOT_COMPLETED;
                        angular.element("#notCompleteSnOperations").modal("show");
                    }
                    this.selectedSerialNumberListUpdate(serialNumberList);
                } else {
                    this.selectedSerialNumberListUpdate(serialNumberList);
                }
            });
        } else {
            this.selectedSerialNumberListUpdate(serialNumberList);
        }
    }

    selectedSerialNumberListUpdate(selectedSerialNumbers) {
        this.dataObject.inspQty = selectedSerialNumbers.length;
        if (this.dataObject.inspQty > 0) {
            this.disableStartingSN = true;
        }
        this.dataObject.selectedSerials = [];
        for (var i = 0; i < selectedSerialNumbers.length; i++) {
            this.dataObject.selectedSerials.push(selectedSerialNumbers[i]);
        }

        this.setRetestReinspect(this.dataObject.selectedSerials);
        angular.element('#serialCompletionModal').modal('hide');
    }

    sortSerialNum(snOpList) {
        snOpList.sort(function (a, b) {
            if (a.serialNum < b.serialNum) {
                return -1;
            }
            if (a.serialNum > b.serialNum) {
                return 1;
            }
        });
        return snOpList;
    }

    shopData() {
        if (this.dataObject && this.dataObject.workOrder) {
            let params = {
                "operationCode": this.dataObject.operationCode,
                "stepOrder":     this.dataObject.stepOrder,
                "stepOrderSub":  this.dataObject.stepOrderSub,
                "partNumber":    this.dataObject.partNumber,
                "workOrder":     this.dataObject.workOrder,
                "businessUnit":  this.userData.businessUnit
            };
            this.dataService.getShopRecordToolsData(params)
                .then(data => {
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element("#warningMess").modal("show");
                    } else {
                        angular.element("#shopDataModal").modal("show");
                        if (data.data.sfeToolUsage) {
                            this.shopToolsGridData = data.data.sfeToolUsage;
                        } else {
                            this.shopToolsGridData = [];
                        }
                        this.shopToolsGridConfig = this.getShopToolsGridConfig();
                    }
                });
        } else {
            angular.element("#shopDataModal").modal("show");
            this.shopToolsGridData = [];
            this.shopToolsGridConfig = this.getShopToolsGridConfig();
        }
    }

    getShopToolsGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getShopDataCollectionGridColumns(this.vari[0]);
        gridConfig.onRowClick = (e) => {
            console.log("row click");
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        return gridConfig;
    }

    getShopDataCollectionGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.TOOL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang.DESCRIPTION
            },
        ];
        return columns;
    }

    navigateToCreateNC(ncCreateObj, nonconformanceListDto, ncSerial, ipStateData, fromState) {
        var params = { "ncCreateObj": ncCreateObj, "nonconformanceListDto": nonconformanceListDto, "ncSerial": ncSerial, "ipStateData": ipStateData, fromState };
        //save current state
        this.saveCurrentState();
        //this.saveCurrentState();
        $log.info('navigateToCreateNC', [ ncCreateObj, nonconformanceListDto, ncSerial, ipStateData, fromState ]);
        this.$state.go('app.testinspect.testinspectnccreate', { "data": params });
    }

    saveCurrentState() {
        let dataObj = angular.copy(this.dataObject);
        let param = {
            "componentDetails": this.componentDetails,
            "dataObject":       dataObj
        };
        this.domain.currentTestInspection = param;
        this.domain.operation = this.operation;
        this.domain.isMultiple = this.isMultiple;
        this.domain.workOrder = this.workOrder;
    }

    doCreateNC() {
        let traceableElements = [];
        if (this.isSerialized) {
            this.dataObject.selectedSerials.forEach(serial => {
                traceableElements.push({
                    "businessUnit":      this.userData.businessUnit,
                    "transactSn":        0,
                    "serialNumber":      serial,
                    "dateCode":          null,
                    "heatCode":          null,
                    "lotCode":           null,
                    "traceCode":         null,
                    "quantity":          1,
                    "modLinkTransactSn": 0,
                    "modLinkFrom":       "SN"
                });
            });
        }

        let defects = [];
        if (this.isMultiple) {
            this.dataObject.component.forEach(row => {
                let param = {
                    "serials":                  this.dataObject.selectedSerials,
                    "defectCode":               row.defectCode,
                    "defectQty":                row.defectQty,
                    "snSpecialInstructionText": this.dataObject.snSpecialInstructionHtmlText,
                    "resultRemarks":            this.dataObject.resultRemarks,
                    "loginId":                  this.dataService.getUser().getLoginId(),
                    "partNumber":               row.partNumber,
                    "serialNumber":             row.serialNumber,
                    "refDesignator":            row.refDesignator,
                    "supplier":                 null,
                    "siteCode":                 null,
                    "isNcRequired":             row.isNcRequired
                };
                if (param.isNcRequired == true) {
                    defects.push(this.testInspectService.createNCDefectRecord(param));
                }
            });
        } else {
            let param = {
                "serials":                  this.dataObject.selectedSerials,
                "defectCode":               JSON.parse(this.dataObject.selectedDefectCode).defectCode,
                "defectQty":                this.dataObject.defectQty,
                "snSpecialInstructionText": this.dataObject.snSpecialInstructionHtmlText,
                "resultRemarks":            this.dataObject.resultRemarks,
                "loginId":                  this.dataService.getUser().getLoginId(),
                "partNumber":               this.componentDetails.partNumber,
                "serialNumber":             this.componentDetails.serialNumber,
                "refDesignator":            this.componentDetails.refDesignator,
                "supplier":                 this.componentDetails.supplier,
                "siteCode":                 this.componentDetails.siteCode
            };
            defects.push(this.testInspectService.createNCDefectRecord(param));
        }

        let nonconformanceListDto = {
            "modLinkSn":         null,
            "modLinkFrom":       "SN",
            "isSerialized":      this.isSerialized,
            "lotQty":            this.dataObject.inspQty,
            "ncQtyNc":           this.dataObject.inspQty,
            "ncQtyInsp":         this.dataObject.inspQty,
            "traceableElements": traceableElements,
            "defects":           defects,
            "partNumber":        this.dataObject.partNumber,
            "workOrder":         this.dataObject.workOrder,
            "operationCode":     this.dataObject.operationCode,
            "stepOrder":         this.dataObject.stepOrder,
            "subStepOrder":      this.dataObject.stepOrderSub,
            "lineNumber":        0,
            "releaseNumber":     0
        };
        //if (this.isSerialized){
        setTimeout(() => {
            this.navigateToCreateNC(null, nonconformanceListDto, null, null, 'app.testinspect.testinspectcreate');

            //this.navigateToCreateNC(null, nonconformanceListDto, null, null, 'app.testinspect.testinspectcreate');
        }, 250);
        // } else {
        //     setTimeout(()=>{
        //     this.navigateToQtySelect(nonconformanceListDto, null, 'app.testinspect.testinspectcreate');
        //     }, 250);
        // }
    }

    createNC() {
        let params = this.setBaseParams();

        this.dataService.validateTestInspect(params).then(validRtn => {
            if (!validRtn.data.validated) {
                this.warningMessage = this.getVariMessage(validRtn.data.message);
                if (validRtn.data.message == "YES_NO_VARIABLE") {
                    this.warningMessage = this.warningMessage.replace("%1%", this.getVariMessage(validRtn.data.failedField));
                    this.warningMessOkEvent = this.doCreateNC;
                    angular.element('#warningMessYesNo').modal('show');
                } else {
                    angular.element('#warningMess').on('hidden.bs.modal', (e) => { });
                    angular.element('#warningMess').modal('show');
                }
            } else if (validRtn.data.validated && validRtn.data.askToContinue) {
                this.warningMessage = this.getVariMessage(validRtn.data.message) + "\r Do you wish to continue?";
                this.warningMessOkEvent = this.doCreateNC;
                angular.element('#warningMessYesNo').modal('show');
            } else if (validRtn.data.message && validRtn.data.messageType == 'ERROR') {
                this.warningMessage = this.getVariMessage(validRtn.data.message);
                angular.element('#warningMess').modal('show');
            } else {
                this.doCreateNC();
            }
        });
    }

    getGridConfiguration() {
        let self = this;
        let data = this.dataObject;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.testInspectService.getMultDefectColumns(this.vari[0], data);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            //mode: 'row',
            "mode":                  'batch',
            "allowColumnResizing":   true,
            "allowColumnReordering": true,
            "columnAutoWidth":       false,
            "rowAlternationEnabled": true,
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
        };
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "pageSize": 5
        };
        gridConfig.onCellPrepared = (e) => {
            this.cellPrepared(e);
            if (e.column.dataField == 'partNumber' && e.data) {
                this.selectedRowPartNumber = e.data.partNumber;
                if (this.selectedRowPartNumber !== this.lastPartNumber) {
                    this.validatePartNumber(e);
                }
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            this.editorPreparing(e);
        };
        gridConfig.onEditorPrepared = (e) => {
            this.editorPrepared(e);
        };
        gridConfig.height = 250;
        gridConfig.onEditingStart = (e) => {
            //  $log.info('onEditingStart');
            // let keys =  getGridInstance(this.multiDefectGridContainer).getSelectedRowKeys()[0]
            // if (keys !== e.key) {
            //     this.saveGridRowChanges();
            // }
            //&& keys !== e.key
            if (e.key) {
                getGridInstance(this.multiDefectGridContainer).selectRows(e.key);
            }
        };

        return gridConfig;
    }

    cellPrepared(e) {
        e.cellElement.mousemove(() => {
            if (e.rowType == 'data' && e.column.dataField == 'defectCode') {
                let found = false;
                let tooltip = "";
                // first Item in the list is an empty object.
                for (let i = 1; i < e.column.lookup.dataSource.length && !found; i++) {
                    found = e.column.lookup.dataSource[i].defectCode === e.displayValue;
                    if (found) {
                        tooltip = e.column.lookup.dataSource[i].defLongDesc;
                    }
                }
                if (found) {
                    e.cellElement.attr('title', tooltip);
                }
            }
        });
    }

    editorPreparing(e) {
        if (e.parentType == 'dataRow' && e.dataField == 'defectCode') {
            e.editorOptions.itemTemplate = (itemData, itemIndex, itemElement) => {
                $('<div>')
                    .appendTo(itemElement)
                    .text(itemData.defectCode)
                    .attr('title', itemData.defLongDesc);
            };
        }
        // if (e.dataField == 'defectCode') {
        //     e.editorOptions.onValueChanged = (args) => {
        //         $log.info('onValueChanged', args);
        //         if (e.row.data.ncRequired == true) {
        //             this.dataObject.component[e.row.rowIndex].isNcRequired = true;
        //         }
        //     };
        // }
    }
    editorPrepared(e) {
        if (e.parentType == 'dataRow' && e.dataField == 'defectCode') {
            e.editorElement.dxSelectBox('instance').option('onValueChanged', (evt) => {
                let key = e.row.data;
                //getGridInstance(this.multiDefectGridContainer).getSelectedRowKeys()[0];
                for (var i = 0; i < this.dataObject.defectCodeList.length; i++) {
                    if (this.dataObject.defectCodeList[i].defectCode == evt.value) {
                        key.failChainRequired = this.dataObject.defectCodeList[i].forceFailChain === "T";
                        key.ncRequired = this.dataObject.defectCodeList[i].forceNcCreation === "T";
                        key.isNcRequired = this.dataObject.defectCodeList[i].forceNcCreation === "T";
                        key.defectCode = evt.value;
                    }
                }
                if (e.row) {
                    if (e.row.data.ncRequired == true) {
                        e.component.columnOption("isNcRequired", "allowEditing", false);
                        //e.row.data.isNcRequired = true;
                    } else {
                        e.component.columnOption("isNcRequired", "allowEditing", true);
                    }
                }
            });
        }
        // if user enters a part number and leaves the refDesignator field blank,
        // a modal dialog will prompt the user to select one from a list.
        if (e.parentType == 'dataRow' && e.dataField == 'partNumber' && this.dataObject.snSetup.useRefdesigCompFromBom === 'T') {
            e.editorElement.dxTextBox('instance').option('onValueChanged', (evt) => {
                let key = getGridInstance(this.multiDefectGridContainer).getSelectedRowKeys()[0];
                key.partNumber = evt.value;
                if ((!e.row.data.refDesignator) && (evt.value)) {
                    this.setGridRefDesFromBOM(e);
                }
            });
        }
        // if user enters a refDesignator and leaves the part number field blank,
        // a modal dialog will prompt the user to select one from a list.
        if (e.parentType == 'dataRow' && e.dataField == 'refDesignator' && this.dataObject.snSetup.useRefdesigCompFromBom === 'T') {
            e.editorElement.dxTextBox('instance').option('onValueChanged', (evt) => {
                let key = getGridInstance(this.multiDefectGridContainer).getSelectedRowKeys()[0];
                key.refDesignator = evt.value;
                if ((!e.row.data.partNumber) && (evt.value)) {
                    this.setGridPartFromBOM(e);
                }
            });
        }
    }

    newCopiedItem(toCopy) {
        this.uniqueId += 1;
        let newCopy = angular.copy(toCopy);
        newCopy.uniqueId = this.uniqueId;
        return newCopy;
    }

    addRowToGrid(item) {
        this.dataObject.component.push(item);
        if (item) {
            if (item.ncRequired == true) {
                getGridInstance(this.multiDefectGridContainer).columnOption("isNcRequired", "allowEditing", false);
            } else {
                getGridInstance(this.multiDefectGridContainer).columnOption("isNcRequired", "allowEditing", true);
            }
        }
        getGridInstance(this.multiDefectGridContainer).clearSelection();
        let pageNum = Math.ceil(this.dataObject.component.length / getGridInstance(this.multiDefectGridContainer).pageSize()) - 1;
        getGridInstance(this.multiDefectGridContainer).pageIndex(pageNum);
        getGridInstance(this.multiDefectGridContainer).selectRows(getGridInstance(this.multiDefectGridContainer).keyOf(item));
    }

    clickDefectPlus() {
        //this.saveGridRowChanges();
        this.addRowToGrid(this.newCopiedItem(this.componentItem));
    }

    validatePartNumber(e) {
        if ((this.dataObject.snSetup.componentValidate === 'L' || this.dataObject.snSetup.componentValidate === 'V' || this.dataObject.snSetup.componentValidate === 'N') && (this.componentDetails.partNumber || this.selectedRowPartNumber)) {
            let qryParams = {
                "partNumber": this.componentDetails.partNumber ? this.componentDetails.partNumber : this.selectedRowPartNumber
            };
            this.lastPartNumber = qryParams.partNumber;
            return this.dataService.checkPartNumber(qryParams).then(data => {
                if (data.data.message) {
                    this.validationWarningMessage = this.getVariMessage(data.data.message);
                    this.componentDetails.partNumber = "";
                    if (this.selectedRowPartNumber) {
                        e.data.partNumber = "";
                        e.component.cancelEditData();
                    }
                    this.partNumberField = false;
                    angular.element('#validationWarningMess').modal('show');
                    angular.element('#validationWarningMess').on('hidden.bs.modal', () => {
                        $('#partNumber').focus();
                    });
                } else if (!data.data.isValid && (this.dataObject.snSetup.componentValidate == 'V' || this.dataObject.snSetup.componentValidate == 'N')) {
                    this.validationWarningMessage = this.vari[0].ENTER_VALID_PART_NUMBER;
                    this.componentDetails.partNumber = "";
                    if (this.selectedRowPartNumber) {
                        e.data.partNumber = "";
                        e.component.cancelEditData();
                    }
                    this.partNumberField = false;
                    angular.element('#validationWarningMess').modal('show');
                    angular.element('#validationWarningMess').on('hidden.bs.modal', () => {
                        $('#partNumber').focus();
                    });
                } else if (!data.data.isValid && this.dataObject.snSetup.componentValidate == 'L') {
                    this.gridInstanceTemp = e;
                    this.validationWarningMessage = this.vari[0].YES_NO_PART_NUMBER;
                    angular.element('#validationWarningMessYesNo').modal('show');
                    this.partNumberField = true;
                }
            });
        }
    }

    clickDefectMinus() {
        $log.info("clickDefectMinus");
        let keys = getGridInstance(this.multiDefectGridContainer).getSelectedRowKeys();
        if (keys[0]) {
            getGridInstance(this.multiDefectGridContainer).deleteRow(getGridInstance(this.multiDefectGridContainer).getRowIndexByKey(keys[0]));
        }
        getGridInstance(this.multiDefectGridContainer).saveEditData();
    }

    createNCButtonClick() {
        $log.info("createNCButtonClick");
        if (this.isMultiple) {
            getGridInstance(this.multiDefectGridContainer).saveEditData();
        }
        this.createNC();
    }

    saveResultAttachments(attachmentGrp) {
        $log.info('saveResultAttachments');
        this.dataObject.resultAttachmentGrp = attachmentGrp;
    }

    addTool() { //Validate entered Tool Number and save.
        if (this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated) {
            this.toolNumEntry.toolNum = lodash.toUpper(this.toolNumEntry.toolNum);
            this.validateAndSaveToolNumberEntry();
        }
    }

    validateAndSaveToolNumberEntry() {
        //Check for duplicate entry for this operation.
        this.toolNumEntry.toolBeingValidated = true;
        this.validateToolNumber(this.toolNumEntry.toolNum, this.shopToolsGridData, this.dataObject.snSetup.gageValidate).then(validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            $('#txtToolNumber').focus();
            this.focusId = "txtToolNumber";
            if (!validation.validated) {
                this.toolNumEntry.toolBeingValidated = false;
                let str = this.getVariMessage(validation.message);
                this.warningMessage = str.replace("%1%", this.vari[0].TOOL_NUMBER + " " + this.toolNumEntry.toolNum);
                if (validation.askToContinue) {
                    this.warningMessOkEvent = this.saveToolNumEntered;
                    angular.element('#warningMessYesNo').modal('show');
                } else {
                    angular.element('#warningMess').modal('show');
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                this.saveToolNumEntered(this.toolNumEntry, this.shopToolsGridData);
            }
        });
    }

    validateToolNumber(toolNum, toolUsage, gageValidate) {
        var deferred = this.$q.defer();
        let validation = {};
        const dupExits = toolUsage.some(row => {
            return (row.toolNum === toolNum);
        });

        if (dupExits) {
            validation.validated = false;
            validation.message = "The Asset Number " + toolNum + ", has already been entered.";
            validation.askToContinue = false;
            validation.toolNumDesc = "";
            deferred.resolve(validation);
        } else {
            this.doToolValidation(toolNum, gageValidate).then(result => {
                deferred.resolve(result);
            });
        }
        return deferred.promise;
    }

    openAssetNumberFindForm() {
        if (!this.toolNumEntry.toolBeingValidated) {
            this.findFormLoaded.assetNumberFindForm = true;
            this.timeout(() => {
                angular.element('#assetNumberQuery').modal('show');
                openAssetNumberFindForm(this, false, null, null);
            }, 0);
        }
    }

    assetNumberFindFormGridClickOK(dataList, multiple) {
        if (dataList && dataList.length > 0) {
            this.toolNumEntry.toolNum = dataList[0].toolNum;
        }
        angular.element('#assetNumberQuery').modal('hide');
    }

    doToolValidation(toolNum, gageValidate) {
        //call server to validate tool and skill.
        return this.dataService.validateToolNumber(toolNum, gageValidate).then(result => {
            return { "validated": result.data.validated, "message": result.data.message, "askToContinue": result.data.askToContinue, "toolNumDesc": result.data.toolNumDesc };
        });
    }

    saveToolNumEntered(toolNumEntry, shopToolsGridData) {
        //add tool to grid.
        let self = this;
        let newTool = {
            "moduleSn":        0,
            "module":          "SN",
            "toolNum":         toolNumEntry.toolNum,
            "loginid":         this.userData.loginId,
            "dateUsed":        0,
            "businessUnit":    this.userData.businessUnit,
            "partNumber":      this.dataObject.partNumber,
            "workOrder":       this.dataObject.workOrder,
            "operation":       this.dataObject.operationCode,
            "stepOrder":       this.dataObject.stepOrder,
            "stepOrderSub":    this.dataObject.stepOrderSub,
            "gtMasterUsagePk": 0
        };
        $log.info('New Tool entered. ', newTool);
        //Save to database
        return this.saveTool(newTool).then(result => {
            if (result.sfeToolUsageDTO) {
                self.shopToolsGridData.push(result.sfeToolUsageDTO);
            }
        }).then(() => {
            //angular.element('#shopToolsGridContainer').dxDataGrid('instance').refresh();
            this.toolNumEntry.toolBeingValidated = false;
            $('#txtToolNumber').focus();
            this.toolNumEntry.toolNum = ""; //clear tool entered so the user can scan another tool.
            this.toolNumEntry.toolNumDesc = "";
        });
    }

    saveTool(sfeToolUsageRec) {
        return this.dataService.sfeSaveTool(sfeToolUsageRec).then(result => result.data);
    }

    deleteTool() {
        let self = this;
        let dataGrid = getGridInstance(self.shopToolsGridContainer);
        let rows = dataGrid.getSelectedRowKeys();
        let toolRow = rows[0];
        if (toolRow) {
            this.deleteToolData(toolRow.toolNum, this.shopToolsGridData);
        }
    }

    deleteToolData(toolNum, shopToolsGridData) {
        let index = -1;
        for (let i = 0; (i < shopToolsGridData.length) && (index == -1); i++) {
            if (shopToolsGridData[i].toolNum === toolNum) {
                index = i;
            }
        }

        if (index > -1) {
            let params = {
                "toolNum":      shopToolsGridData[index].toolNum,
                "operation":    this.dataObject.operationCode,
                "stepOrder":    this.dataObject.stepOrder,
                "stepOrderSub": this.dataObject.stepOrderSub,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.sfeDeleteTool(params).then(result => result.data); //Delete from database.
            shopToolsGridData.splice(index, 1); //Delete tool from tool storage array.
        }
    }
    showStandardText() {
        this.standardTextGridConfig = this.geStandardTextGridConfig();
        this.standardTextGridData = this.dataObject.standardRemarksList;
        angular.element('#standardTextSelect').modal('show');
    }

    geStandardTextGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.testInspectService.getStandardRemarkColumns(this.vari[0]);
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            e.component.selectRowsByIndexes(0);
        };
        gridConfig.paging = {
            "pageSize": 3
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
                this.getStandardRemarkMemo(e.selectedRowsData[0]);
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getStandardRemarkMemo(selectedRowData) {
        let parms = {
            "rStatus":      'A',
            "mtsn":         selectedRowData.standardTextMtsn,
            "moduleType":   'G',
            "businessUnit": selectedRowData.businessUnit  //JPC 3/8/16 Standard Remarks can be lbu or mbu.
        };
        $log.info('TestInspectCreateController::getStandardRemarkMemo()', angular.toJson(selectedRowData));
        this.dataService.getStandardRemarkMemo(parms)
            .then(data => {
                this.standardRemarkModalValue = (data.data.text || '');
            });
        this.standardRemarkAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    }

    appendStandardRemarkModalValue() {
        this.dataObject.resultRemarks = (this.dataObject.resultRemarks || '') + '\n' + (this.standardRemarkModalValue || '');
        if (this.standardRemarkAttachSettings.attachmentGrp != 0) {
            this.testInspectService.appendStandardRemarkModalValue(this.standardRemarkAttachSettings, this.resultAttachSettings, this.dataObject.resultAttachmentGrp);
        }
    }

    copyDefectButtonClick() {
        $log.info("copyDefectButtonClick");
        this.saveGridRowChanges();
        let keys = getGridInstance(this.multiDefectGridContainer).getSelectedRowKeys();
        if (keys[0]) {
            this.addRowToGrid(this.newCopiedItem(keys[0]));
        }
    }

    saveGridRowChanges() {
        //First save puts the data into the grid object 2nd save happens after any case changes are made.
        getGridInstance(this.multiDefectGridContainer).saveEditData();
        let keys = getGridInstance(this.multiDefectGridContainer).getSelectedRowKeys();
        if (keys[0]) {
            this.testInspectService.defectToCase(keys[0]);
            getGridInstance(this.multiDefectGridContainer).saveEditData();
        }
    }

    manageAssignedUnassignedSerials(arrayFrom, arrayTo, selectedOpts) {
        let selectedSerials = [];
        if (selectedOpts) {
            for (let i = 0; i < selectedOpts.length; i++) {
                let elementIndex = arrayFrom.indexOf(selectedOpts[i].value);
                if (elementIndex > -1) {
                    arrayTo.push(arrayFrom[elementIndex]);
                    arrayFrom.splice(elementIndex, 1);
                }
            }
            this.dataObject.inspQty = this.assignedSerialNumbers.length;
            if (this.assignedSerialNumbers.length == 0) {
                this.disOkButton = true;
            } else {
                this.disOkButton = false;
            }
        }
    }

    snCompletionRight() {
        var selectedOpts = $('#unassignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.serialNumbers, this.assignedSerialNumbers, selectedOpts);
    }

    snCompletionRightAll() {
        var selectedOpts = $('#unassignedSerial option:enabled');
        this.manageAssignedUnassignedSerials(this.serialNumbers, this.assignedSerialNumbers, selectedOpts);
    }

    snCompletionLeft() {
        var selectedOpts = $('#assignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.assignedSerialNumbers, this.serialNumbers, selectedOpts);
    }

    snCompletionLeftAll() {
        var selectedOpts = $('#assignedSerial option');
        this.manageAssignedUnassignedSerials(this.assignedSerialNumbers, this.serialNumbers, selectedOpts);
    }
    inputSerial() {
        var found = false;
        var selectedOpts = $('#assignedSerial option');
        for (var i = 0; i < selectedOpts.length; i++) {
            if (selectedOpts[i].value == $('#inputAssignedSerial').val()) {
                this.manageAssignedUnassignedSerialsInput(this.assignedSerialNumbers, this.serialNumbers, selectedOpts[i]);
                $('#inputAssignedSerial').val("");
            }
        }
        if (found == false) {
            selectedOpts = $('#unassignedSerial option');
            // console.log($('#inputAssignedSerial').val());
            for (let i = 0; i < selectedOpts.length; i++) {
                if (selectedOpts[i].value == $('#inputAssignedSerial').val()) {
                    this.manageAssignedUnassignedSerialsInput(this.serialNumbers, this.assignedSerialNumbers, selectedOpts[i]);
                    $('#inputAssignedSerial').val("");
                }
            }
        }
    }

    manageAssignedUnassignedSerialsInput(arrayFrom, arrayTo, selectedOpts) {
        if (selectedOpts) {
            let elementIndex = arrayFrom.indexOf(selectedOpts.value);
            if (elementIndex > -1) {
                arrayTo.push(arrayFrom[elementIndex]);
                arrayFrom.splice(elementIndex, 1);
            }
        }
    }

    defaultWarningOkEvent() { }

    warningMessOkClick() {
        this.warningMessOkEvent(this.toolNumEntry, this.shopToolsGridData);
        this.warningMessOkEvent = this.defaultWarningOkEvent;
    }

    warningMessNoClick() {
        if (this.isToolsValidationFail) {
            angular.element("#shopDataModal").modal("show");
        }
    }

    updateDataGripdDefectCodeDropDown() {
        let dataGrid = getGridInstance(this.multiDefectGridContainer);
        let dataSource = dataGrid.getDataSource() ? dataGrid.getDataSource().items() : [];
        dataGrid.beginUpdate();
        dataGrid.columnOption('defectCode', 'lookup.dataSource', this.dataObject.defectCodeList);
        dataGrid.option('dataSource', []);
        dataGrid.option('dataSource', dataSource);
        dataGrid.endUpdate();
    }

    updatePartNumber(partNumber) {
        this.componentDetails.partNumber = partNumber;
    }

    updateSerialNumber(serialNumber) {
        this.componentDetails.serialNumber = serialNumber;
    }

    openDateCodeEntry() {
        this.currentDateCodeEntry = angular.copy(this.dateCodeEntry);
    }

    saveDateCodeEntry() {
        if (this.currentDateCodeEntry.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.currentDateCodeEntry.partNumber);
        }
        this.dateCodeEntry = angular.copy(this.currentDateCodeEntry);
    }
    resetDateCodeEntry() {
        this.currentDateCodeEntry = angular.copy(this.dateCodeEntry);
    }

    loginIdFieldChange() {
        if (this.dataObject.loginId === "") {
            this.dataObject.password = "";
        }
        if (this.dataObject.loginId !== this.userData.loginId) {
            this.readOnlyPasswordField = false;
        } else {
            this.readOnlyPasswordField = true;
        }
    }

    validateLoginPwd() {
        if (this.dataObject.loginId && this.dataObject.password) {
            let params = {
                "loginId":  this.dataObject.loginId,
                "password": this.dataObject.password
            };
            this.dataService.supervisorAuthenticate(params).then(data => {
                if (data.data.message == "INVALID_LOGIN_PASS") {
                    this.warningMessage = this.vari[0].INVALID_LOGIN_PASS;
                    angular.element('#warningMess').modal('show');
                } else if (data.data.message == "CONTACT_SYSTEM_ADMIN") {
                    this.warningMessage = this.vari[0].CONTACT_SYSTEM_ADMIN;
                    angular.element('#warningMess').modal('show');
                } else if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.readOnlyPasswordField = true;
                }
            });
        } else {
            if (!this.readOnlyPasswordField) {
                this.warningMessage = this.vari[0].INVALID_LOGIN_PASS;
                angular.element('#warningMess').modal('show');
            }
        }
    }

    partNumberExit() {
        $log.info("partNumberExit");
        if (this.componentDetails.partNumber && this.componentDetails.partNumber.length > 0 && this.componentDetails.partNumber !== this.lastPartNumber) {
            this.validatePartNumber();
            this.lastPartNumber = this.componentDetails.partNumber;
            this.setComponentRefDesFromBOM();
        }
    }

    setComponentRefDesFromBOM() {
        if ((this.componentDetails.partNumber)
            && (!this.componentDetails.refDesignator)
            && (this.dataObject.snSetup.useRefdesigCompFromBom === 'T')) {
            let qryParams = {
                "partNumber":   this.componentDetails.partNumber,
                "component":    this.componentDetails.partNumber ? this.componentDetails.partNumber.toUpperCase() : "",
                "businessUnit": this.dataService.getUser().getUserData().businessUnit
            };
            this.fromGridRefDes = 'false';
            return this.testInspectService.getComponentRefDesFromBOM(qryParams).then(data => {
                if (data.snRefDesignators && data.snRefDesignators.length !== 0) {
                    if (data.snRefDesignators.length == 1) {
                        this.componentDetails.refDesignator = data.snRefDesignators[0].llRefDesignator;
                    } else {
                        this.initializeRefDesModal(this.componentDetails.partNumber);
                        this.BOMRefDesList = data.snRefDesignators;
                        this.refDesGrid().option('dataSource', this.BOMRefDesList);
                        angular.element("#tiBomRefDes").modal("show");
                    }
                }
            });
        }
    }

    refDesGrid() {
        return $('#tiBOMGridContainer').dxDataGrid('instance');
    }

    initializeRefDesModal(partNumber) {
        this.BOMRefDesList = [];
        this.tiRefDesRowSelected = 'false';
        this.BOMPartNumber = partNumber;
    }

    componentRefDesModalSubmit() {
        $log.info("componentRefDesModalSubmit");
        let keys = this.refDesGrid().getSelectedRowKeys();
        if (keys[0]) {
            let selectedRow = this.refDesGrid().getRowIndexByKey(keys[0]);
            this.componentDetails.refDesignator = this.refDesGrid().cellValue(selectedRow, 'llRefDesignator');
        }
        angular.element('#tiBomRefDes').modal('hide');
    }

    gridRefDesModalSubmit() {
        $log.info("gridRefDesModalSubmit");
        angular.element('#tiBomRefDes').modal('hide');
        let keys = this.refDesGrid().getSelectedRowKeys(); // selected keys from modal grid
        if (keys[0]) {
            this.setGridRefDesignator(keys[0].llRefDesignator);
        }
    }
    setGridRefDesignator(refDes) {
        let gridKeys = getGridInstance(this.multiDefectGridContainer).getSelectedRowKeys(); // selected keys from primary grid
        if (refDes && gridKeys[0]) {
            gridKeys[0].refDesignator = refDes;
        }
    }

    clickCancelBOMRef() {
        $log.info("clickCancelBOMRef");
        angular.element('#tiBomRefDes').modal('hide');
    }

    clearPopups() {
        if (this.dataObject.operationCustomPopup && this.dataObject.operationCustomPopup.numericFields) {
            this.dataObject.operationCustomPopup.numericFields.forEach(function (item) {
                item.value = null;
            });
        }
        if (this.dataObject.operationCustomPopup && this.dataObject.operationCustomPopup.textFields) {
            this.dataObject.operationCustomPopup.textFields.forEach(function (item) {
                item.value = null;
            });
        }
        this.dataObject.tIPopup = {
            "chamber": null,
            "station": null,
            "temp":    null,
            "testSet": null,
            "channel": null,
            "voltage": null,
            "system":  null,
            "cycle":   null,
            "vib":     null,
            "notes":   null
        };
    }

    setRetestReinspect(serials) {
        if (this.dataObject.snSetup) {
            this.testInspectService.setRetestReinspect(serials, this.dataObject.snSetup.setRetstReinspct, this.dataObject).then(result => {
                this.isRetest = result;
            });
        } else {
            this.isRetest = false;
        }
    }

    getWorkOrder() {
        if ((this.dataObject.startingSerial && this.dataObject.snSetup.snUniqueOrSnPn == 'S') || (this.dataObject.startingSerial && this.dataObject.partNumber)) {
            let params = {
                'serialNumber': this.dataObject.startingSerial,
                'partNumber':   this.dataObject.partNumber,
                'businessUnit': this.userData.businessUnit
            };
            this.dataService.getTestInspectSerialAssign(params)
                .then(results => {
                    let data = results.data;
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMess').modal('show');
                    } else if (!data.gSerialAssign || !data.gWorkOrders) {
                        this.validationWarningMessage = "No valid Work Order found for matching Serial Number and Part Number";
                        angular.element("#validationWarningMess").modal("show");
                    } else {
                        this.workOrder = data.gWorkOrders;
                        this.dataObject.workOrder = data.gWorkOrders.workOrder;
                        this.dataObject.partNumber = data.gWorkOrders.partNumber;
                        this.getSelectedSerials();
                        if (!this.dataObject.isSerialOnly) {
                            this.openWorkOrderOperationStepFindForm();
                        }
                    }
                });
        }
    }

    openOperationFindForm() {
        if (this.dataObject.workOrder) {
            this.openWorkOrderOperationStepFindForm();
        } else {
            this.openOperationCodeFindForm();
        }
    }

    openOperationCodeFindForm() {
        this.findFormLoaded.operationFindForm = true;
        this.timeout(() => {
            let findFormParams = {};
            findFormParams.appliesTo = [ "APPLIES_TO_ROUTING" ];
            openOperationFindForm(this, findFormParams);
            this.timeout(() => {
                angular.element("#OperationFind").modal("show");
            }, 0);
        }, 0);
    }

    selectOperationFind(selectRow) {
        angular.element("#OperationFind").modal("hide");
        if (selectRow && selectRow.length > 0) {
            if (selectRow[0].appliesToRouting == 'T') {
                this.dataObject.operationCode = selectRow[0].operationCode;
                this.getDefectCodeList();
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_SERIALIZED_TEST_INSPECTION'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    openWorkOrderOperationStepFindForm() {
        if (this.dataObject.workOrder) {
            this.findFormLoaded.workOrderOperationStepsFindForm = true;
            this.timeout(() => {
                angular.element('#workOrderOperationStepsQuery').modal('show');
                let lookUpParams = {
                    'workOrder': this.dataObject.workOrder
                };
                openWorkOrderOperationStepsFindForm(this, false, lookUpParams);
            }, 0);
        }
    }

    workOrderOperationStepsFindFormGridClickOK(selectedData) {
        angular.element('#workOrderOperationStepsQuery').modal('hide');
        if (selectedData && selectedData.length > 0) {
            let params = {
                "operation":    selectedData[0].operationCode,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getOperation(params).then(result => result.data).then(data => {
                if (data && !data.message) {
                    if (data.appliesToRouting == 'T') {
                        let selectedOperation = selectedData[0];
                        this.dataObject.operationCode = selectedOperation.operationCode;
                        this.dataObject.stepOrder = selectedOperation.stepOrder;
                        this.dataObject.stepOrderSub = selectedOperation.stepOrderSub;
                        this.getDefectCodeList();
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_SERIALIZED_TEST_INSPECTION'), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
            });
        }
    }

    operationCodeBlurred () {
        if (this.dataObject.operationCode) {
            let params = {
                "operation":    this.dataObject.operationCode,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getOperation(params).then(result => result.data).then(data => {
                if (data && !data.message) {
                    if (data.appliesToRouting == 'T') {
                        this.getDefectCodeList();
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_SERIALIZED_TEST_INSPECTION'), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                            this.timeout(() => {
                                $('#operationCode').focus();
                            }, 100);
                        });
                    }
                } else if (data && data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                        this.timeout(() => {
                            $('#operationCode').focus();
                        }, 100);
                    });
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage('ENTER_VALID_OPERATION'), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                        this.timeout(() => {
                            $('#operationCode').focus();
                        }, 100);
                    });
                }
            });
        }
    }

    openPartFindForm () {
        this.findFormLoaded.partNumberFindForm = true;
        this.timeout(() => {
            openPartNumberFindForm( this, true );
        }, 0);
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0] && rowData[0].partNumber &&  rowData[0].partNumber !== this.lastPartNumber) {
            this.dataObject.partNumber = rowData[0].partNumber;
            this.dataObject.itemMasterPartRev = rowData[0].partRevision;
            this.lastPartNumber = this.dataObject.partNumber;
            this.getWorkOrder();
        }
    }

    getPartNumber() {
        if (this.dataObject.partNumber) {
            if (!this.partNumberList) {
                let params = {
                    "businessUnit": this.userData.businessUnit,
                    "altMfgPart":   null,
                    "isTypeAhead":  false,
                };
                this.dataService.getPartNumberList(params)
                    .then(data => {
                        if (data.data.message) {
                            this.validationWarningMessage = data.data.message;
                            this.dataObject.partNumber = null;
                            angular.element('#validationWarningMess').modal('show');
                        } else {
                            this.partNumberList = data.data.gItemMasterList;
                            this.populatePartNumberFields();
                        }
                    });
            } else {
                this.populatePartNumberFields();
            }
        }
    }

    validateWorkOrder() {
        if (this.dataObject.workOrder) {
            //if (!this.workOrderList) {
                let params = {
                    "businessUnit": this.userData.businessUnit,
                    "workOrder":    this.dataObject.workOrder
                };
                this.dataService.findWorkOrderList(params)
                    .then(data => {
                        if (data.data.message) {
                            this.validationWarningMessage =  this.getVariMessage(data.data.message);
                            this.dataObject.workOrder = null;
                            angular.element('#validationWarningMess').modal('show');
                        } else {
                            this.workOrderList = data.data.list;
                            this.populateWorkOrderFields();
                        }
                    });
           /* } else {
                this.populateWorkOrderFields();
            }*/
        }
    }

    populateWorkOrderFields() {
        let workOrderRecord = this.workOrderList.find( record =>  record.workOrder === this.dataObject.workOrder);
        if (!workOrderRecord) {
            this.validationWarningMessage = this.vari[0].WORK_ORDER_NOT_FOUND;
            this.dataObject.workOrder = null;
            angular.element('#validationWarningMess').modal('show');
        } else {
            this.dataObject.workOrderpartRevision = workOrderRecord.partRevision;
            this.workOrder = workOrderRecord;
            this.dataObject.workOrder = workOrderRecord.workOrder;
            this.lastWorkOrder = this.dataObject.workOrder;
            this.dataObject.partNumber = workOrderRecord.partNumber;
            this.dataObject.itemMasterPartRev = workOrderRecord.partRevision;
            this.lastPartNumber = this.dataObject.partNumber;
            // this.openWorkOrderOperationStepFindForm();
        }
    }

    validateInspQty() {
        if (this.workOrder && this.dataObject.inspQty > this.workOrder.orderQty) {
            this.warningMessage = this.vari[0].INSP_QTY_GREATER_THAN_WO_QTY;
            angular.element('#warningMess').modal('show');
            this.dataObject.inspQty = this.workOrder.orderQty;
        }
    }

    populatePartNumberFields() {
        let partNumberRecord = this.partNumberList.find(record => record.partNumber === this.dataObject.partNumber);
        if (!partNumberRecord) {
            this.validationWarningMessage = this.vari[0].RECORD_NOT_FOUND;
            this.dataObject.partNumber = null;
            angular.element('#validationWarningMess').modal('show');
        } else {
            this.dataObject.itemMasterPartRev = partNumberRecord.partRevision;
            this.getWorkOrder();
        }
    }

    openWorkCenterFindFormModal() {
        this.findFormLoaded.workCenterFindForm = true;
        this.timeout(() => {
            openWorkCenterFindForm(this);
        }, 0);
    }

    workCenterFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.workCenter) {
            this.dataObject.workCenter = selectedRow.workCenter;
        }
    }

    // openUidForm () {
    //     let dataGrid = getGridInstance(this.multiDefectGridContainer);
    //     let rows = dataGrid.getSelectedRowsData();
    //     for (let row of rows) {
    //         if (!row.serialNumber) {
    //             return;
    //         }
    //     }
    //     rows = rows.map(row => angular.copy(row));
    //     for (let row of rows) {
    //         row.partNumber = row.partNumber;
    //         row.serialNumber = row.serialNumber;
    //         row.dateUidConfirmed = row.dateConfirmed;
    //         row.whoUidConfirmed = row.whoConfirmed;
    //     }
    //     this.findFormLoaded.tipuidform = true;
    //     this.timeout(() => {
    //         openUidForm(this, rows, true, "RI", this.domain.modifiedRiIdentRec.riRecord.supplier, this.domain.modifiedRiIdentRec.riRecord.siteCode);
    //     }, 0);
    // }

    // uidFormGridClickOK () {
    // }

    // saveUidRow (row) {
    //     this.updateUidRows([ row ]);
    // }

    // updateUidRows (rows) {
    //     let serialMap = new Map();
    //     for (let row of this.dataObject.component) {
    //         serialMap.set(row.serialNumber, row);
    //     }
    //     for (let row of rows) {
    //         let rowPart = {
    //             "storedUid":       row.storedUid,
    //             "rawUid":          row.rawUid,
    //             "concatenatedUid": row.concatenatedUid,
    //             "uidConfirmed":    row.uidConfirmed,
    //             "whoConfirmed":    row.whoUidConfirmed,
    //             "dateConfirmed":   row.dateUidConfirmed
    //         };
    //         let foundRow = serialMap.get(row.serialNumber);
    //         if (foundRow) {
    //             angular.merge(foundRow, rowPart);
    //         }
    //     }
    // }

    clickSubmitSNBeforeValidation() {
        this.checkSerialsForNcHoldStatusWorkflow().then(() => {
            this.clickSubmitSN();
        });
    }

    checkSerialsForNcHoldStatusWorkflow() {
        let deferred = this.$q.defer();
        let params = {
            "workOrder":     this.dataObject.workOrder,
            "operationCode": this.dataObject.operationCode,
            "stepOrder":     this.dataObject.stepOrder,
            "stepOrderSub":  this.dataObject.stepOrderSub,
            "serialList":    this.assignedSerialNumbers,
            "moduleType":    "TI",
            "businessUnit":  this.userData.businessUnit
        };
        this.findFormLoaded.ncWorkflowHoldStatusPrompt = true;
        this.timeout(() => {
            openNcWorkflowHoldStatusPrompt(this, params, deferred);
        }, 0);
        return deferred.promise;
    }

    ncWorkFlowHoldStatusPromptOkClicked() {
        this.timeout(() => {
            this.findFormLoaded.ncWorkflowHoldStatusPrompt = false;
        }, 0);
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (!this.hasCanceledAttachmentBars) {
                    event.preventDefault();
                    let goingToState = super.getGoingToState();
                    let goingToStateParams = super.getGoingToStateParams();
                    cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                        this.hasCanceledAttachmentBars = true;
                        this.$state.go(goingToState, goingToStateParams);
                    });
                } else {
                    this.timeout(() => {
                        this.hasCanceledAttachmentBars = false;
                    }, 0);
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
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default TetsInspectionCreateController;
