// LINT_TAG AC8B5211A13C6137FF7DCB6EC9CB6562754EE0B38CACC852C024BDC6F158468E
'use strict';
import $log from 'hlog';
import caEscalationController from '../caEscalation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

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
        this.gridListContainer = 'gridListContainer';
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
            if (gridDoubleClick(e)) {
                this.$state.go('app.caescalation.caescalationresult');
            } else {
                self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(e.data);
                self.domain.selectedEscalation = e.data;
            }
        };
        return gridConfig;
    }
	
	getListGridColumns ( lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'canumber',
                "caption":      lang.NCNUMBER,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'caStatus',
                "caption":      lang.STATUS,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'caFlwActionDue',
                "dataType":     'date',
                "caption":      lang.DATE_ACTION_DUE,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateResponseReceived',
                "dataType":     'date',
                "caption":      lang.DATE_RESPONSE_DUE,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'caExtension',
                "dataType":     'date',
                "caption":      lang.DATE_EXTENDED,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "dataType":     'date',
                "caption":      lang.DATE_NEXT_ESC_DUE,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastEscLoginid',
                "caption":      lang.LAST_ESC_ID,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'caProject',
                "caption":      lang.PROJECT,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'customerDueDate',
                "dataType":     'date',
                "caption":      lang.CUSTOMER_DUE_DATE,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

}

export default caEscalationListController;