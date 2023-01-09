// LINT_TAG FA644E7A71E8AEB0A7E3E088CD0D44D801F01FF7971409E23B4BF8CB266B3E
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import Enums from '../../common/enums';

var parentScope = {};
var multiSelect = false;

class FedSupplyCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService) {
        this.name = 'fedSupplyCodeFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.fedSupplyCodeListGridContainer = 'fedSupplyCodeListGridContainer';
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#fedSupplyCodeFindFormQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#fedSupplyCodeFindFormQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#fedSupplyCodeFindFormQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#fedSupplyCodeFindFormQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.fedSupplyCodeListGridConfig = this.getFedSupplyCodeListGridConfig();
        this.fedSupplyCodeListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findfedSupplyCodeCodes() {
        angular.element('#findfedSupplyCodeQueryResultList').trigger('click');
        this.fedSupplyCodeListGridData = [];
        let params = {
            "fedSupplyCode":     this.findForm.fedSupplyCode,
            "fedSupplyCodeDesc": this.findForm.fedSupplyCodeDesc,
            "businessUnit":      this.userData.businessUnit,
        };
        this.dataService.listFederalSupplyCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#fedSupplyCodeFindFormQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.fedSupplyCodeListGridData = data.data.gtFedSupplyCodeList;
                if (!this.fedSupplyCodeListGridData || !(this.fedSupplyCodeListGridData.length > 0)) {
                    this.isOKDisabled = true;
                }
            }
        });
    }

    getFedSupplyCodeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getFedSupplyCodeListGridColumns(this.vari[0]);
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
                getGridInstance(this.fedSupplyCodeListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.fedSupplyCodeListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.fedSupplyCodeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.fedSupplyCodeRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.fedSupplyCodeRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickfedSupplyCodeOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getFedSupplyCodeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'fedSupplyCode',
                "caption":   lang.FEDERAL_SUPPLY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'fedSupplyCodeDesc',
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

    clickfedSupplyCodeOkFunction() {
        let dataGrid = getGridInstance(this.fedSupplyCodeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.fedSupplyCodeFindFormGridClickOK(selectedRows);
    }

    fedSupplyCodeGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.fedSupplyCodeRowData = {};
    }

    drilldownFedSupplyCode(index) {
        let datagrid = getGridInstance(this.fedSupplyCodeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.fedSupplyCode, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownBuyer(index) {
        let datagrid = getGridInstance(this.fedSupplyCodeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
            });
        }
    }

    drilldownPlanner(index) {
        let datagrid = getGridInstance(this.fedSupplyCodeListGridContainer);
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

export function openFedSupplyCodeFindForm(pageScope, selectionModeMultiple) {
    angular.element('#findFedSupplyCodeQueryResultTab').trigger('click');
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

export default FedSupplyCodeFindFormController;