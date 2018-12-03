// LINT_TAG AC8B5211A13C6137FF7DCB6EC9CB6562754EE0B38CACC852C024BDC6F158468E
'use strict';
import $log from 'hlog';
import dmVoidDocumentController from '../dmVoidDocument.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class dmVoidDocumentListController extends dmVoidDocumentController {
    constructor(dmVoidDocumentListService, dataService, $state, dmvoiddocumentdomain, $stateParams, $q, $scope, $timeout) {
        super('dmVoidDocumentList', dataService, dmvoiddocumentdomain, dmVoidDocumentListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmvoiddocumentdomain;
        this.dmVoidDocumentListService = dmVoidDocumentListService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.voidDocumentDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.VoidDocumentListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('NONCONFORM_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("dmVoidDocumentList tip:logout");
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
        if (this.domain.VoidDocumentList) {
            this.VoidDocumentListGridData = this.domain.VoidDocumentList;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedVoidDocument, false);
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
            if (keys.length == 0 && self.domain.selectedVoidDocument == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selectedVoidDocumentIndex = 0;
                self.domain.selectedVoidDocument = (self.domain.VoidDocumentList && self.domain.VoidDocumentList.length > 0) ? self.domain.VoidDocumentList[0] : {};
            } else {
               // if (self.domain.VoidDocumentList.length > 0) {
                    e.component.selectRowsByIndexes(self.domain.VoidDocumentList.indexOf(self.domain.selectedVoidDocument));
                    self.domain.selectedVoidDocumentIndex = self.domain.VoidDocumentList.indexOf(self.domain.selectedVoidDocument);
                    self.domain.selectedVoidDocument = self.domain.VoidDocumentList[self.domain.VoidDocumentList.indexOf(self.domain.selectedVoidDocument)];
                //}

            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedVoidDocumentIndex = self.domain.VoidDocumentList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedVoidDocument = self.domain.VoidDocumentList[self.domain.VoidDocumentList.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                this.$state.go('app.dmvoiddocument.dmvoiddocumentformview"');
            } else {
                self.domain.selectedVoidDocumentIndex = self.domain.VoidDocumentList.indexOf(e.data);
                self.domain.selectedVoidDocument = e.data;
            }
        };
        return gridConfig;
    }
	
	getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'ncnumber',
                "caption":      lang.DM_NUMBER,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'ncStatus',
                "caption":      lang.TITLE,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "dataType":     'date',
                "caption":      lang.DOCUMENT,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastEscLoginid',
                "caption":      lang.IDENTIFIER,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'ncProject',
                "caption":      lang.AUTHOR,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'ncProject',
                "caption":      lang.OWNER,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'ncProject',
                "caption":      lang.DM_CATEGORY_CODE,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'ncProject',
                "caption":      lang.DEPARTMENT_NUMBER,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'ncProject',
                "caption":      lang.BUSINESS_UNIT,
                "cssClass":     'readonly'
            },
            
        ];
        return columns;
    }

}

export default dmVoidDocumentListController;