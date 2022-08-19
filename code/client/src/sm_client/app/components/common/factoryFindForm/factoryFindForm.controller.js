// LINT_TAG CEB8E4B18776548F2B6DF43713988A0E84D7AC5DE0A423D130C555D72A5863A5
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
var parentScope = {};
var moduleType = "";
var multiSelect = false;
//Possible Module Types [AM,CA,DM,IP,NC,RI]

class FactoryFindFormController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService ) {
        this.name = 'factoryFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.factoryListGridContainer = 'factoryListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize () {
        $('#factoryQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#factoryQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#factoryQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#factoryQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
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
            "moduleType":   moduleType,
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
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.factoryRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickFactoryOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getFactoryListGridColumns (lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'factoryDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToAm',
                "caption":   lang.APPLIES_TO_AM
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToIp',
                "caption":   lang.APPLIES_TO_IP
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToRi',
                "caption":   lang.APPLIES_TO_RI
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToNc',
                "caption":   lang.APPLIES_TO_NC
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCa',
                "caption":   lang.APPLIES_TO_CA
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToDm',
                "caption":   lang.APPLIES_TO_DM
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
    angular.element('#factoryQuery').modal("show");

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
