// LINT_TAG A40CE5B5975199A53E1302E90BFD4BB7BF333A3A739D0EA162BC8B5490332693
'use strict';
import $log from 'hlog';
import projectToNcrApprovalRelationController from '../projectToNcrApprovalRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

class projectToNcrApprovalRelationListController extends projectToNcrApprovalRelationController {
    constructor(projectToNcrApprovalRelationListService, dataService, $state, projecttoncrapprovalrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('projectToNcrApprovalRelationList', dataService, projecttoncrapprovalrelationdomain, projectToNcrApprovalRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = projecttoncrapprovalrelationdomain;
        this.projectToNcrApprovalRelationListService = projectToNcrApprovalRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.projectListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('PROJECT_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("projectToNcrApprovalRelationList tip:logout");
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
        if (this.domain.projectList) {
            this.projectListGridData = this.domain.projectList;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedProject, false);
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
            if (keys.length == 0 && self.domain.selectedProject == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selectedProjectIndex = 0;
                self.domain.selectedProject = (self.domain.projectList && self.domain.projectList.length > 0) ? self.domain.projectList[0] : {};
                self.getProjectData(self.domain.selectedProject, false);
            } else {
                // if (self.domain.projectList.length > 0) {
                e.component.selectRowsByIndexes(self.domain.projectList.indexOf(self.domain.selectedProject));
                self.domain.selectedProjectIndex = self.domain.projectList.indexOf(self.domain.selectedProject);
                self.domain.selectedProject = self.domain.projectList[self.domain.projectList.indexOf(self.domain.selectedProject)];
                //}
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedProjectIndex = self.domain.projectList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedProject = self.domain.projectList[self.domain.projectList.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navigateToResultRelTab();
                    // self.getProjectData(self.domain.selectedProject, true);
                } else {
                    self.domain.selectedProjectIndex = self.domain.projectList.indexOf(e.data);
                    self.domain.selectedProject = e.data;
                }
            }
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
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'priorityRating',
                "caption":   lang.PRIORITY_RATING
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

export default projectToNcrApprovalRelationListController;