// LINT_TAG 5BC3ED0FB0512401BF925817896DFA63861C8CC349747C7B68DE1C814ADEEC8D
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};

//TODO Not used as of 4/6/2018, remove this all if still not used in a year.

class BinLocationFindFormController {
    constructor ( $stateParams, $state, $q, $scope, dataService ) {
        this.name = 'binLocationFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.customerListGridContainer = 'binLocListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize () {
        this.binLocListGridConfig = this.getBinLocListGridConfig();
        this.binLocListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    findBinLocs () {
        angular.element( '#binLoc_List' ).trigger( 'click' );
        this.binLocListGridData = [];
        let params = {
            "binLocationCode": this.findForm.binLocationCode,
            "binLocationCodeDesc": this.findForm.binLocationCodeDesc
        };
        this.dataService.findBinLocList( params ).then( data =>{
            if ( data.data.message ) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element( '#binLocationQuery' ).modal( 'hide' );
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                this.binLocListGridData = data.data.list;
                if ( !this.binLocListGridData || !( this.binLocListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                }
                else if(this.binLocListGridData.length > 0){
                    this.isOKDisabled = false;
                }
            }
        } );
    }

    getBinLocListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getBinLocListGridColumns( this.vari[0] );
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
            var dataGrid = getGridInstance( this.binLocListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.binLocRowData = e.component.getSelectedRowsData( 0 )[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.binLocRowData = e.data;
        };
        return gridConfig;
    }

    getBinLocListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'binLocationCode',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'binLocationCodeDesc',
                "caption":   lang.CUSTOMER_NAME
            }

        ];
        return columns;
    }

    clickBinLocOkFunction () {
        let dataGrid = getGridInstance( this.binLocListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.binLocFindFormGridClickOK( selectedRows );
    }

    customerGridClickCancel () {
        this.clearFields();
        if(parentScope.binLocFindFormClickCancel) {
            parentScope.binLocFindFormClickCancel();
        }
    }

    clearFields () {
        this.findForm = {};
        this.binLocRowData = {};
    }
}

export function openBinLocationFindForm ( pageScope ) {
    angular.element( '#binLoc_Query' ).trigger( 'click' );
    parentScope = pageScope;
}

export default BinLocationFindFormController;