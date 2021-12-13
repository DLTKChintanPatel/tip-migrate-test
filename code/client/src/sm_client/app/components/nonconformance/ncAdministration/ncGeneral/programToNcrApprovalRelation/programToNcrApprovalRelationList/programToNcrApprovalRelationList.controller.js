// LINT_TAG 48B97846E1C5CFCFBFF82D680F4EA04954E4F7B25A174A30C4BAD6ECFEDA31D4
'use strict';
import $log from 'hlog';
import programToNcrApprovalRelationController from '../programToNcrApprovalRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getAllSortOptions } from '../../../../../grid/grid.controller';

class programToNcrApprovalRelationListController extends programToNcrApprovalRelationController {
    constructor(programToNcrApprovalRelationListService, dataService, $state, programtoncrapprovalrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('programToNcrApprovalRelationList', dataService, programtoncrapprovalrelationdomain, programToNcrApprovalRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = programtoncrapprovalrelationdomain;
        this.programToNcrApprovalRelationListService = programToNcrApprovalRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.programCodeListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('PROGRAM_CODE_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("programToNcrApprovalRelationList tip:logout");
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

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });

        this.activate();
    }

    activate() {
        if (this.domain.originalGridData) {
            this.programCodeListGridData = this.domain.originalGridData;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedProgram, false);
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

                let lastSelectedRow = self.domain.selectedProgram;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && self.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes(0);
                    self.selectedProgramData = e.component.getSelectedRowsData(0)[0];
                    if (self.selectedProgramData) {
                        self.domain.selectedProgramIndex = 0;
                        self.setRecord(self.selectedProgramData);
                    }
                } else if (lastSelectedRow) {
                    self.updateGridRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.programCodeList = self.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.programCodeList = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.selectedProgram);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.selectedProgramIndex = 0;
                                    self.setRecord(self.domain.programCodeList[self.domain.selectedProgramIndex]);
                                } else {
                                    self.domain.selectedProgramIndex = newCurrentRecordIndex;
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
                    self.navigateToResultRelTab();
                    // self.getProgramData(self.domain.selectedProgram, true);
                } else {
                    self.domain.selectedProgramIndex = self.domain.programCodeList.indexOf(e.data);
                    self.domain.selectedProgram = e.data;
                    self.updateGridRow();
                    self.domain.programCodeNcrApprovalData = null;
                }
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'programDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataType":           "boolean",
                "dataField":          'useProgramMrbAppr',
                "caption":            lang.NCR_REL_APPROVING_PROGRAM,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useProgramMrbAppr == 'T' || data.useProgramMrbAppr == true) ? true : false;
                    return cellvalue;
                },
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

export default programToNcrApprovalRelationListController;