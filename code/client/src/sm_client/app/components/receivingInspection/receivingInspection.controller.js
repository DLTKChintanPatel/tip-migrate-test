// LINT_TAG 3148DDC8DD586DAE8327C03777F69A16170424DEB4580695663D75844E8A04CF
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { openDataSegmentFindForm } from './../common/dataSegmentFindForm/dataSegmentFindForm.controller';

class ReceivingInspectionController extends ComponentController {
    constructor(name, receivingInspectionService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = receivingInspectionDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.receivingInspectionService = receivingInspectionService;
        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.messageDialogBoxService = messageDialogBoxService;
        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.loading = false;
        this.domain.isScreenReadOnly = true;
        if (this.userData && this.userData.menuAccessMap["RIfrmRIInspect2"].accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        }

        if (this.objectIsEmpty(this.domain.riSetup)) {
            this.riSetupData();
        } else {
            this.canCreateSiSetup = this.domain.riSetup.activateSrcInsp == 'T';
        }

        if (this.objectIsEmpty(this.domain.riPwAdmin) || this.objectIsEmpty(this.domain.psPwAdmin)) {
            this.getPwAdmin();
        } else {
            this.canCreateSiModule = this.domain.psPwAdmin.allowCreateSi == 'T';
        }

    }

    /**Called when user click on Add Data segment from NC Type setup */
    addDataSegment() {
        let findFormParams = {
            appliesTo: "RI"
        }
        openDataSegmentFindForm(this, false, findFormParams, this.timeout);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if (duplicateElement) {
                    this.messageDialogBoxService.show(this.vari[0].DUPLICATE_DATA_SEGMENT_IN_TAB, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElementToAdd = angular.copy(selectedElements[i]);
                    // newElementToAdd.isRequired = 'T';
                    this.prepareElementToDisplay(newElementToAdd);
                    this.RIDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                }
            }
        }
    }
    
    /**Call this function for each custom element */
    prepareElementToDisplay(elementToView) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = false;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                elementToView[key] = lData[key];
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataModified";
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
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

    /**Load custom element in screen */
    loadCustomElements ( ) {
        let params = {
            "moduleFk":  this.domain.getRiSetup().riSetupPk,
            "moduleRev": this.domain.getRiSetup().risetupSn,
            "moduleSn": this.domain.getRiSetup().risetupSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName": "RI",
            "screenName": this.name
        };
        // this.customDataCaptureView = [];
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.complainthandlingservice.getAllCustomElements(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for(let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i]);
                            this.CHDrawerView.push(data.elements[i]);
                        }
                    }
                }
            });
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData ( chLetter, chLine ) {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for ( var key in this.lookUpUIElementById ) {
                if ( this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement ) {
                    elementIdList.push( this.lookUpUIElementById[key].elementId );
                }
            }
        }

        if ( this.chRecord && this.chRecord.chsn && elementIdList.length > 0) {
            let params = {
                "elementId": elementIdList,
                "chsn":  this.chRecord.chsn,
                "screenName": this.name,
                "chLetter": chLetter,
                "chLine": chLine,
                "businessUnit": this.chRecord.businessUnit
            };
            return this.complainthandlingservice.getSavedCustomElementDataForCh( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage( this.warningMessage );
                } else {
                    if ( data.customElementsData ) {
                        this.assignCustomDataToElement( data.customElementsData );
                    }
                }
            } );
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement ( dataFromDb ) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key in this.lookUpUIElementById ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId ) {
                        switch( this.lookUpUIElementById[key].elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if( dataFromDb[i].textMtsn ) {
                                    this.getMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                        this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                        this.lookUpUIElementById[key].memoTextOriginal = angular.copy(this.customElementData[ dataFromDb[i].elementId ]);
                                    });
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if( dataFromDb[i].attachmentGrp ) {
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
    getMemoTextByMtsn( mtsn ) {
        let chParams = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'RI',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.dataService.getMemoText( chParams ).then( data => {
            if ( data.data ) {
                return data.data;
            }
        } );
    }
    
    /**Save custom element data in DB*/
    saveCustomElementsData ( chLetter ) {
        let dataToSave = this.createCustomElemenetDataDto();
        if(this.chRecord.chsn) {
            let params = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "chsn":               this.chRecord.chsn,
                "screenName":         this.name,
                "chLetter": chLetter
            };
            this.complainthandlingservice.saveCustomElementDataForCh( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage(this.warningMessage);
                }
            } );
        }
    }

    /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto () {
        let customElementDataDTO = [];
        if ( this.customElementData ) {
            //TODO: Time duration element for CH
            for ( var key in this.customElementData ) {
                if( key.includes('ev2') && !this.customElementData[key.replace('ev2','')]) {
                    let newKey = key.replace('ev2','');
                    this.customElementData[newKey] = "";
                }
                if( key.includes('ev3') && !this.customElementData[key.replace('ev3','')]) {
                    let newKey = key.replace('ev3','');
                    this.customElementData[newKey] = "";
                }
            }
            for ( var key in this.customElementData ) {
                if(!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {};
                    data.elementId = key;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch( this.lookUpUIElementById[key].elementType ) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if(data.memoText != this.lookUpUIElementById[key].memoTextOriginal){
                                data.isMemoTextChanged = true;
                            }
                            if( this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp ){
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( this.customElementData[key] );
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key]? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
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


    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation ( ) {
        let elementIds = {};
        for ( let element in this.lookUpUIElementById) {
            if( this.lookUpUIElementById[element].isCustomElement ) {
                elementIds[this.lookUpUIElementById[element].elementId] = this.lookUpUIElementById[element].isRequired ? "T" : "F";
            }
        }
        if ( this.hasCustomElement && this.isCustomElementUpdated ) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          this.domain.getRiSetup().riSetupPk,
                "moduleRev":         this.domain.getRiSetup().risetupSn,
                "moduleName":        "RI",
                "loginId":           this.userData.loginId,
                "elementIds":        elementIds,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.complainthandlingservice.updateRecordsToElementsRelation( params ).then( data => {
                let message = data.message;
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

    updateRecordsToElementsRelation() {
        let elementIds = {};
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                elementIds[this.lookUpUIElementById[element].elementId] = this.lookUpUIElementById[element].isRequired ? "T" : "F";
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk": this.domain.riSetup.riSetupPk,
                "moduleRev": this.domain.riSetup.risetupSn,
                "moduleName": "RI",
                "loginId": this.userData.loginId,
                "elementIds": elementIds,
                "screenName": this.name,
                "businessUnit": this.userData.businessUnit
            };
            this.receivingInspectionService.updateRecordsToElementsRelation(params).then(data => {
                let message = data.message;
                if (message) {
                    this.messageDialogBoxService.show(this.vari[0][message] ? this.vari[0][message] : message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    

    riSetupData() {
        let params = {
            businessUnit: this.userData.businessUnit
        }
        this.dataService.getSIConfig(params)
            .then(result => {
                if (result.data.message) {
                    this.$state.go('error', {
                        data: result.data.message
                    });
                } else {
                    this.domain.setRiSetup(result.data.riSetup);
                    this.canCreateSiSetup = result.data.riSetup.activateSrcInsp == 'T';
                }
            });
    }


    getPwAdmin() {
        let params = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit
        }

        return this.dataService.getSiPwAdmin(params)
            .then(data => {
                $log.info('get pwadmin: ', data);
                if (data.data.message) {
                    this.$state.go('error', {
                        data: this.getVariMessage(data.message)
                    });
                } else {
                    this.domain.setRiPwAdmin(data.data.riPwAdmin);
                    this.domain.setPsPwAdmin(data.data.psPwAdmin);
                    this.canCreateSiModule = data.data.psPwAdmin.allowCreateSi == 'T';
                }
            });
    }

    getInspStatus() {
        if(this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
            return this.domain.modifiedRiIdentRec.riRecord.inspStatus;
        } else if(this.domain.currentSelectedRI) {
            return this.domain.currentSelectedRI.inspStatus;
        } else {
            return null;
        }
    }

    checkNavigationValidity() {
        let tabs = ["receivingInspectionIdentification", "receivingInspectionCriteria", "nonTraceableResultRI", "traceableResultRI"];
        if (tabs.indexOf(this.name) > -1) {
            return this.domain.recordIsEdited;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    valueChanged() {
        if(!this.loading) {
            this.domain.recordIsEdited = true;
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.checkNavigationValidity()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.openSaveCancelWarningModal();
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

    doFocus() {
        if (this.domain.focusId) { //set focus for validation.
            $('#' + this.domain.focusId + this.domain.suffixFocusId).focus();
            this.domain.focusId = "";
        }
    }

    getSiteCode(supplier) {
        if (this.userData.restrictSupplier) {
            let siteCodeList = [];
            for (var i in this.userData.supplierSiteCodeMap[supplier]) {
                siteCodeList.push(this.userData.supplierSiteCodeMap[supplier][i]);
            }
            return siteCodeList;
        }
        return [];
    }

    isSerialized() {
        return this.domain.modifiedRiIdentRec.riRecord && (this.domain.modifiedRiIdentRec.riRecord.isSerialized == 'T' || this.domain.modifiedRiIdentRec.riRecord.isLotSerial == 'T');
    }

    isTraceable() {
        return this.isSerialized() || (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.isLotControlled);
    }
    
    saveRITransactList(serialOnly = false) {
        return new Promise((resolve, reject) => {
          let params = {
              serialOnly: !!serialOnly,
              businessUnit: this.domain.modifiedRiIdentRec.riRecord.businessUnit,
              risn: this.domain.modifiedRiIdentRec.riRecord.risn,
              transactList: this.transactList,
              userAcceptedWarnings: this.userAcceptedWarnings ? this.userAcceptedWarnings : []
          };
          this.receivingInspectionService.saveRITransactList(params).then(data => {
              if (data.message) {
                  return this.handleTransactListValidation(data.message).then(res => {
                      res.yes = true;
                      resolve(res);
                    }).catch(err => reject(err));
              } else {
                  this.domain.modifiedRiIdentRec.transactList = data.transactList;
                  resolve(data);
              }
          });
        });
    }

    // Transaction Validation part

    handleTransactListValidation(message, serialOnly) {
        return new Promise((resolve, reject) => {
            let errors;
            let isJson = true;
            let self = this;
            try {
                errors = JSON.parse(message);
            } catch (e) {
                isJson = false;
            }
            if (message.indexOf("exception") >= 0 || !isJson) {
                if (this.vari[0][message]) {
                    this.warningMessage = this.vari[0][message];
                } else {
                    this.warningMessage = message;
                }
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        reject(response);
                    }
                });
            } else {
                this.validData = true;
                this.domain.savedDataConfirmMsgs = [];
                this.userAcceptedWarnings = [];

                let str = "";
                let errorMsg = "";
                let ekey = "";
                let dkey = "";

                Object.keys(errors).forEach(key => {
                    let valType = errors[key][0];
                    if (valType == 'V' || valType == 'N') {
                        self.validData = false;
                        ekey = errors[key][1];
                        str = self.vari[0][ekey];
                        dkey = key;
                        errorMsg += (str.replace("%1%", self.vari[0][dkey]) + '\n');
                    } else {
                        ekey = errors[key][1];
                        let pair = [key, ekey];
                        self.domain.savedDataConfirmMsgs.push(pair);
                    }
                });

                if (!this.validData) {
                    // If there are Errors, user cannot continue.
                    this.domain.savedDataConfirmMsgs = [];
                    this.warningMessage = errorMsg;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                            reject(response);
                        }
                    });
                } else {
                    // If there are Warnings, user must accept them to continue
                    if (this.domain.savedDataConfirmMsgs != []) {
                        this.showNextTransactionWarningMessage(serialOnly).then(res => resolve(res).catch(err => reject(err)));
                    } else {
                        resolve();
                    }
                }
            }
        });
    }

    showNextTransactionWarningMessage(serialOnly) {
        return new Promise((resolve, reject) => {
          if (this.domain.savedDataConfirmMsgs.length) {
              let key = this.domain.savedDataConfirmMsgs[0][0];
              let ekey = this.domain.savedDataConfirmMsgs[0][1];
              let dkey = key;

              this.domain.focusId = key;
              let createWarningMessage = this.vari[0][ekey];
              createWarningMessage = createWarningMessage.replace("%1%", this.vari[0][dkey]);
              this.confirmMessage = createWarningMessage;
              this.messageDialogBoxService.show(this.confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                  if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                      reject(response);
                  } else {
                      this.userAcceptedWarnings.push(this.domain.focusId);
                      this.showNextTransactionWarningMessage(serialOnly).then(res => resolve(res).catch(err => reject(err)));
                  }
              });
          } else {
              this.saveFunction(serialOnly).then(res => resolve(res).catch(err => reject(err)));
          }
        });
    }

    isTraceControlled() {
        if(!this.domain.currentSelectedRI) return false;
        return this.domain.currentSelectedRI.isSerialized == 'T' || this.domain.currentSelectedRI.isLotControlled == 'T';
    }

    processReport(){
        let form = this.constructDownloadForm();
        form.submit();
        document.body.removeChild( form );
        return;
    }

    constructDownloadForm() {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'ri/getRiReport';
        var form = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm( form );

        document.body.appendChild( form );

        return form;
    }
    addFieldsToDownloadForm ( form ) {
        let params = this.prepParamsForReport();

        Object.keys( params ).forEach( function ( key ) {
            var value = params[key];

            var hiddenField = document.createElement( "input" );
            hiddenField.setAttribute( "type", "hidden" );
            hiddenField.setAttribute( "name", key );
            hiddenField.setAttribute( "value", value );

            form.appendChild( hiddenField );
        } );
    }

    prepParamsForReport () {
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.risn = this.domain.currentSelectedRI.risn;
        return params;
    }

}

export default ReceivingInspectionController;
