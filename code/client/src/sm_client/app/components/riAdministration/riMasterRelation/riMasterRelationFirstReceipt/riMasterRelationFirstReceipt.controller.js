// LINT_TAG 3E68027364E9EDB73B51B318C637A28874AEA6F291F47AD31F44D43F8DBEBCE7
'use strict';
import $log from 'hlog';
import RiMasterRelationController from '../riMasterRelation.controller';
import GridController from '../../../grid/grid.controller';
// import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
// import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';
// import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
// import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class RiMasterRelationFirstReceiptController extends RiMasterRelationController {
    constructor(riMasterRelationFirstReceiptService, dataService, $state, rimasterrelationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('riMasterRelationFirstReceipt', dataService, rimasterrelationdomain,riMasterRelationFirstReceiptService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = rimasterrelationdomain;
        this.riMasterRelationFirstReceiptService = riMasterRelationFirstReceiptService;
        this.userData = this.dataService.getUser().getUserData();
        this.parentScope = $scope.$parent.$parent.vm;
        var self = this;

        this.firstReceiptHistoryListGridContainer = this.enums.FIRST_RECEIPT_HISTORY_LIST_GRID_CONTAINER;
        this.firstReceiptHistoryListGenericName = this.enums.FIRST_RECEIPT_HISTORY_LIST_GENERIC_NAME;
        this.firstReceiptHistoryList = [];

        $scope.$on( 'tip:logout', () => {
            $log.info("riMasterRelationFirstReceipt tip:logout");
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

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = this.dataService.returnLanguage();
        }, this);

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function (event, arg) {
            self.loadData();
        }, this);

        this.loadData();
    }

    dataModified () {
        if (!this.isRiMasterViewOnly() ) {
            this.domain.dataChanged = true;
            this.domain.recordModified = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            this.domain.selectedListRow.isFirstReceiptModified = true;
        }
    }

    loadData(){
        if(this.domain.selectedListRow){
            this.domain.selectedListRow.firstDate = this.frmtDateToDate(this.domain.selectedListRow.firstDate);
            this.frstRcptDateMod = this.dateToFrmtDateDetailed(this.domain.selectedListRow.frstRcptDateMod);
        }
        
    }

    getFirstReceiptAuditList(){
        let params ={
            partNumber: this.domain.selectedListRow.partNumber,
            partRevision: this.domain.selectedListRow.partRevision,
            supplier: this.domain.selectedListRow.supplier,
            siteCode: this.domain.selectedListRow.siteCode,
            manufacturer: this.domain.selectedListRow.manufacturer,
            businessUnit: this.domain.selectedListRow.businessUnit
        }
        this.riMasterRelationFirstReceiptService.getRiFirstReceiptHistoryList(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message;
                angular.element("riMasterRelationFirstReceiptWarningModal").modal("show");
            }
            else{
                this.firstReceiptHistoryListGridConfig = this.firstReceiptHistoryListGetGridConfig(this);
                this.firstReceiptHistoryList = data.riFirstRcptHistList ? data.riFirstRcptHistList : [];
                angular.element("#firstReceiptAuditModal").modal("show");
            }
        })
    }

    
    firstReceiptHistoryListGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.riMasterRelationFirstReceiptService.getFirstReceiptHistoryColumnsList( this.vari[0] );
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
        gridConfig.height = 300;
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
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.firstReceiptHistoryListGridContainer, self.firstReceiptHistoryListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.firstReceiptHistoryListGridContainer, self.firstReceiptHistoryListGenericName, self.gridConfigList, self.vari[0], false );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.firstReceiptHistoryList );
        };
        return gridConfig;
    }

    cleanup ( eventType, event ) {
        // return this.cleanupHandlerEvent ( eventType, event ) ;
    }

    
}

export default RiMasterRelationFirstReceiptController;
