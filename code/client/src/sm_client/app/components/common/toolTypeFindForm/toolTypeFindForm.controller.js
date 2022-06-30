// LINT_TAG F7FE7FC8A07D006FFEA6D9C6868B52588B631387B96D3E6661B64AB3CC98D397
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import Enums from '../../common/enums';

var parentScope = {};
var multiSelect = false;
var currentBusinessUnitOnly = false;

class ToolTypeFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService) {
        this.name = 'toolTypeFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.toolTypeListGridContainer = 'toolTypeListGridContainer';
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#toolTypeFindFormQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#toolTypeFindFormQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#toolTypeFindFormQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#toolTypeFindFormQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.toolTypeListGridConfig = this.getToolTypeListGridConfig();
        this.toolTypeListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findToolTypeCodes() {
        angular.element('#toolTypeQueryResultTab').trigger('click');
        this.toolTypeListGridData = [];
        let params = {
            "gtype":         this.findForm.gtype,
            "gtypeDesc":     this.findForm.gtypeDesc,
            "businessUnit":  this.userData.businessUnit,
            "currentBUOnly": currentBusinessUnitOnly
        };
        this.dataService.getGTTypeList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#toolTypeFindFormQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.toolTypeListGridData = data.data.gtTypeList;
                if (!this.toolTypeListGridData || !(this.toolTypeListGridData.length > 0)) {
                    this.isOKDisabled = true;
                }
            }
        });
    }

    getToolTypeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getToolTypeListGridColumns(this.vari[0]);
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
                getGridInstance(this.toolTypeListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.toolTypeListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.toolTypeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.toolTypeRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.toolTypeRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickToolTypeOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getToolTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   lang.GT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'gtypeDesc',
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

    clickToolTypeOkFunction() {
        let dataGrid = getGridInstance(this.toolTypeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.toolTypeFindFormGridClickOK(selectedRows);
    }

    toolTypeGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.toolTypeRowData = {};
    }

    drilldownToolType(index) {
        let datagrid = getGridInstance(this.toolTypeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.toolType, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownBuyer(index) {
        let datagrid = getGridInstance(this.toolTypeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
            });
        }
    }

    drilldownPlanner(index) {
        let datagrid = getGridInstance(this.toolTypeListGridContainer);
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

export function openToolTypeFindForm(pageScope, selectionModeMultiple, currentBuOnly) {
    angular.element('#toolTypeQueryTab').trigger('click');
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

export default ToolTypeFindFormController;
