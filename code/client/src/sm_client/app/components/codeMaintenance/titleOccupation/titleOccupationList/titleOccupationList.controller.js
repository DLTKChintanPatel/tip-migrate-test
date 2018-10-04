// LINT_TAG 2BF4F79485A364D3E2AFCDC35F9AB6C840D667FF635BBC516EA02F5CD7AC235B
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
        let self1 = this

        $scope.$on( 'tip:logout', () => {
            $log.info( "titleOccupationList tip:logout" );
            self1.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self1.logout( true );
            } else {
                self1.springlogout();
            }
        } );

        $scope.$on('TITLE_OCCUPATION_RECORD_CHANGED', function(event,arg){
            self1.changeSelectedRow();
         });

        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.titleOccupationGridData.slice(),
            paginate: false
        })
    }

    loadData() {
        if(this.domain.titleOccupationGridData) {
            this.titleOccupationGridData = this.domain.titleOccupationGridData;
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
}

export default TitleOccupationListController;
