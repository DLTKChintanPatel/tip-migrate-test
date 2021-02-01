// LINT_TAG ECEC31509AFA7F56851954812496F28DB9F828E60D7B946CC48205E2314038DE
'use strict';
import $log from 'hlog';
import apqEscalationController from '../apqEscalation.controller';
import GridController from '../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../../grid/grid.controller';

class apqEscalationListController extends apqEscalationController {
    constructor(apqEscalationListService, dataService, $state, apqescalationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('apqEscalationList', dataService, apqescalationdomain, apqEscalationListService, $state, $stateParams, $q, $scope, $timeout);
        this.apqEscalationListService = apqEscalationListService;
        this.messageDialogBoxService = messageDialogBoxService;

        // TODO: Move it to Enum
        this.gridListContainer = this.enums.APQ_ESCALATION_LIST_GRID_CONTAINER;
        this.apqEscalationListGenericName = this.enums.APQ_ESCALATION_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('APQ_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("apqEscalationList tip:logout");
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

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedEscalation, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.apqEscalationListService.getListGridColumns(this.vari[0]);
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
            "mode": 'standard'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e, true);

            let filter = e.component.getCombinedFilter();
            $log.info('filter', filter);
            let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && self.domain.selectedEscalation == null) {
                self.domain.selectedEscalationIndex = 0;
                self.domain.selectedEscalation = (self.domain.EscalationList && self.domain.EscalationList.length > 0) ? self.domain.EscalationList[0] : {};
            } else if (self.domain.EscalationList) {
                self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(self.domain.selectedEscalation);
                if (self.domain.selectedEscalationIndex < 0) {
                    let selectedRecord = self.domain.EscalationList.filter(x => x.apqsn === self.domain.selectedEscalation.apqsn);
                    if (selectedRecord.length > 0) {
                        self.domain.selectedEscalation = selectedRecord[0];
                        self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(self.domain.selectedEscalation);
                    }
                } else {
                    self.domain.selectedEscalation = self.domain.EscalationList[self.domain.selectedEscalationIndex];
                }
            }

            self.domain.mapSource.filter(filter ? filter : null);
            self.domain.mapSource.sort(sortOptions ? sortOptions : null);
            self.domain.EscalationList = self.domain.mapSource.store()._array;

            if (filter || sortOptions) {
                self.domain.mapSource.load().done(items => {
                    self.domain.EscalationList = items;
                    self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(self.domain.selectedEscalation);
                    if (self.domain.selectedEscalationIndex < 0) {
                        self.domain.selectedEscalationIndex = 0;
                    }
                    self.domain.selectedEscalation = self.domain.EscalationList[self.domain.selectedEscalationIndex];
                });
            }

            e.component.selectRowsByIndexes(self.domain.selectedEscalationIndex);
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
            self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedEscalation = self.domain.EscalationList[self.domain.EscalationList.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.apqescalation.apqescalationresult');
                } else {
                    self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(e.data);
                    self.domain.selectedEscalation = e.data;
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.apqEscalationListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.apqEscalationListGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }
}

export default apqEscalationListController;
