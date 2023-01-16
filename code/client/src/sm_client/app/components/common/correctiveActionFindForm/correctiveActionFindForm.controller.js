// LINT_TAG 94CA1190D2F537E4EC63524E47EA9BDAC95CC5BAC8417AC60DB0BEE165A6DE66
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openReceiverFindForm } from '../../common/receiverFindForm/receiverFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openCommodityFindForm } from '../../common/commodityFindForm/commodityFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openPartCriticalityFindForm }  from '../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import { openProductGroupFindForm } from '../../common/productGroupFindForm/productGroupFindForm.controller';

var parentScope = {};
var moduleType = "";

class CorrectiveActionFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.timeout = $timeout;
        this.$state = $state;
        this.name = 'correctiveActionFindForm';
        this.dataService = dataService;
        this.correctiveActionListGridContainer = 'correctiveActionListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#correctiveActionQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#correctiveActionQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#correctiveActionQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#correctiveActionQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.correctiveActionListGridConfig = this.getCorrectiveActionListGridConfig();
        this.correctiveActionListGridData = [];
        this.findForm = {};
        this.correctiveActionRowData = {};
        this.caNumberMRUValues = this.dataService.getMRUList("caNumberMRU");
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.receiverNumberMRUValues = this.dataService.getMRUList("receiverNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
        this.customerMRUValues = this.dataService.getMRUList("customerNumberMRU");
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findCorrectiveAction() {
        angular.element('#caNumberListTab').trigger('click');
        angular.element('#partNumberListTab').trigger('click');
        angular.element('#receiverNumberListTab').trigger('click');
        angular.element('#workOrderListTab').trigger('click');
        angular.element('#supplierListTab').trigger('click');
        angular.element('#commodityCodeListTab').trigger('click');
        angular.element('#customerListTab').trigger('click');

        if (this.findForm.caNumber) {
            this.dataService.addMRUEntry("caNumberMRU", this.findForm.caNumber);
        }
        if (this.findForm.partNumber) {
            this.dataService.addMRUEntry("partNumberMRU", this.findForm.partNumber);
        }
        if (this.findForm.receiverNumber) {
            this.dataService.addMRUEntry("receiverNumberMRU", this.findForm.receiverNumber);
        }
        if (this.findForm.workOrder) {
            this.dataService.addMRUEntry("workOrderMRU", this.findForm.workOrder);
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

        this.correctiveActionListGridData = [];
        let params = {
            "caNumber":            this.findForm.caNumber || null,
            "partNumber":          this.findForm.partNumber || null,
            "receiverNumber":      this.findForm.receiverNumber || null,
            "workOrder":           this.findForm.workOrder || null,
            "supplier":            this.findForm.supplier || null,
            "commodityCode":       this.findForm.commodityCode || null,
            "factoryCode":         this.findForm.factoryCode || null,
            "locationCode":        this.findForm.locationCode || null,
            "customer":            this.findForm.customer || null,
            "dateCreated":         this.findForm.dateCreated ? this.convertDate(this.findForm.dateCreated) : null,
            "dateClosed":          this.findForm.dateClosed ? this.convertDate(this.findForm.dateClosed) : null,
            "dateModified":        this.findForm.dateModified ? this.convertDate(this.findForm.dateModified) : null,
            "project":             this.findForm.project || null,
            "programCode":         this.findForm.programCode || null,
            "partCriticalityCode": this.findForm.partCriticalityCode || null,
            "productGroup":        this.findForm.productGroup || null,
            "businessUnit":        this.userData.businessUnit,
            "ncTypeToLimitTo":     ncTypeToLimitTo
        };

        this.dataService.findCorrectiveAction(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessCaFindForm').modal('show');
            } else {
                this.correctiveActionListGridData = data.data.correctiveActionList;
                document.getElementById('findCorrectiveActionQueryResultTab').click();
            }
        });
    }

    convertDate(date) {
        return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
    }

    getCorrectiveActionListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getCorrectiveActionListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.correctiveActionListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.correctiveActionRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.correctiveActionRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.correctiveActionGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getCorrectiveActionListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang.CA_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caPn',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caRecNum',
                "caption":   lang.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'caSupplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'caSummary',
                "caption":   lang.SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'caCommodity',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caFactoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caLocation',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'caDateCreat',
                "dataType":  'date',
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'processDateCls',
                "dataType":  'date',
                "caption":   lang.DATE_CLOSED
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'caProject',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'caProgramcode',
                "caption":   lang.PROGRAM_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'caPartCriticality',
                "caption":   lang.PART_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "caption":   lang.PRODUCT_GROUP,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];

        return this.columns;
    }

    correctiveActionGridClickOK() {
        parentScope.correctiveActionFindFormGridClickOK(this.correctiveActionRowData);
        angular.element('#correctiveActionQuery').modal('hide');
    }

    correctiveActionGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.correctiveActionRowData = {};
    }

    queryPartNumber() {
        this.handleQuery('partNumberQuery');
        openPartNumberFindForm(this, true);
    }

    queryReceiverNumber() {
        this.handleQuery('receiverQuery');
        openReceiverFindForm(this);
    }

    queryWorkOrder() {
        this.handleQuery('WorkOrderFind');
        openWorkOrderFindForm(this, null, null);
    }

    querySupplier() {
        this.handleQuery('supplierQuery');
        openSupplierFindForm(this);
    }

    queryCommodityCode() {
        this.handleQuery('commodityQuery');
        openCommodityFindForm(this);
    }

    queryFactoryCode() {
        this.handleQuery('factoryQuery');
        openFactoryFindForm(this, moduleType);
    }

    queryLocationCode() {
        this.handleQuery('locationQuery');
        openLocationFindForm(this, { "moduleType": moduleType });
    }

    queryCustomer() {
        this.handleQuery('customerQuery');
        openCustomerFindForm(this, moduleType);
    }

    queryProject() {
        this.handleQuery('projectQuery');
        openProjectFindForm(this, null);
    }

    queryProgramCode() {
        this.handleQuery('programQuery');
        openProgramFindForm(this, null);
    }

    queryPartCriticalityCode() {
        this.handleQuery('partCriticalityQuery');
        openPartCriticalityFindForm(this);
    }

    queryProductGroup() {
        this.handleQuery('productGroupQuery');
        openProductGroupFindForm(this);
    }

    partNumberFindFormGridClickOK(rows) {
        this.findForm.partNumber = this.singleValueFromArray(rows, 'partNumber');
        this.findForm.partCriticalityCode = this.singleValueFromArray(rows, 'partCriticalityCode');
        this.handleOK('partNumberQuery');
    }

    receiverFindFormGridClickOK(row) {
        this.findForm.receiverNumber = this.valueFromRow(row, 'receiverNum');
        this.handleOK('receiverQuery');
    }

    selectWorkOrderFind(row) {
        this.findForm.workOrder = this.valueFromRow(row, 'workOrder');
        this.handleOK('WorkOrderFind');
    }

    supplierFindFormGridClickOK(row) {
        this.findForm.supplier = this.valueFromRow(row, 'supplierNumber');
        this.handleOK('supplierQuery');
    }

    commodityFindFormGridClickOK(rows) {
        this.findForm.commodityCode = this.singleValueFromArray(rows, 'commRefNum');
        this.handleOK('commodityQuery');
    }

    factoryFindFormGridClickOK(rows) {
        this.findForm.factoryCode = this.singleValueFromArray(rows, 'factoryCode');
        this.handleOK('factoryQuery');
    }

    locationFindFormGridClickOK(rows) {
        this.findForm.locationCode = this.singleValueFromArray(rows, 'locateCode');
        this.handleOK('locationQuery');
    }

    customerFindFormGridClickOK(rows) {
        this.findForm.customer = this.singleValueFromArray(rows, 'customer');
        this.handleOK('customerQuery');
    }

    projectFindFormGridClickOK(rows) {
        this.findForm.project = this.singleValueFromArray(rows, 'project');
        this.findForm.contract = this.singleValueFromArray(rows, 'contract');
        this.findForm.priorityRating = this.singleValueFromArray(rows, 'priorityRating');
        this.handleOK('projectQuery');
    }

    programFindFormGridClickOK(rows) {
        this.findForm.programCode = this.singleValueFromArray(rows, 'programCode');
        this.handleOK('programQuery');
    }

    partCriticalityFindFormGridClickOK(row) {
        this.findForm.partCriticalityCode = this.valueFromRow(row, 'partCriticalityCode');
        this.handleOK('partCriticalityQuery');
    }

    productGroupFindFormGridClickOK(rows) {
        this.findForm.productGroup = this.singleValueFromArray(rows, 'productGroup');
        this.handleOK('productGroupQuery');
    }

    partNumberFindFormClickCancel() {
        this.handleCancel('partNumberQuery');
    }

    receiverFindFormClickCancel() {
        this.handleCancel('receiverQuery');
    }

    workOrderFindFormClickCancel() {
        this.handleCancel('WorkOrderFind');
    }

    supplierFindFormClickCancel() {
        this.handleCancel('supplierQuery');
    }

    commodityFindFormClickCancel() {
        this.handleCancel('commodityQuery');
    }

    factoryFindFormClickCancel() {
        this.handleCancel('factoryQuery');
    }

    locationFindFormClickCancel() {
        this.handleCancel('locationQuery');
    }

    customerFindFormClickCancel() {
        this.handleCancel('customerQuery');
    }

    projectFindFormClickCancel() {
        this.handleCancel('projectQuery');
    }

    programFindFormClickCancel() {
        this.handleCancel('programQuery');
    }

    partCriticalityFindFormClickCancel() {
        this.handleCancel('partCriticalityQuery');
    }

    productGroupFindFormClickCancel() {
        this.handleCancel('productGroupQuery');
    }

    handleQuery(id) {
        angular.element(`#${id}`).modal('show');
    }

    handleOK(id) {
        angular.element(`#${id}`).modal('hide');
        setTimeout(() => {
            angular.element('#correctiveActionQuery').modal('show');
            angular.element('#correctiveActionQueryTab').trigger('click');
        }, 1);
    }

    handleCancel(id) {
        angular.element(`#${id}`).modal('hide');
        setTimeout(() => {
            angular.element('#correctiveActionQuery').modal('show');
            angular.element('#correctiveActionQueryTab').trigger('click');
        }, 1);
    }

    valueFromRow(row, field) {
        return row && row[field] != undefined && row[field] != null ? row[field] : "";
    }

    singleValueFromArray(array, field) {
        return array && array.length > 0 && array[0][field] != undefined && array[0][field] != null ? array[0][field] : "";
    }
}

export function openCorrectiveActionFindForm(pageScope, type, ncType) {
    angular.element('#correctiveActionQuery').modal('show');
    angular.element('#correctiveActionQueryTab').trigger('click');
    parentScope = pageScope;
    moduleType = type;
    ncTypeToLimitTo = ncType || null;
}

export default CorrectiveActionFindFormController;