// LINT_TAG 50A83F896847D7B5E1C65948B8D76E9DCEAAA037B250E8D6399D333837F0C61B
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class WarehouseFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'warehouseFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.warehouseListGridContainer = 'warehouseListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        this.warehouseListGridConfig = this.getWarehouseListGridConfig();
        this.warehouseListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
        $('#warehouseQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findWarehouse() {
        angular.element('#warehouseListTab').trigger('click');

        this.warehouseListGridData = [];
        let params = {
            "warehouse":    this.findForm.warehouse,
            "location":     this.findForm.location,
            "country":      this.findForm.country,
            // reqBaanAutomation: this.findForm.reqBaanAutomation,
            // autoCompleteReceiver: this.findForm.autoCompleteReceiver,
            "businessUnit": this.userData.businessUnit
        };

        if (this.findForm.reqBaanAutomation != undefined) {
            if (this.findForm.reqBaanAutomation == true) {
                params.reqBaanAutomation = "T";
            } else {
                params.reqBaanAutomation = "F";
            }
        }
        if (this.findForm.autoCompleteReceiver != undefined) {
            if (this.findForm.autoCompleteReceiver == true) {
                params.autoCompleteReceiver = "T";
            } else {
                params.autoCompleteReceiver = "F";
            }
        }

        this.dataService.findWarehouseList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.warehouseListGridData = data.data.warehouseList;
            }
        });
    }

    getWarehouseListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getWarehouseListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.warehouseListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.warehouseRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.warehouseRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.warehouseGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getWarehouseListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE,
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.LOCATION,
            },
            {
                "alignment": 'center',
                "dataField": 'country',
                "caption":   lang.COUNTRY,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },

        ];

        return this.columns;
    }

    warehouseGridClickOK() {
        parentScope.warehouseFindFormGridClickOK(this.warehouseRowData);
        angular.element('#warehouseQuery').modal('hide');
    }

    warehouseGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.warehouseRowData = {};
    }
}

export function openWarehouseFindForm(pageScope) {
    angular.element('#warehouseQueryTab').trigger('click');
    parentScope = pageScope;
}

export default WarehouseFindFormController;