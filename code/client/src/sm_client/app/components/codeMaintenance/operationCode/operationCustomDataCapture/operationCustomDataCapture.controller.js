// LINT_TAG 2389381F9284E6B665D8C7D91CA3615314E11C3357617E1BE30502DC179E5B6C
'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import { openDataSegmentFindForm } from './../../../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { openOperationUpdateForm } from '../../../common/operationUpdateForm/operationUpdateForm.controller';
import GridController, { getGridInstance } from '../../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class OperationCustomDataCaptureController extends OperationCodeController {
    constructor ( operationCustomDataCaptureService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout, $compile ) {
        super( 'operationCustomDataCapture', dataService, operationcodedomain, operationCustomDataCaptureService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.operationCustomDataCaptureService = operationCustomDataCaptureService;
        this.domain = operationcodedomain;
        this.$timeout = $timeout;
        this.$compile = $compile;
        let self = this;
        this.scope = $scope;
        this.enableCustomDataCapture = false;
        this.dateModified = "";
        this.whoModified = "";
        this.pieceLevelDataCaptureGridContainer = this.enums.PIECE_LEVEL_DATA_CAPTURE_GRID;
        this.viewPieceGrid = false;
        this.customRecordRev = "";
        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'OPERATION_RECORD_CHANGED', function () {
            self.screenIsViewOnly = false;
            self.initializeVariables();
            self.viewPieceGrid = false;
            self.loadElements();
        } );
        $scope.$on( 'SAVE_DATA', function () {
            self.updateRecordsToElementsRelation();
        } );
        $scope.$on( 'CANCEL_DATA', function () {
            self.cancelChanges();
        } );
        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (!self.domain.saveDataDisable) {
                event.preventDefault();
                this.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element( '#operationCustomDataCaptureWarningModal' ).modal( 'show' );
            }
        });
        super.activate();
        this.initializeVariables();
        this.screenIsViewOnly = false;
        this.loadElements();
    }

    applyUserAccess () {
        if ( this.operationRecord.rstatus == "I" || this.operationRecord.businessUnit != this.userData.businessUnit  || !this.domain.accessType || this.domain.accessType == "V") {
            this.screenIsViewOnly = true;
            this.setScreenViewOnly();
            if ( !this.domain.accessType ) {
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_G_OPERATION;
                this.$state.go( 'error', { "data": this.warningMessage } );
            }
        }
    }

    updateRecordsToElementsRelation () {
        let elementIds = {};
        for ( let i = 0; i < this.customDataCaptureView.length; i++ ) {
            elementIds[this.customDataCaptureView[i].elementId] = this.customDataCaptureView[i].isRequired ? "T" : "F";
        }
        if ( this.isDataModified ) {
            let params = {
                "enableDataCapture": this.enableCustomDataCapture,
                "moduleFk":          this.operationRecord.goperationPk,
                "moduleRev":         this.operationRecord.revision,
                "moduleName":        "SN",
                "loginId":           this.userData.loginId,
                "elementIds":        elementIds,
                "screenName":        "shopData",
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
                    if (data.operationUpdated) {
                        let formParams = {
                            "operationRecord": this.operationRecord
                        };
                        openOperationUpdateForm(this, formParams);
                    }
                }
            } );
            this.saveConfiguration();
        }
        let kparams = {
            "moduleFk":   this.operationRecord.goperationPk,
            "moduleRev":  this.operationRecord.revision,
            "moduleName": "SN",
        };
        this.dataService.clearCustomElementIdCacheEntry(kparams);
    }

    openModalForPieceLevelElements(elementId) {
        this.clickedElement = this.customDataCaptureView.find(x => x.elementId === elementId);
        angular.element('#askForRequireModal').modal('show');
    }

    loadElements () {
        let params = {
            "moduleFk":   this.operationRecord.goperationPk,
            "moduleRev":  this.operationRecord.revision,
            "moduleName": "SN",
        };
        this.dateModified = null;
        this.whoModified = null;
        this.customRecordRev = null;
        //this.$timeout( () => {  }, 0); // sync only
        this.customDataCaptureView = [];
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            $log.info("params: ", params);
            this.operationCustomDataCaptureService.getAllCustomElements(params).then(data => {
                $log.info("getAllCustomElements: ", data);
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
                        this.loadPieceLevelDataCaptureGrid();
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
        } else {
            this.viewPieceGrid = false;
        }
        this.initUISortingOptions();
    }

    loadPieceLevelDataCaptureGrid() {
        this.pieceLevelElementsGridData = [];
        this.pieceLevelElementsGridCanEdit = false;
        this.pieceLevelElementsConfigGenericName = 'pieceLevelDataCapture' + this.operationRecord.operationCode;
        this.pieceLevelElementsGridConfig = this.getPieceLevelElementsGridConfig(this);
    }

    getPieceLevelElementsGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.generateColumnsFromElements();
        gridConfig['stateStoring'] = initGridStateStoring(self, self.pieceLevelDataCaptureGridContainer, self.pieceLevelElementsConfigGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, self, self.pieceLevelDataCaptureGridContainer, self.pieceLevelElementsConfigGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig['filterRow'] = {
            "visible": false
        };
        gridConfig['groupPanel'] = {
            "visible": false
        };
        return gridConfig;
    }

    generateColumnsFromElements() {
        let self = this;
        let customDataCaptureView = this.customDataCaptureView;
        let columns = [
            {
                "alignment":       'center',
                "dataField":       'serialNum',
                "allowReordering": false,
                "caption":         this.vari[0].PIECE
            }
        ];
        for ( let i = 0; i < customDataCaptureView.length; i++ ) {
            if (customDataCaptureView[i].dataCaptureLevel == 'P') {
                let column = {
                    "alignment":          'center',
                    "dataField":          customDataCaptureView[i].elementId,
                    "caption":            customDataCaptureView[i].label,
                    "dataType":           'boolean',
                    "headerCellTemplate": (columnHeader, headerInfo) => {
                        columnHeader.append(self.$compile(`<br/><a href="#" ng-click="vm.openModalForPieceLevelElements(${headerInfo.column.dataField})">${customDataCaptureView[i].label}</a> <i class="glyphicon glyphicon-remove show-pointer" ng-click="vm.deleteElementGridClick(${headerInfo.column.dataField})"></i>`)(self.scope));
                    }
                };
                columns.push(column);
            }
        }
        this.viewPieceGrid = columns.length > 1 ? true : false;
        return columns;
    }

    getColumnDataTypeByElement(elementType) {
        let columnType = null;
        switch (elementType) {
            case "date":
                columnType = elementType;
                break;
            case "datetime":
                columnType = elementType;
                break;
            case "number":
                columnType = elementType;
                break;
            case "checkbox":
                columnType = "boolean";
                break;
            default:
                columnType = "string";
                break;
        }
        return columnType;
    }

    prepareElementToDisplay( elementToView ) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = false;
        elementToView.isVisible = elementToView.dataCaptureLevel == "O" ? true : false; //Hide piece level elements from screen. we need to display it in grid instead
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
            { "id": 'sectionHeader', "name": this.vari[0].SECTION_HEADER },
            { "id": 'radiogroup', "name": this.vari[0].RADIO_SELECT },
            { "id": 'date', "name": this.vari[0].DATE },
            { "id": 'timeControlled', "name": this.vari[0].TIME_CONTROLLED },
            { "id": 'spcDataEntry', "name": this.vari[0].SPC_DATA_ENTRY }
        ],
        this.selectedElementType = { "id": 'input', "name": this.vari[0].TEXT_FIELD }; //This sets the default value of the select in the ui
    }

    clickPlus () {
        // this.initializeVariables();
        let findFormParams = {
            "appliesTo": "OPERATION"
        };
        openDataSegmentFindForm(this, false, findFormParams, this.$timeout);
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

    deleteElementGridClick(elementId) {
        for ( var i = 0; i < this.customDataCaptureView.length; i++ ) {
            if ( this.customDataCaptureView[i] && this.customDataCaptureView[i].elementId === elementId ) {
                this.deleteElement(this.customDataCaptureView[i]);
                break;
            }
        }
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
            //Update the Piece Level grid
            let updatedColumns = this.generateColumnsFromElements();
            let dataGrid = getGridInstance(this.pieceLevelDataCaptureGridContainer);
            dataGrid.option("columns", updatedColumns);
            this.dataModified();
        } else {
            this.elemetToDelete = element;
            angular.element( '#customElementDeleteConfirm' ).modal( 'show' );
        }
    }

    dataSegmentFindFormGridClickOK (selectedRows) {
        let selectedElements = selectedRows.length > 0 ? selectedRows : null;
        if ( selectedElements ) {
            for (let i = 0; i < selectedElements.length; i++) {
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
                    if (newElementToAdd.elementType === 'sectionHeader') {
                        newElementToAdd.isRequired = 'F';
                    } else {
                        newElementToAdd.isRequired = 'T';
                    }
                    this.prepareElementToDisplay( newElementToAdd );
                    this.customDataCaptureView.push( newElementToAdd );
                }
            }
            //Update the Piece Level grid
            this.loadUILayout();
            this.loadPieceLevelDataCaptureGrid();
            // let updatedColumns = this.generateColumnsFromElements();
            // let dataGrid = getGridInstance(this.pieceLevelDataCaptureGridContainer);
            // if (!dataGrid) {
            //     // TODO
            //     this.loadPieceLevelDataCaptureGrid();
            //     dataGrid = getGridInstance(this.pieceLevelDataCaptureGridContainer);
            // }
            // dataGrid.option("columns", updatedColumns);

            this.dataModified();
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
                }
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
        this.loadPieceLevelDataCaptureGrid();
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
            this.$timeout( () => { }, 0); // sync only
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
