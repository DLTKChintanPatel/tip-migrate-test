// LINT_TAG B1692BFA63607A36CD76BC9750B8A2AF3F03B5CDFFC694433ABCBA33E53F2D40
'use strict';

import $log from 'hlog';
import CmTypeController from '../cmType.controller';
import GridController from './../../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick, getAllSortOptions } from './../../../../../grid/grid.controller';

class CmTypeListController extends CmTypeController {
    constructor(cmTypeListService, dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmTypeList", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);

        this.cmTypeListService = cmTypeListService;

        this.cmTypeListGridContainer = this.enums.CM_TYPE_LIST_GRID_CONTAINER;
        this.cmTypeListGenericName = this.enums.CM_TYPE_LIST_GRID_GENERIC_NAME;
        this.cmTypeListCurrentGridConfig = this.getCmTypeListCurrentGridConfig(this);

        let self = this;
        this.firstLoad = true;

        this.loadData();

        this.scope.$on('CM_TYPE_RECORD_CHANGED', (event, arg) => {
            self.changeSelectedRow();
        });

        this.scope.$on('CM_SHOW_HISTORY_CHANGED', (event, arg) => {
            self.clearSortAndFilter();
            self.initGridResources();
        });

        this.scope.$on('CM_TYPE_RECORD_DELETED', function () {
            self.initGridResources();
            self.changeSelectedRow();
        });
    }

    initGridResources() {
        this.firstLoad = true;
        this.sortOptions = null;
        this.filter = null;
        this.domain.createMapSource();
    }

    loadData() {
        if (this.domain.cmTypeGridData.length == 0 && !this.domain.showHistory) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.cmTypeListService.getCmTypeList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.cmTypeList) {
                        let dateModifiedData = data.cmTypeList.map(row => {
                            this.prepareDataForUI(row);
                            return row;
                        });
                        this.domain.cmTypeGridData = angular.copy(dateModifiedData);
                    } else {
                        this.domain.cmTypeGridData = [];
                    }
                    this.clearGridSelection();
                    this.clearSortAndFilter();
                    this.initGridResources();
                }
            });
        } else {
            this.initGridResources();
        }
    }

    getCmTypeListCurrentGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.cmTypeListService.getCmTypeListCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);

            if (self.domain.cmTypeGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.currentSelectedRecord == null) {
                        self.domain.currentSelectedRecord = self.domain.cmTypeGridResults[0];
                    }
                    self.domain.currentRecordIndex = self.domain.cmTypeGridResults.findIndex(row => {
                        return (
                            row.type == self.domain.currentSelectedRecord.type &&
                            row.typeRev == self.domain.currentSelectedRecord.typeRev &&
                            row.businessUnit == self.domain.currentSelectedRecord.businessUnit
                        );
                    });
                    if (self.domain.currentRecordIndex >= 0) {
                        self.setRecord(self.domain.currentSelectedRecord);
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.cmTypeGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }

            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToActivationTab();
                } else {
                    self.domain.currentRecordIndex = self.domain.cmTypeGridResults.findIndex(row => {
                        return row.type == e.data.type && row.typeRev == e.data.typeRev && row.businessUnit == e.data.businessUnit;
                    });
                    self.setRecord(e.data);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.cmTypeListGridContainer, self.cmTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.cmTypeListGridContainer, self.cmTypeListGenericName, self.cmTypeListCurrentGridConfig, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.cmTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false).then(() => {
            this.timeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
            }, 300);
        });
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.cmTypeListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    clearSortAndFilter() {
        let dataGrid = getGridInstance(this.cmTypeListGridContainer);
        if (dataGrid) {
            dataGrid.clearSorting();
            dataGrid.clearFilter();
            this.flashSelectedGridConfig(this.cmTypeListGridContainer, this);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.cmTypeGridResults.findIndex(row => {
            return (
                row.type == this.domain.currentSelectedRecord.type &&
                row.typeRev == this.domain.currentSelectedRecord.typeRev &&
                row.businessUnit == this.domain.currentSelectedRecord.businessUnit
            );
        });
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.cmTypeGridResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.cmTypeGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.setRecord(this.domain.currentSelectedRecord);
    }
}

export default CmTypeListController;