// LINT_TAG B530329ED0D0A88AC63A8530E9D5C27AADC96F326B08F39202CAAD3DECB87D4D
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import Enums from '../../common/enums';

var parentScope = {};
var multiSelect = false;

class StockRoomLocFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService) {
        this.name = 'stockRoomLocFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.stockLocationListGridContainer = 'stockLocationListGridContainer';
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#stockRoomFamilyQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#stockRoomFamilyQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#stockRoomFamilyQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#stockRoomFamilyQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.stockLocationListGridConfig = this.getstockLocationListGridConfig();
        this.stockLocationListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findStockRoomLocationCodes() {
        angular.element('#findStockLocResult').trigger('click');
        this.stockLocationListGridData = [];
        let params = {
            "location":     this.findForm.location,
            "locationDesc": this.findForm.locationDesc,
            "gtype":        this.userData.gtData.gtype,
            "stockRoom":    this.userData.gtData.stockRoom,
            "businessUnit": this.userData.businessUnit,
            "status":       "A"
        };
        this.dataService.listStockRoomLocation(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#stockRoomLocationQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.stockLocationListGridData = data.data.gtLocationList;
                if (!this.stockLocationListGridData || !(this.stockLocationListGridData.length > 0)) {
                    this.isOKDisabled = true;
                }
            }
        });
    }

    getstockLocationListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getStockRoomLocationListGridColumns(this.vari[0]);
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
                getGridInstance(this.stockLocationListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.stockLocationListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.stockLocationListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.stockRoomLocationRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.stockRoomLocationRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickStockRoomLocationOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getStockRoomLocationListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'locationDesc',
                "caption":   lang.DESCRIPTION
            },

        ];
        return columns;
    }

    clickStockRoomLocationOkFunction() {
        let dataGrid = getGridInstance(this.stockLocationListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        angular.element('#stockRoomFamilyQuery').modal('hide');
        parentScope.stockRoomLocFindFormGridClickOK(selectedRows);
    }

    stockRoomLocationGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.stockRoomLocationRowData = {};
    }

    drilldownStockRoomLocation(index) {
        let datagrid = getGridInstance(this.stockLocationListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.stockRoomLocation, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownBuyer(index) {
        let datagrid = getGridInstance(this.stockLocationListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
            });
        }
    }

    drilldownPlanner(index) {
        let datagrid = getGridInstance(this.stockLocationListGridContainer);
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

export function openStockRoomLocFindForm(pageScope, selectionModeMultiple) {
    angular.element('#stockRoomFamilyQuery').modal('show');
    angular.element('#findStockLocQuery').trigger('click');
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
