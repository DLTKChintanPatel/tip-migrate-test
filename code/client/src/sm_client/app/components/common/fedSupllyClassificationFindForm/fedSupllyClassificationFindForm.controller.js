// LINT_TAG D4076316EA864FD3C21C28424F0B6122017F2E2AB69A63A632A68F31A2058A76
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import Enums from '../../common/enums';

var parentScope = {};
var multiSelect = false;

class FedSupllyClassificationFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, dataService) {
        this.name = 'fedSupllyClassificationFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.fedSupllyClassificationListGridContainer = 'fedSupllyClassificationListGridContainer'
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        this.fedSupllyClassificationListGridConfig = this.getFedSupllyClassificationListGridConfig();
        this.fedSupllyClassificationListGridData = [];
        this.findForm = {}
        this.isOKDisabled = false
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true
        }
        return false
    }

    findFedSupllyClassificationCodes() {
        angular.element('#findfedSupllyClassificationQueryTab').trigger('click');
        this.fedSupllyClassificationListGridData = [];
        let params = {
            fedSupplyClass: this.findForm.fedSupplyClass,
            fedSupplyClassDesc: this.findForm.fedSupplyClassDesc,
        }
        this.dataService.listFederalSupplyCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#fedSupllyClassificationFindFormQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            }
            else {
                this.fedSupllyClassificationListGridData = data.data.gtFedSupllyClassificationList;
                if (!this.fedSupllyClassificationListGridData || !(this.fedSupllyClassificationListGridData.length > 0)) {
                    this.isOKDisabled = true
                }
            }
        });
    }

    getFedSupllyClassificationListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getFedSupllyClassificationListGridColumns(this.vari[0]);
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
                getGridInstance(this.fedSupllyClassificationListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.fedSupllyClassificationListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.fedSupllyClassificationListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.fedSupllyClassificationRowData = e.component.getSelectedRowsData(0)[0];
            }
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.fedSupllyClassificationRowData = e.data;
        }
        return gridConfig;
    }

    getFedSupllyClassificationListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'fedSupplyClass',
                "caption": lang.FEDERAL_SUPPLY_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'fedSupplyClassDesc',
                "caption": lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption": lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    clickFedSupllyClassificationOkFunction() {
        let dataGrid = getGridInstance(this.fedSupllyClassificationListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.fedSupllyClassificationFindFormGridClickOK(selectedRows);

    }

    fedSupllyClassificationGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {}
        this.fedSupllyClassificationRowData = {}
    }

    drilldownFedSupllyClassification(index) {
        let datagrid = getGridInstance(this.fedSupllyClassificationListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.fedSupllyClassification, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownBuyer(index) {
        let datagrid = getGridInstance(this.fedSupllyClassificationListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
            });
        }
    }

    drilldownPlanner(index) {
        let datagrid = getGridInstance(this.fedSupllyClassificationListGridContainer);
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

export function openFedSupllyClassificationFindForm(pageScope, selectionModeMultiple) {
    angular.element('#findfedSupllyClassificationQueryResultTab').trigger('click');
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

export default FedSupllyClassificationFindFormController;