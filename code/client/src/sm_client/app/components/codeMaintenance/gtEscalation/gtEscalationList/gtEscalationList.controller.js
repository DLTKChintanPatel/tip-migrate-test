// LINT_TAG B780278AD1F4210515131BA0E36E828B41FD2D6E86B287DCBB78B65D145C1220
'use strict';
import $log from 'hlog';
import gtEscalationController from '../gtEscalation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig,
    initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';

class gtEscalationListController extends gtEscalationController {
    constructor(gtEscalationListService, dataService, $state, gtescalationdomain, $stateParams, $q, $scope, $timeout) {
        super('gtEscalationList', dataService, gtescalationdomain, gtEscalationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = gtescalationdomain;
        this.gtEscalationListService = gtEscalationListService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.gridListContainer = 'gridListContainer';
        this.gtEscalationListGenericName = 'gtEscalationListGenericName';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('GT_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("gtEscalationList tip:logout");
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
        if (!this.domain.escalationList) {
            this.domain.escalationList = [];
        }
        this.createMapSource();
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedEscalation, false);
        this.scrollToSelectedListRow(dataGrid, this.domain.selectedEscalationIndex);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'row',
            'allowUpdating': false,
            'allowDeleting': false,
            'allowAdding':   false,
        };
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results',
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
            if (self.domain.escalationList.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (self.domain.gridSettings) {
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedEscalation == null) {
                        self.domain.selectedEscalation = self.domain.escalationListGridData[0];
                    }
                    self.domain.selectedEscalationIndex = self.domain.escalationListGridData.indexOf(self.domain.selectedEscalation);
                    if (self.domain.selectedEscalationIndex >= 0) {
                        self.updateGridRow();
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

                    self.domain.escalationListGridData = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.escalationListGridData = items;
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
                self.domain.selectedEscalation = e.selectedRowsData[0];
                self.domain.selectedEscalationIndex = self.domain.escalationListGridData.indexOf(e.selectedRowsData[0]);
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
                    this.$state.go('app.gtescalation.gtescalationresult');
                } else {
                    self.domain.selectedEscalationIndex = self.domain.escalationListGridData.indexOf(e.data);
                    self.domain.selectedEscalation = e.data;
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gtEscalationListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gtEscalationListGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }

    getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.ASSET_NUMBER,

            },
            {
                "alignment": 'center',
                "dataField": 'escCalibDate',
                "caption":   lang.DATE_NEXT_CALIBRATION_ESCALATION_DUE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'escCalibLoginid',
                "caption":   lang.LAST_CALIBRATION_ESCALATION_ID,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'escTransDate',
                "caption":   lang.DATE_NEXT_TRANSACTION_ESCALATION_DUE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'escTransLoginid',
                "caption":   lang.LAST_TRANSACTION_ESCALATION_ID,
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
        ];
        return columns;
    }

    clearGridSelection() {
        this.domain.selectedEscalationIndex = -1;
        this.domain.selectedEscalation = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.selectedEscalationIndex = this.domain.escalationListGridData.indexOf(this.domain.selectedEscalation);
        if (this.domain.selectedEscalationIndex == -1) {
            if (this.domain.escalationListGridData.length > 0) {
                this.domain.selectedEscalationIndex = 0;
                this.domain.selectedEscalation = this.domain.escalationListGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }
}

export default gtEscalationListController;