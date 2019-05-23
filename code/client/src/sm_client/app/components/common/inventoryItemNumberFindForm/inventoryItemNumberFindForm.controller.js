// LINT_TAG C7B33DF8316729B1519C92A2EE56DE828931589A019372E65E989B3785C8933F
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';

var parentScope = {};
var woff;

class InventoryItemNumberFindFormController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, $compile, dataService, messageDialogBoxService ) {
        super( 'InventoryItemNumberFindFormController', dataService, $state, $q, $scope );
        this.name = 'inventoryItemNumberFindForm';
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.inventoryItemNumberListGridContainer = 'inventoryItemNumberListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.routeTypes = [];
        this.setupDone = true;
        this.forcedPartNumber = "";
        this.init();
        this.$scope = $scope;
        this.$compile = $compile;
        woff = this;
    }

    init() {
        this.lang = this.vari[0];
        this.inventoryItemNumberListGridConfig = this.getInventoryItemNumberListGridConfig();
        this.inventoryItemNumberListGridData = [];
        this.findForm = {};
        this.isOKDisabled = true;
    }

    setup ( forcedPartNumber, traceMethod ) {
        $log.info( "inventoryItemNumberFindForm setup" );
        $log.info( "vari: " + this.vari );
        $log.info( "lang: " + this.lang );

        this.forcedPartNumber = forcedPartNumber ? forcedPartNumber : "";
        this.traceMethod = traceMethod ? traceMethod : "";
        this.clearFields();
    }

    isNullOrEmpty ( field ) {
        return ( field == '' || field == null || field == 0 );
    }

    findInventoryItemNumber () {
        $log.info( "findInventoryItemNumber" );
        angular.element( '#fiinResultTab' ).trigger( 'click' );
        this.inventoryItemNumberListGridData = [];

        let params = {
            "inventoryItemNumber":              this.findForm.inventoryItemNumber,
            "lotCode":                          this.findForm.lotCode,
            "container":                        this.findForm.container,
            "toolNumber":                       this.findForm.toolNumber,
            "inventoryStatus":                  this.findForm.inventoryStatus,
            "poNumber":                         this.findForm.poNumber,
            "dateOfInventory":                  this.findForm.dateOfInventory
        };
        this.dataService.findInventoryItemNumberList( params ).then( data => {
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.inventoryItemNumberListGridData = data.data.inventoryList;
                if ( !this.inventoryItemNumberListGridData || !( this.inventoryItemNumberListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                }
                var dataGrid = getGridInstance( this.inventoryItemNumberListGridContainer );
                dataGrid.repaint();
            }
        } );
    }

    getInventoryItemNumberListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getInventoryItemNumberListGridColumns( this.lang );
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
            var dataGrid = getGridInstance( this.inventoryItemNumberListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.inventoryItemNumberRowData = e.component.getSelectedRowsData( 0 )[0];
                this.isOKDisabled = false;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.inventoryItemNumberRowData = e.data;
            this.isOKDisabled = false;
        };
        return gridConfig;
    }

    getInventoryItemNumberListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang.INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'container',
                "caption":   lang.CONTAINER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumber',
                "caption":   lang.TOOL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryStatus',
                "caption":   lang.INVENTORY_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateOfInventory',
                "dataType": 'date',
                "caption":   lang.DATE_OF_INVENTORY
            }
        ];
        return columns;
    }

    clickInventoryItemNumberOkFunction () {
        // woff.context = 'parent' || 'child'
        $log.info( "clickInventoryItemNumberOkFunction" );
        let dataGrid = getGridInstance( this.inventoryItemNumberListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();

        if ( selectedRows && selectedRows.length > 0 ) {
            if (woff.context === 'parent') {
                parentScope.selectParentInventoryItemNumberFind( selectedRows[0] );
            } else if (woff.context === 'child') {
                parentScope.selectChildInventoryItemNumberFind( selectedRows[0] );
            } else {
                parentScope.selectInventoryItemNumberFind(selectedRows[0]);
            }
        }
        angular.element('#InventoryItemNumberFind').modal('hide');
    }

    inventoryItemNumberGridClickCancel () {
        this.clearFields();
        if ( parentScope.inventoryItemNumberFindFormClickCancel ) {
            parentScope.inventoryItemNumberFindFormClickCancel();
        }
    }

    clearFields () {
        $log.info( "clearFields" );
        this.findForm = {};
        this.inventoryItemNumberRowData = {};
        if ( this.forcedPartNumber != "" ) {
            this.findForm.partNumber = this.forcedPartNumber;
        }
    }


    openInventoryItemNumberFindForm ( pageScope, traceMethod, forcedPartNumber ) {
        $log.info( "openInventoryItemNumberFindForm" );
        parentScope = pageScope;
        woff.lang = parentScope.vari[0];
        woff.setup( forcedPartNumber, traceMethod );
        angular.element( '#InventoryItemNumberFind' ).modal('show');
        angular.element( '#fiinQueryTab' ).trigger( 'click' );
    }
}

export function openInventoryItemNumberFindForm ( pageScope, context, traceMethod, forcedPartNumber ) {
    $log.info( "openInventoryItemNumberFindForm" );
    parentScope = pageScope;
    woff.lang = parentScope.vari[0];
    woff.setup( forcedPartNumber, traceMethod );
    woff.context = context;
    angular.element( '#InventoryItemNumberFind' ).modal('show');
    angular.element( '#fiinQueryTab' ).trigger( 'click' );
    
}

export default InventoryItemNumberFindFormController;