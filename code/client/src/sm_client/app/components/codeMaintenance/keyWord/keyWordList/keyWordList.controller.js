// LINT_TAG 235DE9BA26177AEE0D53F48084B225F70D02322719C7296F439C36F866727CAB
'use strict';
import $log from 'hlog';
import KeyWordController from './../keyWord.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../grid/grid.controller';

class KeyWordListController extends KeyWordController {
    constructor(keyWordListService, dataService, $state, keyworddomain, $stateParams, $q, $scope, $location, $timeout, keywordservice) {
        super('keyWordList', dataService, keyworddomain, keyWordListService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.keyWordListService = keyWordListService;
        this.keyWordService = keywordservice;
        this.domain = keyworddomain;
        this.keyWordListGridContainer = this.enums.APPROVAL_GROUP_LIST_GRID_CONTAINER;
        this.keyWordListGenericName = this.enums.APPROVAL_GROUP_LIST_GENERIC_NAME;
        this.keyWordListGridCanEdit = false;
        this.keyWordGridData =[]
        this.warningMessage = "";
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.loadData();
        let self1 = this
        $scope.$on('LANGUAGE_READY', function ( event ) {
            self1.vari = self.dataService.returnLanguage();
            self1.keyWordListGridConfig = self1.listGetGridConfig(self1);
        });
        $scope.$on('RECORD_CHANGED', function( event ){
            self1.changeSelectedRow();
         });

        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.keyWordGridData,
            paginate: false
        });

    }

    loadData(){
        if(this.domain.keyWordGridData){
            this.keyWordGridData = this.domain.keyWordGridData
        }
        else{
            this.keyWordGridData = []
        }
        this.keyWordListGridConfig = this.listGetGridConfig(this)
        
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.keyWordListService.getListGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            mode: 'virtual'
        }
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e); 
            let dataGrid = getGridInstance(self.keyWordListGridContainer);

            if(this.domain.keyWordGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow,{})) ) {
                    e.component.selectRowsByIndexes(0);
                    let rowData = e.component.getSelectedRowsData(0)[0];
                    if(rowData){
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = rowData;
                        this.domain.deleteDisable = (this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter: null);
                self.mapSource.sort(sortOptions ? sortOptions:null);

                self.domain.originalGridData = self.mapSource.store()._array;

                let self_ = this;
                if (filter || sortOptions){
                    self_.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);
                        self_.domain.originalGridData = items;
                        if(!self_.domain.firstLoad){
                            self_.domain.currentRecordIndex = 0;
                            self_.setRecord(( self.domain.originalGridData[self_.domain.currentRecordIndex]), self.parentScope);
                            self_.changeSelectedRow();
                        }
                        else{
                            self_.domain.firstLoad = false;
                        }
                    });
                }
            }
        }
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                this.$state.go("app.keyword.keywordformview.ncloginidrelation");
            } else {
                this.domain.currentSelectedRecord = e.data
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            }
        }
        gridConfig.stateStoring = initGridStateStoring(self, self.keyWordListGridContainer, self.keyWordListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.keyWordListGridContainer, self.keyWordListGenericName, self.gridConfigList, self.vari[0]);
        }
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.keyWordListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.domain.deleteDisable = (this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
    }
}

export default KeyWordListController;
