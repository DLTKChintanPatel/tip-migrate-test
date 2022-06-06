// LINT_TAG 3D342AB227C2F954564BB9A8CB59EF5C126C41452FF03861AFC57165178BF026
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var moduleType = "";

//possible module types (RI, IP, GT, AM, SN, TM, NC, CA)

class AssetLimitaionFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'assetLimitaionFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.assetLimitaionListGridContainer = 'assetLimitaionListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#assetLimitaionQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#assetLimitaionQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#assetLimitaionQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#assetLimitaionQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.assetLimitaionListGridConfig = this.getAssetLimitaionListGridConfig();
        this.assetLimitaionListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findAssetLimitaion() {
        angular.element('#assetLimitaionListTab').trigger('click');
        this.assetLimitaionListGridData = [];
        let params = {
            "businessUnit":       this.userData.businessUnit,
            "toolLimitationCode": this.findForm.toolLimitationCode,
            "toolLimitationDesc": this.findForm.toolLimitationDesc
        };

        this.dataService.listAssetLimitation(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.assetLimitaionListGridData = data.data.gtToolLimitationsList;
            }
        });
    }

    getAssetLimitaionListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getAssetLimitaionListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.assetLimitaionListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.assetLimitaionRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.assetLimitaionRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.assetLimitaionGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getAssetLimitaionListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'toolLimitationCode',
                "caption":   lang.ASSET_LIMITATION
            },
            {
                "alignment": 'center',
                "dataField": 'toolLimitationDesc',
                "caption":   lang.DESCRIPTION

            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];

        return this.columns;
    }

    assetLimitaionGridClickOK() {
        let dataGrid = getGridInstance(this.assetLimitaionListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.assetLimitaionFindFormGridClickOK(selectedRows);
        angular.element('#assetLimitaionQuery').modal('hide');
    }

    assetLimitaionGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.assetLimitaionRowData = {};
    }
}

export function openAssetLimitaionFindForm(pageScope, type) {
    angular.element('#assetLimitaionQueryTab').trigger('click');
    parentScope = pageScope;
    moduleType = type;
    openTab(event, 'findAssetLimitaionQuery');
}

export default AssetLimitaionFindFormController;