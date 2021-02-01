// LINT_TAG EABB7B92966D15D312EAA00532C7D4E7596D62C0CE118B17E369EE5B03A0DBBD
'use strict';
import $log from 'hlog';
import TitleOccupationController from '../titleOccupation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class TitleOccupationListController extends TitleOccupationController {
    constructor(titleOccupationListService, dataService, $state, titleOccupationDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('titleoccupationlist', dataService, titleOccupationDomain, titleOccupationListService, $state, $stateParams, $q, $scope, messageDialogBoxService);
        super.activate();
        this.titleOccupationListService = titleOccupationListService;
        this.dataService = dataService;
        this.domain = titleOccupationDomain;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.reactivateDisable = true;
        this.domain.newRecord = false;
        this.titleOccupationListGridContainer = this.enums.TITLE_OCCUPATION_LIST_GRID_CONTAINER;
        this.titleOccupationListGridCanEdit = false;
        this.titleOccupationListGenericName = this.enums.TITLE_OCCUPATION_LIST_GENERIC_NAME;
        this.loadData();
        this.domain.isCreatingNewTitleOccupation = false;
        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "titleOccupationList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.specificInstrucionListGridConfig = self.listGetGridConfig(self);
        } );

        $scope.$on('SAVE_DATA', function (event, arg) {
            self.saveData();
        });

        $scope.$on('TITLE_OCCUPATION_RECORD_CHANGED', function(event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('DELETE_TITLE_OCCUPATION', function (event, args) {
            self.deleteTitleOccupation();
        });

        $scope.$on('CANCEL_CHANGES', function (event, args) {
            self.cancelChanges();
        });

        $scope.$on('CREATE_TITLE_OCCUPATION', function (event, args) {
            self.createNewTitleOccupation();
        });

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.titleOccupationGridData.slice(),
            "paginate": false
        });
    }

    loadData() {
        if (this.domain.titleOccupationGridData && this.domain.titleOccupationGridData.length) {
            this.titleOccupationGridData = angular.copy(this.domain.titleOccupationGridData);
            if (this.titleOccupationGridData[0].rstatus === 'I') {
                this.domain.saveDataDisable = true;
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
                this.domain.reactivateDisable = false;
            }
        } else {
            this.titleOccupationGridData = [];
        }
        this.specificInstrucionListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.titleOccupationListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.titleOccupationListGridContainer);

            if (this.domain.titleOccupationGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedTitleOccupationRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {})) ) {
                    e.component.selectRowsByIndexes(0);
                    self.titleOccupationRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.titleOccupationRowData) {
                        this.domain.currentSelectedTitleOccupationRecord = self.titleOccupationRowData;
                        this.domain.originalTitleOccupationRecord = this.domain.currentSelectedTitleOccupationRecord;
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentTitleOccupationGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentTitleOccupationGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedTitleOccupationRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(( self.domain.currentTitleOccupationGridResults[self.domain.currentRecordIndex]));
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };

        gridConfig['onRowClick'] = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go("app.codemaintenance.titleoccupation.titleoccupationdetails");
                } else {
                    this.domain.currentSelectedTitleOccupationRecord = e.data;
                    this.domain.currentRecordIndex = this.titleOccupationGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.titleOccupationListGridContainer, self.titleOccupationListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.titleOccupationListGridContainer, self.titleOccupationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.titleOccupationListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedTitleOccupationRecord, false);
    }

    createNewTitleOccupation() {
        this.domain.isCreatingNewTitleOccupation = true;
        this.domain.isDataModified = true;
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.navigationDisabled = true;
        this.domain.newRecord = true;
        this.domain.currentSelectedTitleOccupationRecord = Object.assign(angular.copy(this.domain.currentSelectedTitleOccupationRecord), {
            "personnelTitle":     '',
            "personnelTitleDesc": '',
            "acPersonnelTitlePk": 0,
            "businessUnit":       this.userData.businessUnit,
            "rstatus":            'A'
        });
        this.$state.go("app.codemaintenance.titleoccupation.titleoccupationdetails");
    }

    deleteTitleOccupation() {
        const currentRecord = this.domain.currentSelectedTitleOccupationRecord;
        const currentRecordIndex = this.titleOccupationGridData.indexOf(currentRecord);

        this.titleOccupationGridData.splice(currentRecordIndex, 1);

        if (this.titleOccupationGridData.length) {
            this.domain.currentSelectedTitleOccupationRecord = this.titleOccupationGridData[0];
            this.changeSelectedRow();
        }

        // this.domain.isDataModified = true;
        // this.domain.saveDataDisable = false;
        this.saveData(currentRecord, "I");
    }

    saveData(record, rStatus) {
        let params = {
            "acPersonnelTitlePk": record.acPersonnelTitlePk,
            "personnelTitle":     record.personnelTitle,
            "personnelTitleDesc": record.personnelTitleDesc,
            "rStatus":            rStatus,
            "reactivate":         rStatus == "A"
        };
        this.dataService.saveOrUpdateTitleOccupationData(params).then(data => {
            if (data.data.message) {
                let warningMessage = data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.isDataModified = false;
                this.domain.saveDataDisable = true;

                if (this.domain.titleOccupationGridData.length) {
                    this.domain.currentSelectedTitleOccupationRecord = {};
                    this.domain.titleOccupationGridData.splice(this.domain.currentRecordIndex, 1);
                    this.$state.go('app.codemaintenance.titleoccupation.titleoccupationlist', {}, { "reload": 'app.codemaintenance.titleoccupation.titleoccupationlist' });
                }
            }
        });
    }

    cancelChanges() {
        if (this.domain.titleOccupationGridData) {
            this.titleOccupationGridData = angular.copy(this.domain.titleOccupationGridData);
        } else {
            this.titleOccupationGridData = [];
        }
        this.domain.isCreatingNewTitleOccupation = false;
        this.domain.isDataModified = false;
        this.domain.saveDataDisable = true;
        this.domain.deleteDisable = false;
        this.domain.createNewDisable = false;
        this.domain.navigationDisabled = false;
    }
}

export default TitleOccupationListController;
