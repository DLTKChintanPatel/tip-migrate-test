'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
var parentScope = {};
var moduleType = "";
var multiSelect = false;
//Possible Module Types [AM,CA,DM,IP,NC,RI]

class FactoryFindFormController {
    constructor ( $stateParams, $state, $q, $scope, dataService ) {
        this.name = 'factoryFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.factoryListGridContainer = 'factoryListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize () {
        this.factoryListGridConfig = this.getFactoryListGridConfig();
        this.factoryListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    findFactoryCodes () {
        angular.element( '#findfacResult' ).trigger( 'click' );
        this.factoryListGridData = [];
        let params = {
            "factoryCode":  this.findForm.factoryCode,
            "description":  this.findForm.description,
            "module":       moduleType,
            "businessUnit": this.userData.businessUnit,
        };
        this.dataService.getFactoryList( params ).then( data =>{
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                angular.element( '#factoryQuery' ).modal( 'hide' );
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                this.factoryListGridData = data.data.gFactoryCodesList;
                if ( !this.factoryListGridData || !( this.factoryListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                }
            }
        } );
    }

    getFactoryListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getFactoryListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            if ( multiSelect ) {
                getGridInstance( this.factoryListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.factoryListGridContainer ).option( 'selection.mode', 'single' );
            }   
            var dataGrid = getGridInstance( this.factoryListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.factoryRowData = e.component.getSelectedRowsData( 0 )[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.factoryRowData = e.data;
        };
        return gridConfig;
    }

    getFactoryListGridColumns () {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   'Factory Code'
            },
            {
                "alignment": 'center',
                "dataField": 'factoryDesc',
                "caption":   'Description'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   'Business Unit'
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToAm',
                "caption":   'Applies to AM'
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToIp',
                "caption":   'Applies to IP'
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToRi',
                "caption":   'Applies to RI'
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToNc',
                "caption":   'Applies to NC'
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCa',
                "caption":   'Applies to CA'
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToDm',
                "caption":   'Applies to DM'
            },

        ];
        return columns;
    }

    clickFactoryOkFunction () {
        let dataGrid = getGridInstance( this.factoryListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.factoryFindFormGridClickOK( selectedRows );
    }

    factoryGridClickCancel () {
        this.clearFields();
        if ( parentScope.factoryFindFormClickCancel ) {
            parentScope.factoryFindFormClickCancel();
        }
    }

    clearFields () {
        this.findForm = {};
        this.factoryRowData = {};
    }
}

export function openFactoryFindForm ( pageScope, type, selectionModeMultiple ) {
    angular.element('#factoryQuery').modal("show")
    
    parentScope = pageScope;
    moduleType = type;

    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }
    angular.element( '#findfacQuery' ).trigger( 'click' );
}

export default FactoryFindFormController;