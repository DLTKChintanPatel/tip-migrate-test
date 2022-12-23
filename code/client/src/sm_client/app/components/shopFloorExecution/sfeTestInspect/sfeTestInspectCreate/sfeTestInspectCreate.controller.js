// LINT_TAG 755B8A5166AF065C645CEFC99851EFE48CAA9980393CAC69EDFB3D71A80D77D
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import moment from 'moment';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { runClockOff } from '../../../common/sfeClock/sfeClock.controller';
import SfeTestInspectController from '../sfetestinspect.controller';
import { openNcWorkflowHoldStatusPrompt } from '../../../common/ncWorkflowHoldStatusPrompt/ncWorkflowHoldStatusPrompt.controller';
import { downloadFileFromServer } from '../../../common/downloadFile/downloadFile.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

class SfeTestInspectCreateController extends SfeTestInspectController {
    constructor(sfeTestInspectCreateService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout, restService, messageDialogBoxService, $compile) {
        super('sfeTestinspectcreate', dataService, shopfloorexecutiondomain, sfeTestInspectCreateService, $state, $stateParams, $q, $scope, $timeout, $compile);
        // this.$compile = $compile;
        this.$scope = $scope;
        this.$state = $state;
        this.timeout = $timeout;
        this.restService = restService;
        this.domain = shopfloorexecutiondomain;
        this.entryStateParams = $stateParams;
        this.dataService = dataService;
        this.service = sfeTestInspectCreateService;
        this.previousState = this.$state.previousState.url;
        this.multiDefectGridContainer = 'multiDefectGridContainer';
        this.shopToolsGridContainer = "shopToolsGridContainer";
        this.standardTextGridContainer = 'standardTextGridContainer';
        this.domain.step = this.domain.currentOperationInfo.woOperationStepRecord;
        this.shopToolsGridData = [];
        this.findFormLoaded = {};
        this.multiDefectGridCanEdit = true;
        this.initShowHideFlags();
        this.initEnableDisableFlags();
        this.initAttachSettingsObjects();
        this.validations = this.service.getValidationOjbect();
        this.initMiscProperties();
        this.initMiscObjects();
        this.disableStartingSN = false;
        this.disOkButton = false;
        this.messageDialogBoxService = messageDialogBoxService;
        this.hasCanceledAttachmentBars = false;

        this.activate();
        // this.loadCustomElements();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        let self = this;
        this.$stateParams = $stateParams;
        $log.info("TestInspect Constructor for[", name, "]");
        $scope.$on('tip:logout', (event) => {
            $log.info("sfeTestInspectCreate tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }
    /*
        loadCustomElements() {
            let params = {
                moduleFk: this.domain.currentOperationInfo.operation.goperationPk,
                moduleRev: this.domain.currentOperationInfo.operation.revision
                //moduleFk: 694,
                //moduleRev: 3
            };
            this.customDataCaptureView = [];
            this.customElementData = {};
            this.enableCustomDataCapture = false;
            if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                this.service.getAllCustomElements(params).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#warningMess').modal('show');
                    } else {
                        if (data.customRecordDetail) {
                            this.enableCustomDataCapture = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                        }
                        if (data.elements && data.elements.length > 0) {
                            this.customDataCaptureView = data.elements;
                            for (let i = 0; i < this.customDataCaptureView.length; i++) {
                                //
                                this.customDataCaptureView[i].id = this.customDataCaptureView[i].elementId
                                this.customDataCaptureView[i].isRequired = this.customDataCaptureView[i].isRequired === "T" ? true : false;
                                this.customDataCaptureView[i].mruCapable = this.customDataCaptureView[i].mruCapable === "T" ? true : false;
                                this.customDataCaptureView[i].isReadOnly = false;
                                this.customDataCaptureView[i].isVisible = true;
                                this.customDataCaptureView[i].canDelete = false;
                                this.customDataCaptureView[i].dataSourceName = 'customElementData';
                                this.customDataCaptureView[i].bindValue = this.customDataCaptureView[i].guiElementsPk;
                                this.customDataCaptureView[i].bindValue2 = this.customDataCaptureView[i].guiElementsPk + 'v2';
                                this.customDataCaptureView[i].bindValue3 = this.customDataCaptureView[i].guiElementsPk + 'v3';
                                //Convert String to JSON object
                                if (this.customDataCaptureView[i].attributes) {
                                    let lData = JSON.parse(this.customDataCaptureView[i].attributes);
                                    for (var key in lData) {
                                        this.customDataCaptureView[i][key] = lData[key];
                                    }
                                }
                                if (this.customDataCaptureView[i].defaultSelectedOption) {
                                    this.customElementData[this.customDataCaptureView[i].bindValue] = this.customDataCaptureView[i].defaultSelectedOption;
                                }
                                if (this.customDataCaptureView[i].maxLimitTc) {
                                    this.customDataCaptureView[i].minLimitTc = this.customDataCaptureView[i].minLimitTc ? this.customDataCaptureView[i].minLimitTc : 0;
                                    this.customElementData[this.customDataCaptureView[i].bindValue4] = this.customDataCaptureView[i].maxLimitTc;
                                }
                            }
                            this.loadUILayoutFromDB();
                        }
                    }
                });
            }
        } */

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutFromDB() {
        this.loadUILayout();
    }

    validateCustomElementData() {
        let isValid = true;
        if (this.enableCustomDataCapture) {
            this.warningMessage = this.vari[0].VALIDATION_FAILED_FOR_CUSTOM_ELEMENT;
            for (let i = 0; i < this.customDataCaptureView.length; i++) {
                if (this.customDataCaptureView[i].isRequired && this.isNullOrEmpty(this.customElementData[this.customDataCaptureView[i].bindValue])) {
                    this.warningMessage = this.warningMessage.concat("\n" + this.customDataCaptureView[i].label);
                    isValid = false;
                }
            }
            if (!isValid) {
                angular.element('#warningMess').modal('show');
            }
        }
        return isValid;
    }

    getCustomElementDataToSave() {
        let customElementDataDTO = [];
        if (this.customElementData) {
            for (var key in this.customElementData) {
                let data = {};
                data.elementId = key;
                data.elementValue = this.customElementData[key];
                customElementDataDTO.push(data);
            }
        }
        return customElementDataDTO;
    }

    initShowHideFlags() {
        //Show/Hide flags
        this.showCustom = false;
        this.showTestInspection = true;
        this.showImgPlus = false;
        this.showSingleMultiple = false;
        this.hideSingle = false;
        this.hideGetSupplierBtn = false;
        this.hideSerialBtn = false;
        this.hideWorkOrderPartRev = false;
        this.hidePartRevision = false;
    }
    initEnableDisableFlags() {
        //Enable/Disable Flags
        this.disallowDefectFreeComments = false;
        this.disableRetestCheckbox = false;
        this.disableStandardRemarkButton = false;
        this.disabledNCCreate = true;
    }
    initAttachSettingsObjects() {
        let attachSettings = this.service.getAttachSettings();
        this.instructionAttachSettings = attachSettings.instructionAttachSettings;
        this.resultAttachSettings = attachSettings.resultAttachSettings;
        this.standardRemarkAttachSettings = attachSettings.standardRemarkAttachSettings;
        this.allAttachmentBarSettings = [
            this.instructionAttachSettings,
            this.resultAttachSettings,
            this.standardRemarkAttachSettings
        ];
    }
    initMiscProperties() {
        this.dataObject = {};
        this.allSelected = false;
        this.allowSubmit = false;
        this.dataObject.serialNumberList = [];
        this.dataObject.selectedSerials = [];
        this.dataObject.component = [];
        this.userData = {};
        this.isMultiple = false;
        this.isSerialized = false;
        this.dataObject.inspQty = null;
        this.standardRemarkModalValue = null;
        this.tiToolUsageGridConfiguration = null;
        this.parentSerialNumber = null;
        this.isRetest = false;
        this.inpsectImage = TRANSPARENT_IMAGE;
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
    }
    initMiscObjects() {
        let miscObjects = this.service.getMiscObjects();
        this.componentDetails = miscObjects.componentDetails;
        this.componentItem = miscObjects.componentItem;
        this.toolNumEntry = miscObjects.toolNumEntry;
    }

    activate() {
        super.activate();
        let parms = {
            "workOrder":          this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
            "operationCode":      this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "stepOrder":          this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "subStepOrder":       this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "businessUnit":       super.getUser().getUserData().businessUnit,
            "masterBusinessUnit": super.getUser().getUserData().masterBusinessUnit,
            "loginId":            super.getUser().getUserData().loginId,
            "goperationHistPk":   this.domain.currentOperationInfo.woOperationStepRecord.goperationHistPk
        };
        this.service.getTestInspectCreateSetup(this.domain, this.entryStateParams, parms).then(data => {
            this.thenSetupData(data);
        });
        this.userData = this.dataService.getUser().getUserData();
        this.sfeTestAccess = this.userData.menuAccessMap.SNfrmSnTestInsp5;

        if (this.domain.currentOperationInfo.woOperationStepRecord.operationStatus !== 'C' && !this.domain.readonlyOpSteps  && !this.domain.readonlyGroupOpStep) {
            if (this.sfeTestAccess) {
                if (this.sfeTestAccess.accessType == 'V') {
                    this.inspectionViewOnly = true;
                } else {
                    if (this.domain.sfePwAdmin.shopFloorInspection == 'F') {
                        this.inspectionViewOnly = true;
                    } else {
                        this.inspectionViewOnly = false;
                    }
                }
            }
        } else {
            this.inspectionViewOnly = true;
        }

        if ((this.domain.selectedWorkOrderData.orderQty == 1 && this.priorStepOrdersIncomplete()) || this.domain.sfeViewOnly || !this.doesUserHaveSkill()) {
            this.inspectionViewOnly = true;
        }

        this.domain.currentOperationInfo.isOperationReadOnly = this.inspectionViewOnly;
        this.setupAttachBars(this.resultAttachSettings);
        this.setupAttachBars(this.standardRemarkAttachSettings);
        this.tiBOMRefDesGridConfiguration = this.service.gettiBOMRefDesGridConfiguration(this);
        this.tiBOMPartRevGridConfiguration = this.service.gettiBOMPartRevGridConfiguration(this);
        $('.modal-backdrop').remove();
    }

    thenSetupData(data) {
        let stripedHTML = this.stripMetaTitleTag(data.snSpecialInstructionHtmlText);
        data.snSpecialInstructionHtmlText = stripedHTML;
        $("#instructionsMemo").html(data.snSpecialInstructionHtmlText);
        this.dataObject = data;
        this.dataObject.isTraceBySerialNumber = this.domain.workOrderSerializable;
        this.isMultiple = data.isSingleOrMultipleDefect !== 'single' && !data.isFailChain;
        this.inpsectImage = data.attachment;
        this.loadSerials();
        if (data.componentDetails === null) {
            data.componentDetails = this.componentDetails;
        } else {
            this.componentDetails = data.componentDetails;
        }
        if (data.selectedSerials && data.selectedSerials.length > 0) {
            this.setRetestReinspect(data.selectedSerials);
        }
        if (!this.dataObject.isTraceBySerialNumber) {
            this.dataObject.inspQty = data.gWorkOrders.orderQty;
            this.workOrderQty = data.gWorkOrders.orderQty;
            this.hideSerialBtn = true;
        }
        this.BOMulPartRev = data.snSetup.substPartRev;
        // this.isSerialized = data.isSerialized;
        this.showImgPlus = data.snSetup.usingSpecInstructions !== "F";
        this.showSingleMultiple = data.snSetup.allowMultipleTiEntry === "T" && !data.isFailChain;
        this.showCustom = data.operation.snPopupType === "Custom T/I Pop Up" && data.operationCustomPopup.enablePopup === "T";
        this.showTestInspection = data.operation.snPopupType === "Test / Inspect Pop Up";
        this.hideWorkOrderPartRev = data.snSetup.showWoInfoOnInspection === 'F' || this.dataObject.isFailChain;
        this.hidePartRevision = data.snSetup.showItemMasterPartRev === 'F' || this.dataObject.isFailChain;
        this.hideSingle = data.snSetup.disableCompDetails === "T" && data.snSetup.forceCompDetailsByDefect === "F" && data.snSetup.reqCnfmDfctInfo === "F";
        this.allowPrintLabel = this.userData.businessUnitObj.printCsvLblFile === "C";
        //this.setVisibleComponent();
        this.isOperationFail = data.operation.passFail === "F";
        // this.disallowDefectFreeComments = data.snSetup.allowCommentWithZeroDefect === "F";
        this.setForceCompDetailParam(data);
        this.hideComponentdetail = (data.snSetup.disableCompDetails === "T" && data.snSetup.reqCnfmDfctInfo === "F" && data.snSetup.useRefdesigCompFromBom === "F" && data.snSetup.forceCompDetailsByDefect === "F" && this.forceCompDetail === "F");
        // this.disableRetestCheckbox = this.isSerialized && data.snSetup.setRetstReinspct === "T" && data.snSetup.alwRetstReinspct === "T";
        this.hideGetSupplierBtn = this.dataObject.snSetup.supplierValidate === "D" || this.dataObject.snSetup.componentValidate === "D" || this.dataObject.snSetup.componentSnValidate === "D";
        this.hideDateCodeEntry = !(data.snSetup.allowDateCodeEntry === "T");
        //this.disableDateCodeEntry = data.inspectionQuantity > 1;
        this.setStandardButton();
        this.multiDefectGridConfig = this.getGridConfiguration();
        // this.gridConfiguration = this.getGridConfiguration();
        if (this.dataObject.selectedDefectCode) {
            this.selectDefectCode();
        } else {
            this.setupRedborders();
        }
        this.instructionAttachSettings.attachmentGrp = this.dataObject.attachmentGrp;
        this.setupAttachBars(this.instructionAttachSettings);
        this.disabledNCCreate = this.dataObject.isPass || this.dataObject.snSetup.usingNcTrace !== "T";
        if (angular.isDefined(this.dataObject.ncsn)) {
            if (this.dataObject.ncsn == 0 && (!this.isMultiple)) {
                this.warningMessage = `The Test/Inspection record requires that a Nonconformance be created. \n 
                                       Please create a Nonconformance for this Test/Inspection.`;
                angular.element('#warningMess').modal('show');
            }
            if (this.dataObject.ncsn > 0) {
                this.doTestInspectComplete();
            }
        }
        this.dataObject.loginId = this.userData.loginId;
        this.readOnlyPasswordField = true;
        if (this.dataObject.isTraceBySerialNumber) {
            this.hideSerialBtn = false;
        } else {
            this.hideSerialBtn = true;
            if (data.snSetup.showWoInfoOnInspection === 'T') {
                this.hideWorkOrderPartRev = true;
            }
        }
        // this.sortableOptionsCustomDataCaptureView = {
        //     "connectWith": '#CAIdentificationParentId .tipitem',
        //     'ui-floating': true,
        //     'disabled': true
        // };
        if (this.$state.previousState.name.includes("app.shopfloorexecution.sfenonconformance") && this.entryStateParams.ncsn) {
            this.componentDetails = this.domain.currentTestInspection.componentDetails;
            this.dataObject = this.domain.currentTestInspection.dataObject;
            this.dataObject.ncsn = this.entryStateParams.ncsn;
            this.ncCreationDone = true;
            this.doTestInspectComplete();
        }
    }

    getGridConfiguration() {
        $log.info('getGridConfiguration');
        let data = this.dataObject;

        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.service.getMultDefectColumns(this.vari[0], data);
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
            $log.info('onEditingStart');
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
    clearPartial() {
        $log.info('Reset Partial Data');
        //clearing fields one by one. commented out lines are fields,
        //this.dataObject.loginId; //operator
        //this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
        this.dataObject.serialNumberList = null; //this.serialNumberList[0] = null;
        //this.dataObject.password;
        //this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
        //this.serialNumberList[this.serialNumberList.length-1] = null; //don't need if serialNumberList is being reset
        this.domain.currentOperationInfo.woOperationStepRecord.workCenter = null;
        //this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
        this.domain.selectedWorkOrderData.partNumber = null;
        this.dataObject.resultRemarks = '';
        this.resultAttachSettings.attachmentGrp = 0;
        this.dataObject.inspQty = 0;
        this.dataObject.defectQty = 0;
        this.dataObject.selectedDefectCode = 0; //ng-change sets the codeDesc field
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
        //TODO clearing dateCodeEntry, clear other values once this is saved properly.
        this.currentDateCodeEntry = {};
    }
    clearAll() {
        $log.info('Reset All Data');
        this.clearPartial();
        this.dataObject.loginId = this.userData.loginId;//set to current user
        this.dataObject.password = "";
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
    saveResultAttachments(attachmentGrp) {
        $log.info('saveResultAttachments');
        this.dataObject.resultAttachmentGrp = attachmentGrp;
    }
    saveGridRowChanges() {
        //First save puts the data into the grid object 2nd save happens after any case changes are made.
        getGridInstance(this.multiDefectGridContainer).saveEditData();
        let keys = getGridInstance(this.multiDefectGridContainer).getSelectedRowKeys();
        if (keys[0]) {
            this.service.defectToCase(keys[0]);
            getGridInstance(this.multiDefectGridContainer).saveEditData();
        }
    }

    showStandardText() {
        this.standardTextGridConfig = this.geStandardTextGridConfig();
        this.standardTextGridData = this.dataObject.standardRemarksList;
        angular.element('#standardTextSelect').modal('show');
    }

    geStandardTextGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.service.getStandardRemarkColumns(this.vari[0]);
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
        $log.info('TestInspectCreateController::getStandardRemarkMemo()', angular.toJson(selectedRowData));
        this.service.getStandardRemarkMemo(selectedRowData)
            .then(data => {
                this.standardRemarkModalValue = (data.text || '');
            });
        this.standardRemarkAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    }
    appendStandardRemarkModalValue() {
        this.dataObject.resultRemarks = (this.dataObject.resultRemarks || '') + '\n' + (this.standardRemarkModalValue || '');
        if (this.standardRemarkAttachSettings.attachmentGrp != 0) {
            this.service.appendStandardRemarkModalValue(this.standardRemarkAttachSettings, this.resultAttachSettings, this.dataObject.resultAttachmentGrp);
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
    setupRedborders(selectedDefect) {
        this.validations.inspPartRev.required = this.dataObject.snSetup.showInspectionPartRev === "T";
        this.validations.comSupplier.required = this.dataObject.snSetup.supplierValidate === "V";
        this.validations.comSiteCode.required = (this.dataObject.snSetup.supplierValidate === "V" && this.userData.businessUnitObj.activateSupplierBySiteCode === 'T');
        this.validations.defCode.required = this.dataObject.snSetup.defectValidate === "V";
        this.validations.reqTool.required = this.dataObject.snSetup.gageValidate === "V";

        if (selectedDefect) {
            this.validations.comPartNumber.required = (this.dataObject.snSetup.componentValidate === "V" || (selectedDefect.componentDefect === "T" && selectedDefect.forceCompDetails === "T"));
            this.validations.comRefDes.required = selectedDefect.componentDefect === "T" && selectedDefect.forceCompDetails === "T";
        } else {
            this.validations.comPartNumber.required = this.dataObject.snSetup.componentValidate === "V";
            this.validations.comRefDes.required = false;
        }
    }

    launchTcDetail() {
        if (this.isMultiple) {
            getGridInstance(this.multiDefectGridContainer).saveEditData();
        }
        let params = {
            "fromState": 'app.testinspect.testinspectcreate',
            "serials":   this.dataObject.selectedSerials
        };
        $log.info('navigateToTCList');
        this.$state.go('app.traceableconfiguration.tclist', { "data": params });
    }
    navToTCDetail() {
        $log.info("navToTCDetail");
        this.launchTcDetail();
    }
    getDefectsForceFailChain() {
        if (this.isMultiple) {
            return this.dataObject.component.some(item => item.failChainRequired);
        } else {
            let tempCode = angular.fromJson(this.dataObject.selectedDefectCode);
            return tempCode.forceFailChain === 'T';
        }
    }

    //******************************************************************************************
    // NC Create Functions
    getDefectsForceNC() {
        if (this.isMultiple) {
            return this.dataObject.component.some(item => item.ncRequired);
        } else {
            let tempCode = angular.fromJson(this.dataObject.selectedDefectCode);
            return tempCode.forceNcCreation === 'T';
        }
    }
    navigateToCreateNC(ncCreateObj, nonconformanceListDto, ncSerial, ipStateData, fromState) {
        var params = { "ncCreateObj": ncCreateObj, "nonconformanceListDto": nonconformanceListDto, "ncSerial": ncSerial, "ipStateData": ipStateData, fromState };
        //save current state
        this.saveCurrentState();
        $log.info('navigateToCreateNC', [ ncCreateObj, nonconformanceListDto, ncSerial, ipStateData, fromState ]);
        this.$state.go('app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate', { "data": params });
    }
    // navigateToQtySelect(nonconformanceListDto, ipStateData, fromState) {
    //         $log.info('navigateToQtySelect', [nonconformanceListDto, ipStateData, fromState]);
    //         this.$state.go('app.nonconformance.ncqtyselect', { nonconformanceListDto: nonconformanceListDto, ipStateData: ipStateData, fromState });
    // }

    saveCurrentState() {
        let dataObj = angular.copy(this.dataObject);
        let param = {
            "componentDetails": this.componentDetails,
            "dataObject":       dataObj
        };
        this.domain.currentTestInspection = param;
    }

    doCreateNC() {
        var traceableElements = [];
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
                    defects.push(this.service.createNCDefectRecord(param));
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
            defects.push(this.service.createNCDefectRecord(param));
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
            "workOrder":         this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
            "operationCode":     this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "stepOrder":         this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "subStepOrder":      this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "lineNumber":        0,
            "releaseNumber":     0,
            "project":           this.dataObject.gWorkOrders.project,
        };
        //if (this.isSerialized){
        setTimeout(() => {
            this.navigateToCreateNC(null, nonconformanceListDto, null, null, 'app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate');

            //this.navigateToCreateNC(null, nonconformanceListDto, null, null, 'app.testinspect.testinspectcreate');
        }, 250);
        // } else {
        //     setTimeout(()=>{
        //     this.navigateToQtySelect(nonconformanceListDto, null, 'app.testinspect.testinspectcreate');
        //     }, 250);
        // }
    }
    createNC() {
        if (!this.checkRemainingOpenQuantity(false)) {
            return;
        }
        let params = this.setBaseParams();

        this.service.validateTestInspect(params).then(validRtn => {
            if (!validRtn.data.validated) {
                this.warningMessage = validRtn.data.message;
                angular.element('#warningMess').on('hidden.bs.modal', (e) => { });
                angular.element('#warningMess').modal('show');
            } else if (validRtn.data.validated && validRtn.data.askToContinue) {
                this.warningMessage = validRtn.data.message + "\r Do you wish to continue?";
                this.modalYesEvent = this.doCreateNC;
                angular.element('#warningMessYesNo').modal('show');
            } else if (validRtn.data.message && validRtn.data.messageType == 'ERROR') {
                this.warningMessage = validRtn.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.doCreateNC();
            }
        });
    }
    createNCButtonClick() {
        $log.info("createNCButtonClick");
        if (this.isMultiple) {
            getGridInstance(this.multiDefectGridContainer).saveEditData();
        }
        this.createNC();
    }
    // End NC Create Functions
    //******************************************************************************************
    getOperationCustomPopupUserData() {
        let decimalFields = [];
        let stringFields = [];
        let decimalFieldsEnableStatus = [];
        let stringFieldsEnableStatus = [];
        if (this.dataObject.operationCustomPopup) {
            if (this.dataObject.operationCustomPopup.numericFields) {
                decimalFields = this.dataObject.operationCustomPopup.numericFields.map(item => {
                    return item.value;
                });
                decimalFieldsEnableStatus = this.dataObject.operationCustomPopup.numericFields.map(item => {
                    return item.enableStatus;
                });
            }
            if (this.dataObject.operationCustomPopup.textFields) {
                stringFields = this.dataObject.operationCustomPopup.textFields.map(item => {
                    return item.value;
                });
                stringFieldsEnableStatus = this.dataObject.operationCustomPopup.textFields.map(item => {
                    return item.enableStatus;
                });
            }
        }
        return {
            "decimalFields":             decimalFields,
            "decimalFieldsEnableStatus": decimalFieldsEnableStatus,
            "stringFields":              stringFields,
            "stringFieldsEnableStatus":  stringFieldsEnableStatus
        };
    }
    setBaseParams() {
        let componentArr = this.dataObject.component;
        if (!this.isMultiple) {
            this.componentDetails.defectCode = JSON.parse(this.dataObject.selectedDefectCode).defectCode;
            this.componentDetails.defectQty = this.dataObject.defectQty;
            componentArr = [ this.componentDetails ];
            if (this.componentDetails.partNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.componentDetails.partNumber);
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

        this.dataObject.inspPartRevision = this.dataObject.inspPartRevision ? this.dataObject.inspPartRevision.toUpperCase() : "";

        let customPopupData = this.getOperationCustomPopupUserData();

        return {
            "businessUnit":            this.userData.businessUnit,
            "masterBusinessUnit":      this.userData.masterBusinessUnit,
            "workOrder":               this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
            "operationCode":           this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "stepOrder":               this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "stepOrderSub":            this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "selectedSerials":         this.dataObject.selectedSerials,
            "components":              componentArr,
            "retestInsp":              this.isRetest,
            "partNumber":              this.dataObject.partNumber,
            "isPass":                  this.dataObject.isPass,
            "inspectionPartRev":       this.dataObject.inspPartRevision,
            "toolNums":                temp,
            "operationCustomPopupDTO": customPopupData,
            "inspectionQty":           this.dataObject.inspQty,
            "skipPartValidation":      this.skipPartValidation ? this.skipPartValidation : false,
            "skipSupplierValidation":  this.skipSupplierValidation ? this.skipSupplierValidation : false,
            "planNumber":              lodash.get(this.domain, "selectedWorkOrderData.planNumber", null),
            "planRevision":            lodash.get(this.domain, "selectedWorkOrderData.planRevision", null),
            "goperationHistPk":        this.domain.currentOperationInfo.woOperationStepRecord.goperationHistPk,
            "project":                 this.dataObject.gWorkOrders.project,
        };
    }
    isNeedsFailChain() {
        return (this.dataObject.selectedSerials && this.dataObject.selectedSerials.length === 1 && this.getDefectsForceFailChain());
    }
    warnAboutMultipleSerialsForFailChain() {
        return (this.dataObject.selectedSerials && this.dataObject.selectedSerials.length > 1 && this.getDefectsForceFailChain());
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
            "snPopupType":         this.dataObject.operation.snPopupType,
            "customPopupRevision": customPopupRevision,
            "itemMasterPartRev":   this.dataObject.gWorkOrders.partRevision,
            // "customElementsData": this.getCustomElementDataToSave(),
            "operator":            this.dataObject.loginId,
            "fromSFE":             true
        };
        let fullParams = angular.merge(params, extendParms);
        this.saveTestInspect(fullParams);
    }
    okButtonClick() {
        $log.info("okButtonClick");
        if (this.isMultiple) {
            getGridInstance(this.multiDefectGridContainer).saveEditData();
        }
        // if (!this.validateCustomElementData()) {
        //     //Return if validation for custom elements fails
        //     return;
        // }
        if (!this.checkRemainingOpenQuantity(this.isRetest) || this.priorStepOrdersIncomplete()) {
            return;
        }

        // SFE Action Item validation
        this.checkSerialsForNcHoldStatusWorkflow().then(() => {
            if (!this.ignoreActionItemValidationWhenCompleting) {
                let actionItem = lodash.find(this.domain.workOrderActionItemList, (record) => {
                    return record.status !== 'CLS' &&
                        record.stepOrder === this.domain.currentOperationInfo.woOperationStepRecord.stepOrder &&
                        record.stepOrderSub === this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub &&
                        record.operationCode === this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
                });
                if (actionItem) {
                    if (this.domain.currentOperationInfo.operation.alwProcOpenActionItem == 'P') {
                        this.messageDialogBoxService.show(this.getVariMessage("PLEASE_CLOSE_ACTION_ITEMS"), this.enums.MESSAGE_DIALOG_BOX.OK);
                        return;
                    } else if (this.domain.currentOperationInfo.operation.alwProcOpenActionItem == 'M') {
                        this.messageDialogBoxService.show(this.getVariMessage("ONE_OR_MORE_ACTION_ITEMS_NOT_CLOSED"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.ignoreActionItemValidationWhenCompleting = true;
                                this.okButtonClick();
                            }
                        });
                        return;
                    }
                }
            } else {
                this.ignoreActionItemValidationWhenCompleting = false;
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
        });
    }

    preDoTestInspectComplete() {
        let params = this.setBaseParams();
        this.service.validateTestInspect(params).then(validRtn => {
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
                this.modalYesEvent = this.pre2DoTestInspectComplete;
                angular.element('#warningMessYesNo').modal('show');
            } else if (validRtn.data.failedField) {
                this.handleComponentDetailsValidation(validRtn);
            } else if (!validRtn.data.validated && validRtn.data.message) {
                this.warningMessage = validRtn.data.message.includes("YES_NO") ? this.vari[0][validRtn.data.message] : validRtn.data.message;
                if (this.warningMessage.includes("?")) {
                    this.modalYesEvent = this.pre2DoTestInspectComplete;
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

    handleComponentDetailsValidation(validRtn) {
        this.warningMessage = this.getVariMessage(validRtn.data.message);
        let failedField = validRtn.data.failedField;
        this.warningMessage = this.warningMessage.replace("%1%", this.getVariMessage(failedField));
        if (validRtn.data.validationTypeOfFailure == "L") {
            this.messageDialogBoxService
                .show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(clickedButton => {
                    if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        if (failedField == "PART_NUMBER") {
                            this.skipPartValidation = true;
                        } else if (failedField == "SUPPLIER_SITE_COMBINATION") {
                            this.skipSupplierValidation = true;
                        }
                        this.preDoTestInspectComplete();
                    } else {
                        this.focusFailedField(failedField);
                    }
                });
        } else {
            this.messageDialogBoxService
                .show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => this.focusFailedField(failedField));
        }
    }

    focusFailedField(failedField) {
        if (failedField == "PART_NUMBER") {
            $("#partNumber").trigger("focus");
        } else if (failedField == "SUPPLIER_SITE_COMBINATION") {
            $("#supplier").trigger("focus");
        }
    }

    pre2DoTestInspectComplete() {
        saveAttachmentBars(this.allAttachmentBarSettings).then(() => {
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
    clickGetSupplierFromReceiver() {
        this.setSupplierFromReceiver();
    }
    clickSelectSite() {
        if (this.componentDetails.supplier && this.componentDetails.supplier.length > 0 && this.componentDetails.supplier !== this.lastSupplier) {
            this.setSiteCodes();
        }
    }
    setSupplierFromReceiver() {
        if (this.componentDetails.serialNumber && this.componentDetails.serialNumber.length > 0 && this.componentDetails.partNumber && this.componentDetails.partNumber.length > 0) {
            let params = {
                "serialnum":    this.componentDetails.serialNumber.toUpperCase(),
                "partNumber":   this.componentDetails.partNumber.toUpperCase(),
                "businessUnit": this.userData.businessUnit
            };
            this.service.getSupplierFromReceiver(params).then(results => {
                this.componentDetails.supplier = results.supplier;
                this.setSiteCodes(results.siteCode);
            });
        } else {
            this.warningMessage = "You must enter both a Component Part Number and Component Serial Number to be able to pull in a Supplier and Supplier Site from a matching Receiver Number.";
            angular.element('#warningMess').on('hidden.bs.modal', (e) => {
                this.setPartNumberSerialFocus();
            });
            angular.element('#warningMess').modal('show');
        }
    }
    setSiteCodes(selectSiteCode) {
        this.lastSupplier = this.componentDetails.supplier;
        let parms = {
            "supplier":           this.componentDetails.supplier,
            "businessUnit":       this.userData.businessUnit,
            "masterBusinessUnit": this.userData.masterBusinessUnit
        };
        this.service.getSupplierSiteCodes(parms).then((results) => {
            this.siteCodesList = results.siteCodes;
            if (results.message) {
                if (results.message == "Invalid Supplier") {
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
    setPartNumberSerialFocus() {
        if (!this.componentDetails.partNumber || this.componentDetails.partNumber.length === 0) {
            $('#partNumber').focus();
        } else {
            $('#serialNumber').focus();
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
    clickDefectPlus() {
        $log.info("clickDefectPlus");
        //this.saveGridRowChanges();
        this.addRowToGrid(this.newCopiedItem(this.componentItem));
    }
    clickDefectMinus() {
        $log.info("clickDefectMinus");

        let keys = getGridInstance(this.multiDefectGridContainer).getSelectedRowKeys();
        if (keys[0]) {
            getGridInstance(this.multiDefectGridContainer).deleteRow(getGridInstance(this.multiDefectGridContainer).getRowIndexByKey(keys[0]));
        }
        getGridInstance(this.multiDefectGridContainer).saveEditData();
    }
    resultToggle(selected) {
        $log.info("resultToggle::selected", selected);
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
        this.resultAttachSettings.isViewOnly = this.disallowDefectFreeComments || this.inspectionViewOnly;
    }

    defectToggle(e) {
        this.dataObject.isSingleOrMultipleDefect = e;
        $log.info("defectToggle::e", e);
    }
    // modalContinue() {
    //     this.modalYesEvent();
    //     this.modalYesEvent = null;
    // }
    defaultWarningOkEvent() { }
    warningMessOkClick() {
        if (this.isToolsValidationFail) {
            angular.element("#shopDataModal").modal("show");
        }
        this.warningMessOkEvent();
        this.warningMessOkEvent = this.defaultWarningOkEvent;
    }
    navBack() {
        this.domain.clearData(); //Going back to the test inspect list, clear any saved domain data.
        this.$state.go('app.shopfloorexecution.sfetestinspect.sfetestinspectlist');
    }
    selectDefectCode() {
        $log.info("selectDefectCode::dataObject.selectedDefectCode", angular.fromJson(this.dataObject.selectedDefectCode));
        let tempCode = angular.fromJson(this.dataObject.selectedDefectCode);
        this.dataObject.defectCodeDesc = tempCode.defLongDesc;

        this.disallowDefectFreeComments = this.dataObject.snSetup.allowCommentWithZeroDefect === "F" && tempCode.defectCode === "0";
        this.resultAttachSettings.isViewOnly = this.disallowDefectFreeComments || this.inspectionViewOnly;
        this.setupRedborders(tempCode);
        if (tempCode) {
            this.setVisibleComponent(tempCode);
        }
        this.setStandardButton(tempCode);
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (eventType == "stateChange") {
            super.cleanup();
            $log.info( "goingtostate=", super.getGoingToState() );
            if (!this.hasCanceledAttachmentBars) {
                event.preventDefault();
                let goingToState = super.getGoingToState();
                let goingToStateParams = super.getGoingToStateParams();
                cancelAttachmentBars(this.allAttachmentBarSettings).then(() => {
                    this.hasCanceledAttachmentBars = true;
                    this.$state.go(goingToState, goingToStateParams);
                });
            } else {
                this.timeout(() => {
                    this.hasCanceledAttachmentBars = false;
                }, 0);
            }
            doLogout = false;
        }
        if (eventType === "messageHandler") {
            super.cleanup();
        }
        if (eventType === "unloadHandler") {
            if (this.instructionAttachSettings.viewingDoc || this.resultAttachSettings.viewingDoc || this.standardRemarkAttachSettings.viewingDoc) {
                this.instructionAttachSettings.viewingDoc = false;
                this.resultAttachSettings.viewingDoc = false;
                this.standardRemarkAttachSettings.viewingDoc = false;
                doLogout = false;
            } else {
                super.cleanup("unloadHandler");
            }
        }
        if (eventType == "stateChange") {
            this.domain.clearData();
        }
        return doLogout;
    }

    saveTestInspect(params) {
        this.service.saveTestInspect(params).then(response => {
            this.domain.disableReverseFunction = true;
            let woCloseVerificationMsg = lodash.get(response, 'data.woCloseVerificationMsg');
            let allOpStepsCompleted = lodash.get(response, 'data.allOpStepsCompleted');
            if (allOpStepsCompleted && this.isNullOrEmpty(woCloseVerificationMsg)) {
                let woOperationStepRecord = lodash.get(this.domain, 'currentOperationInfo.woOperationStepRecord');
                this.takeConfirmationToCloseWO(woOperationStepRecord);
            }

            let woCloseVerificationMsgPromise = Promise.resolve(this.enums.MESSAGE_DIALOG_BOX.OK);
            if (!this.isNullOrEmpty(woCloseVerificationMsg)) {
                woCloseVerificationMsgPromise = this.messageDialogBoxService.show(woCloseVerificationMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            woCloseVerificationMsgPromise.then(modalEndAction => {
                this.dataObject.ncsn = null; //Clear out any saved nonconformance.
                if (this.needsFailChain) { //TI record needs to generate a Fail Chain (FC)
                    if (this.isMultiple && !this.dataObject.isMultipleDefectFC) { //Multiple Defects and the parent can have multiple child FCs. Here we setup the first FC and the list of defects to generate the rest.
                        this.dataObject.isMultipleDefectFC = true;
                        this.dataObject.multipleDefectFCList = angular.copy(this.dataObject.component.filter(item => item.failChainRequired));
                        this.dataObject.multipleDefectFailureParentSN = response.data.failureSn;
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
                        this.dataObject.failureParent = response.data.failureSn;
                    }
                    this.dataObject.failureSn = response.data.failureSn;
                    this.dataObject.failureGrouping = response.data.failureGrouping;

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
                    this.clearComponents();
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
                        this.dataObject.failureSn = response.data.failureSn;
                        this.dataObject.failureGrouping = response.data.failureGrouping;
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
                        this.clearComponents();
                        this.clearPopups();
                        this.setRetestReinspect(this.dataObject.selectedSerials);
                        this.dataObject.toolUsageData = [];
                        this.hidePartRevision = true;
                        this.hideWorkOrderPartRev = true;
                    } else { //This TI is a single defect or has finished the multiple defects, so clear the domain data and go back to the list view.
                        this.checkClockOff();
                    }
                    this.$scope.$emit('UPDATED_INSPECTION_FOR_OPERATION');
                }
            });
            // this.$scope.$emit('UPDATE_OP_STATUS');
        });
    }

    updateOperationStepRow() {
        if (this.domain.currentOperationInfo.woOperationStepRecord && this.domain.currentOperationInfo.woOperationStepRecord.workOrder && this.domain.currentOperationInfo.woOperationStepRecord.routeRev) {
            let params = {
                "workOrder":     this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
                "routeRev":      this.domain.currentOperationInfo.woOperationStepRecord.routeRev,
                "businessUnit":  this.domain.currentOperationInfo.woOperationStepRecord.businessUnit,
                "allowQueryLbu": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint ? "T" : "F"
            };
            this.dataService.getOperationsList(params).then(data => {
                $log.info("loadWoOperationsList: ", data);
                if (data.data.message) {
                    //
                } else {
                    let operationList = data.data.workOrderOperationsList;
                    for (let i = 0; i < operationList.length; i++) {
                        if (operationList[i].stepSn == this.domain.currentOperationInfo.woOperationStepRecord.stepSn) {
                            let index = this.domain.originalOperationGridData.findIndex(step => step.stepOrder == this.domain.currentOperationInfo.woOperationStepRecord.stepOrder
                                && step.stepOrderSub == this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub);
                            if (index > -1) {
                                this.domain.originalOperationGridData[index] = operationList[i];
                                this.domain.currentOperationInfo.woOperationStepRecord =  this.domain.originalOperationGridData[index];
                            }
                        }
                    }
                }
            });
        }
    }

    checkClockOff() {
        this.getUserPreference().then(() => {
            if (this.ClockOffCompletingSFEOP) {
                runClockOff( this.userData.loginId, this.domain, this).then( result => {
                    if ( result.clockedOff ) {
                        this.getFinalClockState();
                    } else {
                        this.navBack();
                    }
                });
            } else {
                this.navBack();
            }
        });
    }

    getFinalClockState() {
        let self = this;
        this.clockStatePromise = this.dataService.getSfeClockState().then(data => {
            $log.info('getClockState: ', data);
            if (data.data.message) {
                self.warningMessage = self.getVariMessage(data.data.message);
                angular.element('#warningMess').modal('show');
            } else {
                self.domain.sfeClockState = data.data.clock;
                this.navBack();
            }
        });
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
    createTimeStamp() {
        $log.info('createTimeStamp()');
        let currentTime = moment().format("MMM DD, YYYY") + " at " + moment().format("h:mm:ss A");

        let userData = super.getUser().getUserData();
        var timeStamp = userData.firstName + ' ' + userData.lastName + ' ' + currentTime;
        var input = document.getElementById("resultsMemo");

        if (input == undefined) {
            return;
        }
        var scrollPos = input.scrollTop;
        var pos = 0; // holds current cursor position
        var browser = ((input.selectionStart || input.selectionStart == "0") ?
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
        $log.info(angular.element(input).val());
        this.dataObject.resultRemarks = input.value || '';
    }

    loadSerials() {
        let currentOp = this.domain.currentOperationInfo;
        let params = {
            "workOrder":    this.domain.selectedWorkOrderData.workOrder,
            "businessUnit": this.userData.businessUnit,
            "operation":    currentOp.woOperationStepRecord.operationCode,
            "stepOrder":    currentOp.woOperationStepRecord.stepOrder,
            "subStepOrder": currentOp.woOperationStepRecord.stepOrderSub,
            "controlMfg":   currentOp.operation.opControlManufacturing
        };

        this.dataService.getGSerialAssignRecords(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#warningModalParent").modal("show");
            } else {
                this.hasDestroyedSerial = false;
                if (data.data.serializedWorkOrder == true) {
                    this.gSerialAssignList = data.data.gSerialAssignList;
                    this.gSerialUnassigned = data.data.gSerialUnassigned;
                    this.isSerialized = true;
                    this.assignedSerialNumbers = [];
                    this.serialNumbers = this.gSerialAssignList.map( item => {
                        return item.serialnum;
                    });
                    this.scrapStatusBySerial = {};
                    for (let rec in data.data.gSerialAssignList) {
                        this.scrapStatusBySerial[rec.serialnum] = rec.isScrapped;
                        if (rec.isScrapped) {
                            this.hasDestroyedSerial = true;
                        }
                    }
                    // for (let key in data.data.gSerialAssignList) {
                    //     this.scrapStatusBySerial[data.data.gSerialAssignList[key].serialnum] = data.data.gSerialAssignList[key].isScrapped;
                    // }
                    // for (let key in this.scrapStatusBySerial) {
                    //     this.hasDestroyedSerial = this.hasDestroyedSerial ? this.hasDestroyedSerial : this.scrapStatusBySerial[key];
                    // }
                    this.serialNumbersClickOK = this.allocateSerialNumbersCompletions;
                    if (this.serialNumbers && this.serialNumbers.length == 1) {
                        this.assignedSerialNumbers = angular.copy(this.serialNumbers);
                        this.serialNumbers.splice(0);
                    }
                    if (this.dataObject.isTraceBySerialNumber) {
                        if (this.dataObject.ncsn) {
                            this.assignedSerialNumbers = this.dataObject.selectedSerials;
                            this.serialNumbers = this.serialNumbers.filter(x => {
                                return !this.assignedSerialNumbers.includes(x);
                            });
                        } else if (this.assignedSerialNumbers && this.assignedSerialNumbers.length > 0) {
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
            }
        });
    }

    showSerials() {
        angular.element("#serialCompletionModal").modal("show");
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
        if (this.priorStepOrdersIncomplete()) {
            return;
        }
        var selectedOpts = $('#unassignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.serialNumbers, this.assignedSerialNumbers, selectedOpts);
    }

    snCompletionRightAll() {
        if (this.priorStepOrdersIncomplete()) {
            return;
        }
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

    setRetestReinspect(serials) {
        if (this.dataObject.snSetup) {
            this.service.setRetestReinspect(serials, this.dataObject.snSetup.setRetstReinspct, this.dataObject, this.domain.currentOperationInfo.woOperationStepRecord).then(result => {
                this.isRetest = result;
            });
        } else {
            this.isRetest = false;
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

    clickSubmitSN(allowOpenNc) {
        $log.info(this.assignedSerialNumbers);
        // check if any are retest, make sure all same
        this.asnList = [];
        this.unList = [];
        for (let sn of this.assignedSerialNumbers) {
            let idx = this.gSerialUnassigned.findIndex( item => {
                return item == sn;
            });
            if (idx > -1) {
                this.unList.push(sn);
            } else {
                this.asnList.push(sn);
            }
        }
        if (this.asnList.length) {
            this.isRetest = true;
        } else {
            this.isRetest = false;
        }
        this.dataObject.serialNumberList = this.assignedSerialNumbers;
        // check nc
        this.openNcSnList = [];
        let params = {
            "workOrder":     this.dataObject.gWorkOrders.workOrder,
            "businessUnit":  this.dataObject.gWorkOrders.businessUnit,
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
                if (this.domain.currentOperationInfo.operation.warnOfOpenNc == "T" && this.domain.currentOperationInfo.operation.allowProWOpennc == "T" && !allowOpenNc) {
                    this.warningMessage = this.vari[0].WARN_MSG_WHEN_OPEN_NC.replace("%1%", this.openNcSnList.toString());
                    angular.element("#openNCSNproceedModal").modal("show");
                }   // eslint-disable-line
                //if warn is true allowOpen is false, show "not allowed" modal
                else if (this.domain.currentOperationInfo.operation.warnOfOpenNc == "T" && this.domain.currentOperationInfo.operation.allowProWOpennc == "F") {
                    this.warningMessage = this.vari[0].PREVENT_PROCESS_OPEN_NC_SN.replace("%1%", this.openNcSnList.toString());
                    angular.element("#openNCSNNotAllowedModal").modal("show");
                }  // eslint-disable-line
                //if allowOpen is still false show "not allowed" modal
                else if (this.domain.currentOperationInfo.operation.warnOfOpenNc == "F" && this.domain.currentOperationInfo.operation.allowProWOpennc == "F") {
                    this.warningMessage = this.vari[0].PREVENT_PROCESS_OPEN_NC_SN.replace("%1%", this.openNcSnList.toString());
                    angular.element("#openNCSNNotAllowedModal").modal("show");
                }  // eslint-disable-line
                //if warn is false, and allow is true, just do it.
                else if ((this.domain.currentOperationInfo.operation.warnOfOpenNc == "F" && this.domain.currentOperationInfo.operation.allowProWOpennc == "T") || allowOpenNc) {
                    if (this.dataObject.serialNumberList) {
                        this.checkforNotCompeteSnOperations(this.dataObject.serialNumberList);
                    }
                }
            }
        });
    }
    checkforNotCompeteSnOperations(serialNumberList) {
        if ("T" == this.domain.currentOperationInfo.operation.preventIfPriorIncomplete) {
            let openParams = {
                "workOrder":    this.domain.selectedWorkOrderData.workOrder,
                "routeRev":     this.domain.selectedWorkOrderData.routeRev,
                "businessUnit": this.userData.businessUnit,

                "serialNumList": this.assignedSerialNumbers,
                "operationCode": this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "stepOrder":     this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "stepOrderSub":  this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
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
    warnOpenSNOK() {
        $log.info('');
        if (this.dataObject.serialNumberList) {
            this.selectedSerialNumberListUpdate(this.dataObject.serialNumberList);
        }
    }
    // end serial number screen events

    // start BOM events
    partNumberExit() {
        $log.info("partNumberExit");
        if (this.componentDetails.partNumber && this.componentDetails.partNumber.length > 0 && this.componentDetails.partNumber !== this.lastPartNumber) {
            this.validatePartNumber();
        }
        this.setComponentRefDesFromBOM();
    }
    refDesGrid() {
        return $('#tiBOMGridContainer').dxDataGrid('instance');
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

    warningResponse(gridInstance) {
        if (this.partNumberField) {
            this.componentDetails.partNumber = "";
            if (this.dataObject.snSetup.componentValidate == 'L') {
                if (this.selectedRowPartNumber) {
                    gridInstance.data.partNumber = "";
                    gridInstance.component.cancelEditData();
                    this.gridInstanceTemp = "";
                } else {
                    angular.element('#validationWarningMessYesNo').on('hidden.bs.modal', (e) => {
                        $('#partNumber').focus();
                    });
                }
            } else {
                angular.element('#validationWarningMess').on('hidden.bs.modal', (e) => {
                    $('#partNumber').focus();
                });
            }
            this.skipPartValidation = false;
        }
        if (this.supplierNumberField) {
            if (this.dataObject.snSetup.supplierValidate === 'L') {
                angular.element('#validationWarningMessYesNo').on('hidden.bs.modal', (e) => {
                    $('#supplier').focus();
                });
            } else {
                angular.element('#validationWarningMess').on('hidden.bs.modal', (e) => {
                    $('#supplier').focus();
                });
            }
            this.skipSupplierValidation = false;
        }
    }

    modalResponseYes() {
        if (this.partNumberField) {
            if (this.componentDetails.partNumber) {
                angular.element('#validationWarningMessYesNo').on('hidden.bs.modal', (e) => {
                    $('#partNumber').blur();
                });
            }
            this.skipPartValidation = true;
        }
        if (this.supplierNumberField) {
            angular.element('#validationWarningMessYesNo').on('hidden.bs.modal', (e) => {
                $('#supplier').blur();
            });
            this.skipSupplierValidation = true;
        }
    }

    setComponentRefDesFromBOM() {
        if ((this.componentDetails.partNumber)
            && (!this.componentDetails.refDesignator)
            && (this.dataObject.snSetup.useRefdesigCompFromBom === 'T')) {
            let qryParams = {
                "partNumber":   this.dataObject.partNumber,
                "component":    this.componentDetails.partNumber ? this.componentDetails.partNumber.toUpperCase() : "",
                "businessUnit": this.dataService.getUser().getUserData().businessUnit
            };
            this.fromGridRefDes = 'false';
            return this.service.getComponentRefDesFromBOM(qryParams).then(data => {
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
    initializeRefDesModal(partNumber) {
        this.BOMRefDesList = [];
        this.tiRefDesRowSelected = 'false';
        this.BOMPartNumber = partNumber;
    }
    clickCancelBOMRef() {
        $log.info("clickCancelBOMRef");
        angular.element('#tiBomRefDes').modal('hide');
    }
    refDesignatorExit() {
        $log.info("refDesignatorExit");
        this.setComponentPartFromBOM();
    }
    partRevGrid() {
        $log.info("partRevGrid");
        return $('#tiBOMPartRevGridContainer').dxDataGrid('instance');
    }
    componentPartRevModalSubmit() {
        $log.info("componentPartRevModalSubmit");
        let keys = this.partRevGrid().getSelectedRowKeys();
        if (keys[0]) {
            let selectedRow = this.partRevGrid().getRowIndexByKey(keys[0]);
            this.componentDetails.partNumber = this.partRevGrid().cellValue(selectedRow, 'partNumber');
        }
        // this.service.componentPartRevModalSubmit(this.partRevGrid(), this.dataObject.partNumber, this.componentDetails.refDesignator).then( data => {
        //     this.componentDetails.partNumber = data;
        // });
        angular.element('#tiBomPartRevision').modal('hide');
    }
    gridPartRevModalSubmit() {
        $log.info("gridPartRevModalSubmit");
        let keys = this.partRevGrid().getSelectedRowKeys();
        let gridKeys = getGridInstance(this.multiDefectGridContainer).getSelectedRowKeys();
        angular.element('#tiBomPartRevision').modal('hide');
        if (keys[0] && gridKeys[0]) {
            gridKeys[0].partNumber = keys[0].partNumber;
        }
    }
    setComponentPartFromBOM() {
        $log.info("setComponentPartFromBOM");
        if ((this.componentDetails.refDesignator) &&
            (!this.componentDetails.partNumber) &&
            (this.dataObject.snSetup.useRefdesigCompFromBom === 'T')) {
            let qryParams = {
                "serialnum":     this.dataObject.selectedSerials && this.dataObject.selectedSerials.length === 0 ? '' : this.dataObject.selectedSerials[0],
                "partNumber":    this.dataObject.partNumber,
                "partRev":       '',
                "businessUnit":  this.dataService.getUser().getUserData().businessUnit,
                "refDesignator": this.componentDetails.refDesignator.toUpperCase()
            };
            this.service.getComponentPartFromBOM(qryParams).then(data => {
                if (data && data.componentParts && data.componentParts.length !== 0) {
                    if (data.componentParts.length === 1) {
                        this.componentDetails.partNumber = data.componentParts[0].partNumber;
                    } else {
                        this.initializePartRevision();
                        this.fromGridPartRev = 'false';
                        this.BOMPartRevList = data.componentParts;
                        angular.element("#tiBOMPartRevGridContainer").dxDataGrid('instance').option('dataSource', this.BOMPartRevList);
                        angular.element("#tiBomPartRevision").modal('show');
                    }
                }
            });
        }
    }
    initializePartRevision() {
        this.BOMPartRevList = [];
        this.tiPartRevSelected = 'false';
    }
    setGridRefDesFromBOM(e) {
        let qryParams = {
            "partNumber":   this.dataObject.partNumber,
            "component":    e.row.data.partNumber ? e.row.data.partNumber.toUpperCase() : "",
            "businessUnit": this.dataService.getUser().getUserData().businessUnit
        };
        this.fromGridRefDes = 'true';
        this.service.getComponentRefDesFromBOM(qryParams).then(data => {
            if (data.snRefDesignators && data.snRefDesignators.length !== 0) {
                if (data.snRefDesignators.length == 1) {
                    this.setGridRefDesignator(qryParams.component);
                } else {
                    this.initializeRefDesModal(qryParams.component);
                    this.BOMRefDesList = data.snRefDesignators;
                    this.refDesGrid().option('dataSource', this.BOMRefDesList);
                    angular.element("#tiBomRefDes").modal("show");
                }
            }
        });
    }
    clickCancelBOMRevision() {
        $log.info("clickCancelBOMRevision");
        angular.element('#tiBomPartRevision').modal('hide');
    }
    setGridPartFromBOM(e) {
        if (e.row.data.refDesignator) {
            let qryParams = {
                "serialnum":     this.dataObjectselectedSerials && this.dataObject.selectedSerials.length === 0 ? '' : this.dataObject.selectedSerials[0],
                "partNumber":    this.dataObject.partNumber,
                "partRev":       '',
                "businessUnit":  this.dataService.getUser().getUserData().businessUnit,
                "refDesignator": e.row.data.refDesignator ? e.row.data.refDesignator.toUpperCase() : ""
            };
            this.service.getComponentPartFromBOM(qryParams).then(data => {
                if (data && data.componentParts && data.componentParts.length != 0) {
                    if (data.componentParts.length == 1) {
                        let keys = getGridInstance(this.multiDefectGridContainer).getSelectedRowKeys();
                        if (keys[0]) {
                            keys[0].partNumber = data.componentParts[0].partNumber;
                        }
                    } else {
                        this.fromGridPartRev = 'true';
                        this.initializePartRevision();
                        this.BOMPartRevList = data.componentParts;
                        angular.element("#tiBOMPartRevGridContainer").dxDataGrid('instance').option('dataSource', this.BOMPartRevList);
                        angular.element("#tiBomPartRevision").modal('show');
                    }
                }
            });
        }
    }
    rowUpdating(e) {
        if (this.dataObject.snSetup.useRefdesigCompFromBom === 'T') {
            if ((e.newdata.partNumber) && (!e.newdata.refDesignator) && (!e.olddata.refDesignator)) {
                this.setGridRefDesFromBOM(e);
            }
            if ((e.newdata.refDesignator) && (!e.newdata.partNumber) && (!e.olddata.partNumber)) {
                this.setGridPartFromBOM(e);
            }
        }
    }
    // end of BOM

    //******************************************************************************
    // Record Tools events/functions
    toolGrid() {
        return $("#tiToolUsageGridContainer").dxDataGrid('instance');
    }
    // deleteTool() {
    //     let grid = this.toolGrid();
    //     let keys = grid.getSelectedRowKeys();
    //     if (keys[0]) {
    //         grid.deleteRow(grid.getRowIndexByKey(keys[0]));
    //     }
    //     grid.saveEditData();
    // }

    addTool() { //Validate entered Tool Number and save.
        if (this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated) {
            this.toolNumEntry.toolNum = lodash.toUpper(this.toolNumEntry.toolNum);
            this.validateAndSaveToolNumberEntry();
        }
    }

    validateAndSaveToolNumberEntry() {
        //Check for duplicate entry for this operation.
        this.toolNumEntry.toolBeingValidated = true;
        this.validateToolNumber(this.toolNumEntry.toolNum, this.shopToolsGridData, this.snSetup.gageValidate).then(validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            $('#txtToolNumber').focus();
            this.focusId = "txtToolNumber";
            if (!validation.validated) {
                this.toolNumEntry.toolBeingValidated = false;
                this.warningMessage = this.getVariMessage(validation.message).replace('%1%', this.vari[0].TOOL_NUMBER + " " + this.toolNumEntry.toolNum);
                if (validation.askToContinue) {
                    this.modalYesEvent = this.saveToolNumEntered;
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

    doToolValidation(toolNum, gageValidate) {
        //call server to validate tool and skill.
        return this.dataService.validateToolNumber(toolNum, gageValidate).then(result => {
            return { "validated": result.data.validated, "message": result.data.message, "askToContinue": result.data.askToContinue, "toolNumDesc": result.data.toolNumDesc };
        });
    }

    saveToolNumEntered(toolNumEntry, shopToolsGridData) {
        //add tool to grid.
        let newTool = {
            "moduleSn":        0,
            "module":          "SN",
            "toolNum":         toolNumEntry.toolNum,
            "loginid":         this.userData.loginId,
            "dateUsed":        0,
            "businessUnit":    this.userData.businessUnit,
            "partNumber":      this.domain.selectedWorkOrderData.partNumber,
            "workOrder":       this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
            "operation":       this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "stepOrder":       this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "stepOrderSub":    this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "gtMasterUsagePk": 0
        };
        $log.info('New Tool entered. ', newTool);
        //Save to database
        return this.saveTool(newTool).then(result => {
            if (result.sfeToolUsageDTO) {
                shopToolsGridData.push(result.sfeToolUsageDTO);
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
        self = this;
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
                "operation":    this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "stepOrder":    this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "stepOrderSub": this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.sfeDeleteTool(params).then(result => result.data); //Delete from database.
            shopToolsGridData.splice(index, 1); //Delete tool from tool storage array.
        }
    }

    clickHideWarning() {
        $log.info('clickHideWarning');
        angular.element('#warningMess').modal('hide');
        this.doFocus();
    }
    clickHideWarningYesNo() {
        angular.element('#warningMessYesNo').modal('hide');
        this.toolNumEntry.toolNum = "";
        this.toolNumEntry.toolNumDesc = "";
        this.doFocus();
    }
    modalContinue() {
        angular.element('#warningMessYesNo').modal('hide');
        this.modalYesEvent(this.toolNumEntry, this.shopToolsGridData);
        this.modalYesEvent = null;
        this.doFocus();
    }

    stripMetaTitleTag(textHTML) {
        let htmlText = textHTML;
        let wrapped = $("<div>" + htmlText + "</div>");
        wrapped.find("meta").remove();
        wrapped.find("title").remove();
        return wrapped.html();
    }
    // END Record Tool functions
    //************************************************************************************

    loginIdFieldChange() {
        if (this.dataObject.loginId == "") {
            this.dataObject.password = "";
        }
        if (this.dataObject.loginId != this.userData.loginId) {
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

    shopData() {
        if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder) {
            let params = {
                "operationCode": this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "stepOrder":     this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "stepOrderSub":  this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                "partNumber":    this.domain.selectedWorkOrderData.partNumber,
                "workOrder":     this.domain.selectedWorkOrderData.workOrder,
                "businessUnit":  this.userData.businessUnit
            };
            this.dataService.getShopRecordToolsData(params)
                .then(data => {
                    $log.info('get shopTools Data: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element("#warningModalParent").modal("show");
                    } else {
                        angular.element("#shopDataModal").modal("show");
                        if (data.data.sfeToolUsage) {
                            this.shopToolsGridData = data.data.sfeToolUsage;
                            this.domain.setSnSetup(data.data.snSetup);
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
    setForceCompDetailParam(data) {
        if (this.dataObject.selectedDefectCode != "0") {
            for (var i = 0; i < data.defectCodeList.length; i++) {
                if (data.defectCodeList[i].defectCode == this.dataObject.selectedDefectCode) {
                    this.forceCompDetail = data.defectCodeList[i].forceCompDetails;
                }
            }
        } else {
            this.forceCompDetail = "F";
        }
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
        params.operationCode = this.domain.currentOperationInfo.woOperationStepRecord.operationCode ? this.domain.currentOperationInfo.woOperationStepRecord.operationCode : "";
        params.serialNumber = this.dataObject.serialNumberList[0] ? this.dataObject.serialNumberList[0] : "";
        params.partNumber = this.domain.selectedWorkOrderData.partNumber ? this.domain.selectedWorkOrderData.partNumber : "";
        params.defectCode = JSON.parse(this.dataObject.selectedDefectCode).defectCode ? JSON.parse(this.dataObject.selectedDefectCode).defectCode : "";
        params.defectDesc = JSON.parse(this.dataObject.selectedDefectCode).defLongDesc ? JSON.parse(this.dataObject.selectedDefectCode).defLongDesc : "";
        params.retest = this.isRetest;
        params.comments = this.dataObject.resultRemarks ? this.dataObject.resultRemarks : "";

        return params;
    }

    validateInspQty() {
        if (this.priorStepOrdersIncomplete()) {
            this.dataObject.inspQty = null;
            this.inspectionViewOnly = true;
            return;
        }
        if (this.dataObject.inspQty > this.workOrderQty) {
            this.warningMessage = this.vari[0].INSP_QTY_GREATER_THAN_WO_QTY;
            angular.element('#warningMess').modal('show');
            this.dataObject.inspQty = this.workOrderQty;
        }
    }

    updatePartNumber(partNumber) {
        this.componentDetails.partNumber = partNumber;
    }

    updateSerialNumber(serialNumber) {
        this.componentDetails.serialNumber = serialNumber;
    }

    clickSubmitSNBeforeValidation() {
        this.checkSerialsForNcHoldStatusWorkflow().then(() => {
            this.clickSubmitSN();
        });
    }

    checkSerialsForNcHoldStatusWorkflow() {
        let deferred = this.$q.defer();
        if (!this.assignedSerialNumbers || this.assignedSerialNumbers.length == 0) {
            deferred.resolve();
            return deferred.promise;
        }
        let params = {
            "workOrder":     this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
            "operationCode": this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "stepOrder":     this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "stepOrderSub":  this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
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

    checkRemainingOpenQuantity(isRetest) {
        let transactedQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyAccepted +
                            this.domain.currentOperationInfo.woOperationStepRecord.qtyScrap +
                            this.domain.currentOperationInfo.woOperationStepRecord.qtyNcr;
        let remainingQty = this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty - transactedQty;
        if (this.dataObject.inspQty > remainingQty && !isRetest) {
            let warningMessage = this.getVariMessage("INSPECTION_QUANTITY_IS_GREATER_THAN_REMAINING_OPEN_QUANTITY");
            warningMessage = warningMessage.replace("%1%", this.dataObject.inspQty);
            warningMessage = warningMessage.replace("%2%", remainingQty);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else {
            return true;
        }
    }
}

export default SfeTestInspectCreateController;
