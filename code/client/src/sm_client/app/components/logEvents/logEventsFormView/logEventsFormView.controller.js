// LINT_TAG C338BAA2EAF0232CF7846FD694D05521AA6EE0A55568118C51551631044BFFD0
'use strict';
import $log from 'hlog';
import LogEventsController from '../logEvents.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';

class LogEventsFormViewController extends LogEventsController {
    constructor(logEventsFormViewService, dataService, $state, logeventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile, logeventsuiconfigdomain) {
        super(logEventsFormViewService, dataService, $state, logeventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.logEventsFormViewService = logEventsFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = logeventsdomain;
        this.findFormLoaded = {};

        if (this.$state.current.name.includes('uiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.uiconfigdomain = logeventsuiconfigdomain;
            this.updateUiConfigFromUiConfig();
        }

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.createRecord();
        }

        if (this.isFromUIConfig && this.userData.isWebAdmin) {
            let menuAccess = this.getMenuAccess('SNfrmSnEvents');
            this.domain.accessType = menuAccess.accessType;
            if (menuAccess.accessType != 'N') {
                this.domain.viewOnly = menuAccess.accessType != 'E';
            } else {
                // access state error, you shouldn't have gotten here
                this.domain.viewOnly = true;
                this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
                this.$state.go('error', { "data": this.warningMessage });
            }
        }

        this.manageAccess(this.record);

        $scope.$on('RECORD_CHANGED', (event, arg) => {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.manageAccess(this.record);
        });
        $scope.$on('SAVE_DATA', (event, arg) => {
            if (this.record.eventType && this.record.eventType != "") {
                this.saveData(this.record);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.timeout(() => {
                        $('#eventType').focus();
                    }, 100);
                });
            }
        });
        $scope.$on('CANCEL_DATA', (event, arg) => {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.manageAccess(this.record);
        });
        $scope.$on('CREATE_DATA', (event, arg) => {
            this.createRecord();
            this.manageAccess(this.record);
        });
        $scope.$on('DELETE_DATA', (event, arg) => {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.manageAccess(this.record);
        });
        $scope.$on('SAVE_CONFIGURATION', () => {
            this.saveConfiguration();
        });
        $scope.$on('SAVE_CUSTOM_ELEMENT_DATA', (event, arg) => {
            this.saveCustomElementsData(arg);
        });

