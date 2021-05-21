// LINT_TAG 618702C3F7C973A215A9F0701B287386EF2ABB95BB9A8D18612F1D1867815535
'use strict';
import $log from 'hlog';
import procedureToCommonRelationController from '../procedureToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class procedureToCommonRelationListController extends procedureToCommonRelationController {
    constructor(procedureToCommonRelationListService, dataService, $state, proceduretocommonrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('procedureToCommonRelationList', dataService, proceduretocommonrelationdomain, procedureToCommonRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = proceduretocommonrelationdomain;
        this.procedureToCommonRelationListService = procedureToCommonRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('PROGRAM_CODE_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("procedureToCommonRelationList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.activate();
    }

    activate() {
        this.firstLoad = true;
        if (!this.domain.programCodeList) {
            this.domain.programCodeList = [];
        }
        this.createMapSource();
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedProgram, false);
        this.scrollToSelectedListRow(dataGrid, this.domain.selectedProgramIndex);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e, true);
            $log.info('onContentReady', e);
            if (self.domain.programCodeList.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (self.domain.gridSettings) {
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedProgram == null) {
                        self.domain.selectedProgram = self.domain.programCodeListGridData[0];
                    }
                    self.domain.selectedProgramIndex = self.domain.programCodeListGridData.indexOf(self.domain.selectedProgram);
                    if (self.domain.selectedProgramIndex >= 0) {
                        self.updateGridRow();
                        self.getProgramData(self.domain.selectedProgram, false);
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.programCodeListGridData = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.programCodeListGridData = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length > 0) {
                self.domain.selectedProgram = e.selectedRowsData[0];
                self.domain.selectedProgramIndex = self.domain.programCodeListGridData.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
            if (!self.domain.gridSettings) {
                self.domain.gridSettings = {};
            }
            self.domain.gridSettings.selectedRowKeys = e.selectedRowsData;
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getProgramData(self.domain.selectedProgram, true);
                } else {
                    self.domain.selectedProgramIndex = self.domain.programCodeListGridData.indexOf(e.data);
                    self.domain.selectedProgram = e.data;
                }
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.PROCEDURE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'commDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCalibration',
                "caption":   lang.APPLIES_TO_CALIBRATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToPm',
                "caption":   lang.APPLIES_TO_PREVENTIVE_MAINTENANCE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    clearGridSelection() {
        this.domain.selectedProgramIndex = -1;
        this.domain.selectedProgram = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.selectedProgramIndex = this.domain.programCodeListGridData.indexOf(this.domain.selectedProgram);
        if (this.domain.selectedProgramIndex == -1) {
            if (this.domain.programCodeListGridData.length > 0) {
                this.domain.selectedProgramIndex = 0;
                this.domain.selectedProgram = this.domain.programCodeListGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
        this.getProgramData(this.domain.selectedProgram, false);
    }
}
export default procedureToCommonRelationListController;