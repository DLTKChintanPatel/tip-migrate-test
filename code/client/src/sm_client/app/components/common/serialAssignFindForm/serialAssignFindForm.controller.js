// LINT_TAG CF20B1EB629A768D17C58A1072E52B9B2F488DEB8955163678EED76CBA7B84A9
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { registerEventToFocusBackModalOnceFrontModalHide } from '../../components.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { openPartNumberFindForm } from '../partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../workOrderFindForm/workOrderFindForm.controller';
var parentScope = {};
var currentScope = null;

class SerialAssignFindFormController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService ) {
        this.name = 'serialAssignFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.serialAssignListGridContainer = 'serialAssignListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.initialize();
        currentScope = this;
    }

    initialize () {
        $('#serialAssignQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#serialAssignQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#serialAssignQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#serialAssignQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.serialAssignListGridConfig = this.getSerialAssignListGridConfig();
        this.serialAssignListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    findSerialAssign () {
        angular.element( '#serialAssignListTab' ).trigger( 'click' );

        this.serialAssignListGridData = [];

        if ( this.findForm.workOrder ) {
            this.dataService.addMRUEntry( "workOrderMRU", this.findForm.workOrder );
        }
        if ( this.findForm.partNumber ) {
            this.dataService.addMRUEntry( "partNumberMRU", this.findForm.partNumber );
        }

        let params = {
            "internalSn":           this.findForm.serialNumber,
            "partNumber":           this.findForm.partNumber,
            "workOrder":            this.findForm.workOrder,
            "operator":             this.findForm.operator,
            "dateOfOperation":      this.findForm.dateOfOperation,
            "lastOperation":        this.findForm.lastOperation,
            "customerSerialNumber": this.findForm.customerSn,
            "assetNumber":          this.findForm.assetNumber,
            "businessUnit":         this.userData.businessUnit
        };

        this.dataService.findSerialAssignList( params ).then( data =>{
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                this.serialAssignListGridData = data.data.serialAssignList;
            }
        } );
    }

    getSerialAssignListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getSerialAssignListGridColumns( this.vari[0] );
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
            var dataGrid = getGridInstance( this.serialAssignListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.serialAssignRowData = e.component.getSelectedRowsData( 0 )[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.serialAssignRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.serialAssignGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getSerialAssignListGridColumns ( lang ) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'serialnum',
                "caption":   lang.INTERNAL_SERIAL_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER,
            },
            {
                "alignment": 'center',
                "dataField": 'operator',
                "caption":   lang.OPERATOR,
            },
            {
                "alignment": 'center',
                "dataField": 'opdatetime',
                "dataType":  'date',
                "caption":   lang.DATE_OF_OPERATION,
            },
            {
                "alignment": 'center',
                "dataField": 'lastOperation',
                "caption":   lang.LAST_OPERATION,
            },
            {
                "alignment": 'center',
                "dataField": 'custSerialNumber',
                "caption":   lang.CUSTOMER_SERIAL_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'assetNumber',
                "caption":   lang.ASSET_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },

        ];

        return this.columns;
    }

    serialAssignGridClickOK () {
        parentScope.serialAssignFindFormGridClickOK( this.serialAssignRowData );
        angular.element('#serialAssignQuery').modal('hide');
    }

    serialAssignGridClickCancel () {
        this.clearFields();
    }

    clearFields () {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.serialAssignRowData = {};
    }

    //part number select

    partNumber () {
        angular.element( '#serialAssignQuery' ).modal( 'hide' );
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        angular.element( '#serialAssignQuery' ).modal( 'show' );
        angular.element( '#findSerialAssignQuery' ).trigger( 'click' );
        angular.element( '#serialAssignQueryTab' ).trigger( 'click' );
        this.findForm.partNumber = rowData[0].partNumber;
    }

    //work order select

    workOrder () {
        angular.element( '#serialAssignQuery' ).modal( 'hide' );
        openWorkOrderFindForm( this );
    }

    selectWorkOrderFind ( rowData ) {
        angular.element( '#workOrderQuery' ).modal( 'hide' );
        angular.element( '#serialAssignQuery' ).modal( 'show' );
        angular.element( '#serialAssignQueryTab' ).trigger( 'click' );
        this.findForm.workOrder = rowData.workOrder;
    }
}

export function openSerialAssignFindForm ( pageScope, partNumValue, woValue ) {
    angular.element( '#serialAssignQueryTab' ).trigger( 'click' );
    parentScope = pageScope;
    currentScope.isPnDisabled = false;
    currentScope.findForm.partNumber = "";
    if (partNumValue) {
        currentScope.findForm.partNumber = partNumValue;
        currentScope.isPnDisabled = true;
    }
    currentScope.isWoDisabled = false;
    currentScope.findForm.workOrder = "";
    if (woValue) {
        currentScope.findForm.workOrder = woValue;
        currentScope.isWoDisabled = true;
    }
}

export function focusBackModalWhenSerialAssignFindFormHide() {
    registerEventToFocusBackModalOnceFrontModalHide("#serialAssignQuery");
}

export default SerialAssignFindFormController;
