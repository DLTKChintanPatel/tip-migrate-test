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

        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'OPERATION_RECORD_CHANGED', function ( event, arg ) {
            self1.initializeVariables();
        } );
        super.activate();
        this.loadElements();
        this.initializeVariables();
    }

    loadElements () {
        let params = {
            moduleFk: this.operationRecord.GOperationPk,
            moduleRev: this.operationRecord.revision
        };
        this.customDataCaptureView = {};
        this.operationCustomDataCaptureService.getAllCustomElements( params ).then(data => {
            if ( data && data.length > 0 ) {
                this.customDataCaptureView = data;
                for(let i=0; i< this.customDataCaptureView.length; i++){
                    if(this.customDataCaptureView[i].attributes){
                        let lData = JSON.parse(data.ldata);
                        for(var key in lData) {
                            this.customDataCaptureView[i][key] = lData[key];
                        }
                    }
                }
            }
        });
        // [
        //     {
        //         "id":            "PART_NUMBER",
        //         "elementType":   "input",
        //         "label":         "Part Number",
        //         "isVisible":     true,
        //         "isReadOnly":    false,
        //         "isRequired":    false,
        //         "drawRedBorder": false,
        //         "maxlength":     '255'
        //     },
        //     {
        //         "id":            "SUPPLIER",
        //         "elementType":   "input",
        //         "label":         "Supplier",
        //         "isVisible":     true,
        //         "isReadOnly":    false,
        //         "isRequired":    false,
        //         "drawRedBorder": false
        //     },
        //     {
        //         "id":            "SITE_CODE",
        //         "elementType":   "input",
        //         "label":         "Site Code",
        //         "isVisible":     true,
        //         "isReadOnly":    false,
        //         "isRequired":    false,
        //         "drawRedBorder": false
        //     }
        // ];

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
        this.isMruCapable = false;
        this.radioGroupOptions = "";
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
        newElement.id = this.label; //must
        newElement.elementType = this.selectedElementType.id;
        newElement.label = this.label;
        newElement.isVisible = true; //must
        // newElement.isReadOnly = false;  
        newElement.isRequired = this.isRequired;
        // newElement.maxlength = this.maxlength;
        // newElement.value = this.defaultSelectedOption;
        // newElement.radioGroupOptions = this.radioGroupOptions.split( ',' );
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
        newElement.customAttributesString = JSON.stringify(customAttributes);
        this.operationCustomDataCaptureService.createElement( params ).then(data => {
            let message = data.message;
            if(message){    
                this.warningMessage = this.vari[0][message]? this.vari[0][message] : message;
                angular.element('#warningMess').modal('show');                       
            }
            else{
                if(data.element){
                    angular.merge(newElement, data.element);
                    this.customDataCaptureView.push( newElement );
                    this.initializeVariables();
                } 
            }
            angular.element( '#addCustomElement' ).modal( 'hide' );
        });
    }
}

export default OperationCustomDataCaptureController;
