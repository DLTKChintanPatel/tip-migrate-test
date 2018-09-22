// LINT_TAG 16D6FAF74FD367D9DDAC91542BBC95EB632C287638259F00B8251B2AAFFCF8A
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ItemMasterListController extends ItemMasterController {
    constructor(itemMasterListService, dataService, $state, itemmasterdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('itemMasterList', dataService, itemmasterdomain,itemMasterListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterListService = itemMasterListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        this.itemMasterListGridContainer = this.enums.ITEM_MASTER_LIST_GRID_CONTAINER
        this.itemMasterListGenericName = this.enums.ITEM_MASTER_LIST_GENERIC_NAME
        this.itemMasterList = []
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("itemMasterList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        if ( this.vari ) {
            this.itemMasterListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.itemMasterListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
            self.changeSelectedRow();
         });


        this.itemmasterdomain.createNewDisable = false;
        this.itemmasterdomain.deleteDisable = true;
        this.loadListData()
        

    }

    loadListData(){
        this.itemMasterList = this.itemmasterdomain.itemMasterGridData? this.itemmasterdomain.itemMasterGridData: [];
        this.pivotGridConfig = updatePivotGridConfig( this.itemMasterList );
        let self_ = this
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.itemMasterList,
            "paginate": false
        } );
        if(this.itemmasterdomain.newQueryExecuted){
            this.firstLoad = true;
            this.repaintGrid = true;
            this.itemmasterdomain.newQueryExecuted = false
            this.itemmasterdomain.currentRecordIndex = 0;
            if(this.itemmasterdomain.accessType != 'E'){
                this.itemmasterdomain.createNewDisable = true;
                this.itemmasterdomain.deleteDisable = true;
            }
            else if(this.itemMasterList && this.itemMasterList.length > 0){
                this.itemmasterdomain.createNewDisable = false;
                this.itemmasterdomain.deleteDisable = false;
            }
        }
        
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "infinite"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 

            if ( this.itemmasterdomain.itemMasterGridData && this.itemmasterdomain.itemMasterGridData.length > 0 && this.firstLoad ) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( self.itemMasterListGridContainer );
                // let filter = dataGrid.getCombinedFilter();
                // $log.info( 'filter', filter );
                // let sortOptions = dataGrid.getDataSource().sort();

                var lastSelectedRow = self.itemmasterdomain.getSelectedListRow();
                // self.mapSource.filter( filter ? filter : null );
                // self.mapSource.sort( sortOptions ? sortOptions : null );
                self.itemmasterdomain.setCurrentGridResults( self.mapSource.store()._array );
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.itemMasterRow = e.component.getSelectedRowsData( 0 )[0];
                    self.itemmasterdomain.setSelectedListRow( self.itemMasterRow );
                    this.itemmasterdomain.currentItemMasterRecordIndex = this.itemmasterdomain.currentGridResults.indexOf( self.itemMasterRow );
                    self.updateHeaderInfo(self.itemMasterRow);
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }
                

                // let self_ = this;
                // if ( filter || sortOptions ) {
                //     self_.mapSource.load()
                //         .done( function ( items ) {
                //             $log.info( 'My filtered datasource', items );
                //             self_.itemmasterdomain.setCurrentGridResults( items );
                //             if ( !self_.firstLoad ) {
                //                 self_.itemmasterdomain.currentRecordIndex = 0;
                //                 // self_.setRecord( ( self.itemmasterdomain.getCurrentGridResults()[self_.itemmasterdomain.currentRecordIndex] ), self.parentScope );
                //                 self_.changeSelectedRow();
                //                 self_.itemmasterdomain.createNewDisable = true
                //             } 
                //             // else {
                //             //     self_.firstLoad = false;
                //             // }
                //         } );
                // } 
                // else {
                //     self_.firstLoad = false;
                // }

                if ( self.repaintGrid ) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {
            this.itemmasterdomain.currentItemMasterRecordIndex = this.itemmasterdomain.currentGridResults.indexOf( e.data );
            this.itemmasterdomain.selectedListRow = this.itemmasterdomain.currentGridResults[this.itemmasterdomain.currentItemMasterRecordIndex];
            this.changeSelectedRow()
            this.navigateToDetailPage();

        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.itemMasterListGridContainer, self.itemMasterListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.itemMasterListGridContainer, self.itemMasterListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.ncListGridData );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.itemMasterListGridContainer );
        dataGrid.selectRows( this.itemmasterdomain.selectedListRow, false );
        this.scrollToSelectedListRow( dataGrid, this.itemmasterdomain.currentItemMasterRecordIndex );
        this.updateHeaderInfo(this.itemmasterdomain.selectedListRow);
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }
    
    navigateToDetailPage(){
        // if(this.$state.current.name.includes("app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificcriteria")){
        //     this.$state.go( 'app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificcriteria.sfeworkinstructionspeccritdetail' ); 
        // }
        
    }
  
}

export default ItemMasterListController;
