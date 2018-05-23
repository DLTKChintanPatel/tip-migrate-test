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
            self1.activate();
        } );

        this.activate();
        this.initializeVariables();
    }

    activate () {
        super.activate();
        this.customDataCaptureView = [
            {
                "id":             "PART_NUMBER",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER", //label
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "maxlength":      '255'
            },
            {
                "id":             "SUPPLIER",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER", //label
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false
            },
            {
                "id":             "SITE_CODE",
                "elementType":    "input",
                "displayLabelID": "SITE_CODE", //label
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false
            }
        ];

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
        this.selectedElementType = "";
        this.label = "";
        this.numMinValue = "";
        this.numMinValue = "";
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
        newElement.id = this.label;
        newElement.elementType = this.selectedElementType.id;
        newElement.label = this.label;
        newElement.isVisible = true;
        newElement.isReadOnly = false;
        newElement.isRequired = this.isRequired;
        newElement.drawRedBorder = false;
        newElement.maxlength = this.maxlength;
        newElement.value = this.defaultSelectedOption;
        newElement.radioGroupOptions = this.radioGroupOptions.split( ',' );
        this.customDataCaptureView.push( newElement );
        this.initializeVariables();
        angular.element( '#addCustomElement' ).modal( 'hide' );
    }
}

export default OperationCustomDataCaptureController;
