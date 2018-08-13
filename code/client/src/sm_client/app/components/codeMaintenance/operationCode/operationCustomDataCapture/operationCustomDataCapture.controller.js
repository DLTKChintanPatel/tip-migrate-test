// LINT_TAG B1A14D00A424EBD45B185CD6C5D7167507E739BF389F11F16F32907EE0F056A1
'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import { openDataSegmentFindForm } from './../../../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { openOperationUpdateForm } from '../../../common/operationUpdateForm/operationUpdateForm.controller';

class OperationCustomDataCaptureController extends OperationCodeController {
    constructor ( operationCustomDataCaptureService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'operationCustomDataCapture', dataService, operationcodedomain, operationCustomDataCaptureService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.operationCustomDataCaptureService = operationCustomDataCaptureService;
        this.domain = operationcodedomain;
        let self = this;
        this.enableCustomDataCapture = false;
        this.dateModified = "";
        this.whoModified = "";
        this.customRecordRev = "";
        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'OPERATION_RECORD_CHANGED', function () {
            self.screenIsViewOnly = false;
            self.initializeVariables();
            self.loadElements();
        } );
        $scope.$on( 'SAVE_DATA', function () {
            self.updateRecordsToElementsRelation();
        } );
        $scope.$on( 'CANCEL_DATA', function () {
            self.cancelChanges();
        } );
        super.activate();
        this.initializeVariables();
        this.screenIsViewOnly = false;
        this.loadElements();
    }

    applyUserAccess () {
        if ( this.operationRecord.rstatus == "I" || this.operationRecord.businessUnit != this.userData.businessUnit || this.userData.menuAccessMap.SFEfrmGOperation828.accessType == "V" || !this.userData.menuAccessMap.SFEfrmGOperation828.accessType ) {
            this.screenIsViewOnly = true;
            this.setScreenViewOnly();
            if ( !this.userData.menuAccessMap.SFEfrmGOperation828 ) {
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_G_OPERATION;
                this.$state.go( 'error', { "data": this.warningMessage } );
            }
        }
    }

    updateRecordsToElementsRelation () {
        let uiElementsPks = {};
        for ( let i =0; i< this.customDataCaptureView.length; i++ ) {
            uiElementsPks[this.customDataCaptureView[i].guiElementsPk] = this.customDataCaptureView[i].isRequired ? "T" : "F";
        }
        if ( this.isDataModified ) {
            let params = {
                "enableDataCapture": this.enableCustomDataCapture,
                "moduleFk":          this.operationRecord.goperationPk,
                "moduleRev":         this.operationRecord.revision,
                "moduleName":        "SN",
                "loginId":           this.userData.loginId,
                "uiElementsPks":     uiElementsPks,
                "businessUnit":      this.userData.businessUnit
            };
            this.operationCustomDataCaptureService.updateRecordsToElementsRelation( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element( '#operationCustomDataCaptureWarningModal' ).modal( 'show' );
                } else {
                    if ( data.customRecordDetail ) {
                        this.enableCustomDataCaptureOriginal = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                        this.dateModified = data.customRecordDetail.dateModified;
                        this.whoModified = data.customRecordDetail.whoModified;
                        this.customRecordRev = data.customRecordDetail.revision;
                    }
                    this.isDataModified = false;
                    this.domain.saveDataDisable = true;
                    this.operationRecord = data.operationRecord;
                    this.domain.currentSelectedOperationRecord = this.operationRecord;
                    if(data.operationUpdated) {
                        let formParams = {
                            "operationRecord" : this.operationRecord
                        }
                        openOperationUpdateForm(this, formParams);
                    }
                }
            } );
            this.saveConfiguration();
        }
    }

    loadElements () {
        let params = {
            "moduleFk":  this.operationRecord.goperationPk,
            "moduleRev": this.operationRecord.revision,
            "moduleName": "SN",
        };
        this.customDataCaptureView = [];
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            this.operationCustomDataCaptureService.getAllCustomElements(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#operationCustomDataCaptureWarningModal').modal('show');
                } else {
                    if (data.customRecordDetail) {
                        this.enableCustomDataCaptureOriginal = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                        this.enableCustomDataCapture = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                        this.dateModified = data.customRecordDetail.dateModified;
                        this.whoModified = data.customRecordDetail.whoModified;
                        this.customRecordRev = data.customRecordDetail.revision;
                    }
                    if (data.elements && data.elements.length > 0) {
                        this.customDataCaptureView = data.elements;
                        for (let i = 0; i < this.customDataCaptureView.length; i++) {
                            this.prepareElementToDisplay(this.customDataCaptureView[i]);
                        }
                        this.loadUILayout();
                    }
                    this.applyUserAccess();
                    let self = this;
                    setTimeout(function () {
                        self.originalCustomDataCaptureView = angular.copy(self.customDataCaptureView);
                        self.isDataModified = false;
                        self.domain.saveDataDisable = true;
                    }, 250);
                }
            });
        }
        this.initUISortingOptions();
    }

    prepareElementToDisplay( elementToView ) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = false;
        elementToView.isVisible = true;
        elementToView.canDelete = true;
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }
        // element.ngClickEvent = (element) => {
        //     this.openCustomElementEditingModal(element);
        // };
        // elementToView.deleteClickEvent = (element) => {
        //     this.deleteElement(element);
        // };
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                elementToView[key] = lData[key];
            }
        }
    }

    dataModified () {
        this.isDataModified = true;
        this.domain.saveDataDisable = false;
    }

    initUISortingOptions () {
        this.sortableOptionsCustomDataCaptureView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.dataModified();
            }
        };
    }

    initializeVariables () {
        this.operationRecord = this.domain.currentSelectedOperationRecord ? this.domain.currentSelectedOperationRecord : {};
        this.selectedElementType = "";
        this.label = "";
        this.numMinValue = "";
        this.numMaxValue = "";
        this.maxLimitTc = "";
        this.minLimitTc = "";
        this.maxlength = "";
        this.guiElementsPk = 0;
        this.defaultSelectedOption = "";
        this.isRequired = false;
        this.mruCapable = false;
        this.radioGroupOptions = "";
        this.dropDownOptions = "";
        this.elementTypes = [
            { "id": 'input', "name": this.vari[0].TEXT_FIELD },
            { "id": 'textarea', "name": this.vari[0].TEXT_BOX },
            { "id": 'attachmentbarWithTextarea', "name": this.vari[0].TEXT_BOX_WITH_ATTACHMENT },
            { "id": 'number', "name": this.vari[0].NUMERIC_FIELD },
            { "id": 'dropdown', "name": this.vari[0].DROPDOWN_SELECT },
            // {id: 'lineSeparator', name: this.vari[0].LINE_SEPARATOR},   //TODO: Add
            { "id": 'sectionHeader', "name": this.vari[0].SECTION_HEADER }, //TODO: Add
            { "id": 'radiogroup', "name": this.vari[0].RADIO_SELECT }, //TODO: Add
            { "id": 'date', "name": this.vari[0].DATE },
            { "id": 'timeControlled', "name": this.vari[0].TIME_CONTROLLED }
        ],
        this.selectedElementType = { "id": 'input', "name": 'Text Field' }; //This sets the default value of the select in the ui
    }

    clickPlus () {
        // this.initializeVariables();
        openDataSegmentFindForm(this);
    }

    openCustomElementEditingModal ( element ) {
        for ( let i = 0; i < this.elementTypes.length; i++ ) {
            if ( this.elementTypes[i].id == element.elementType ) {
                this.selectedElementType = this.elementTypes[i];
            }
        }
        this.guiElementsPk = element.guiElementsPk;
        this.label = element.label;
        this.isRequired = element.isRequired;
        this.mruCapable = element.mruCapable;
        this.maxlength = element.maxlength;
        this.numMaxValue = element.numMaxValue;
        this.numMinValue = element.numMinValue;
        this.maxLimitTc = element.maxLimitTc;
        this.minLimitTc = element.minLimitTc;
        this.defaultSelectedOption = element.defaultSelectedOption;
        this.radioGroupOptions = element.radioGroupOptions && element.radioGroupOptions.length > 0 ? element.radioGroupOptions.join() : "";
        this.dropDownOptions = element.dropdownselection && element.dropdownselection.length > 0 ? element.dropdownselection.join() : "";
        angular.element( '#addCustomElement' ).modal( 'show' );
    }

    deleteElement ( element, confirm ) {
        if ( confirm ) {
            for ( var i = 0; i < this.customDataCaptureView.length; i++ ) {
                if ( this.customDataCaptureView[i] && this.customDataCaptureView[i].elementId === element.elementId ) {
                    this.customDataCaptureView.splice( i, 1 );
                    break;
                }
            }
            angular.element( '#customElementDeleteConfirm' ).modal( 'hide' );
            this.dataModified();
        } else {
            this.elemetToDelete = element;
            angular.element( '#customElementDeleteConfirm' ).modal( 'show' );
        }
    }

    dataSegmentFindFormGridClickOK (selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if( selectedElements ) {
            for(let i=0; i < selectedElements.length; i++){
                let duplicateElement = this.customDataCaptureView.find(x => x.elementId === selectedElements[i].elementId);
                let isTimeDurationElementAlreadyExist = this.customDataCaptureView.find(x => x.elementType === 'timeControlled');
                if ( duplicateElement ) {
                    this.warningMessage = this.vari[0].DUPLICATE_DATA_SEGMENT_IN_OPERATION;
                    angular.element( '#operationCustomDataCaptureWarningModal' ).modal( 'show' );
                } else if ( selectedElements[i].elementType === 'timeControlled' && isTimeDurationElementAlreadyExist ) {
                    this.warningMessage = this.vari[0].CAN_NOT_ADD_MORE_THAN_ONE_TIME_ELEMENT;
                    angular.element( '#operationCustomDataCaptureWarningModal' ).modal( 'show' );
                } else {
                    let newElementToAdd = angular.copy( selectedElements[i] );
                    newElementToAdd.isRequired = 'T';
                    this.prepareElementToDisplay( newElementToAdd );
                    this.customDataCaptureView.push( newElementToAdd );
                    this.dataModified();
                }
            }
        }
    }

    addCustomElement () {
        let newElement = {};
        newElement.moduleName = "SN";
        newElement.moduleFk = this.operationRecord.goperationPk;
        newElement.moduleRev = this.operationRecord.revision;
        newElement.guiElementsPk = this.guiElementsPk;
        newElement.loginId = this.userData.loginId;
        newElement.elementType = this.selectedElementType.id;
        newElement.label = this.label;
        newElement.isVisible = true;
        newElement.canDelete = true;
        newElement.isRequired = this.isRequired;
        newElement.mruCapable = this.mruCapable;
        newElement.maxlength = this.maxlength;
        newElement.numMaxValue = this.numMaxValue;
        newElement.numMinValue = this.numMinValue;
        newElement.maxLimitTc = this.maxLimitTc;
        newElement.minLimitTc = this.minLimitTc;
        newElement.defaultSelectedOption = this.defaultSelectedOption;
        newElement.radioGroupOptions = this.radioGroupOptions.split( ',' );
        newElement.dropdownselection = this.dropDownOptions.split( ',' );

        //Prepare data to send to server-- start
        let params = angular.copy( newElement );
        //create clob---Start
        let customAttributes = {};
        if ( this.maxlength ) {
            customAttributes.maxlength = this.maxlength;
        }
        if ( this.numMaxValue ) {
            customAttributes.numMaxValue = this.numMaxValue;
        }
        if ( this.numMinValue ) {
            customAttributes.numMinValue = this.numMinValue;
        }
        if ( this.maxLimitTc || this.maxLimitTc == 0) {
            customAttributes.maxLimitTc = this.maxLimitTc;
        }
        if ( this.minLimitTc || this.minLimitTc == 0) {
            customAttributes.minLimitTc = this.minLimitTc;
        }
        if ( this.defaultSelectedOption ) {
            customAttributes.defaultSelectedOption = this.defaultSelectedOption;
        }
        if ( this.radioGroupOptions ) {
            customAttributes.radioGroupOptions = this.radioGroupOptions.split( ',' );
        }
        if ( this.dropDownOptions ) {
            customAttributes.dropdownselection = this.dropDownOptions.split( ',' );
        }
        params.attributes = JSON.stringify( customAttributes );
        //create clob---End
        params.isRequired = newElement.isRequired ? "T" : "F";
        params.mruCapable = newElement.mruCapable ? "T" : "F";
        //Prepare data to send to server-- end
        this.operationCustomDataCaptureService.updateElement( params ).then( data => {
            let message = data.message;
            if ( message ) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element( '#operationCustomDataCaptureWarningModal' ).modal( 'show' );
            } else {
                if ( data.customRecordDetail ) {
                    this.enableCustomDataCaptureOriginal = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                    this.dateModified = data.customRecordDetail.dateModified;
                    this.whoModified = data.customRecordDetail.whoModified;
                    this.customRecordRev = data.customRecordDetail.revision;
                }
                let isNewElement = newElement.guiElementsPk ? false : true;
                if ( data.element ) {
                    newElement.guiElementsPk = data.element.guiElementsPk;
                    newElement.id = data.element.elementId;
                    // newElement.guiCustomRecordsFk = data.element.guiCustomRecordsFk;
                }
                // newElement.ngClickEvent = ( element ) => {
                //     this.openCustomElementEditingModal( element );
                // };
                // newElement.deleteClickEvent = ( element ) => {
                //     this.deleteElement( element );
                // };
                if ( isNewElement ) {
                    // Add only if it's new
                    this.customDataCaptureView.push( newElement );
                } else {
                    //Replace with existing
                    for ( var i = 0; i < this.customDataCaptureView.length; i++ ) {
                        if ( this.customDataCaptureView[i].guiElementsPk === params.guiElementsPk ) {
                            this.customDataCaptureView[i] = newElement;
                            break;
                        }
                    }
                }
                this.initializeVariables();
            }
            angular.element( '#addCustomElement' ).modal( 'hide' );
        } );
    }

    cancelChanges () {
        this.enableCustomDataCapture = angular.copy( this.enableCustomDataCaptureOriginal );
        this.customDataCaptureView = angular.copy( this.originalCustomDataCaptureView );
        this.isDataModified = false;
        this.domain.saveDataDisable = true;
        if ( angular.equals( this.operationRecord, {} ) ) {
            this.setScreenViewOnly();
        }
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout () {
        let operationCode = this.operationRecord.operationCode;
        let revision = this.operationRecord.revision;
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     operationCode,
            "typeRev":      revision,
            "businessUnit": this.userData.businessUnit
        };
        super.loadUILayout( params ).then( result =>{
            if ( result && angular.isString( result.layoutObject ) ) {
                let uiLayoutObj = angular.fromJson( result.layoutObject );
                if ( uiLayoutObj ) {
                    $log.info( "Loading custom layout from server" );
                    let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.customDataCaptureView ] );
                    let allDefaultElements = super.createAndLoadLookUpMap( [ this.customDataCaptureView ] );
                    if ( uiLayoutObj.customDataCaptureView ) {
                        this.customDataCaptureView = this.mergeUiLayout( uiLayoutObj.customDataCaptureView, this.customDataCaptureView, allSavedElements, allDefaultElements );
                    }
                }
            }
        } );
    }

    setScreenViewOnly () {
        this.screenIsViewOnly = true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        super.setScreenViewOnly( [ this.customDataCaptureView ] );
    }

    saveConfiguration () {
        let operationCode = this.operationRecord.operationCode;
        let revision = this.operationRecord.revision;
        let customDataCaptureView = this.getViewWithoutDataSources( this.customDataCaptureView );

        let uiLayout = { "customDataCaptureView": customDataCaptureView };
        let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     operationCode,
            "typeRev":      revision,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result =>{
            if ( result.message ) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element( '#warningMess' ).modal( 'show' );
            }
        } );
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
                    angular.element( '#operationCustomDataCaptureWarningModal' ).modal( 'show' );
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                super.cleanup();
                this.saveData();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default OperationCustomDataCaptureController;
