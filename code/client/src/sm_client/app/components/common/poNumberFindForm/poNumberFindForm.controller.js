'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
var parentScope = {};

class PoNumberFindFormController {
    constructor ( $stateParams, $state, $q, $scope, dataService ) {
        this.name = 'poNumberFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.poNumberListGridContainer = 'poNumberListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize () {
        this.poNumberListGridConfig = this.getPoNumberListGridConfig();
        this.poNumberListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;

        if ( this.userData.restrictSupplier ) {
            this.findForm.supplier = this.userData.restrictSupplier;
        }
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    findPoNumberCodes () {
        angular.element( '#fponumResult' ).trigger( 'click' );
        this.poNumberListGridData = [];
        if ( this.userData.restrictSupplier ) {
            this.findForm.supplier = this.userData.restrictSupplier;
        }
        let params = {
            "poNumber":      this.findForm.poNumber,
            "releaseNumber": this.findForm.releaseNumber,
            "poLineNumber":  this.findForm.poLineNumber,
            "partNumber":    this.findForm.partNumber,
            "supplier":      this.findForm.supplier,
            "partGroup":     this.findForm.partGroup,
            "commodityCode": this.findForm.commodityCode,
            "routeCode":     this.findForm.routeCode,
            "businessUnit":  this.userData.businessUnit,
        };
        this.dataService.getPoNumberList( params ).then( data =>{
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                angular.element( '#poNumberQuery' ).modal( 'hide' );
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                this.poNumberListGridData = data.data.poLineItemList;
                this.isOKDisabled = ( !this.poNumberListGridData || !( this.poNumberListGridData.length > 0 ) );
            }
        } );
    }

    getPoNumberListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getPoNumberListGridColumns( this.vari[0] );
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
            var dataGrid = getGridInstance( this.poNumberListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.poNumberRowData = e.component.getSelectedRowsData( 0 )[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.poNumberRowData = e.data;
        };
        return gridConfig;
    }

    getPoNumberListGridColumns () {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   'PO Number'
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "caption":   'Release Number'
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   'PO Line Number'
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   'Part Number'
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   'Supplier'
            },
            {
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   'Route Code'
            },
            {
                "alignment": 'center',
                "dataField": 'commodity',
                "caption":   'Commodity Code'
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   'Part Group'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   'Business Unit'
            },

        ];
        return columns;
    }

    clickPoNumberOkFunction () {
        let dataGrid = getGridInstance( this.poNumberListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.poNumberFindFormGridClickOK( selectedRows );
    }

    poNumberGridClickCancel () {
        this.clearFields();
    }

    clearFields () {
        this.findForm = {};
        this.poNumberRowData = {};
        if ( this.userData.restrictSupplier ) {
            this.findForm.supplier = this.userData.restrictSupplier;
        }
    }
}

export function openPoNumberFindForm ( pageScope ) {
    angular.element( '#fponumQuery' ).trigger( 'click' );
    parentScope = pageScope;
}

export default PoNumberFindFormController;