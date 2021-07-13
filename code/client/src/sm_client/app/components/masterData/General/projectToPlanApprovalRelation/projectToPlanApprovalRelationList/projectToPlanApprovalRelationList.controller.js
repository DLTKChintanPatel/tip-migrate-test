// LINT_TAG 73FA62D53FB5846ADCBF0DF78A8435D50009E578DE738D532F2904099E81AF37
'use strict';

import $log from 'hlog';
import ProjectToPlanApprovalRelationController from '../projectToPlanApprovalRelation.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, initGridStateStoring, getToolBarConfig, getAllSortOptions } from '../../../../grid/grid.controller';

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

        this.projectToPlanApprovalRelationListGridContainer = this.enums.PROJECT_TO_PLAN_APPROVAL_GRID_CONTAINER;
        this.projectToPlanApprovalRelationListGridGenericName = this.enums.PROJECT_TO_PLAN_APPROVAL_GRID_GENERIC_NAME;

        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.gridListConfig = this.getListGridConfigs(this);

        $scope.$on('PROJECT_CODE_RECORD_CHANGED', function (event, arg) {
            self.updateGridRow();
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
        this.domain.projectGridResult = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.projectToPlanApprovalRelationListGridContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false ).then(() => {
            setTimeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
            }, 300);
        });
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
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
            "pageSize": 20
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
            if (self.domain.originalGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && this.objectIsEmpty(self.domain.currentSelectedRecord)) {
                        self.domain.currentSelectedRecord = self.domain.projectGridResult[0];
                    }
                    self.domain.currentRecordIndex = self.domain.projectGridResult.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex >= 0) {
                        self.updateGridRow();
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

                    self.domain.projectGridResult = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.projectGridResult = items;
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
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.projectGridResult.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.projectGridResult.indexOf(e.data);
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.projectToPlanApprovalRelationListGridContainer, self.projectToPlanApprovalRelationListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.projectToPlanApprovalRelationListGridContainer, self.projectToPlanApprovalRelationListGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    navToFormViewTab() {
        this.$state.go('app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationformview');
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = {};
        let dataGrid = getGridInstance(this.projectToPlanApprovalRelationListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.projectGridResult.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.projectGridResult.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.projectGridResult[0];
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