// LINT_TAG 1615244C1075A75834165EAAB39A496F6C9A52767EAF669A5088C2624DB59A49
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
        this.isFilteredOrSorted = true;

        let self = this;
        $scope.$on('FME_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("fmeEscalationList tip:logout");
            self.removeOrAddListeners(false);
            let doLogout = self.cleanup("tip:logout");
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
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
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

            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.domain.currentSelectedRecord) {
                e.component.selectRowsByIndexes(0);
                self.domain.currentRecordIndex = 0;
                self.domain.currentSelectedRecord = e.component.getSelectedRowKeys()[0];
            } else if (self.domain.currentSelectedRecord) {
                e.component.selectRows([ self.domain.currentSelectedRecord ], false);
            }

            self.domain.mapSource.filter(filter ? filter : null);
            self.domain.mapSource.sort(sortOptions ? sortOptions : null);
            self.domain.currentGridResults = self.domain.mapSource.store()._array.slice();

            if (filter || sortOptions || self.isFilteredOrSorted) {
                self.isFilteredOrSorted = filter || sortOptions;
                self.domain.mapSource.load().done(items => {
                    self.domain.currentGridResults = items;
                    let oldCurrentRecordIndex = self.domain.currentRecordIndex;
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex < 0) {
                        self.domain.currentRecordIndex = 0;
                    }
                    self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentRecordIndex];
                    if (self.domain.currentRecordIndex != oldCurrentRecordIndex) {
                        self.changeSelectedRecord();
                    }
                });
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.fmeescalation.fmeescalationresult');
                } else {
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                    self.domain.currentSelectedRecord = e.data;
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.fmeEscalationListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.fmeEscalationListGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows([ this.domain.currentSelectedRecord ]);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
    }

    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }
}

export default fmeEscalationListController;
