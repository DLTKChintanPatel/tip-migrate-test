// LINT_TAG BE941679CC3FFC38ABC5CA5EECDDC6E5ABB975BB27589B4CB8628A0EC8DCA141
'use strict';
import $log from 'hlog';
import TitleOccupationController from '../titleOccupation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class TitleOccupationListController extends TitleOccupationController {
    constructor(titleOccupationListService, dataService, $state, titleOccupationDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('titleoccupationlist', dataService, titleOccupationDomain, titleOccupationListService, $state, $stateParams, $q, $scope);
        super.activate();
        this.titleOccupationListService = titleOccupationListService;
        this.dataService = dataService;
        this.domain = titleOccupationDomain;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.reactivateDisable = true;
        this.titleOccupationListGridContainer = this.enums.TITLE_OCCUPATION_LIST_GRID_CONTAINER;
        this.titleOccupationListGridCanEdit = false;
        this.titleOccupationListGenericName = this.enums.TITLE_OCCUPATION_LIST_GENERIC_NAME;
        this.loadData();
        this.domain.isCreatingNewTitleOccupation = false;
        let self = this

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

        $scope.$on('TITLE_OCCUPATION_RECORD_CHANGED', function(event,arg){
            self.changeSelectedRow();
        });

        $scope.$on('DELETE_TITLE_OCCUPATION', function (event, args) {
            self.deleteTitleOccupation();
        });

        $scope.$on('REACTIVATE_TITLE_OCCUPATION', function (event, args) {
            self.reactivateTitleOccupation();
        });

        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.titleOccupationGridData.slice(),
            paginate: false
        })
    }

    loadData() {
        if(this.domain.titleOccupationGridData && this.domain.titleOccupationGridData.length) {
            this.titleOccupationGridData = this.domain.titleOccupationGridData;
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
            enabled: true
        }
        gridConfig.scrolling = {
            mode: 'infinite'
        }
        gridConfig.height = 500
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
        }
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.titleOccupationListGridContainer);

            if(this.domain.titleOccupationGridData.length > 0){
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedTitleOccupationRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow,{})) ) {
                    e.component.selectRowsByIndexes(0);
                    self.titleOccupationRowData = e.component.getSelectedRowsData(0)[0];
                    if(self.titleOccupationRowData){
                        this.domain.currentSelectedTitleOccupationRecord = self.titleOccupationRowData
                    }
                } else if ( lastSelectedRow ){
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter: null);
                self.mapSource.sort(sortOptions ? sortOptions:null);

                self.domain.currentTitleOccupationGridResults = self.mapSource.store()._array;

                if (filter || sortOptions){
                    self.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);
                        self.domain.currentTitleOccupationGridResults = items;
                        if(!self.domain.firstLoad){
                            self.domain.currentRecordIndex = 0;
                            self.setRecord(( self.domain.currentTitleOccupationGridResults[self.domain.currentRecordIndex]));
                            self.changeSelectedRow();
                        }
                        else{
                            self.domain.firstLoad = false;
                        }
                    });
                }
            }
        }

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);

        }

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.domain.currentSelectedTitleOccupationRecord = e.data
            this.domain.currentRecordIndex = this.domain.currentTitleOccupationGridResults.indexOf(e.data);
            this.$state.go("app.codemaintenance.titleoccupation.titleoccupationdetails");
        }

        gridConfig.stateStoring = initGridStateStoring(self, self.titleOccupationListGridContainer, self.titleOccupationListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.titleOccupationListGridContainer, self.titleOccupationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        }

        return gridConfig;
    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.titleOccupationListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedTitleOccupationRecord, false);
    }

    deleteTitleOccupation() {
        this.changeRStatus('I');
    }

    reactivateTitleOccupation() {
        this.changeRStatus('A');
    }

    changeRStatus(rStatus) {
        let params = {
            acPersonnelTitlePk: this.domain.currentSelectedTitleOccupationRecord.acPersonnelTitlePk,
            personnelTitle: this.domain.currentSelectedTitleOccupationRecord.personnelTitle,
            personnelTitleDesc: this.domain.currentSelectedTitleOccupationRecord.personnelTitleDesc,
            rStatus: rStatus
        };
        this.titleOccupationListService.saveOrUpdateTitleOccupationData(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#titleOccupationDetailsWarningModal").modal("show");
            } else {
                this.domain.isCreatingNewTitleOccupation = false;
                this.domain.isDataModified = false;
                this.domain.saveDataDisable = true;

                const currentRecordIndex = this.titleOccupationGridData.indexOf(this.domain.currentSelectedTitleOccupationRecord);
                this.titleOccupationGridData.splice(currentRecordIndex, 1);

                if (this.titleOccupationGridData.length) {
                    this.domain.currentSelectedTitleOccupationRecord = this.titleOccupationGridData[0];
                    this.changeSelectedRow();
                }
            }
        });
    }
}

export default TitleOccupationListController;
