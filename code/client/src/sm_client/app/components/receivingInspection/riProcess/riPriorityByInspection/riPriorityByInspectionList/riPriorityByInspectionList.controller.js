// LINT_TAG 9DB5CC6662C3DD24F790BA3C5ECCB809A96F517B002C56540AE8967532E992E3
'use strict';
import $log from 'hlog';
import RiPriorityByInspectionController from './../riPriorityByInspection.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../../grid/grid.controller';

class RiPriorityByInspectionListController extends RiPriorityByInspectionController {
    constructor(riPriorityByInspectionListService, dataService, $state, riprioritybyinspectiondomain, $stateParams, $q, $scope, $location, $timeout, riprioritybyinspectionservice) {
        super('riPriorityByInspectionList', dataService, riprioritybyinspectiondomain, riPriorityByInspectionListService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.riPriorityByInspectionListService = riPriorityByInspectionListService;
        this.riPriorityByInspectionService = riprioritybyinspectionservice;
        this.domain = riprioritybyinspectiondomain;
        this.riPriorityByInspectionListGridContainer = this.enums.RI_PRIORITY_BY_INSPECTION_LIST_GRID_CONTAINER;
        this.riPriorityByInspectionListGenericName = this.enums.RI_PRIORITY_BY_INSPECTION_LIST_GENERIC_NAME;
        this.riPriorityByInspectionListGridCanEdit = false;
        this.riPriorityByInspectionGridData =[]
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.loadData();
        let self1 = this
        $scope.$on('LANGUAGE_READY', function ( event ) {
            self1.vari = self.dataService.returnLanguage();
            self1.riPriorityByInspectionListGridConfig = self1.listGetGridConfig(self1);
        });
        $scope.$on('RECORD_CHANGED', function( event ){
            self1.changeSelectedRow();
         });

        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.riPriorityByInspectionGridData,
            paginate: false
        });

    }

    loadData(){
        if(this.domain.riPriorityByInspectionGridData){
            this.riPriorityByInspectionGridData = this.domain.riPriorityByInspectionGridData;
        }
        else{
            this.riPriorityByInspectionGridData = [];
        }
        this.riPriorityByInspectionListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.riPriorityByInspectionListService.getListGridColumns(this.vari[0], this.segmentTypeList);
        gridConfig.scrolling = {
            mode: 'virtual'
        }
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e); 
            let dataGrid = getGridInstance(self.riPriorityByInspectionListGridContainer);

            if(this.domain.riPriorityByInspectionGridData.length > 0) {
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
                        this.domain.originalSelectedRecord = rowData;
                        this.domain.currentSelectedRecord = angular.copy(rowData);
                        this.updateReadOnly();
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
                this.$state.go("app.riprioritybyinspection.riprioritybyinspectiondetail");
            } else {
                this.domain.originalSelectedRecord = e.data;
                this.domain.currentSelectedRecord = angular.copy(e.data);
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.updateReadOnly();
            }
        }
        gridConfig.stateStoring = initGridStateStoring(self, self.riPriorityByInspectionListGridContainer, self.riPriorityByInspectionListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.riPriorityByInspectionListGridContainer, self.riPriorityByInspectionListGenericName, self.gridConfigList, self.vari[0]);
        }
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riPriorityByInspectionListGridContainer);
        dataGrid.selectRows(this.domain.originalSelectedRecord, false);
        this.updateReadOnly();
    }
}

export default RiPriorityByInspectionListController;
