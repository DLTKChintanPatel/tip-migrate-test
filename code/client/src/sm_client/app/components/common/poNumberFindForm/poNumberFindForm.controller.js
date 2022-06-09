// LINT_TAG B356B1AB5A840602E7C97421D2EFC507392BE6859E9AFF82FD5B991626B25B55
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, } from '../../grid/grid.controller';
var parentScope = {};
var modalScope = {};

class PoNumberFindFormController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService ) {
        this.name = 'poNumberFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.poNumberListGridContainer = 'poNumberListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
        modalScope = this;
    }

    initialize () {
        $('#poNumberQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#poNumberQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#poNumberQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#poNumberQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.poNumberListGridConfig = this.getPoNumberListGridConfig();
        this.poNumberListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;

        this.poNumberMRUValues = this.dataService.getMRUList('poNumberMRU');
        this.releaseNumberMRUValues = this.dataService.getMRUList('releaseNumbersMRU');
        this.poLineNumberMRUValues = this.dataService.getMRUList('poLineNumberMRU');
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
        this.supplierMRUValues = this.dataService.getMRUList('supplierMRU');
        this.partGroupMRUValues = this.dataService.getMRUList('partGroupMRU');
        this.commodityCodeMRUValues = this.dataService.getMRUList('commodityCodeMRU');
        this.siteCodeMRUValues = this.dataService.getMRUList('siteCodeMRU');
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
        if (this.findForm.poNumber) {
            this.dataService.addMRUEntry('poNumberMRU', this.findForm.poNumber);
        }
        if (this.findForm.releaseNumber) {
            this.dataService.addMRUEntry('releaseNumbersMRU', this.findForm.releaseNumber);
        }
        if (this.findForm.poLineNumber) {
            this.dataService.addMRUEntry('poLineNumberMRU', this.findForm.poLineNumber);
        }
        if (this.findForm.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.findForm.partNumber);
        }
        if (this.findForm.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.findForm.supplier);
        }
        if (this.findForm.partGroup) {
            this.dataService.addMRUEntry('partGroupMRU', this.findForm.partGroup);
        }
        if (this.findForm.commodityCode) {
            this.dataService.addMRUEntry('commodityCodeMRU', this.findForm.commodityCode);
        }
        if (this.findForm.siteCode) {
            this.dataService.addMRUEntry('siteCodeMRU', this.findForm.siteCode);
        }
        if ( this.userData.restrictSupplier ) {
            this.findForm.supplier = this.userData.restrictSupplier;
        }
        let params = {
            "poNumber":            this.findForm.poNumber,
            "releaseNumber":       this.findForm.releaseNumber,
            "poLineNumber":        this.findForm.poLineNumber,
            "partNumber":          this.findForm.partNumber,
            "supplier":            this.findForm.supplier,
            "partGroup":           this.findForm.partGroup,
            "commodityCode":       this.findForm.commodityCode,
            "siteCode":            this.findForm.siteCode,
            "businessUnit":        this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };
        this.dataService.getPoNumberList( params ).then( data =>{
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                angular.element( '#poNumberQuery' ).modal( 'hide' );
                angular.element( '#poNumberFindFormWarningMess' ).modal( 'show' );
            } else {
                this.poNumberListGridData = data.data.poLineItemList;
                this.isOKDisabled = ( !this.poNumberListGridData || !( this.poNumberListGridData.length > 0 ) );
            }
        } );
    }

    getPoNumberListGridConfig () {
        let self = this;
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
            if (self.multi) {
                e.component.option( 'selection.mode', 'multiple' );
            } else {
                e.component.option( 'selection.mode', 'single' );
            }
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                self.poNumberRowData = e.component.getSelectedRowsData( 0 )[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.poNumberRowData = e.data;
                if (!self.multi && gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickPoNumberOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getPoNumberListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "caption":   lang.RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'commodity',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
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
        if (parentScope.poNumberGridClickCancel) {
            parentScope.poNumberGridClickCancel();
        }
    }

    clearFields () {
        this.findForm = {};
        this.poNumberRowData = {};
        if ( this.userData.restrictSupplier ) {
            this.findForm.supplier = this.userData.restrictSupplier;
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

export function openPoNumberFindForm ( pageScope, multi ) {
    parentScope = pageScope;
    modalScope.isSupplierSiteReadOnly = false;
    modalScope.multi = multi;
    modalScope.readOnlySupplierAndSite = false;
    angular.element( '#fponumQuery' ).trigger( 'click' );
    if (parentScope.name == "smAssociatedDocuments") {
        modalScope.findForm.supplier = parentScope.domain.currentSupplierNumber;
        modalScope.findForm.siteCode = parentScope.domain.currentSiteCode;
        modalScope.isSupplierSiteReadOnly = true;
    } else {
        if ( parentScope.userData.restrictSupplier ) {
            let supplierDetails = modalScope.getSupplierInfo();
            if (supplierDetails.singleSupplier) {
                modalScope.readOnlySupplierAndSite = true;
                modalScope.findForm.supplier = supplierDetails.supplier;
                modalScope.findForm.siteCode = supplierDetails.siteCode;
            }
        }
    }
    // no set grid multi in this controller
    //modalScope.setGridMulti(multi);
}

export default PoNumberFindFormController;