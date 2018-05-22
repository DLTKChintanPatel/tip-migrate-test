'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class OperationCustomDataCaptureController extends OperationCodeController {
    constructor ( operationCustomDataCaptureService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'operationCustomDataCapture', dataService, operationcodedomain, operationCustomDataCaptureService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.operationCustomDataCaptureService = operationCustomDataCaptureService;
        this.domain = operationcodedomain;
        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'OPERATION_RECORD_CHANGED', function ( event, arg ) {
            self.initializeVariables();
        } );
        super.activate();
        this.initializeVariables();
        this.loadElements();
    }

    loadElements () {
        let params = {
            moduleFk: this.operationRecord.goperationPk,
            moduleRev: this.operationRecord.revision
        };
        this.customDataCaptureView = {};
        this.operationCustomDataCaptureService.getAllCustomElements( params ).then(data => {
            if ( data && data.length > 0 ) {
                this.customDataCaptureView = data;
                for(let i=0; i< this.customDataCaptureView.length; i++){
                    //
                    this.customDataCaptureView[i].isRequired = this.customDataCaptureView[i].isRequired === "T"? true : false;
                    this.customDataCaptureView[i].mruCapable = this.customDataCaptureView[i].mruCapable === "T"? true : false;
                    this.customDataCaptureView[i].isReadOnly = false;  
                    this.customDataCaptureView[i].isVisible = true;
                    //Convert String to JSON object
                    if(this.customDataCaptureView[i].attributes){
                        let lData = JSON.parse(this.customDataCaptureView[i].attributes);
                        for(var key in lData) {
                            this.customDataCaptureView[i][key] = lData[key];
                        }
                    }
                }
            }
        });
        this.initUISortingOptions();
    }

    initUISortingOptions () {
        this.sortableOptionsCustomDataCaptureView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.customDataCaptureView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
    }

    initializeVariables () {
        this.operationRecord = this.domain.currentSelectedOperationRecord ? this.domain.currentSelectedOperationRecord : {};
        this.selectedElementType = "";
        this.label = "";
        this.numMinValue = "";
        this.numMaxValue = "";
        this.maxlength = "";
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
            { "id": 'date', "name": this.vari[0].DATE }
        ],
        this.selectedElementType = { "id": 'input', "name": 'Text Field' }; //This sets the default value of the select in the ui
    }

    clickPlus () {
        angular.element( '#addCustomElement' ).modal( 'show' );
    }

    addCustomElement () {
        let newElement = {};
        newElement.moduleName = "SN";
        newElement.moduleFk = this.operationRecord.goperationPk;
        newElement.moduleRev = this.operationRecord.revision;
        newElement.loginId = this.userData.loginId;
        newElement.elementType = this.selectedElementType.id;
        newElement.label = this.label;
        newElement.isVisible = true; //must
        // newElement.isReadOnly = false;  
        newElement.isRequired = this.isRequired;
        newElement.mruCapable = this.mruCapable;
        newElement.maxlength = this.maxlength;
        newElement.numMaxValue = this.numMaxValue;
        newElement.numMinValue = this.numMinValue;
        newElement.defaultSelectedOption = this.defaultSelectedOption;
        newElement.radioGroupOptions = this.radioGroupOptions.split( ',' );
        newElement.dropdownselection = this.dropDownOptions.split( ',' );

        //Prepare data to send to server-- start
        let params = angular.copy(newElement);
        //create clob---Start
        let customAttributes = {};
        if(this.maxlength){
            customAttributes.maxlength = this.maxlength;
        }
        if(this.numMaxValue){
            customAttributes.numMaxValue = this.numMaxValue;
        }
        if(this.numMinValue){
            customAttributes.numMinValue = this.numMinValue;
        }
        if(this.defaultSelectedOption){
            customAttributes.defaultSelectedOption = this.defaultSelectedOption;
        }
        if(this.radioGroupOptions){
            customAttributes.radioGroupOptions = this.radioGroupOptions.split( ',' );
        }
        if(this.dropDownOptions){
            customAttributes.dropdownselection = this.dropDownOptions.split( ',' );
        }
        params.attributes = JSON.stringify(customAttributes);
        //create clob---End
        params.isRequired = newElement.isRequired? "T" : "F";
        params.mruCapable = newElement.mruCapable? "T" : "F";
        //Prepare data to send to server-- end
        this.operationCustomDataCaptureService.updateElement( params ).then(data => {
            let message = data.message;
            if(message){    
                this.warningMessage = this.vari[0][message]? this.vari[0][message] : message;
                angular.element('#operationCustomDataCaptureWarningModal').modal('show');                       
            }
            else{
                if(data.element){
                    newElement.guiElementsPk = data.element.guiElementsPk;
                    newElement.id = newElement.guiElementsPk;
                    newElement.guiCustomRecordsFk = data.element.guiCustomRecordsFk;
                } 
                // angular.merge(newElement, data.element);
                this.customDataCaptureView.push( newElement );
                this.initializeVariables();
            }
            angular.element( '#addCustomElement' ).modal( 'hide' );
        });
    }
}

export default OperationCustomDataCaptureController;
