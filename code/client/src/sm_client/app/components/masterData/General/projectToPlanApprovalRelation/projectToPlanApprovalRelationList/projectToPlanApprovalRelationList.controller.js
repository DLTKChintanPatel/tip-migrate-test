// LINT_TAG 68BB556DAD9EC738DE3D6377DC4141BF8C1A003B4E292EE2A3168283FA2D872D
'use strict';

import ProjectToPlanApprovalRelationController from '../projectToPlanApprovalRelation.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, initGridStateStoring, getToolBarConfig } from '../../../../grid/grid.controller';

class ProjectToPlanApprovalRelationListController extends ProjectToPlanApprovalRelationController {
    constructor(projectToPlanApprovalRelationListService, projectToPlanApprovalRelationService, dataService, $state, projectToPlanApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('projectToPlanApprovalRelationList', projectToPlanApprovalRelationService, dataService, $state, projectToPlanApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = projectToPlanApprovalRelationDomain;
        this.service = projectToPlanApprovalRelationListService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        let self = this;

        this.projectToPlanApprovalRelationListGridData = [];
        this.projectToPlanApprovalRelationListGridContainer = this.enums.PROJECT_TO_PLAN_APPROVAL_GRID_CONTAINER;
        this.projectToPlanApprovalRelationListGridGenericName = this.enums.PROJECT_TO_PLAN_APPROVAL_GRID_GENERIC_NAME;

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on('PROJECT_CODE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('PROJECT_CODE_RECORD_DELETED', function (event, arg) {
            self.loadData();
        });

        this.loadData();
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.projectToPlanApprovalRelationListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedProjectCodeRecord);
    }

    loadData() {
        this.projectToPlanApprovalRelationListGridConfig = this.getProjectCodetListGridConfig(this);
    }

    getProjectCodetListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        // gridConfig.height = 200;
        gridConfig.wordWrapEnabled = true;

        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            this.domain.originalProjectCodeGridData = e.component.getVisibleRows().map(row => row.data);
            if (self.domain.originalProjectCodeGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.domain.currentSelectedProjectCodeRecord;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentSelectedProjectCodeRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(this.domain.currentSelectedProjectCodeRecord, false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.domain.currentSelectedProjectCodeRecord = e.component.getSelectedRowsData()[0];
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationformview');
                } else {
                    this.domain.currentSelectedProjectCodeRecord = e.data;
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
                "caption":   lang.PROJECT,
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT,
            },
            {
                "alignment": 'center',
                "dataField": 'priorityRating',
                "caption":   lang.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang.DATE_REVISED,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];
        return columns;
    }
}

export default ProjectToPlanApprovalRelationListController;