        $scope.$on('$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
            if (this.domain.recordEdited) {
                event.preventDefault();
                this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        });

        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("LogEventsFormViewParentId", displayAdminPane);
    }

    addDataSegment() {
        this.findFormLoaded.dataSegment = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let findFormParams = {
                "forEventType":              this.uiconfigdomain.currentSelectedRecord.eventType,
                "forEventBusinessUnit":      this.uiconfigdomain.currentSelectedRecord.businessUnit,
                "disableAppliesToOperation": true
            };
            openDataSegmentFindForm(this, false, findFormParams, this.timeout);
        }, 0);
    }

    dataSegmentFindFormGridClickOK(selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if (duplicateElement) {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_TAB"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElementToAdd = angular.copy(selectedElements[i]);
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.scope.$emit('ITEM_MASTER_UI_CONFIG_EDITED');
                }
            }
        }
    }

    prepareElementToDisplay(elementToView, isFieldReadOnly = false) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = this.isScreenReadOnly || isFieldReadOnly || this.isFromUIConfig;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;

        elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
        //copy original value forcanFlowOver
        elementToView.orignalCanFlowOver = angular.copy(elementToView.canFlowOver);

        if (this.isFromUIConfig) {
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateUiConfig(this);
            };
            elementToView.isFlowOverIconVisible = true;
            elementToView.isFlowOverIconDisabled = !this.userData.isWebAdmin || this.itemmasteruiconfigdomain.viewOnly;
        }

        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                elementToView[key] = lData[key];
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataChanged";
        elementToView.zoomMemoEventName = "openZoomMemoForm";
        elementToView.bindValue = elementToView.elementId;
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

        if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
        }
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          this.isScreenReadOnly,
            "moduleType":          "SN",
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

    updateUiConfigFromUiConfig () {
        this.domain.clear();
        this.domain.setUiConfig(this.itemmasteruiconfigdomain.uiConfig);
        this.domain.uiConfigObject = this.itemmasteruiconfigdomain.uiConfig;
        this.uiConfig = this.domain.uiConfigObject;
        this.loadDataOnScreen();
    }

    /**Save custom element data in DB*/
    saveCustomElementsData () {
        return this.$q((resolve, reject) => {
            let dataToSave = this.createCustomElementDataDto();
            if (this.domain.currentSelectedRecord) {
                let params = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "casn":               this.domain.currentSelectedRecord.lesn,
                    "screenName":         this.name,
                    "snTransHistSn":      0
                };
                this.dataService.saveCustomElementDataForSn( params ).then( data => {
                    data = data.data;
                    let message = data.message;
                    if ( message ) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        this.displayErrorMessage(this.warningMessage);
                    }
                    resolve([]);
                } );
            } else {
                resolve([]);
            }
        });
    }

    /**Creat custom element data dto for save request*/
    createCustomElementDataDto () {
        let customElementDataDTO = [];
        if ( this.customElementData ) {
            //TODO: Time duration element for CA
            for ( let key in this.customElementData ) {
                if ( key.includes('ev2') && !this.customElementData[key.replace('ev2', '')] && this.customElementData[key.replace('ev2', '')] != 0) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if ( key.includes('ev3') && !this.customElementData[key.replace('ev3', '')] && this.customElementData[key.replace('ev3', '')] != 0) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for ( let key in this.customElementData ) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {};
                    data.elementId = key;
                    data.carryForwardData = this.lookUpUIElementById[key].carryForwardData;
                    if (!data.carryForwardData || data.carryForwardData == "F") {
                        data.carryForwardData = false;
                    } else if (data.carryForwardData == "T") {
                        data.carryForwardData = true;
                    }
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch ( this.lookUpUIElementById[key].elementType ) {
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
                            if ((data.memoText != this.lookUpUIElementById[key].memoTextOriginal) || this.saveCustomDataFromOtherModule ) {
                                data.isMemoTextChanged = true;
                            }
                            if ( this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp ) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( this.customElementData[key] );
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            data.dateValue = this.customElementData[key] ? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        case 'timeControlled'://TODO
                            // data.startTime = this.customElementData[key + 'ev2']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev2'], true ) : null;
                            // data.endTime = this.customElementData[key + 'ev3']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev3'], true ) : null;
                            // data.elapsedTime = this.customElementData[key]? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push( data );
                }
            }
        }
        return customElementDataDTO;
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        if (!this.uiconfigdomain.securityGroup) {
            return;
        }
        // this.domain.setUiConfig(this.uiconfigdomain.uiConfig);
        // this.domain.uiConfigObject = this.uiconfigdomain.uiConfig;
        // this.uiConfig = this.domain.uiConfigObject;
        this.updateRecordsToElementsRelation();
        let generalView = this.getViewWithoutDataSources(this.generalView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = {
            "generalView":     generalView,
            "adminDrawerView": adminDrawerView,
        };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   `event:${this.uiconfigdomain.currentSelectedRecord.eventType}`,
            "typeCode":     "logEvents",
            "typeRev":      this.uiconfigdomain.currentSelectedRecord.revision,
            "businessUnit": this.uiconfigdomain.currentSelectedRecord.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.messageDialogBoxService.show(this.getVariMessage('ERROR_SAVING_UI_LAYOUT') + ' ' + this.getVariMessage(result.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let eventType = (this.eventRecord && this.eventRecord.eventType) ? this.eventRecord.eventType : null;
            let eventRevision = (this.eventRecord && this.eventRecord.revision) ? this.eventRecord.revision : null;
            let eventBusinessUnit = (this.eventRecord && this.eventRecord.businessUnit) ? this.eventRecord.businessUnit : null;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   `event:${eventType}`,
                "typeCode":     "logEvents",
                "typeRev":      eventRevision,
                "businessUnit": eventBusinessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.generalView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.generalView, this.adminDrawerView ]);
                        if (uiLayoutObj.generalView) {
                            this.generalView = this.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                }

                this.applyMenuItemAccess();
                this.assignViewDataSources(this.generalView, this.adminDrawerView);
                let combinedArrayOfAllSection = [ this.generalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                if (this.isFromUIConfig) {
                    this.setIsStatusViewOnly(true);
                    this.uiConfigSetup(); //Only for CaType maintenance
                }
                this.enableDisableFields();
                this.updateViews();
            });
        });
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateType(scope) {
        let self = scope;
        if (self.userData.isWebAdmin) {
            self.updateCustomElementsValidations(self);
        }
    }

    updateCustomElementsValidations(self) {
        if (self.lookUpUIElementById) {
            for (let key in self.lookUpUIElementById) {
                if (self.lookUpUIElementById[key].isCustomElement) {
                    if (self.lookUpUIElementById[key].isRequired != self.lookUpUIElementById[key].forceRequired) {
                        self.lookUpUIElementById[key].isRequired = self.lookUpUIElementById[key].forceRequired;
                        self.isCustomElementUpdated = true;
                    }
                    if (self.lookUpUIElementById[key].orignalIsLocked != self.lookUpUIElementById[key].isLocked) {
                        self.lookUpUIElementById[key].orignalIsLocked = self.lookUpUIElementById[key].isLocked;
                        self.isCustomElementUpdated = true;
                    }
                    if (self.lookUpUIElementById[key].orignalCanFlowOver != self.lookUpUIElementById[key].canFlowOver) {
                        self.lookUpUIElementById[key].orignalCanFlowOver = self.lookUpUIElementById[key].canFlowOver;
                        self.isCustomElementUpdated = true;
                    }
                }
            }
        }
    }

    defaultUiFields() {
        this.adminDrawerView = [];
        this.criticalView = [];
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation ( ) {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if ( this.lookUpUIElementById[element].isCustomElement ) {
                let spec = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                spec.isLocked = this.lookUpUIElementById[element].isLocked ? "T" : "F";
                spec.canFlowOver = this.lookUpUIElementById[element].canFlowOver ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if ( this.hasCustomElement && this.isCustomElementUpdated ) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          this.eventRecord.snEventPk,
                "moduleRev":         this.eventRecord.revision,
                "moduleName":        "SN",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.dataService.updateRecordsToElementsRelation( params ).then( result => {
                let message = result.data.message;
                if ( message ) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage( this.warningMessage );
                } else {
                    //
                    this.isCustomElementUpdated = false;
                }
            } );
        }
    }

    /**Load custom element in screen */
    loadCustomElements ( ) {
        if (this.domain.getCaType()) {
            let params = {
                "moduleFk":     this.eventRecord.snEventPk,
                "moduleRev":    this.eventRecord.revision,
                "moduleSn":     this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord.lesn : "",
                "businessUnit": this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord.businessUnit : "",
                "moduleName":   "SN",
                "screenName":   this.name
            };
            // this.customDataCaptureView = [];
            this.customElementData = {};
            if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                return this.dataService.getAllCustomElements(params).then(result => {
                    let data = result.data;
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        this.customDataDivArray = [];
                        if (data.elements && data.elements.length > 0) {
                            this.hasCustomElement = true;
                            this.isCustomElementUpdated = false;
                            for (let i = 0; i < data.elements.length; i++) {
                                data.elements[i].isCustomElement = true;
                                this.prepareElementToDisplay(data.elements[i]);
                            }
                        }
                    }
                });
            }
        }
    }

    updateViews() {
        this.loadCustomElementsData();
        this.timeout(() => {
            this.assignViewDataSources(this.generalView, this.adminDrawerView);
            this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
        }, 500);
    }

    /**Get custom element data from DB */
    loadCustomElementsData ( caLetter ) {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for ( var key in this.lookUpUIElementById ) {
                if ( this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement ) {
                    elementIdList.push( this.lookUpUIElementById[key].elementId );
                }
            }
        }

        if ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.lesn && elementIdList.length > 0) {
            let params = {
                "elementId":     elementIdList,
                "casn":          this.domain.currentSelectedRecord.lesn,
                "screenName":    this.name,
                "snTransHistSn": 0,
                "businessUnit":  this.domain.currentSelectedRecord.businessUnit
            };
            /** Clear the custom data element values before loading them from DB and setting them. */
            this.clearCustomDataElementValues(elementIdList);
            return this.dataService.getSavedCustomElementDataForSn( params ).then( data => {
                data = data.data;
                let message = data.message;
                if ( message ) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage( this.warningMessage );
                } else {
                    if ( data.customElementsData ) {
                        this.assignCustomDataToElement( data.customElementsData, false, caLetter );
                    }
                }
            } );
        } else {
            //if we have an CA record and an elementIdList without an casn, we are creating a record
            //Call clearCustomDataElementValues to populate the custom data elements with their default values.
            if ( this.domain.getCaRecord() && elementIdList.length > 0) {
                this.clearCustomDataElementValues(elementIdList);
            }
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement ( dataFromDb, validationOnly, caLetter, moduleName, isfromOtherModule ) {
        let customElementData = validationOnly ? {} : this.customElementData;
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key in this.lookUpUIElementById ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId ) {
                        switch ( this.lookUpUIElementById[key].elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    if (validationOnly) {
                                        customElementData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    } else {
                                        if (isfromOtherModule) {
                                            this.getMemoTextByMtsnFromOtheModule( dataFromDb[i].textMtsn, moduleName).then( data => {
                                                this.lookUpUIElementById[key].memoTextOriginal = angular.copy(customElementData[ dataFromDb[i].elementId ]);
                                                customElementData[ dataFromDb[i].elementId ] = data.text;
                                            });
                                        } else {
                                            this.getMemoTextByMtsn( dataFromDb[i].textMtsn).then( data => {
                                                customElementData[ dataFromDb[i].elementId ] = data.text;
                                                this.lookUpUIElementById[key].memoTextOriginal = angular.copy(customElementData[ dataFromDb[i].elementId ]);
                                            });
                                        }
                                    }
                                } else {
                                    customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    if ( !validationOnly ) {
                                        if (isfromOtherModule) {
                                            this.copyAttachmentFromSourceModuleToDestModule(moduleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                                "SN", this.userData.businessUnit).then(data => {
                                                this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = data;
                                            });
                                        } else {
                                            this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                        }
                                    }
                                }
                                break;
                            case 'number':
                                customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                customElementData[ dataFromDb[i].elementId ] = this.frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                customElementData[ dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate( dataFromDb[i].startTime, true );
                                customElementData[ dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
        return customElementData;
    }

    // Return memotext for mtsn from other modules
    getMemoTextByMtsnFromOtheModule( mtsn, moduleName ) {
        let caParams = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   moduleName,
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.dataService.getMemoText( caParams ).then( data => {
            if ( data.data ) {
                return data.data;
            }
        } );
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn( mtsn ) {
        let caParams = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'CA',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.dataService.getMemoText( caParams ).then( data => {
            if ( data.data ) {
                return data.data;
            }
        });
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.generalView, this.adminDrawerView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the caType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.generalView, this.adminDrawerView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateType);
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateType(self);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                super.checkValidationType(this.adminDrawerView, this.receiving, this.updateType, this);
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateType(self);
            }
        };

        //Disable drag and drop when accessType is 'N' or 'V'
        if ( !this.userData.isWebAdmin  || !this.isFromUIConfig || this.isViewOnlyUIConfig()) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsCriticalView = {
                "disabled": true
            };
        }
    }

    assignViewDataSources(generalView, adminDrawerView) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    enableDisableFields() {
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    if (this.lookUpUIElementById[key].isLocked == true) {
                        this.lookUpUIElementById[key].isReadOnly = true;
                        if (this.lookUpUIElementById[key].attachmentSettings) {
                            this.lookUpUIElementById[key].attachmentSettings.isViewOnly = true;
                        }
                    }
                }
            }
        }
    }

    createRecord () {
        this.record = {
        };
    }
}

export default LogEventsFormViewController;
