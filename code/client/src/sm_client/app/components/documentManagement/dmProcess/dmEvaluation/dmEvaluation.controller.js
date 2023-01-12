// LINT_TAG B133DCD81BF7F634AC19B01C9A354103EABBAB773D2BD347479327A4C33F82AA
'use strict';
import $log from 'hlog';
import dmProcessController from '../dmProcess.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import { openDataSegmentFindForm } from '../../../common/dataSegmentFindForm/dataSegmentFindForm.controller';

class DmEvaluationController extends dmProcessController {
    constructor(dmEvaluationService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window, notificationService, dmtypedomain) {
        super('dmEvaluation', dmEvaluationService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, notificationService, dmtypedomain);

        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.dmEvaluationService = dmEvaluationService;
        this.disObsoleteBtn(false);
        this.vari = this.dataService.returnLanguage();
        this.domain.sName = $state.current.name;
        //this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.timeout = $timeout;
        //this.name = name;
        this.fromState = $stateParams.fromState;
        //this.dmListService = dmListService;
        this.dmListGridContainer = 'dmListGridContainer';
        this.dmListGenericName = this.enums.NONCONFORMANCE_LIST_GENERIC_NAME;
        this.internalUserOrAdmin = (this.userData.restrictSupplier == null ? true : false);
        this.parentScope = $scope.$parent.$parent.vm;
        this.pivotGridConfig = null;
        this.ncPwAdmin = this.domain.pwAdmin;
        this.domain.setProcessEnabled(false);
        this.selectedCheckedStatus = null;
        this.repaintGrid = false;
        this.clickTimer = null;
        this.lastRowCLickedId = null;
        this.notificationService = notificationService;
        this.$compile = $compile;
        this.win = $window;
        this.additionalColumns = [];
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts(this.domain.dmData);
        }

