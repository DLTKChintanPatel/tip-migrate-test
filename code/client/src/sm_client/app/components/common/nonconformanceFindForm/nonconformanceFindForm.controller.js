// LINT_TAG 2F3FD4548C020204DBE3EDFA304C2D14F05315F63A2B3E5F7328CF3C44DDBBB2
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class NonconformanceFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'nonconformanceFindForm';
        this.dataService = dataService;
        this.nonconformanceListGridContainer = 'nonconformanceListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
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

        this.nonconformanceListGridData = [];
        let params = {
            "ncNumber":            this.findForm.ncNumber,
            "partNumber":          this.findForm.partNumber,
            "receiverNumber":      this.findForm.receiverNumber,
            "workOrder":           this.findForm.workOrder,
            "supplier":            this.findForm.supplier,
            "summary":             this.findForm.summary,
            "commodityCode":       this.findForm.commodityCode,
            "factoryCode":         this.findForm.factoryCode,
            "locationCode":        this.findForm.locationCode,
            "customer":            this.findForm.customer,
            "processCode":         this.findForm.processCode,
            "workCenter":          this.findForm.workCenter,
            "dateCreated":         this.findForm.dateCreated,
            "dateClosed":          this.findForm.dateClosed,
            "dateModified":        this.findForm.dateModified,
            "project":             this.findForm.project,
            "programCode":         this.findForm.programCode,
            "partCriticalityCode": this.findForm.partCriticalityCode,
            "productGroup":        this.findForm.productGroup,
            "businessUnit":        this.userData.businessUnit,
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
            this.nonconformanceRowData = e.data;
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

    nonconformanceGridClickOK() {
        parentScope.nonconformanceFindFormGridClickOK(this.nonconformanceRowData);
    }

    nonconformanceGridClickCancel() {
        this.clearFields();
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