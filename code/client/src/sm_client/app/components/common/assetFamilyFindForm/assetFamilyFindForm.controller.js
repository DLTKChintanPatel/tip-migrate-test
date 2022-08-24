// LINT_TAG EC86EA789AD5A411E6B58F90174C069CD97316173A407018A532DF25D7C864D5
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import Enums from '../../common/enums';

var parentScope = {};
var multiSelect = false;

class AssetFamilyFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService) {
        this.name = 'assetFamilyFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.assetFamilyListGridContainer = 'assetFamilyListGridContainer';
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.timeout = $timeout;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#assetFamilyQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#assetFamilyQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#assetFamilyQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#assetFamilyQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.assetFamilyListGridConfig = this.getAssetFamilyListGridConfig();
        this.assetFamilyListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findAssetFamily() {
        angular.element('#assetFamilyListTab').trigger('click');
        this.assetFamilyListGridData = [];
        let params = {
            "assetFamily":  this.findForm.assetFamily,
            "description":  this.findForm.description,
            "businessUnit": this.userData.businessUnit,
            "status":       "A"
        };
        this.dataService.getAssetFamilyList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#assetFamilyQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.assetFamilyListGridData = data.data.gtToolFamilyResponseList;
                if (!this.assetFamilyListGridData || !(this.assetFamilyListGridData.length > 0)) {
                    this.isOKDisabled = true;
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
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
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
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.assetFamilyRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickAssetFamilyOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getAssetFamilyListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'toolFamily',
                "caption":   lang.ASSET_FAMILY,
            },
            {
                "alignment": 'center',
                "dataField": 'toolFamilyDesc',
                "caption":   lang.DESCRIPTION
            },

        ];
        return columns;
    }

    clickAssetFamilyOkFunction() {
        let dataGrid = getGridInstance(this.assetFamilyListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.assetFamilyFindFormGridClickOK(selectedRows);
        angular.element('#assetFamilyQuery').modal('hide');
    }

    assetFamilyGridClickCancel() {
        angular.element('#assetFamilyQuery').modal('hide');
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.assetFamilyRowData = {};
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
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    assetFamilyFindFormClickCancel() {
        angular.element('#assetFamilyQuery').modal('hide');
    }
}

export function openAssetFamilyFindForm(pageScope, selectionModeMultiple) {
    angular.element('#assetFamilyTab').trigger('click');
    parentScope = pageScope;
}

export default AssetFamilyFindFormController;