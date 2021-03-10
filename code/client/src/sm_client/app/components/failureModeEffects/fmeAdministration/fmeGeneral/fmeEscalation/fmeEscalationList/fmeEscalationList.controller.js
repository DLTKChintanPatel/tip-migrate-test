// LINT_TAG AE49A876F333E8B9C72822AA0703660F4F00B3849CF3C8A34E9E65EAAE175D18
'use strict';
import $log from 'hlog';
import fmeEscalationController from '../fmeEscalation.controller';
import GridController from '../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../../grid/grid.controller';

class fmeEscalationListController extends fmeEscalationController {
    constructor(fmeEscalationListService, dataService, $state, fmeescalationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('fmeEscalationList', dataService, fmeescalationdomain, fmeEscalationListService, $state, $stateParams, $q, $scope, $timeout);
        this.fmeEscalationListService = fmeEscalationListService;
        this.messageDialogBoxService = messageDialogBoxService;

        // TODO: Move it to Enum
        this.gridListContainer = this.enums.FME_ESCALATION_LIST_GRID_CONTAINER;
        this.fmeEscalationListGenericName = this.enums.FME_ESCALATION_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('FME_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("fmeEscalationList tip:logout");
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
        gridConfig.columns = this.fmeEscalationListService.getListGridColumns(this.vari[0]);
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
                    let selectedRecord = self.domain.EscalationList.filter(x => x.fmesn === self.domain.selectedEscalation.fmesn);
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
                    this.$state.go('app.fmeescalation.fmeescalationresult');
                } else {
                    self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(e.data);
                    self.domain.selectedEscalation = e.data;
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.fmeEscalationListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.fmeEscalationListGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }
}

export default fmeEscalationListController;
