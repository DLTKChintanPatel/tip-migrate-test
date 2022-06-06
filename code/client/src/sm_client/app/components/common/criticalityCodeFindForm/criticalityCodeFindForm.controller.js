// LINT_TAG 8D07C9FAD3F239ED27080DB30B7663D5F3EFC5EAC2C6D42213698DD42973B32B
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import Enums from '../../common/enums';

var parentScope = {};
var multiSelect = false;

class CriticalityCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService) {
        this.name = 'criticalityCodeFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.criticalityCodeListGridContainer = 'criticalityCodeListGridContainer';
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.timeout = $timeout;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#criticalityCodeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#criticalityCodeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#criticalityCodeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#criticalityCodeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.criticalityCodeListGridConfig = this.getCriticalityCodeListGridConfig();
        this.criticalityCodeListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findCriticalityCodeCodes() {
        angular.element('#findCritResult').trigger('click');
        this.criticalityCodeListGridData = [];
        let params = {
            "toolCriticalityCode": this.findForm.toolCriticalityCode,
            "toolCriticalityDesc": this.findForm.toolCriticalityDesc,
            "businessUnit":        this.userData.businessUnit,
        };
        this.dataService.listAssetCriticality(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#criticalityCodeQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.criticalityCodeListGridData = data.data.toolCriticalities;
                if (!this.criticalityCodeListGridData || !(this.criticalityCodeListGridData.length > 0)) {
                    this.isOKDisabled = true;
                }
            }
        });
    }

    getCriticalityCodeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getCriticalityCodeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (multiSelect) {
                getGridInstance(this.criticalityCodeListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.criticalityCodeListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.criticalityCodeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.criticalityCodeRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.criticalityCodeRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickCriticalityCodeOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getCriticalityCodeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'criticalityCode',
                "caption":   'Login Id',
            },
            {
                "alignment": 'center',
                "dataField": 'toolCriticalityCode',
                "caption":   lang.ASSET_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'toolCriticalityDesc',
                "caption":   lang.DESCRIPTION

            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT

            }

        ];
        return columns;
    }

    clickCriticalityCodeOkFunction() {
        let dataGrid = getGridInstance(this.criticalityCodeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.criticalityCodeFindFormGridClickOK(selectedRows);
    }

    criticalityCodeGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.criticalityCodeRowData = {};
    }

    drilldownCriticalityCode(index) {
        let datagrid = getGridInstance(this.criticalityCodeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.criticalityCode, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownBuyer(index) {
        let datagrid = getGridInstance(this.criticalityCodeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
            });
        }
    }

    drilldownPlanner(index) {
        let datagrid = getGridInstance(this.criticalityCodeListGridContainer);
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
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }
}

export function openCriticalityCodeFindForm(pageScope, selectionModeMultiple) {
    angular.element('#findCritQuery').trigger('click');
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
    openTab(event, 'findCriticalityCodeQuery');
}

export default CriticalityCodeFindFormController;