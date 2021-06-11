// LINT_TAG 89462A5FD4E63B34EC1F4EA3131E072514E40D2104623E50192B9D13A6D784E7
'use strict';
import $log from 'hlog';
import projectToProgramRelationController from '../projectToProgramRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getAllSortOptions, initGridStateStoring, getToolBarConfig } from '../../../../../grid/grid.controller';

class projectToProgramRelationListController extends projectToProgramRelationController {
    constructor(projectToProgramRelationListService, dataService, $state, projecttoprogramrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('projectToProgramRelationList', dataService, projecttoprogramrelationdomain, projectToProgramRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = projecttoprogramrelationdomain;
        this.projectToProgramRelationListService = projectToProgramRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.projectListGridData = [];
        this.gridListContainer = this.enums.PROJECT_TO_PROGRAM_LIST_GRID_CONTAINER;
        this.projectListGenericName = this.enums.PROJECT_TO_PROGRAM_LIST_GRID_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('PROJECT_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("projectToProgramRelationList tip:logout");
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
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.projectList.slice(),
            "paginate": false
        });
        this.domain.projectListGridData = this.domain.mapSource.store()._array.slice();
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedProject, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.selectedProjectIndex);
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
            "enabled":  false,
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            if (self.domain.projectList.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    self.domain.gridSettings.selectedRowKeys = [];
                    e.component.state(self.domain.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedProject == null) {
                        self.domain.selectedProject = self.domain.projectListGridData[0];
                    }
                    self.domain.selectedProjectIndex = self.domain.projectListGridData.indexOf(self.domain.selectedProject);
                    if (self.domain.selectedProjectIndex >= 0) {
                        self.updateGridRow();
                        self.getProjectData(self.domain.selectedProject);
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

                    self.domain.projectListGridData = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.projectListGridData = items;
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
                self.domain.selectedProject = e.selectedRowsData[0];
                self.domain.selectedProjectIndex = self.domain.projectListGridData.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getProjectData(self.domain.selectedProject, true);
                } else {
                    self.domain.selectedProjectIndex = self.domain.projectListGridData.indexOf(e.data);
                    self.domain.selectedProject = e.data;
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.projectListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.projectListGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'projectDesc',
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

    clearGridSelection() {
        this.domain.selectedProjectIndex = -1;
        this.domain.selectedProject = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.selectedProjectIndex = this.domain.projectListGridData.indexOf(this.domain.selectedProject);
        if (this.domain.selectedProjectIndex == -1) {
            if (this.domain.projectListGridData.length > 0) {
                this.domain.selectedProjectIndex = 0;
                this.domain.selectedProject = this.domain.projectListGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }
}

export default projectToProgramRelationListController;