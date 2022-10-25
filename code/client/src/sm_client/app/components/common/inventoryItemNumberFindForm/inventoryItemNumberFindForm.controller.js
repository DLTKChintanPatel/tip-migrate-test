// LINT_TAG 2BD30CBC53E7A4AE68F1F5696B757DAC4D620FB89DD1126A81E5ED53ED88200E
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
import { openPoNumberFindForm } from "../../common/poNumberFindForm/poNumberFindForm.controller";
import { openReceiverFindForm } from '../../common/receiverFindForm/receiverFindForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openWorkOrderFindForm } from "../../common/workOrderFindForm/workOrderFindForm.controller";
import { openPartNumberFindForm } from "../../common/partNumberFindForm/partNumberFindForm.controller";
import lodash from 'lodash';

var parentScope = {};
var woff;
let multiSelect = false;

class InventoryItemNumberFindFormController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, $compile, $timeout, dataService, messageDialogBoxService ) {
        super( 'InventoryItemNumberFindFormController', dataService, $state, $q, $scope );
        this.name = 'inventoryItemNumberFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.inventoryItemNumberListGridContainer = 'inventoryItemNumberListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.routeTypes = [];
        this.setupDone = true;
        this.forcedPartNumber = "";
        this.init();
        this.$scope = $scope;
        this.$compile = $compile;
        woff = this;
    }

    init() {
        $('#InventoryItemNumberFind').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#InventoryItemNumberFind').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#InventoryItemNumberFind').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#InventoryItemNumberFind').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.lang = this.vari[0];
        this.inventoryItemNumberListGridConfig = this.getInventoryItemNumberListGridConfig();
        this.inventoryItemNumberListGridData = [];
        this.findForm = {};
        this.isOKDisabled = true;
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getInventoryStatusByStatusType(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.messageDialogBoxService(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (lodash.size(this.inventoryStatusList) < 1) {
                    var inventoryStatusList = data.inventoryStatusList ? data.inventoryStatusList : [];
                    this.inventoryStatusList = inventoryStatusList.map(row => row.title).sort();
                }
            });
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

        if ( this.findForm.workOrder ) {
            this.dataService.addMRUEntry( "workOrderMRU", this.findForm.workOrder );
        }
        if ( this.findForm.partNumber ) {
            this.dataService.addMRUEntry( "partNumberMRU", this.findForm.partNumber );
        }

        let inventoryRStatus = this.pagescope.findFormQueryInventoryActiveStatus; // Added for TWJ-8624. Requirment was to show only active inventory item number when making query from screenNameForActiveRecord's screen

        let params = {
            "inventoryItemNumber": this.findForm.inventoryItemNumber,
            "lotCode":             this.findForm.lotCode,
            "container":           this.findForm.container,
            "toolNum":             this.findForm.toolNum,
            "inventoryStatus":     this.findForm.inventoryStatus,
            "poNumber":            this.findForm.poNumber,
            "dateOfInventory":     this.findForm.dateOfInventory,
            "workOrder":           this.findForm.workOrder,
            "receiverNumber":      this.findForm.receiverNumber,
            "partNumber":          this.findForm.partNumber,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap,
            "rStatus":             inventoryRStatus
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
            if (multiSelect) {
                dataGrid.option('selection.mode', 'multiple');
            } else {
                dataGrid.option('selection.mode', 'single');
            }
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.inventoryItemNumberRowData = e.component.getSelectedRowsData( 0 )[0];
                this.isOKDisabled = false;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.inventoryItemNumberRowData = e.data;
                this.isOKDisabled = false;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickInventoryItemNumberOkFunction();
                    }, 0);
                }
            }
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
                "dataField": 'toolNum',
                "caption":   lang.STORAGE_LOCATION_ASSET_NUMBER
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
                "dataType":  'date',
                "caption":   lang.DATE_OF_INVENTORY
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   lang.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },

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
            } else if (multiSelect) {
                parentScope.selectInventoryItemNumberFind(selectedRows);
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

    openPoNumberFindForm() {
        angular.element('#InventoryItemNumberFind').modal('hide');
        angular.element('#poNumberQuery').modal('show');
        openPoNumberFindForm(this);
    }

    poNumberFindFormGridClickOK(data) {
        this.findForm.poNumber = data[0].poNumber;
        this.hideSubModalForm('poNumberQuery');
    }

    poNumberGridClickCancel() {
        this.hideSubModalForm('poNumberQuery');
    }

    openReceiverFindForm () {
        angular.element('#InventoryItemNumberFind').modal('hide');
        angular.element( '#receiverQuery' ).modal( 'show' );
        openReceiverFindForm( this );
    }

    receiverFindFormGridClickOK ( selectedRow ) {
        this.findForm.receiverNumber = selectedRow.receiverNum;
        this.hideSubModalForm('receiverQuery');
    }

    receiverFindFormClickCancel() {
        this.hideSubModalForm('receiverQuery');
    }

    openWorkOrderFindForm () {
        angular.element('#InventoryItemNumberFind').modal('hide');
        angular.element("#WorkOrderFind").modal("show");
        openWorkOrderFindForm(this);
    }

    workOrderFindFormClickCancel() {
        this.hideSubModalForm('WorkOrderFind');
    }

    selectWorkOrderFind ( selectedRow ) {
        this.findForm.workOrder = selectedRow.workOrder;
        this.hideSubModalForm('WorkOrderFind');
    }

    openAssetNumberFindForm() {
        angular.element('#InventoryItemNumberFind').modal('hide');
        angular.element('#assetNumberQuery').modal('show');
        openAssetNumberFindForm(this, false);
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        this.findForm.toolNum = selectedRows[0].toolNum;
        this.hideSubModalForm('assetNumberQuery');
    }

    assetNumberGridClickCancel() {
        this.hideSubModalForm('assetNumberQuery');
    }

    hideSubModalForm(div) {
        angular.element('#' + div).modal('hide');
        angular.element('#InventoryItemNumberFind').modal('show');
        setTimeout(() => {
            angular.element('#fiinQueryTab').trigger('click');
        }, 100);
    }

    openPartNumberFindForm() {
        angular.element('#InventoryItemNumberFind').modal('hide');
        openPartNumberFindForm( this );
    }

    partNumberFindFormGridClickOK(selectedRows) {
        this.hideSubModalForm('partNumberQuery');
        if (selectedRows && selectedRows.length > 0) {
            this.findForm.partNumber = selectedRows[0].partNumber;
        }
    }

    partNumberFindFormClickCancel () {
        this.hideSubModalForm('partNumberQuery');
    }
}

export function openInventoryItemNumberFindForm ( pageScope, context, traceMethod, forcedPartNumber, inventoryStatus, selectionModeMultiple ) {
    $log.info( "openInventoryItemNumberFindForm" );
    parentScope = pageScope;
    woff.lang = parentScope.vari[0];
    woff.setup( forcedPartNumber, traceMethod );
    woff.context = context;
    if (inventoryStatus) {
        woff.inventoryStatusList = [ inventoryStatus ];
        woff.findForm.inventoryStatus = inventoryStatus;
    }
    if (selectionModeMultiple == true) {
        multiSelect = true;
    } else {
        multiSelect = false;
    }
    angular.element( '#InventoryItemNumberFind' ).modal('show');
    angular.element( '#fiinQueryTab' ).trigger( 'click' );
}

export default InventoryItemNumberFindFormController;
