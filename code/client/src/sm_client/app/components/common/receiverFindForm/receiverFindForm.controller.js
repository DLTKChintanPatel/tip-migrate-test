// LINT_TAG B59E91436B0C2DF789AACB8CED1FE122946283161CC261B54EB67BB35722BAD3
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import Enums from '../../common/enums';

var parentScope = {};
var modalScope = {};

class ReceiverFindFormController {
    constructor ( $stateParams, $state, $q, $scope, $compile, $timeout, dataService ) {
        this.name = 'receiverFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.receiverListGridContainer = 'receiverListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.receiverNumberMRUValues = this.dataService.getMRUList("receiverNumberMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.$scope = $scope;
        this.$compile = $compile;
        this.enums = new Enums();
        this.initialize();
        modalScope = this;
    }

    initialize () {
        $('#receiverQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#receiverQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#receiverQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#receiverQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.receiverListGridConfig = this.getReceiverListGridConfig();
        this.receiverListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    findReceiver () {
        angular.element( '#receiverListTab' ).trigger( 'click' );

        if (this.findForm.partNumber) {
            this.dataService.addMRUEntry("partNumberMRU", this.findForm.partNumber);
        }
        if (this.findForm.receiverNumber) {
            this.dataService.addMRUEntry("receiverNumberMRU", this.findForm.receiverNumber);
        }
        if (this.findForm.supplier) {
            this.dataService.addMRUEntry("supplierMRU", this.findForm.supplier);
        }
        if (this.findForm.commodityCode) {
            this.dataService.addMRUEntry("commodityCodeMRU", this.findForm.commodityCode);
        }
        if (this.findForm.customer) {
            this.dataService.addMRUEntry("customerNumberMRU", this.findForm.customer);
        }

        this.receiverListGridData = [];
        let params = {
            "receiverNumber":      this.findForm.receiverNumber,
            "partNumber":          this.findForm.partNumber,
            "poNumber":            this.findForm.poNumber,
            "poLineNumber":        this.findForm.poLineNumber,
            "supplier":            this.findForm.supplier,
            "inspectedBy":         this.findForm.inspectedBy,
            "project":             this.findForm.project,
            "dateDue":             this.findForm.dateDue,
            "dateCompleted":       this.findForm.dateCompleted,
            "inspectionRequired":  this.findForm.inspectionRequired,
            "dateModified":        this.findForm.dateModified,
            "partGroup":           this.findForm.partGroup,
            "commodityCode":       this.findForm.commodityCode,
            "programCode":         this.findForm.programCode,
            "partCriticalityCode": this.findForm.partCriticalityCode,
            "customer":            this.findForm.customer,
            "siteCode":            this.findForm.siteCode ? this.findForm.siteCode : "",
            "businessUnit":        this.userData.businessUnit,
            "isNotTraceble":       false,
            "isSerialized":        false,
            "isLotControlled":     false,
            "dateCompletedCheck":  this.findForm.dateCompletedCheck,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };

        if ( parentScope.addNewReceiversFlag ) {
            if ( parentScope.ncRecord.ncSerials == "T" && parentScope.ncRecord.ncLotControlled == "T" ) {
                params.isNotTraceble = false;
                params.isSerialized = true;
                params.isLotControlled = true;
            } else if ( parentScope.ncRecord.ncSerials == "T" && parentScope.ncRecord.ncLotControlled == "F" ) {
                params.isSerialized = true;
                params.isNotTraceble = false;
                params.isLotControlled = false;
            } else if ( parentScope.ncRecord.ncSerials == "F" && parentScope.ncRecord.ncLotControlled == "T" ) {
                params.isSerialized = false;
                params.isNotTraceble = false;
                params.isLotControlled = true;
            } else {
                params.isSerialized = false;
                params.isNotTraceble = false;
                params.isLotControlled = false;
            }
        }

        this.dataService.findReceiverList( params ).then( data =>{
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                this.receiverListGridData = data.data.receiverList;
                let datagrid = getGridInstance( this.receiverListGridContainer );
                datagrid.refresh();
            }
        } );
    }

    getReceiverListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getReceiverListGridColumns( this.vari[0] );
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
            var dataGrid = getGridInstance( this.receiverListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.receiverRowData = e.component.getSelectedRowsData( 0 )[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.receiverRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.receiverGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    drilldownInspectedBy ( index ) {
        let datagrid = getGridInstance( this.receiverListGridContainer );
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                this.viewInfoDrilldown( data.inspBy, this.vari[0].INSPECTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            } );
        }
    }

    drilldownInspectedByNonGrid () {
        this.viewInfoDrilldown( this.findForm.inspectedBy, this.vari[0].INSPECTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    getReceiverListGridColumns ( lang ) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'receiverNum',
                "caption":   lang.RECEIVER_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang.LINE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'dateRec',
                "dataType":  'date',
                "caption":   lang.DATE_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateInsp',
                "dataType":  'date',
                "caption":   lang.ROUTING_DATE_INSPECTION_STARTED,
            },
            {
                "alignment":    'center',
                "dataField":    'inspBy',
                "caption":      lang.INSPECTED_BY,
                "cellTemplate": ( container, options ) => {
                    if ( options.data.inspBy ) {
                        container.append( `${options.data.inspBy} ` );
                        container.append( this.$compile( `<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownInspectedBy(${options.rowIndex})"></i>` )( this.$scope ) );
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  'date',
                "caption":   lang.DATE_DUE,
            },
            {
                "alignment": 'center',
                "dataField": 'wdsProject',
                "caption":   lang.PROJECT,
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  'date',
                "caption":   lang.DATE_INSPECTION_COMPLETED,
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   lang.LOT_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_MODIFIED,
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP,
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.COMMODITY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'partCriticalityCode',
                "caption":   lang.PART_CRITICALITY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },

        ];

        return this.columns;
    }

    receiverGridClickOK () {
        parentScope.receiverFindFormGridClickOK( this.receiverRowData );
        angular.element('#receiverQuery').modal('hide');
    }

    receiverGridClickCancel () {
        parentScope.addNewReceiversFlag = false;
        this.clearFields();
        if ( parentScope.receiverFindFormClickCancel ) {
            parentScope.receiverFindFormClickCancel();
        }
    }

    clearFields () {
        let savedPartNumber = this.isPartNumReadOnly ? this.findForm.partNumber : null;
        let savedSupplier = this.isSupplierReadOnly ? this.findForm.supplier : null;
        let savedSiteCode = this.isSupplierReadOnly ? this.findForm.siteCode : null;
        this.findForm = {
            "partNumber": savedPartNumber,
            "supplier":   savedSupplier,
            "siteCode":   savedSiteCode
        };
        this.findForm.routingReleased = true;
        this.receiverRowData = {};
    }

    viewInfoDrilldown ( value, caption, type ) {
        //caption is the title for said drilldown
        if ( !this.isNullOrEmpty( value ) && type != null ) {
            let userData = this.dataService.getUser().getUserData();
            let params = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown( this, caption, params );
        }
    }

    getSupplierInfo() {
        let supplierDetails = {};
        supplierDetails.singleSupplier = !this.doesMultipleSupplierExist();
        if (supplierDetails.singleSupplier) {
            supplierDetails.supplier = this.userData.suppliers[0];
            supplierDetails.siteCode = this.userData.supplierSiteCodeMap[this.userData.suppliers[0]][0];
        }
        return supplierDetails;
    }

    doesMultipleSupplierExist() {
        if (!this.userData.suppliers || this.userData.suppliers.length == 0) {
            return false;
        }
        return this.userData.suppliers.length > 1 ? true :
            (this.userData.supplierSiteCodeMap[this.userData.suppliers[0]].length > 1 ? true : false);
    }
}

export function openReceiverFindForm ( pageScope, pnValue ) {
    angular.element( '#receiverQueryTab' ).trigger( 'click' );
    parentScope = pageScope;
    modalScope.isPartNumReadOnly = false;
    modalScope.isSupplierReadOnly = false;
    modalScope.isDateCompletedCheckDisabled = false;
    modalScope.readOnlySupplierAndSite = false;
    if (!pnValue) {
        if ( parentScope.addNewReceiversFlag == true ) {
            modalScope.findForm.partNumber = parentScope.ncRecord.ncPn;
            modalScope.findForm.supplier = parentScope.ncRecord.ncSupplier;
            modalScope.findForm.siteCode = parentScope.ncRecord.siteCode;
            modalScope.isPartNumReadOnly = true;
            modalScope.isSupplierReadOnly = true;
        } else {
            if (parentScope.name == "smAssociatedDocuments") {
                modalScope.findForm.supplier = parentScope.domain.currentSupplierNumber;
                modalScope.findForm.siteCode = parentScope.domain.currentSiteCode;
                modalScope.isPartNumReadOnly = false;
                modalScope.isSupplierReadOnly = true;
            } else {
                modalScope.isPartNumReadOnly = false;
                modalScope.isSupplierReadOnly = false;
                modalScope.findForm.partNumber = "";
                modalScope.findForm.supplier = "";
                modalScope.findForm.siteCode = "";
            }
        }
    } else if (pnValue) {
        modalScope.findForm.partNumber = pnValue;
        modalScope.isPartNumReadOnly = true;
    }
    if (parentScope.name == "rilotcertificationletter") {
        modalScope.findForm.dateCompletedCheck = true;
        modalScope.isDateCompletedCheckDisabled = true;
    }
    if ( parentScope.userData.restrictSupplier ) {
        let supplierDetails = modalScope.getSupplierInfo();
        if (supplierDetails.singleSupplier) {
            modalScope.readOnlySupplierAndSite = true;
            modalScope.findForm.supplier = supplierDetails.supplier;
        }
    }
    modalScope.$scope.$apply();
}

export default ReceiverFindFormController;
