// LINT_TAG B7603BD13BA8B17AD3D0FB4D1DC0CE0FCD84043909E5F0A414D70830D3285FF9
'use strict';
import $log from 'hlog';
import ncEscalationController from '../ncEscalation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getAllSortOptions } from '../../../../../grid/grid.controller';

class ncEscalationListController extends ncEscalationController {
    constructor(ncEscalationListService, dataService, $state, ncescalationdomain, $stateParams, $q, $scope, $timeout) {
        super('ncEscalationList', dataService, ncescalationdomain, ncEscalationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncescalationdomain;
        this.ncEscalationListService = ncEscalationListService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.EscalationListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('NONCONFORM_CHANGED', function (event, arg) {
            self.updateGridRow();
            self.activate();
        });

        $scope.$on('tip:logout', () => {
            $log.info("ncEscalationList tip:logout");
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
            this.EscalationListGridData = this.domain.originalGridData;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedEscalation, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.gridListContainer);
            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions =  getAllSortOptions(dataGrid);

                let lastSelectedRow = self.domain.selectedEscalation;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0  && self.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes(0);
                    self.escalationRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.escalationRowData) {
                        self.domain.selectedEscalationIndex = 0;
                        this.domain.selectedEscalation = self.escalationRowData;
                    }
                } else if (lastSelectedRow) {
                    self.updateGridRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.EscalationList = self.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.EscalationList = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.selectedEscalation);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.selectedEscalationIndex = 0;
                                    self.setRecord(self.domain.EscalationList[self.domain.selectedEscalationIndex]);
                                } else {
                                    self.domain.selectedEscalationIndex = newCurrentRecordIndex;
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
                    this.$state.go('app.ncescalation.ncescalationresult');
                } else {
                    self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(e.data);
                    self.domain.selectedEscalation = e.data;
                    self.updateGridRow();
                }
            }
        };
        return gridConfig;
    }

    getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NCNUMBER,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption":   lang.STATUS,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'date',
                "caption":   lang.DATE_NEXT_ESC_DUE,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "caption":   lang.LAST_ESC_ID,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'ncProject',
                "caption":   lang.PROJECT,
                "cssClass":  'readonly'
            },
        ];
        return columns;
    }
}

export default ncEscalationListController;