// LINT_TAG C47957E4EB0B439BB0ED059D277B0B7C41A75F5635B1D87AA458DF41C5171895
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openReceiverFindForm } from '../../common/receiverFindForm/receiverFindForm.controller';
import { openCommodityFindForm } from '../commodityFindForm/commodityFindForm.controller';
import { openFactoryFindForm } from '../factoryFindForm/factoryFindForm.controller';
import { openCustomerFindForm } from '../customerFindForm/customerFindForm.controller';
import { openWorkCenterFindForm } from '../workCenterFind/workCenterFind.controller';
import { openProcessCodeFindForm } from '../../common/processCodeFindForm/processCodeFindForm.controller';
import { openLocationFindForm } from '../locationFindForm/locationFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openProjectFindForm } from '../projectFindForm/projectFindForm.controller';
import { openPartCriticalityFindForm }  from '../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import { openProductGroupFindForm } from '../../common/productGroupFindForm/productGroupFindForm.controller';

var parentScope = {};

class NonconformanceFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'nonconformanceFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.nonconformanceListGridContainer = 'nonconformanceListGridContainer';
        this.vari = this.dataService.returnLanguage();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.ncNumberMRUValues = this.dataService.getMRUList("ncNumberMRU");
        this.receiverNumberMRUValues = this.dataService.getMRUList("receiverNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.findFormLoaded = {};
        this.initialize();
    }

    initialize() {
        $('#nonconformanceQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#nonconformanceQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#nonconformanceQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#nonconformanceQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.nonconformanceListGridConfig = this.getNonconformanceListGridConfig();
        this.nonconformanceListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findNonconformance() {
        angular.element('#nonconformanceListTab').trigger('click');
        if (this.findForm.dateCreatedFrom && !this.findForm.dateCreatedTo) {
            this.findForm.dateCreatedTo = this.findForm.dateCreatedFrom;
        }

        if (this.findForm.dateClosedFrom && !this.findForm.dateClosedTo) {
            this.findForm.dateClosedTo = this.findForm.dateClosedFrom;
        }

        if (this.findForm.dateModifiedFrom && !this.findForm.dateModifiedTo) {
            this.findForm.dateModifiedTo = this.findForm.dateModifiedFrom;
        }

        this.nonconformanceListGridData = [];

        if ( this.findForm.workOrder ) {
            this.dataService.addMRUEntry( "workOrderMRU", this.findForm.workOrder );
        }
        if ( this.findForm.partNumber ) {
            this.dataService.addMRUEntry( "partNumberMRU", this.findForm.partNumber );
        }
        if ( this.findForm.ncNumber ) {
            this.dataService.addMRUEntry( "ncNumberMRU", this.findForm.ncNumber );
        }
        if ( this.findForm.receiverNumber ) {
            this.dataService.addMRUEntry( "receiverNumberMRU", this.findForm.receiverNumber );
        }
        if ( this.findForm.supplierNumber ) {
            this.dataService.addMRUEntry( "supplierMRU", this.findForm.supplierNumber );
        }
        if ( this.findForm.commodityCode ) {
            this.dataService.addMRUEntry( "commodityCodeMRU", this.findForm.commodityCode );
        }
        if ( this.findForm.customer ) {
            this.dataService.addMRUEntry( "customerNumberMRU", this.findForm.customer );
        }
        if ( this.findForm.workCenter ) {
            this.dataService.addMRUEntry( "workCenterMRU", this.findForm.workCenter );
        }

        let params = {
            "ncNumber":            this.findForm.ncNumber,
            "partNumber":          this.findForm.partNumber,
            "receiverNumber":      this.findForm.receiverNumber,
            "workOrder":           this.findForm.workOrder,
            "supplier":            this.findForm.supplierNumber,
            "summary":             this.findForm.summary,
            "commodityCode":       this.findForm.commodityCode,
            "factoryCode":         this.findForm.factoryCode,
            "locationCode":        this.findForm.locationCode,
            "customer":            this.findForm.customer,
            "processCode":         this.findForm.processCode,
            "workCenter":          this.findForm.workCenter,
            "dateCreatedFrom":     this.findForm.dateCreatedFrom ? this.dateToFrmtDate(this.findForm.dateCreatedFrom) : null,
            "dateCreatedTo":       this.findForm.dateCreatedTo ? this.dateToFrmtDate(this.findForm.dateCreatedTo) : null,
            "dateClosedFrom":      this.findForm.dateClosedFrom ? this.dateToFrmtDate(this.findForm.dateClosedFrom) : null,
            "dateClosedTo":        this.findForm.dateClosedTo ? this.dateToFrmtDate(this.findForm.dateClosedTo) : null,
            "dateModifiedFrom":    this.findForm.dateModifiedFrom ? this.dateToFrmtDate(this.findForm.dateModifiedFrom) : null,
            "dateModifiedTo":      this.findForm.dateModifiedTo ? this.dateToFrmtDate(this.findForm.dateModifiedTo) : null,
            "project":             this.findForm.project,
            "programCode":         this.findForm.programCode,
            "partCriticalityCode": this.findForm.partCriticalityCode,
            "productGroup":        this.findForm.productGroup,
            "businessUnit":        this.dataService.getUser().getUserData().businessUnit,
            "workCenterDesc":      this.findForm.workCenterDesc
        };

        this.dataService.findNonconformanceList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.nonconformanceListGridData = data.data.nonconformanceList;
            }
        });
    }

    getNonconformanceListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getNonconformanceListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.nonconformanceListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.nonconformanceRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.nonconformanceRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.nonconformanceGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getNonconformanceListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'ncPn',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'ncRecNum',
                "caption":   lang.RECEIVER_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER,
            },
            {
                "alignment": 'center',
                "dataField": 'ncSupplier',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'ncSummary',
                "caption":   lang.SUMMARY,
            },
            {
                "alignment": 'center',
                "dataField": 'ncCommodity',
                "caption":   lang.COMMODITY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'ncFactoryCode',
                "caption":   lang.FACTORY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'ncLocation',
                "caption":   lang.LOCATION_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.PROCESS_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER,
            },
            {
                "alignment": 'center',
                "dataField": 'workCenterDesc',
                "caption":   lang.WORK_CENTER_DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCreat',
                "dataType":  'date',
                "caption":   lang.DATE_CREATED,
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCls',
                "dataType":  'date',
                "caption":   lang.DATE_CLOSED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_MODIFIED,
            },
            {
                "alignment": 'center',
                "dataField": 'ncProject',
                "caption":   lang.PROJECT,
            },
            {
                "alignment": 'center',
                "dataField": 'ncProgramcode',
                "caption":   lang.PROGRAM_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'ncPartCriticality',
                "caption":   lang.PART_CRITICALITY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "caption":   lang.PRODUCT_GROUP,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },

        ];

        return this.columns;
    }

    dateToFrmtDate ( dateObj ) {
        if ( dateObj ) {
            let date = new Date( dateObj );
            let str = "" + ( date.getMonth() + 1 );
            let pad = "00";
            let month = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getDate();
            let day = pad.substring( 0, pad.length - str.length ) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring( 0, pad.length - str.length ) + str;
            let frmtDate = ( month + '/' + day + '/' + year );
            return frmtDate;
        } else {
            return null;
        }
    }

    nonconformanceGridClickOK() {
        angular.element('#nonconformanceQuery').modal('hide');
        parentScope.nonconformanceFindFormGridClickOK(this.nonconformanceRowData);
    }

    nonconformanceGridClickCancel() {
        angular.element('#nonconformanceQuery').modal('hide');
        this.clearFields();
    }

    queryPartNumber() {
        this.findFormLoaded.tipPartNumberFindForm = true;
        this.timeout(() => {
            this.handleQuery('partNumberQuery');
            openPartNumberFindForm(this, true);
        }, 0);
    }

    queryReveiverNumber() {
        this.findFormLoaded.tipReceiverFindForm = true;
        this.timeout(() => {
            this.handleQuery('receiverQuery');
            openReceiverFindForm(this);
        }, 0);
    }

    queryWorkOrder() {
        this.findFormLoaded.tipWorkOrderFindForm = true;
        this.timeout(() => {
            this.handleQuery('WorkOrderQuery');
            openWorkOrderFindForm(this, true);
        }, 0);
    }

    querySupplier() {
        this.findFormLoaded.tipSupplierFindForm = true;
        this.timeout(() => {
            this.handleQuery('supplierQuery');
            openSupplierFindForm(this);
        }, 0);
    }

    queryFactoryCode() {
        this.findFormLoaded.tipFactoryFindForm = true;
        this.timeout(() => {
            this.handleQuery('factoryQuery');
            openFactoryFindForm(this);
        }, 0);
    }

    queryCommodityCode() {
        this.findFormLoaded.tipCommodityFindForm = true;
        this.timeout(() => {
            this.handleQuery('commodityQuery');
            openCommodityFindForm(this);
        }, 0);
    }

    queryLocationCode() {
        this.findFormLoaded.tipLocationFindForm = true;
        this.timeout(() => {
            this.handleQuery('locationQuery');
            openLocationFindForm(this);
        }, 0);
    }

    queryCustomer() {
        this.findFormLoaded.tipCustomerFindForm = true;
        this.timeout(() => {
            this.handleQuery('customerQuery');
            openCustomerFindForm(this);
        }, 0);
    }

    queryProcessCode() {
        this.findFormLoaded.tipProcessCodeFindForm = true;
        this.timeout(() => {
            this.handleQuery('processCodeQuery');
            openProcessCodeFindForm(this);
        }, 0);
    }

    queryWorkCenter() {
        this.findFormLoaded.tipWorkCenterFindForm = true;
        this.timeout(() => {
            this.handleQuery('workCenterQuery');
            openWorkCenterFindForm(this);
        }, 0);
    }

    queryProgramCode() {
        this.findFormLoaded.tipProgramFindForm = true;
        this.timeout(() => {
            this.handleQuery('programQuery');
            openProgramFindForm(this, null);
        }, 0);
    }

    queryProject() {
        this.findFormLoaded.tipProjectFindForm = true;
        this.timeout(() => {
            this.handleQuery('projectQuery');
            openProjectFindForm(this);
        }, 0);
    }

    queryPartCriticalityCode() {
        this.findFormLoaded.tipPartCriticalityFindForm = true;
        this.timeout(() => {
            this.handleQuery('partCriticalityQuery');
            openPartCriticalityFindForm(this);
        }, 0);
    }

    queryProductGroup() {
        this.findFormLoaded.tipProductGroupFindForm = true;
        this.timeout(() => {
            this.handleQuery('productGroupQuery');
            openProductGroupFindForm(this);
        }, 0);
    }

    partNumberFindFormGridClickOK (rowsData) {
        angular.element('#partNumberQuery').modal('hide');
        this.findForm.partNumber = rowsData[0].partNumber;
        this.findForm.partCriticalityCode = rowsData[0].partCriticalityCode;
        this.handleOK('partNumberQuery');
    }

    selectWorkOrderFind(selectedRow) {
        angular.element('#WorkOrderQuery').modal('hide');
        this.findForm.workOrder = selectedRow.workOrder;
        this.handleOK('WorkOrderQuery');
    }

    supplierFindFormGridClickOK(supplierRowData) {
        angular.element('#supplierQuery').modal('hide');
        this.findForm.supplierNumber = supplierRowData.supplierNumber;
        this.handleOK('supplierQuery');
    }

    receiverFindFormGridClickOK(row) {
        angular.element('#receiverQuery').modal('hide');
        this.findForm.receiverNumber = row.receiverNum;
        this.handleOK('receiverQuery');
    }

    commodityFindFormGridClickOK(rowData) {
        this.findForm.commodityCode = rowData[0].commRefNum;
        angular.element('#commodityQuery').modal('hide');
        this.handleOK('commodityQuery');
    }

    factoryFindFormGridClickOK(rowData) {
        this.findForm.factoryCode = rowData[0].factoryCode;
        angular.element('#factoryQuery').modal('hide');
        this.handleOK('factoryQuery');
    }

    locationFindFormGridClickOK(rowData) {
        this.findForm.locationCode = rowData[0].locateCode;
        angular.element('#locationQuery').modal('hide');
        this.handleOK('locationQuery');
    }

    customerFindFormGridClickOK(rowData) {
        this.findForm.customer = rowData[0].customer;
        angular.element('#customerQuery').modal('hide');
        this.handleOK('customerQuery');
    }

    processCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        this.findForm.processCode = selectedRow[0].processCode;
        this.handleOK('customerQuery');
    }

    workCenterFindFormGridClickOK(rowData) {
        this.findForm.workCenter = rowData.workCenter;
        angular.element('#workCenterQuery').modal('hide');
        this.handleOK('workCenterQuery');
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery').modal( 'hide' );
        this.findForm.programCode = selectedRow[0].programCode;
        // angular.element('#nonconformanceQueryTab').modal('show');
        this.handleOK('programQuery');
    }

    projectFindFormGridClickOK(rowData) {
        this.findForm.project = rowData[0].project;
        this.findForm.contract = rowData[0].contract;
        this.findForm.priorityRating = rowData[0].priorityRating;
        angular.element('#projectQuery').modal('hide');
        this.handleOK('projectQuery');
    }

    partCriticalityFindFormGridClickOK(selectedRow) {
        angular.element('#partCriticalityQuery').modal('hide');
        this.findForm.partCriticalityCode = selectedRow.partCriticalityCode;
        this.handleOK('partCriticalityQuery');
    }

    productGroupFindFormGridClickOK(selectedRow) {
        this.findForm.productGroup = selectedRow[0].productGroup;
        angular.element('#productGroupQuery').modal('hide');
        this.handleOK('productGroupQuery');
    }

    partNumberFindFormClickCancel() {
        angular.element('#partNumberQuery').modal('hide');
        this.handleCancel('partNumberQuery');
    }

    workOrderFindFormClickCancel() {
        angular.element('#WorkOrderQuery').modal('hide');
        this.handleCancel('WorkOrderQuery');
    }

    supplierFindFormClickCancel() {
        angular.element('#supplierQuery').modal('hide');
        this.handleCancel('supplierQuery');
    }

    receiverFindFormClickCancel() {
        angular.element('#receiverQuery').modal('hide');
        this.handleCancel('receiverQuery');
    }

    processCodeGridClickCancel() {
        angular.element('#processCodeQuery').modal('hide');
        this.handleCancel('processCodeQuery');
    }

    commodityFindFormClickCancel() {
        angular.element('#commodityQuery').modal('hide');
        this.handleCancel('commodityQuery');
    }

    factoryFindFormClickCancel() {
        angular.element('#factoryQuery').modal('hide');
        this.handleCancel('factoryQuery');
    }

    locationFindFormClickCancel() {
        angular.element('#locationQuery').modal('hide');
        this.handleCancel('locationQuery');
    }

    customerFindFormClickCancel() {
        angular.element('#customerQuery').modal('hide');
        this.handleCancel('customerQuery');
    }

    processCodeFindFormClickCancel() {
        angular.element('#processCodeQuery').modal('hide');
        this.handleCancel('processCodeQuery');
    }

    workCenterFindFormClickCancel() {
        angular.element('#workCenterQuery').modal('hide');
        this.handleCancel('workCenterQuery');
    }

    programFindFormClickCancel () {
        angular.element('#programQuery').modal( 'hide' );
        this.handleCancel('programQuery');
    }

    projectFindFormClickCancel() {
        angular.element('#projectQuery').modal('hide');
        this.handleCancel('projectQuery');
    }

    partCriticalityFindFormClickCancel() {
        angular.element('#partCriticalityQuery').modal('hide');
        this.handleCancel('partCriticalityQuery');
    }

    productGroupFindFormClickCancel() {
        angular.element('#productGroupQuery').modal('hide');
        this.handleCancel('productGroupQuery');
    }

    handleQuery(id) {
        angular.element(`#${id}`).modal('show');
    }

    handleOK(id) {
        angular.element(`#${id}`).modal('hide');
        this.timeout(() => {
            //            angular.element('#nonconformanceQueryTab').modal('show');
            angular.element('#findNonconformanceQueryTab').trigger('click');
        }, 1);
    }

    handleCancel(id) {
        angular.element(`#${id}`).modal('hide');
        this.timeout(() => {
            angular.element('#nonconformanceQueryTab').modal('hide');
            angular.element('#findNonconformanceQueryTab').trigger('click');
        }, 1);
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.nonconformanceRowData = {};
    }
}

export function openNonconformanceFindForm(pageScope) {
    angular.element('#nonconformanceQueryTab').trigger('click');
    parentScope = pageScope;
}

export default NonconformanceFindFormController;
