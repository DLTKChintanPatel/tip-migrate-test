// LINT_TAG 24C8C2C9D13664F5025E1B62959D9A1AEC4A60E42E76ECA72774A8D09D81FBF7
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
        this.EscalationListGridData = [];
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
            "mode": 'row',
            'allowUpdating': false,
            'allowDeleting': false,
            'allowAdding':   false,
        };
        gridConfig.bindingOptions = {
            'dataSource':   'vm.results',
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
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && self.domain.selectedEscalation == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selectedEscalationIndex = 0;
                self.domain.selectedEscalation = (self.domain.EscalationList && self.domain.EscalationList.length > 0) ? self.domain.EscalationList[0] : {};
            } else {
                e.component.selectRowsByIndexes(self.domain.EscalationList.indexOf(self.domain.selectedEscalation));
                self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(self.domain.selectedEscalation);
                self.domain.selectedEscalation = self.domain.EscalationList[self.domain.EscalationList.indexOf(self.domain.selectedEscalation)];
            }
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
                    this.$state.go('app.gtescalation.gtescalationresult');
                } else {
                    self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(e.data);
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
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
            },
        ];
        return columns;
    }
}

export default gtEscalationListController;