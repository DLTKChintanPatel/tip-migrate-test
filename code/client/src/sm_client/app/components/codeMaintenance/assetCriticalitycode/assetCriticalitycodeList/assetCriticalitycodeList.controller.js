// LINT_TAG D68D4A86FE2D80216C6342B94DD8274083396F95B684B912656BCF9CD7ED8C7F
'use strict';
import $log from 'hlog';
import AssetCriticalitycodeController from '../AssetCriticalitycode.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class AssetCriticalitycodeListController extends AssetCriticalitycodeController {
    constructor(assetCriticalitycodeListService, dataService, $state, assetcriticalitycodedomain, $stateParams, $q, $scope, $location, $timeout, assetcriticalitycodeservice) {
        super(assetCriticalitycodeListService, dataService, $state, assetcriticalitycodedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetCriticalitycodeListService = assetCriticalitycodeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetCriticalitycodeService = assetcriticalitycodeservice;
        this.domain = assetcriticalitycodedomain;

        this.gridListContainer = this.enums.ASSET_ASSET_CRITICALITY_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.ASSET_CRITICALITY_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = [];
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }

        $scope.$on('RECORD_CHANGED', function () {
            self.updateGridRow();
        });
        $scope.$on('DELETE_DATA', function () {
            self.updateGridRow();
        });
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                if (keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                self.navToFormViewTab();
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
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
                "alignment":          'center',
                "dataField":          'isDefault',
                "caption":            lang.DEFAULT,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.isDefault == 'T' || data.isDefault == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment": 'center',
                "dataField": 'priority',
                "caption":   lang.PRIORITY,
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY

            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT

            }

        ];
        return columns;
    }
}

export default AssetCriticalitycodeListController;
