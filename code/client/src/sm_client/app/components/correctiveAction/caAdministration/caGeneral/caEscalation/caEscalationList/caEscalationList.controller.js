// LINT_TAG 5A5346D0572EB0536095F0B8EC0D4DF570668168184D0BCD0A251AC756C04FD
'use strict';
import $log from 'hlog';
import caEscalationController from '../caEscalation.controller';
import GridController from '../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../../grid/grid.controller';

class caEscalationListController extends caEscalationController {
    constructor(caEscalationListService, dataService, $state, caescalationdomain, $stateParams, $q, $scope, $timeout) {
        super('caEscalationList', dataService, caescalationdomain, caEscalationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = caescalationdomain;
        this.caEscalationListService = caEscalationListService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.EscalationListGridData = [];
        this.gridListContainer = 'caEscalationListContainer';
        this.caEscalationListGenericName = this.enums.CA_ESCALATION_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('CA_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("caEscalationList tip:logout");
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
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && self.domain.selectedEscalation == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selectedEscalationIndex = 0;
                self.domain.selectedEscalation = (self.domain.EscalationList && self.domain.EscalationList.length > 0) ? self.domain.EscalationList[0] : {};
            } else if (keys.length == 0) {
                e.component.selectRowsByIndexes(self.domain.EscalationList.indexOf(self.domain.selectedEscalation));
                self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(self.domain.selectedEscalation);
                self.domain.selectedEscalation = self.domain.EscalationList[self.domain.EscalationList.indexOf(self.domain.selectedEscalation)];
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedEscalation = self.domain.EscalationList[self.domain.EscalationList.indexOf(e.selectedRowsData[0])];
            /*let scrollToRow = self.domain.selectedEscalationIndex ;
            let gridInstance = getGridInstance(this.gridListContainer);
            var pageSize = gridInstance.pageSize();
            var pageIndex = Math.floor(scrollToRow / pageSize) + ((scrollToRow % pageSize) ? 0 : -1);
            if (pageIndex !== gridInstance.pageIndex()) {
                gridInstance.pageIndex(pageIndex);
            }*/
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                this.$state.go('app.caescalation.caescalationresult');
            } else {
                self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(e.data);
                self.domain.selectedEscalation = e.data;
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.caEscalationListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.caEscalationListGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }

    getListGridColumns ( lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang.CA_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'caStatus',
                "caption":   lang.STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'caFlwActionDue',
                "dataType":  'date',
                "caption":   lang.DATE_ACTION_DUE,
            },
            {
                "alignment": 'center',
                "dataField": 'caDateReq',
                "dataType":  'date',
                "caption":   lang.DATE_RESPONSE_DUE,
            },
            {
                "alignment": 'center',
                "dataField": 'caExtension',
                "dataType":  'date',
                "caption":   lang.DATE_EXTENDED,
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'date',
                "caption":   lang.DATE_NEXT_ESC_DUE,
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "caption":   lang.LAST_ESC_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'caProject',
                "caption":   lang.PROJECT,
            },
            {
                "alignment": 'center',
                "dataField": 'customerDueDate',
                "dataType":  'date',
                "caption":   lang.CUSTOMER_DUE_DATE,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
        ];
        return columns;
    }
}

export default caEscalationListController;
