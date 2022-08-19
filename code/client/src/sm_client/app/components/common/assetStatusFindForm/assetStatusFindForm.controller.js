// LINT_TAG 2C0C9CB95BA22AC9AD644D0167591E4940A6B68BE0A407314BFCBB699B7BE9FC
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var controller = {};
var multiSelect = false;

class AssetStatusFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.$state = $state;
        this.name = 'assetStatusFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.assetStatusListGridContainer = 'assetStatusListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#assetStatusQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#assetStatusQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#assetStatusQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#assetStatusQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.AssetStatusListGridConfig = this.getAssetStatusListGridConfig();
        this.AssetStatusListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }
    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    /*findAssetStatus() {
        document.getElementById('findAssetStatusQueryResultTab').click();
        if (this.findForm.AssetStatus) {
            this.dataService.addMRUEntry("AssetStatusMRU", this.findForm.AssetStatus);
        }

        this.AssetStatusListGridData = [];
        let params = {
            gtStatusCode: this.findForm.gtStatusCode || null,
            statusDesc: this.findForm.statusDesc || null,
            businessUnit: this.userData.businessUnit
        };

        this.dataService.listAssetStatus(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessAssetStatusFindForm').modal('show');
            }
            else {
                this.AssetStatusListGridData = data.data.AssetStatusList;
            }
        });
    }*/
    findAssetStatus() {
        //angular.element('#findAssetStatusQueryResultTab').trigger('click');
        document.getElementById('findAssetStatusQueryResultTab').click();
        this.AssetStatusListGridData = [];
        let params = {
            "gtStatusCode": this.findForm.gtStatusCode || null,
            "statusDesc":   this.findForm.statusDesc || null,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.listAssetStatus(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#assetStatusQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.AssetStatusListGridData = data.data.gtAssetStatusQueryScreen;
                if (!this.AssetStatusListGridData || !(this.AssetStatusListGridData.length > 0)) {
                    this.isOKDisabled = true;
                }
            }
        });
    }
    getAssetStatusListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getAssetStatusListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320.;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (multiSelect) {
                getGridInstance(this.assetStatusListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.assetStatusListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.assetStatusListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.timeout(() => {
                    this.assetStatusGridClickOK();
                }, 0);
            }
        };
        return gridConfig;
    }

    getAssetStatusListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   lang.ASSET_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'statusDesc',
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

    assetStatusGridClickOK() {
        let dataGrid = getGridInstance(this.assetStatusListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.assetStatusFindFormGridMutipleClickOK(selectedRows);
        angular.element('#assetStatusQuery').modal('hide');
    }

    AssetStatusGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.AssetStatusListGridData = [];
    }
}

export function openAssetStatusFindForm(pageScope, selectMultiple) {
    multiSelect = selectMultiple;
    angular.element('#assetStatusQuery').modal('show');
    angular.element('#assetStatusQueryTab').trigger('click');
    parentScope = pageScope;
}

export default AssetStatusFindFormController;