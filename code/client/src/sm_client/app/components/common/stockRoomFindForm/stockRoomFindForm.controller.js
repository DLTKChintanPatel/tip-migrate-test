// LINT_TAG 63F444CF55E6021A9F64D0CC8B4744008ED2427789962C254D4EE84210551C23
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import Enums from '../../common/enums';

var parentScope = {};
var multiSelect = false;
var currentBusinessUnitOnly = false;
class StockRoomFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService) {
        this.name = 'stockRoomFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.stockRoomListGridContainer = 'stockRoomListGridContainer';
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#stockRoomFindFormQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#stockRoomFindFormQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#stockRoomFindFormQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#stockRoomFindFormQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.stockRoomListGridConfig = this.getStockRoomListGridConfig();
        this.stockRoomListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findStockRoomCodes() {
        angular.element('#stockRoomQueryResultTab').trigger('click');
        this.stockRoomListGridData = [];
        let params = {
            "stockRoom":     this.findForm.stockRoom,
            "stockRoomDesc": this.findForm.stockRoomDesc,
            "businessUnit":  this.userData.businessUnit,
            "currentBUOnly": currentBusinessUnitOnly
        };
        this.dataService.listStockRoom(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#stockRoomFindFormQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.stockRoomListGridData = data.data.gtStockRoomList;
                if (!this.stockRoomListGridData || !(this.stockRoomListGridData.length > 0)) {
                    this.isOKDisabled = true;
                }
            }
        });
    }

    getStockRoomListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getStockRoomListGridColumns(this.vari[0]);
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
                getGridInstance(this.stockRoomListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.stockRoomListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.stockRoomListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.stockRoomRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.stockRoomRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickStockRoomOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getStockRoomListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang.STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoomDesc',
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

    clickStockRoomOkFunction() {
        let dataGrid = getGridInstance(this.stockRoomListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.stockRoomFindFormGridClickOK(selectedRows);
    }

    stockRoomGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.stockRoomRowData = {};
    }

    drilldownStockRoom(index) {
        let datagrid = getGridInstance(this.stockRoomListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.stockRoom, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownBuyer(index) {
        let datagrid = getGridInstance(this.stockRoomListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
            });
        }
    }

    drilldownPlanner(index) {
        let datagrid = getGridInstance(this.stockRoomListGridContainer);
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

export function openStockRoomFindForm(pageScope, selectionModeMultiple, currentBuOnly) {
    angular.element('#stockRoomQueryTab').trigger('click');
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

    currentBusinessUnitOnly = currentBuOnly ? currentBuOnly == true ? true : false : false;
}

export default StockRoomFindFormController;
