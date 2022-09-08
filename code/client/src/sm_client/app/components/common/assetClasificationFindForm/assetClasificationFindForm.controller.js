// LINT_TAG 1FB265F2DD4220173DF005F9815F0F2C28C9021418B0C1FCD1CF831F07EC80E9
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import Enums from '../../common/enums';

var parentScope = {};
var multiSelect = false;

class AssetClassifictaionFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService) {
        this.name = 'assetClassifictaionFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.assetClassifictaionListGridContainer = 'assetClassifictaionListGridContainer';
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.timeout = $timeout;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#assetClassifictaionFindFormQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#assetClassifictaionFindFormQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#assetClassifictaionFindFormQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#assetClassifictaionFindFormQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.assetClassifictaionListGridConfig = this.getassetClassifictaionListGridConfig();
        this.assetClassifictaionListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findassetClassifictaionCodes() {
        angular.element('#findassetClassifictaionList').trigger('click');
        this.assetClassifictaionListGridData = [];
        let params = {
            "toolClass":     this.findForm.toolClass,
            "toolClassDesc": this.findForm.toolClassDesc,
            "status":        'A',
            "businessUnit":  this.userData.businessUnit,
        };

        this.dataService.listAssetClassification(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#assetClassifictaionFindFormQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.assetClassifictaionListGridData = data.data.gtToolClassList;
                if (!this.assetClassifictaionListGridData || !(this.assetClassifictaionListGridData.length > 0)) {
                    this.isOKDisabled = true;
                }
            }
        });
    }

    getassetClassifictaionListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getassetClassifictaionListGridColumns(this.vari[0]);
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
                getGridInstance(this.assetClassifictaionListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.assetClassifictaionListGridContainer).option('selection.mode', 'single');
            }

            var dataGrid = getGridInstance(this.assetClassifictaionListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.assetClassifictaionRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.assetClassifictaionRowData = e.data;
            if (gridDoubleClick(e)) {
                this.timeout(() => {
                    this.clickassetClassifictaionOkFunction();
                }, 0);
            }
        };
        return gridConfig;
    }

    getassetClassifictaionListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'toolClass',
                "caption":   lang.ASSET_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'toolClassDesc',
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

    clickassetClassifictaionOkFunction() {
        let dataGrid = getGridInstance(this.assetClassifictaionListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.assetClassifictaionFindFormGridClickOK(selectedRows);
    }

    assetClassifictaionGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.assetClassifictaionRowData = {};
    }

    drilldownassetClassifictaion(index) {
        let datagrid = getGridInstance(this.assetClassifictaionListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.assetClassifictaion, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownBuyer(index) {
        let datagrid = getGridInstance(this.assetClassifictaionListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
            });
        }
    }

    drilldownPlanner(index) {
        let datagrid = getGridInstance(this.assetClassifictaionListGridContainer);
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

export function openAssetClassifictaionFindForm(pageScope, selectionModeMultiple) {
    angular.element('#assetClassifictaionQuery').trigger('click');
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
    // openTab(event, 'findassetClassifictaionQuery');
}

export default AssetClassifictaionFindFormController;