        this.checkRecordLockStatus(this.domain.dmData.dmRecord.dmsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && this.domain.lockedByOther ) {
                    this.setScreenViewOnly(true);
                    if (data.lockedBy != this.userData.loginId) {
                        let warningMessage = this.generateRecordLockInfoMessage(data);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.notificationService) {
                        this.notificationService.subscribe("DM" + this.domain.dmData.dmRecord.dmsn + this.userData.businessUnit, this);
                    }
                }
            }
        });
    }

    /**Called when user click on Add Data segment from AM Type setup */
    addDataSegment() {
        let findFormParams = {
            "appliesTo": "DM"
        };
        openDataSegmentFindForm(this, false, findFormParams, this.timeout);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if (duplicateElement) {
                    this.warningMessage = this.vari[0].DUPLICATE_DATA_SEGMENT_IN_TAB;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    let newElementToAdd = angular.copy(selectedElements[i]);
                    // newElementToAdd.isRequired = 'T';
                    this.prepareElementToDisplay(newElementToAdd);
                    if (this.adminDrawerView) {
                        this.adminDrawerView.push(newElementToAdd);
                    }
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.updateDMType(this);
                }
            }
        }
    }

    /**Load custom element in screen */
    loadCustomElements() {
        let params = {
            "moduleFk":     ((this.domain.dmData.dmType) ? this.domain.dmData.dmType.dmTypePk : 0),
            "moduleRev":    ((this.domain.dmData.revision ) ? this.domain.dmData.dmType.revision : 1),
            "moduleSn":     this.domain.dmData.dmRecord ? this.domain.dmData.dmRecord.dmsn : "",
            "businessUnit": this.domain.dmData.dmRecord.businessUnit ? this.domain.dmData.dmRecord.businessUnit : this.userData.businessUnit,
            "screenName":   this.name,
            "moduleName":   "DM"
        };
        // this.customDataCaptureView = [];
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.dmEvaluationService.getAllCustomElements(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i]);
                            if (this.adminDrawerView) {
                                this.adminDrawerView.push(data.elements[i]);
                            }
                        }
                    }
                }
            });
        }
    }

    updateCustomElementValidations(self) {
        if (self.lookUpUIElementById) {
            for (var key in self.lookUpUIElementById) {
                if (self.lookUpUIElementById[key].isCustomElement) {
                    if ( self.name == "dmParentDocument") {
                        if (self.lookUpUIElementById[key].orignalCanFlowOver != self.lookUpUIElementById[key].canFlowOver) {
                            self.lookUpUIElementById[key].orignalCanFlowOver = self.lookUpUIElementById[key].canFlowOver;
                            self.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(elementToView) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = this.isFromUIConfiguration;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;

        if (this.name == "dmParentDocument") {
            elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
            //copy original value forcanFlowOver
            elementToView.orignalCanFlowOver = angular.copy(elementToView.canFlowOver);
        }

        if (this.isFromUIConfiguration) {
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateDMType(this);
            };
        }

        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }

        if (this.name == "dmParentDocument") {
            elementToView.isFlowOverIconVisible = true;
        }

        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataUpdated";
        elementToView.zoomMemoEventName = "openZoomMemoForm";
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
            //this.customElementData[elementToView.bindValue4] = elementToView.maxLimitTc;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = () => {
                this[elementToView.ngChangeEventName]();
            };
        }
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          this.isFromUIConfiguration,
            "moduleType":          "DM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    /**Get custom element data from DB */
    loadCustomElementsData() {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById[key].elementId);
                }
            }
        }

        if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn && elementIdList.length > 0) {
            let params = {
                "elementId":    elementIdList,
                "dmsn":         this.domain.dmData.dmRecord.dmsn,
                "businessUnit": this.domain.dmData.dmRecord.businessUnit,
                "screenName":   this.name,
            };
            return this.dmEvaluationService.getSavedCustomElementDataForDM(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData);
                    }
                }
            });
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement ( dataFromDb ) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key in this.lookUpUIElementById ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId ) {
                        switch ( this.lookUpUIElementById[key].elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    this.getMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                        this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                        this.lookUpUIElementById[key].memoTextOriginal = angular.copy(this.customElementData[ dataFromDb[i].elementId ]);
                                    });
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                                this.customElementData[ dataFromDb[i].elementId ] = this.frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                this.customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[ dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate( dataFromDb[i].startTime, true );
                                this.customElementData[ dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn(mtsn) {
        let chParams = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'DM',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.dataService.getMemoText(chParams).then(data => {
            if (data.data) {
                return data.data;
            }
        });
    }

    /**Save custom element data in DB*/
    saveCustomElementsData() {
        let dataToSave = this.createCustomElemenetDataDto();
        if (this.domain.dmData.dmRecord.dmsn) {
            let params = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "dmsn":               this.domain.dmData.dmRecord.dmsn,
                "screenName":         this.name,
            };
            this.dataService.saveCustomElementDataForDM(params).then(data => {
                data = data.data;
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage(this.warningMessage);
                }
            });
        }
    }

    /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto() {
        let customElementDataDTO = [];
        if (this.customElementData) {
            //TODO: Time duration element for AM
            for (var key in this.customElementData) {
                if (key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if (key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for (key in this.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {};
                    data.elementId = key;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch (this.lookUpUIElementById[key].elementType) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != this.lookUpUIElementById[key].memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(this.customElementData[key]);
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key] ? this.frmtDateDetailedToDate(this.customElementData[key], true) : null;
                            break;
                        case 'timeControlled'://TODO
                            // data.startTime = this.customElementData[key + 'ev2']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev2'], true ) : null;
                            // data.endTime = this.customElementData[key + 'ev3']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev3'], true ) : null;
                            // data.elapsedTime = this.customElementData[key]? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push(data);
                }
            }
        }
        return customElementDataDTO;
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                spec.canFlowOver = this.lookUpUIElementById[element].canFlowOver ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          this.domain.dmData.dmType.dmTypePk,
                "moduleRev":         1,
                "moduleName":        "DM",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "businessUnit":      this.userData.businessUnit,
                "screenName":        this.name
            };
            this.dmEvaluationService.updateRecordsToElementsRelation(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    //
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    handleValidationErrors(message) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                if (message === "PLEASE_ENTER_VALID_PROGRAM_CODE_BEFORE_CONTINUING") {
                    this.focusId = "programCode";
                    if (this.warningClickOk != null) {
                        this.warningClickOk();
                    }
                }
            });
        } else {
            let savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let validData = true;
            let str = "";
            let errorMsg = "";
            for (let i = 0; i < errors.length; i++) {
                if (errors[i].validationType == 'V' || errors[i].validationType == 'N') {
                    validData = false;
                    let label = '';
                    if (this.lookUpUIElementById) {
                        label = this.getElementByBindValueForValidationOnly(errors[i].fieldName).displayLabelID;
                    } else {
                        label = this.getDisplayLabel(errors[i].fieldName);
                    }

                    str = this.vari[0].ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", this.vari[0][label]) + '\n';
                    this.focusId = errors[i].fieldName;
                    // if (this.focusId == "") {
                    //     this.focusId = errors[i].fieldName;
                    // }
                } else {
                    savedDataWarningMsgs.push( errors[i].fieldName );
                }
            }

            if (!validData) {
                // If there are Errors, user cannot continue.
                savedDataWarningMsgs = [];

                this.messageDialogBoxService.show(this.getVariMessage(errorMsg), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    if (this.warningClickOk != null) {
                        this.warningClickOk();
                    }
                });
            } else {
                // If there are Warnings, user must accept them to continue
                if (savedDataWarningMsgs && savedDataWarningMsgs.length) {
                    this.showNextWarningMessage(savedDataWarningMsgs);
                }
            }
        }
    }

    showNextWarningMessage(savedDataWarningMsgs) {
        if (savedDataWarningMsgs.length) {
            let fieldName = savedDataWarningMsgs.pop();
            let errorMsg = this.vari[0].YES_NO_VARIABLE;
            let label = '';
            if (this.lookUpUIElementById) {
                label = this.getElementByBindValueForValidationOnly(fieldName).displayLabelID;
            } else {
                label = this.getDisplayLabel(fieldName);
            }
            errorMsg = errorMsg.replace("%1%", this.vari[0][label]);
            this.messageDialogBoxService.show(this.getVariMessage(errorMsg), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.showNextWarningMessage(savedDataWarningMsgs);
                    } else {
                        this.focusId = fieldName;
                        if (this.warningClickOk != null) {
                            this.warningClickOk();
                        }
                    }
                });
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveData();
        }
    }

    getElementByBindValueForValidationOnly(bindValue) {
        if (bindValue == "factoryCode") {
            return this.lookUpUIElementById["factoryCode"];
        }
        if (bindValue == "project") {
            return this.lookUpUIElementById["project"];
        }
        if (bindValue == "contract") {
            return this.lookUpUIElementById["contract"];
        }
        if (bindValue == "priorityRating") {
            return this.lookUpUIElementById["priorityRating"];
        }
        if (bindValue == "dmCategory") {
            return this.lookUpUIElementById["dmCategory"];
        }
        if (bindValue == "programCode") {
            return this.lookUpUIElementById["programCode"];
        }
        return {};
    }

    getDisplayLabel(fieldName) {
        let label = '';
        if (fieldName == "factoryCode") {
            label = 'FACTORY_CODE';
        }
        if (fieldName == "project") {
            label = 'PROJECT';
        }
        if (fieldName == "contract") {
            label = 'CONTRACT';
        }
        if (fieldName == "priorityRating") {
            label = 'PRIORITY_RATING';
        }
        if (fieldName == "dmCategory") {
            label = 'DM_CATEGORY_CODE';
        }
        if (fieldName == "programCode") {
            label = 'PROGRAM_CODE';
        }
        return label;
    }
}

export default DmEvaluationController;
