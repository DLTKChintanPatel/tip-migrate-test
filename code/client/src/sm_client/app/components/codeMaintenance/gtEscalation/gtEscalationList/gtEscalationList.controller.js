// LINT_TAG 96920CA9F7ECF8F35094B5E0927029140E0A950499A3ECDBFDD0737F0E45F8B9
'use strict';
import $log from 'hlog';
import gtEscalationController from '../gtEscalation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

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
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('NONCONFORM_CHANGED', function (event, arg) {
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
        /*new grid for testing

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (gridDoubleClick(e)) {
                self.navToFormViewTab(); 
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }
*/
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedEscalation = self.domain.EscalationList[self.domain.EscalationList.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                this.$state.go('app.gtescalation.gtescalationform');
            } else {
                self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(e.data);
                self.domain.selectedEscalation = e.data;
            }
        };
        return gridConfig;
    }
	
	getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'toolNum',
                "caption":      lang.TOOL_NUMBER,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "caption":      lang.DATE_NEXT_CALIBRATION_EXCALATION_DUE,
                "cssClass":     'readonly',
                "dataType" : 'date'
            },
            {
                "alignment":    'center',
                "dataField":    'escCalibLoginid',
                "caption":      lang.LAST_DATE_NEXT_CALIBRATION_EXCALATION_ID,
                "cssClass":     'readonly',
                "dataType" : 'date'
            },
            {
                "alignment":    'center',
                "dataField":    'escTransDate',
                "caption":      lang.DATE_NEXT_TRANSACTION_EXCALATION_DUE,
                "cssClass":     'readonly',
                "dataType" : 'date'
            },
            {
                "alignment":    'center',
                "dataField":    'escTransLoginid',
                "caption":      lang.LAST_NEXT_TRANSACTION_EXCALATION_ID,
                "cssClass":     'readonly'
            },
            // {
            //     "alignment":    'center',
            //     "dataField":    'ncProject',
            //     "caption":      lang.BUSINESS_UNIT,
            //     "cssClass":     'readonly'
            // },
        ];
        return columns;
    }

}

export default gtEscalationListController;