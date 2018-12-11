// LINT_TAG 7032D1B609E7D16B629326622A9596F805F5CAD2C7331FC0E5448948EC38B3
'use strict';
import $log from 'hlog';
<<<<<<< HEAD
import IpCommodityToCommonRelationController from '../ipCommodityToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class CommodityToCommonListController extends IpCommodityToCommonRelationController {
    constructor(commodityToCommonListService, dataService, $state, ipcommoditytocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('commodityToCommonList', dataService, ipcommoditytocommonrelationdomain, commodityToCommonListService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.commodityToCommonListService = commodityToCommonListService;
        this.domain = ipcommoditytocommonrelationdomain;
=======
import SpecificCalibrationController from '../specificCalibration.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class SpecificCalibrationListController extends SpecificCalibrationController {
    constructor(specificCalibrationListService, dataService, $state, specificcalibrationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('specificCalibrationList', dataService, specificcalibrationdomain, specificCalibrationListService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.specificCalibrationListService = specificCalibrationListService;
        this.domain = specificcalibrationdomain;
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
        this.queryButton = false;
        this.commodityListGridContainer = this.enums.IP_COMMODITY_LIST_GRID_CONTAINER;
        this.commodityListGenericName = this.enums.IP_COMMODITY_LIST_GENERIC_NAME;
        this.gridCanEdit = false;
        this.commodityListGridData =[];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.vari = this.dataService.returnLanguage();
        this.loadData();
        let self1 = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "specificCriteriaDetail tip:logout" );
            self1.removeOrAddListeners( false );
            var doLogout = self1.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self1.logout( true );
            } else {
                self1.springlogout();
            }
        } );

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self1.dataService.returnLanguage();
        });
        $scope.$on('COMMODITY_RECORD_CHANGED', function(event,arg){
            self1.changeSelectedRow();
         });

    }

    loadData(){
        this.commodityListGridData = this.domain.commodityCodeGridData? this.domain.commodityCodeGridData: [];
        this.commodityListGridConfig = this.listGetGridConfig(this);
        let self_ = this
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.commodityListGridData,
            "paginate": false
        } );
        if(this.domain.newQueryExecuted){
            this.firstLoad = true;
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false
            this.domain.currentRecordIndex = 0;
        }
        
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
<<<<<<< HEAD
        gridConfig['columns'] = this.commodityToCommonListService.getCommodityListGridColumns(this.vari[0]);
=======
        gridConfig['columns'] = this.specificCalibrationListService.getCommodityListGridColumns(this.vari[0]);
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['scrolling'] = {
            mode: 'virtual'
        }
        gridConfig['height'] = 500
        gridConfig['bindingOptions'] = {
            dataSource: 'vm.results',
        }
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e); 
            let dataGrid = getGridInstance(self.commodityListGridContainer);

            if(this.domain.commodityCodeGridData && this.domain.commodityCodeGridData.length > 0 && this.firstLoad){
                this.firstLoad = false;
                let filter =  dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedCommodityRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null ||  angular.equals(lastSelectedRow,{})) ) {
                    e.component.selectRowsByIndexes(0);
                    // self.operationToCommonRowData = e.component.getSelectedRowsData(0)[0];
                    // if(self.operationToCommonRowData){
                    //     this.domain.currentSelectedOperationRecord = self.operationToCommonRowData;
                    // }

                    self.commodityRowData = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.currentSelectedCommodityRecord = self.commodityRowData ;
                    this.domain.currentCommodityRecordIndex = this.domain.currentCommodityCodeGridResults.indexOf( self.commodityRowData );
                } else if ( lastSelectedRow ){
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter: null);
                self.mapSource.sort(sortOptions ? sortOptions:null);

                self.domain.currentCommodityCodeGridResults = self.mapSource.store()._array;

                let self_ = this;
                if (filter || sortOptions){
                    self_.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);
                        self_.domain.currentCommodityCodeGridResults = items;
                        if(!self_.domain.firstLoad){
                            self_.domain.currentRecordIndex = 0;
                            self_.setRecord(( self.domain.currentCommodityCodeGridResults[self_.domain.currentRecordIndex]), self.parentScope);
                            self_.changeSelectedRow();
                        }
                        // else{
                        //     self_.domain.firstLoad = false;
                        // }
                    });
                }

                if ( self.repaintGrid ) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);

        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
<<<<<<< HEAD
                this.$state.go("app.ipcommoditytocommonrelation.commoditytocommoncriteria");
=======
                this.$state.go("app.specificcalibration.specificcalibrationcriteria");
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
            } else {
                this.domain.currentCommodityRecordIndex = this.domain.currentCommodityCodeGridResults.indexOf( e.data );
                this.domain.currentSelectedCommodityRecord = this.domain.currentCommodityCodeGridResults[this.domain.currentCommodityRecordIndex];
                this.changeSelectedRow()
            }
        }
        return gridConfig;
    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.commodityListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedCommodityRecord, false);
        this.scrollToSelectedListRow( dataGrid, this.domain.currentCommodityRecordIndex );
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            if(pgSize){
                let pageIndex = Math.floor( rowIndex / pgSize );
                if ( pageIndex !== dataGrid.pageIndex() ) {
                    dataGrid.pageIndex( pageIndex );
                }
            }
        }
    }

}

<<<<<<< HEAD
export default CommodityToCommonListController;
=======
export default SpecificCalibrationListController;
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
