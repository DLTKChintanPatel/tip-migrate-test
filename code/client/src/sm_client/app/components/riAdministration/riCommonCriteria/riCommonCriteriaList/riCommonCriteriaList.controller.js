// LINT_TAG BB9FB71487F39EC5B36C50AA3A2DB45426B6D009DC56B185BEDB746B2A3CC826
'use strict';
import $log from 'hlog';
import SpecificCriteriaController from '../riCommonCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';

class RiCommonCriteriaListController extends SpecificCriteriaController {
    constructor(riCommonCriteriaListService, dataService, $state, ricommoncriteriadomain, $stateParams, $q, $scope, $location, $timeout) {
        super('riCommonCriteriaList', dataService, ricommoncriteriadomain,riCommonCriteriaListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = ricommoncriteriadomain;
        this.riCommonCriteriaListService = riCommonCriteriaListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        this.riCommonCriteriaListGridContainer = this.enums.RI_COMMON_CRIT_LIST_GRID_CONTAINER
        this.riCommonCriteriaListGenericName = this.enums.RI_COMMON_CRIT_LIST_GENERIC_NAME
        this.riCommonCriteriaList = []
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("riCommonCriteriaList tip:logout");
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
            this.riCommonCriteriaListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.riCommonCriteriaListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
            self.changeSelectedRow();
         });

        if(this.$state.previousState.name.includes("workinstruction")){
            if($stateParams && $stateParams.accessType){
                this.domain.accessType = $stateParams.accessType
            }
            if(!this.$state.previousState.name.includes("workinstructionspecificcriteria")){
                self.domain.selectedListRow = {};
                self.domain.modifiedCritRecord = null;
            }
            this.domain.deleteDisable = true;
            this.domain.createNewDisable = true;
            this.domain.saveDataDisable = true;
            this.updateHeaderInfo();
            $("#workInstructionIpSpecificCriteria").addClass("active");
            this.performQueryForWorkInsSpecCrit().then(() =>{
                this.loadListData()
            });
        }
        else{
            // this.domain.createNewDisable = true;
            // this.domain.deleteDisable = true;
            this.loadListData()
        }

    }

    loadListData(){
        this.riCommonCriteriaList = this.domain.criteriaGridData? this.domain.criteriaGridData: [];
        this.pivotGridConfig = updatePivotGridConfig( this.riCommonCriteriaList );
        let self_ = this
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.riCommonCriteriaList,
            "paginate": false
        } );
        if(this.domain.newQueryExecuted){
            this.firstLoad = true;
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false
            this.domain.currentRecordIndex = 0;
        }
        
    }

    setScreenAccess(){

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
            "mode": "virtual"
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

            if ( this.domain.criteriaGridData && this.domain.criteriaGridData.length > 0 && this.firstLoad ) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( self.riCommonCriteriaListGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.critRowData = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.setSelectedListRow( self.critRowData );
                    this.domain.currentCritRecordIndex = this.domain.currentGridResults.indexOf( self.critRowData );
                    // self.updateHeaderInfo(self.critRowData);
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter( filter ? filter : null );
                self.mapSource.sort( sortOptions ? sortOptions : null );

                self.domain.setCurrentGridResults( self.mapSource.store()._array );

                let self_ = this;
                if ( filter || sortOptions ) {
                    self_.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self_.domain.setCurrentGridResults( items );
                            if ( !self_.firstLoad ) {
                                self_.domain.currentRecordIndex = 0;
                                self_.setRecord( ( self.domain.getCurrentGridResults()[self_.domain.currentRecordIndex] ), self.parentScope );
                                self_.changeSelectedRow();
                                self_.domain.createNewDisable = true
                            // } else {
                            //     self_.firstLoad = false;
                            }
                        } );
                // } else {
                //     self_.firstLoad = false;
                }

                // if ( Object.keys( self.domain.getNcData() ).length == 0 ) {
                //     self.loadSelectedListRow( self.domain.selectedListRow );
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
            if (gridDoubleClick(e)) {
                this.navigateToDetailPage();
            } else {
                this.domain.currentCritRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentCritRecordIndex];
                this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
                this.changeSelectedRow()
            }

        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.riCommonCriteriaListGridContainer, self.riCommonCriteriaListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.riCommonCriteriaListGridContainer, self.riCommonCriteriaListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.ncListGridData );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.riCommonCriteriaListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentCritRecordIndex );
        // this.updateHeaderInfo(this.domain.selectedListRow);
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
        this.$state.go( 'app.ricommoncriteria.ricommoncriteriadetail' ); 
    }
  
}

export default RiCommonCriteriaListController;
