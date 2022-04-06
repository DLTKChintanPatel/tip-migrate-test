// LINT_TAG 7A066DDEB663A8AB8F1574707AD984CAAAC21D01CF0B68BC26B5F5095DCE5BB1
'use strict';
import $log from 'hlog';
import TitleOccupationController from '../titleOccupation.controller';
import GridController, { getAllSortOptions } from '../../../grid/grid.controller';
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
        this.titleOccupationListGridContainer = this.enums.TITLE_OCCUPATION_GRID_CONTAINER;
        this.titleOccupationListGridCanEdit = false;
        this.titleOccupationListGenericName = this.enums.TITLE_OCCUPATION_GRID_GENERIC_NAME;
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
            self.createMapSource();
            self.updateGridRow();
        });

        $scope.$on('CANCEL_CHANGES', function (event, args) {
            self.cancelChanges();
        });

        $scope.$on('CREATE_TITLE_OCCUPATION', function (event, args) {
            self.createNewTitleOccupation();
        });
    }

    loadData() {
        this.domain.firstLoad = true;
        this.specificInstrucionListGridConfig = this.listGetGridConfig(this);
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
        this.createMapSource();
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.titleOccupationGridData.slice(),
            "paginate": false
        });
        this.domain.currentTitleOccupationGridResults = this.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.titleOccupationListGridContainer );
        dataGrid.selectRows(this.domain.currentSelectedTitleOccupationRecord, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
        });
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
            e.component.beginUpdate();
            superOnContentReady(e);

            if (this.domain.titleOccupationGridData.length > 0) {
                if (self.domain.firstLoad) {
                    self.domain.firstLoad = false;
                    self.domain.gridSettings.selectedRowKeys = [];
                    e.component.state(self.domain.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    let currentSelectedRecord = self.domain.currentSelectedTitleOccupationRecord;
                    if (selectedKeys.length === 0 && (currentSelectedRecord == null || angular.equals(currentSelectedRecord, {}) )) {
                        self.domain.currentSelectedTitleOccupationRecord = self.domain.currentTitleOccupationGridResults[0];
                    }
                    self.domain.currentRecordIndex = self.domain.currentTitleOccupationGridResults.findIndex(item => item.personnelTitle === self.domain.currentSelectedTitleOccupationRecord.personnelTitle);
                    if (self.domain.currentRecordIndex >= 0) {
                        self.updateGridRow();
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.currentTitleOccupationGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        //let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedTitleOccupationRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.currentTitleOccupationGridResults.findIndex(item => item.personnelTitle === e.selectedRowsData[0].personnelTitle);
            }
            //superOnRowScroll(e);
        };

        gridConfig['onRowClick'] = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go("app.codemaintenance.titleoccupation.titleoccupationdetails");
                } else {
                    this.domain.currentSelectedTitleOccupationRecord = e.data;
                    this.domain.currentRecordIndex = self.domain.currentTitleOccupationGridResults.findIndex(item => item.personnelTitle === e.data.personnelTitle);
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

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.currentTitleOccupationGridResults.findIndex(item => item.personnelTitle === this.domain.currentSelectedTitleOccupationRecord.personnelTitle);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.currentTitleOccupationGridResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedTitleOccupationRecord = this.domain.currentTitleOccupationGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedTitleOccupationRecord = null;
        let dataGrid = getGridInstance(this.titleOccupationListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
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
