// LINT_TAG 2C15F6FD14311489E0C36F1B878DF665B895A01463FBB68863EA73FB25B49E15
'use strict';
import $log from 'hlog';
import SpecificCriteriaController from '../riSpecificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';

class SpecificCriteriaListController extends SpecificCriteriaController {
    constructor(riSpecificCriteriaListService, dataService, $state, rispecificcriteriadomain, $stateParams, $q, $scope, $location, $timeout, workinstructiondomain) {
        super('riSpecificCriteriaList', dataService, rispecificcriteriadomain,riSpecificCriteriaListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.rispecificcriteriadomain = rispecificcriteriadomain;
        this.workinstructiondomain = workinstructiondomain;
        this.riSpecificCriteriaListService = riSpecificCriteriaListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        this.riSpecificCriteriaListGridContainer = this.enums.SPECIFIC_CRITERIA_LIST_GRID_CONTAINER
        this.riSpecificCriteriaListGenericName = this.enums.SPECIFIC_CRITERIA_LIST_GENERIC_NAME
        this.riSpecificCriteriaList = []
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("riSpecificCriteriaList tip:logout");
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
            this.riSpecificCriteriaListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.riSpecificCriteriaListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
            self.changeSelectedRow();
         });

        //     this.domain.createNewDisable = true;
        //     this.domain.deleteDisable = true;
        //     this.loadListData()

    }

    // loadListData(){
    //     this.riSpecificCriteriaList = this.rispecificcriteriadomain.criteriaGridData? this.rispecificcriteriadomain.criteriaGridData: [];
    //     this.pivotGridConfig = updatePivotGridConfig( this.riSpecificCriteriaList );
    //     let self_ = this
    //     this.mapSource = new DevExpress.data.DataSource( {
    //         "store":    self_.riSpecificCriteriaList,
    //         "paginate": false
    //     } );
    //     if(this.rispecificcriteriadomain.newQueryExecuted){
    //         this.firstLoad = true;
    //         this.repaintGrid = true;
    //         this.rispecificcriteriadomain.newQueryExecuted = false
    //         this.rispecificcriteriadomain.currentRecordIndex = 0;
    //     }
        
    // }

    // listGetGridConfig ( self ) {
    //     let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
    //     gridConfig.columns = this.getListGridColumns( this.vari[0] );
    //     gridConfig.columnAutoWidth = true;
    //     gridConfig.wordWrapEnabled = true;
    //     gridConfig.export = {
    //         "enabled": true
    //     };
    //     gridConfig.paging = {
    //         "enabled": false
    //     };
    //     gridConfig.scrolling = {
    //         "mode": "virtual"
    //     };
    //     gridConfig.height = 500;
    //     gridConfig.pageSize = 10;
    //     gridConfig.bindingOptions = {
    //         'dataSource':            'vm.results',
    //         'editing.allowUpdating': false,
    //         'editing.allowDeleting': false,
    //         'editing.allowAdding':   false,
    //     };
    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = ( e ) => {
    //         $log.info( 'onContentReady', e );
    //         superOnContentReady(e); 

    //         if ( this.rispecificcriteriadomain.criteriaGridData && this.rispecificcriteriadomain.criteriaGridData.length > 0 && this.firstLoad ) {
    //             this.firstLoad = false;
    //             var dataGrid = getGridInstance( self.riSpecificCriteriaListGridContainer );
    //             let filter = dataGrid.getCombinedFilter();
    //             $log.info( 'filter', filter );
    //             let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

    //             var lastSelectedRow = self.rispecificcriteriadomain.getSelectedListRow();
    //             var keys = dataGrid.getSelectedRowKeys();
    //             if ( keys.length == 0 && lastSelectedRow == null ) {
    //                 e.component.selectRowsByIndexes( 0 );
    //                 self.critRowData = e.component.getSelectedRowsData( 0 )[0];
    //                 self.rispecificcriteriadomain.setSelectedListRow( self.critRowData );
    //                 this.rispecificcriteriadomain.currentCritRecordIndex = this.rispecificcriteriadomain.currentGridResults.indexOf( self.critRowData );
    //                 self.updateHeaderInfo(self.critRowData);
    //             } else if ( lastSelectedRow ) {
    //                 this.changeSelectedRow();
    //             }

    //             self.mapSource.filter( filter ? filter : null );
    //             self.mapSource.sort( sortOptions ? sortOptions : null );

    //             self.rispecificcriteriadomain.setCurrentGridResults( self.mapSource.store()._array );

    //             let self_ = this;
    //             if ( filter || sortOptions ) {
    //                 self_.mapSource.load()
    //                     .done( function ( items ) {
    //                         $log.info( 'My filtered datasource', items );
    //                         self_.rispecificcriteriadomain.setCurrentGridResults( items );
    //                         if ( !self_.firstLoad ) {
    //                             self_.rispecificcriteriadomain.currentRecordIndex = 0;
    //                             self_.setRecord( ( self.rispecificcriteriadomain.getCurrentGridResults()[self_.rispecificcriteriadomain.currentRecordIndex] ), self.parentScope );
    //                             self_.changeSelectedRow();
    //                             self_.rispecificcriteriadomain.createNewDisable = true
    //                         // } else {
    //                         //     self_.firstLoad = false;
    //                         }
    //                     } );
    //             // } else {
    //             //     self_.firstLoad = false;
    //             }

    //             // if ( Object.keys( self.domain.getNcData() ).length == 0 ) {
    //             //     self.loadSelectedListRow( self.domain.selectedListRow );
    //             // }

    //             if ( self.repaintGrid ) { // grid isn't always loading showing all data
    //                 self.repaintGrid = false;
    //                 dataGrid.repaint();
    //             }
    //         }
    //     };
    //     gridConfig.onSelectionChanged = ( e ) => {
    //         $log.info( 'onSelectionChanged', e );
    //         // self.domain.clear();
    //     };
    //     gridConfig.onRowClick = ( e ) => {
    //         if (gridDoubleClick(e)) {
    //             this.navigateToDetailPage();
    //         } else {
    //             this.rispecificcriteriadomain.currentCritRecordIndex = this.rispecificcriteriadomain.currentGridResults.indexOf( e.data );
    //             this.rispecificcriteriadomain.selectedListRow = this.rispecificcriteriadomain.currentGridResults[this.rispecificcriteriadomain.currentCritRecordIndex];
    //             this.changeSelectedRow()
    //         }

    //     };
    //     gridConfig.onRowRemoving = ( e ) => {
    //         $log.info( 'onRowRemoving', e );
    //     };
    //     gridConfig.onInitNewRow = ( e ) => {
    //         $log.info( 'onInitNewRow', e );
    //     };
    //     gridConfig.stateStoring = initGridStateStoring( self, self.riSpecificCriteriaListGridContainer, self.riSpecificCriteriaListGenericName );
    //     gridConfig.onToolbarPreparing = ( e ) => {
    //         getToolBarConfig( e, self, self.riSpecificCriteriaListGridContainer, self.riSpecificCriteriaListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
    //         //Add pivot grid button
    //         activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.ncListGridData );
    //     };
    //     return gridConfig;
    // }

    // changeSelectedRow () {
    //     let dataGrid = getGridInstance( this.riSpecificCriteriaListGridContainer );
    //     dataGrid.selectRows( this.rispecificcriteriadomain.selectedListRow, false );
    //     this.scrollToSelectedListRow( dataGrid, this.rispecificcriteriadomain.currentCritRecordIndex );
    //     this.updateHeaderInfo(this.rispecificcriteriadomain.selectedListRow);
    // }

    // // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    // scrollToSelectedListRow ( dataGrid, rowIndex ) {
    //     if ( rowIndex >= 0 ) {
    //         let pgSize = dataGrid.pageSize();
    //         let pageIndex = Math.floor( rowIndex / pgSize );
    //         if ( pageIndex !== dataGrid.pageIndex() ) {
    //             dataGrid.pageIndex( pageIndex );
    //         }
    //     }
    // }


    // // Below Code is related to IP Spec Crit in SFE Work Instruction

    // performQueryForWorkInsSpecCrit(){
    //     let deferred = this.$q.defer();
    //     if(this.workinstructiondomain.workInstructions.selectedOperationStep){
    //         let currentRecord = this.workinstructiondomain.workInstructions.queryType == "routing" ? this.workinstructiondomain.workInstructions.selectedRouting  : this.workinstructiondomain.workInstructions.selectedWo;
    //         let selectedOperationStep = this.workinstructiondomain.workInstructions.selectedOperationStep;
    //         let params ={
    //             operationCode: selectedOperationStep.operationCode,
    //             stepOrderSub: selectedOperationStep.stepOrderSub,
    //             stepOrder: selectedOperationStep.stepOrder,
    //             businessUnit: selectedOperationStep.businessUnit,
    //             partNumber: currentRecord ? currentRecord.partNumber :"",
    //             // partRevision: currentRecord ? currentRecord.partRevision : ""
    //         }
    //         this.dataService.getSpecificCriteriaList(params).then(data =>{
    //             if(data.data.message){
    //                 this.warningMessage = data.data.message;
    //                 angular.element("#specCriteriaListWarningModal").modal("show")
    //                 deferred.reject();
    //             }
    //             else{
    //                 this.rispecificcriteriadomain.clear();
    //                 this.rispecificcriteriadomain.criteriaGridData = data.data.ipCriteriaList;
    //                 this.rispecificcriteriadomain.newQueryExecuted = true
    //                 this.rispecificcriteriadomain.modifiedCritRecord = null;
    //                 deferred.resolve();
    //                 // this.rispecificcriteriadomain.clear();
    //                 // this.$state.go( 'app.rispecificcriteria.rispecificcriterialist' );
    //             }
    //         })
    //     }
    //     return deferred.promise;
    // }
  
}

export default SpecificCriteriaListController;
