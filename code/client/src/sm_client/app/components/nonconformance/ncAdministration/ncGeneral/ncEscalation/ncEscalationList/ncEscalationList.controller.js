// LINT_TAG 8D8EE542AD3A06DC13B7B632D8ABBB8C130B9926497A9E5371D54707B4966E74
'use strict';
import $log from 'hlog';
import ncEscalationController from '../ncEscalation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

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

        this.activate();
    }

    activate() {
        if (this.domain.EscalationList) {
            this.EscalationListGridData = this.domain.EscalationList;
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
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && self.domain.selectedEscalation == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selectedEscalationIndex = 0;
                self.domain.selectedEscalation = (self.domain.EscalationList && self.domain.EscalationList.length > 0) ? self.domain.EscalationList[0] : {};
            } else {
                // if (self.domain.EscalationList.length > 0) {
                e.component.selectRowsByIndexes(self.domain.EscalationList.indexOf(self.domain.selectedEscalation));
                self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(self.domain.selectedEscalation);
                self.domain.selectedEscalation = self.domain.EscalationList[self.domain.EscalationList.indexOf(self.domain.selectedEscalation)];
                //}
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedEscalation = self.domain.EscalationList[self.domain.EscalationList.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.ncescalation.ncescalationresult');
                } else {
                    self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(e.data);
                    self.domain.selectedEscalation = e.data;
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