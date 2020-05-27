// LINT_TAG 6A89D7592E6FB8AD0A5E8BCEF614CFF207056D4A8B52BA47D24AF75F91409572
'use strict';
import $log from 'hlog';
import RiMasterRelationController from '../riMasterRelation.controller';
import GridController from '../../../grid/grid.controller';
// import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
// import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';
// import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
// import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class RiMasterRelationSkipLotController extends RiMasterRelationController {
    constructor(riMasterRelationSkipLotService, dataService, $state, rimasterrelationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('riMasterRelationSkipLot', dataService, rimasterrelationdomain, riMasterRelationSkipLotService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = rimasterrelationdomain;
        this.riMasterRelationSkipLotService = riMasterRelationSkipLotService;
        this.userData = this.dataService.getUser().getUserData();
        this.parentScope = $scope.$parent.$parent.vm;
        var self = this;

        this.skipLotHistoryListGridContainer = this.enums.SKIP_LOT_HISTORY_LIST_GRID_CONTAINER;
        this.skipLotHistoryListGenericName = this.enums.SKIP_LOT_HISTORY_LIST_GENERIC_NAME;
        this.skipLotHistoryList = [];

        $scope.$on( 'tip:logout', () => {
            $log.info("riMasterRelationSkipLot tip:logout");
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

    getSkipLotAuditList() {
        let params = {
            "partNumber":   this.domain.selectedListRow.partNumber,
            "partRevision": this.domain.selectedListRow.partRevision,
            "supplier":     this.domain.selectedListRow.supplier,
            "siteCode":     this.domain.selectedListRow.siteCode,
            "manufacturer": this.domain.selectedListRow.manufacturer,
            "businessUnit": this.domain.selectedListRow.businessUnit
        };
        this.riMasterRelationSkipLotService.getRiSkipLotHistoryList(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#riMasterRelationSkipLotWarningModal").modal("show");
            } else {
                this.skipLotHistoryListGridConfig = this.skipLotHistoryListGetGridConfig(this);
                this.skipLotHistoryList = data.riSkipLotHistList ? data.riSkipLotHistList : [];
                angular.element("#skipLotAuditModal").modal("show");
            }
        });
    }

    skipLotHistoryListGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.riMasterRelationSkipLotService.getSkipLotHistoryColumnsList( this.vari[0] );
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
        gridConfig.stateStoring = initGridStateStoring( self, self.skipLotHistoryListGridContainer, self.skipLotHistoryListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.skipLotHistoryListGridContainer, self.skipLotHistoryListGenericName, self.gridConfigList, self.vari[0], false );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.skipLotHistoryList );
        };
        return gridConfig;
    }

    verifyNumber(field) {
        if (!this.isRiMasterViewOnly() ) {
            if (this.domain.selectedListRow && (!this.domain.selectedListRow[field] || this.domain.selectedListRow[field] < 0)) {
                this.domain.selectedListRow[field] = 0;
            }
            this.actuallyDataChanged();
        }
    }

    dataChanged () {
        if (!this.isRiMasterViewOnly() ) {
            this.actuallyDataChanged();
        }
    }

    actuallyDataChanged () {
        this.domain.dataChanged = true;
        // this.domain.recordModified = true;
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.selectedListRow.isSkipLotModified = true;
    }

    loadData() {
        this.skipDateMod = this.domain.selectedListRow ? this.dateToFrmtDateDetailed(this.domain.selectedListRow.skipDateMod) : null;
        this.lastInspection = this.domain.selectedListRow ? this.dateToFrmtDateDetailed(this.domain.selectedListRow.lastInspection) : null;
        this.lastSkipDate = this.domain.selectedListRow ? this.dateToFrmtDateDetailed(this.domain.selectedListRow.lastSkipDate) : null;
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }
}

export default RiMasterRelationSkipLotController;
