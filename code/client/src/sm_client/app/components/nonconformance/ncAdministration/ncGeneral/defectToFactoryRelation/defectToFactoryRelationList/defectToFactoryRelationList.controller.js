// LINT_TAG AFF926C1704262714F6DA2688E8A06646D58ABCAFF6B6C0BFED15BF06DF9C527
'use strict';
import $log from 'hlog';
import defectToFactoryRelationController from '../defectToFactoryRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getToolBarConfig, initGridStateStoring, getAllSortOptions } from '../../../../../grid/grid.controller';

class defectToFactoryRelationListController extends defectToFactoryRelationController {
    constructor(defectToFactoryRelationListService, dataService, $state, defecttofactoryrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('defectToFactoryRelationList', dataService, defecttofactoryrelationdomain, defectToFactoryRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = defecttofactoryrelationdomain;
        this.defectToFactoryRelationListService = defectToFactoryRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.defectListGridData = [];
        this.gridListContainer = this.enums.DEFECT_TO_FACTORY_REL_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.DEFECT_TO_FACTORY_REL_LIST_GRID_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('DEFECT_CODE_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("defectToFactoryRelationList tip:logout");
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
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.domain.mapSourceGridData = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.selectedDefect, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.selectedDefectIndex);
        });
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "pageSize": 8
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            if (self.domain.originalGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    self.domain.gridSettings.selectedRowKeys = [];
                    e.component.state(self.domain.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedDefect == null) {
                        self.domain.selectedDefect = self.domain.mapSourceGridData[0];
                    }
                    self.domain.selectedDefectIndex = self.domain.mapSourceGridData.indexOf(self.domain.selectedDefect);
                    if (self.domain.selectedDefectIndex >= 0) {
                        self.updateGridRow();
                        self.getDefectData(self.domain.selectedDefect, false);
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
                    self.domain.mapSourceGridData = self.domain.mapSource.store()._array.slice();
                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.mapSourceGridData = items;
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
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.selectedDefect = e.selectedRowsData[0];
                self.domain.selectedDefectIndex = self.domain.mapSourceGridData.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getDefectData(self.domain.selectedDefect, true);
                } else {
                    self.domain.selectedDefect = e.data;
                    self.domain.selectedDefectIndex = self.domain.mapSourceGridData.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    clearGridSelection() {
        this.domain.selectedDefectIndex = -1;
        this.domain.selectedDefect = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.selectedDefectIndex = this.domain.mapSourceGridData.indexOf(this.domain.selectedDefect);
        if (this.domain.selectedDefectIndex == -1) {
            if (this.domain.mapSourceGridData.length > 0) {
                this.domain.selectedDefectIndex = 0;
                this.domain.selectedDefect = this.domain.mapSourceGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }
    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   lang.DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'defLongDesc',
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
}

export default defectToFactoryRelationListController;