// LINT_TAG D7D564CABFA772413FB30E4F4E374611293333C77D6D5005572BACA6536DC2A5
'use strict';
import $log from 'hlog';
import ncTaskPlanTemplateController from '../ncTaskPlanTemplate.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getAllSortOptions } from '../../../../../grid/grid.controller';

class ncTaskPlanTemplateListController extends ncTaskPlanTemplateController {
    constructor(ncTaskPlanTemplateListService, dataService, $state, nctaskplantemplatedomain, $stateParams, $q, $scope, $timeout) {
        super('ncTaskPlanTemplateList', dataService, nctaskplantemplatedomain, ncTaskPlanTemplateListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctaskplantemplatedomain;
        this.ncTaskPlanTemplateListService = ncTaskPlanTemplateListService;
        this.userData = this.dataService.getUser().getUserData();

        this.templateNameListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('TEMPLATE_NAME_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("ncTaskPlanTemplateList tip:logout");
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

        $scope.$on('DELETE_NEW_TEMPLATE', function (event, arg) {
            self.deleteTaskPlanUpper();
            self.DeleteTaskCodeUpperData = true;
        });

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });

        this.activate();
    }

    activate() {
        if (this.domain.originalGridData) {
            this.templateNameListGridData = this.domain.originalGridData;
        }
    }

    modelClickYes() {
        if (this.DeleteTaskCodeUpperData) {
            this.deleteTaskPlanUpperData();
        }
    }

    deleteTaskPlanUpper() {
        this.warningMessage = this.vari[0].DELETE_RECORD_WITH_RELATIONS_CONFIRM;
        angular.element('#yesNoTaskCodeWarningModal').modal('show');
        this.DeleteTaskCodeUpperData = true;
    }

    deleteTaskPlanUpperData() {
        let params = {
            "ncTaskPlanTemplateUppPk": this.domain.selectedTemplateName.ncTaskPlanTemplateUppPk,
            "templateUlsn":            this.domain.selectedTemplateName.templateUlsn
        };
        this.dataService.deleteTaskPlanUpperData(params).then(data => {
            this.removeFromGrid();
            if (this.domain.templateNameList.length > 0) {
                this.setRecord(this.domain.templateNameList[this.domain.selectedTemplateNameIndex]);
            }
            this.domain.disabledNavigationBar = false;
        });
        this.DeleteTaskCodeUpperData = false;
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedTemplateName, false);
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
            "mode": 'standard'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.gridListContainer);
            if (self.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = getAllSortOptions(dataGrid);

                let lastSelectedRow = self.domain.selectedTemplateName;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && self.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes(0);
                    self.selectedTemplateNameData = e.component.getSelectedRowsData(0)[0];
                    if (self.selectedTemplateNameData) {
                        self.domain.selectedTemplateNameIndex = 0;
                        self.setRecord(self.selectedTemplateNameData);
                    }
                } else if (lastSelectedRow) {
                    self.updateGridRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.templateNameList = self.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.templateNameList = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.selectedTemplateName);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.selectedTemplateNameIndex = 0;
                                    self.setRecord(self.domain.templateNameList[self.domain.selectedTemplateNameIndex]);
                                } else {
                                    self.domain.selectedTemplateNameIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            superOnRowScroll(e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getTemplateNameData(self.domain.selectedTemplateName, true);
                } else {
                    self.domain.selectedTemplateNameIndex = self.domain.templateNameList.indexOf(e.data);
                    self.domain.selectedTemplateName = e.data;
                    self.updateGridRow();
                }
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'templateName',
                "caption":   lang.TASK_PLAN_TEMPLATE_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'templateDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.templateDesc
            }
        ];
        return columns;
    }
}

export default ncTaskPlanTemplateListController;