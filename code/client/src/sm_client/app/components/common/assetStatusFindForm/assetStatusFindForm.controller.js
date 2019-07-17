// LINT_TAG 410797FA5AF5D13AA31ECA52802E363E028C90F1826FFDF427BE695E53D88F88
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var controller = {};
var multiSelect = false;

class AssetStatusFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.$state = $state;
        this.name = 'assetStatusFindForm';
        this.dataService = dataService;
        this.assetStatusListGridContainer = 'AssetStatusListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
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
                angular.element('#warningMessCaFindForm').modal('show');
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
                getGridInstance(this.AssetStatusListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.AssetStatusListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.AssetStatusListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.AssetStatusListGridData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.AssetStatusListGridData = e.data;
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