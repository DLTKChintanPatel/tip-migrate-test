// LINT_TAG 45D6FAA34D8AC37704C0765DB2D480BBA2120F457148DE4E7161B2C0068457DE
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import Enums from '../../common/enums';

var parentScope = {};
var multiSelect = false;

class StockRoomLocFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, dataService) {
        this.name = 'stockRoomLocFindForm';
        this.dataService = dataService
        this.scope = $scope;
        this.assetFamilyListGridContainer = 'assetFamilyListGridContainer'
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        this.assetFamilyListGridConfig = this.getAssetFamilyListGridConfig();
        this.assetFamilyListGridData = [];
        this.findForm = {}
        this.isOKDisabled = false
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true
        }
        return false
    }

    findAssetFamilyCodes() {
        angular.element('#findlogResult').trigger('click');
        this.assetFamilyListGridData = [];
        let params = {
            assetFamily: this.findForm.assetFamily,
            description: this.findForm.description,
            businessUnit: this.userData.businessUnit,
        }
        this.dataService.getAssetFamilyList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#assetFamilyQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            }
            else {
                this.assetFamilyListGridData = data.data.gtToolFamilyResponseList;
                if (!this.assetFamilyListGridData || !(this.assetFamilyListGridData.length > 0)) {
                    this.isOKDisabled = true
                }
            }
        });
    }

    getAssetFamilyListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getAssetFamilyListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (multiSelect) {
                getGridInstance(this.assetFamilyListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.assetFamilyListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.assetFamilyListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.assetFamilyRowData = e.component.getSelectedRowsData(0)[0];
            }
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.assetFamilyRowData = e.data;
        }
        return gridConfig;
    }

    getAssetFamilyListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'assetFamily',
                caption: 'Login Id',
                cellTemplate: (container, options) => {
                    if (options.data.assetFamily) {
                        container.append(`${options.data.assetFamily} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownAssetFamily(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                alignment: 'center',
                dataField: '',
                caption: 'Tool Family'
            },
            {
                alignment: 'center',
                dataField: '',
                caption: 'Description'
            },

        ];
        return columns;
    }

    clickAssetFamilyOkFunction() {
        let dataGrid = getGridInstance(this.assetFamilyListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.stockRoomLocFindFormGridClickOK(selectedRows);

    }

    assetFamilyGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {}
        this.assetFamilyRowData = {}
    }

    drilldownAssetFamily(index) {
        let datagrid = getGridInstance(this.assetFamilyListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.assetFamily, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownBuyer(index) {
        let datagrid = getGridInstance(this.assetFamilyListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
            });
        }
    }

    drilldownPlanner(index) {
        let datagrid = getGridInstance(this.assetFamilyListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partPlanner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
            });
        }
    }

    drilldownSupervisor() {
        this.viewInfoDrilldown(this.findForm.supervisor, this.vari[0].SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    viewInfoDrilldown(value, caption, type) {
        //caption is the title for said drilldown
        if (!this.isNullOrEmpty(value) && type != null) {
            let userData = this.dataService.getUser().getUserData();
            let params = {
                "drilldownValue": value,
                "businessUnit": userData.businessUnit,
                "drilldownType": type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

}

export function openStockRoomLocFindForm(pageScope, selectionModeMultiple) {
    angular.element('#findlogQuery').trigger('click');
    parentScope = pageScope;

    if (selectionModeMultiple) {
        if (selectionModeMultiple == true) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }

}

export default StockRoomLocFindFormController;