// LINT_TAG 1144D15F0843232414064F26DBCC52B9FBE640A472D519DE9D4C8007A1215532
'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, gridGetSelectedRowsData } from '../../grid/grid.controller';

class SfeListController extends ShopFloorExecutionController {
    constructor ( sfeOperationsService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout, tcDetailService, notificationService ) {
        super( 'sfeOperations', dataService, shopfloorexecutiondomain, sfeOperationsService, $state, $stateParams, $q, $scope, $timeout, tcDetailService, notificationService );

        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.sfeOperationsService = sfeOperationsService;
        this.sfeOperationsGridContainer = 'sfeOperationsGridContainer';
        this.sfeOperationsListGenericName = this.enums.SFE_OPERATIONS_LIST_GENERIC_NAME;
        this.parentScope = $scope.$parent.$parent.vm;
        super.viewTimeEnable( this.parentScope );
        //this.sfeOperationsGridData = [];
        // this.fromBroadcast= false
        // if(this.internalUserOrAdmin){
        //     this.qyeryButton = true;
        // }else{
        //     this.qyeryButton = false;
        // }
        this.domain.tab = 'OP';
        this.$scope = $scope;

        var self = this;

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "caList tip:logout" );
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

        if ( this.vari ) {
            // this.sfeOperationsGridConfig = this.listGetGridConfig(this);
        } else {
            $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
                self.vari = self.dataService.returnLanguage();
                // self.sfeOperationsGridConfig = self.listGetGridConfig(self);
            } );
        }

        $scope.$on( 'LOAD_OPERATIONS', function ( event, arg ) {
            //self.loadOperationsList();
        } );

        //this.loadOperationsList();
        this.hideSideBar();
        this.domain.fullScreenDisable = true;
        if (!$state.previousState.name.includes('sfeoperations') && !$state.previousState.name.includes('sfeinstructions')) {
            this.$scope.$emit('CHECK_OP_VALIDATION');
        }
        super.activate();
    }

    // loadOperationsList(){
    //     if (this.domain.originalOperationGridData) {
    //         this.workOrderOperationsList = this.domain.originalOperationGridData;
    //         this.sfeOperationsGridData = this.workOrderOperationsList;
    //     }

    //     this.domain.originalOperationGridData = this.workOrderOperationsList
    // }

    // listGetGridConfig(self) {
    //     let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
    //     gridConfig['columns'] = this.sfeOperationsService.getListGridColumns(this.vari[0]);
    //     gridConfig['columnAutoWidth'] = true;
    //     gridConfig['wordWrapEnabled'] = true;
    //     gridConfig['editing'] = {
    //         mode: 'row'
    //     }
    //     gridConfig['export'] = {
    //         enabled: true
    //     }
    //     gridConfig['paging'] = {
    //         pageSize: 10
    //     }
    //     gridConfig['height'] = 500
    //     gridConfig['bindingOptions'] = {
    //         dataSource: 'vm.results',
    //     }
    //     gridConfig['onContentReady'] = (e) => {
    //         $log.info('onContentReady', e);
    // 	    if (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord) {
    //             let selectedRow = this.domain.currentOperationInfo.woOperationStepRecord;
    //             this.changeSelectedRow(selectedRow);
    //        }
    //     }
    //     gridConfig['onSelectionChanged'] = (e) => {
    //         $log.info('onSelectionChanged', e);
    //         // self.domain.clear();
    //     }
    //     gridConfig['onRowClick'] = (e) => {
    //         $log.info('onRowClick', e);
    //         let selectedRow = e.data;
    //         super.setCurrentOperation(selectedRow, this.parentScope);
    //         this.changeSelectedRow(selectedRow);
    //     }
    //     gridConfig['onRowRemoving'] = (e) => {
    //         $log.info('onRowRemoving', e);
    //     }
    //     gridConfig['onInitNewRow'] = (e) => {
    //         $log.info('onInitNewRow', e);
    //     }
    //     gridConfig['stateStoring'] = initGridStateStoring(self, self.sfeOperationsGridContainer, self.sfeOperationsListGenericName);
    //     gridConfig['onToolbarPreparing'] = (e) => {
    //         getToolBarConfig(e, self, self.sfeOperationsGridContainer, self.sfeOperationsListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
    //         // if ( !self.internalUserOrAdmin ) {
    //         //     let mr = {
    //         //         location: "after",
    //         //         widget: "dxButton",
    //         //         options: {
    //         //             hint: self.vari[0].REFRESH,
    //         //             icon: "refresh",
    //         //             onClick: function (e) {
    //         //                 self.refreshData();
    //         //             }
    //         //         }
    //         //     };
    //         //     e.toolbarOptions.items.push(mr);
    //         // }
    //     }
    //     return gridConfig;
    // }

    // changeSelectedOpRow(selectedRow) {
    //     $log.info("changeSelectedRow enter");
    // 	if (this.domain.originalOperationGridData) {
    //         let dataGrid = getGridInstance(this.domain.opGridController);
    //         dataGrid.selectRows(selectedRow, false);
    // 	}
    // }

    openWarningModel () {
        angular.element( "#sfeOperationListWarnModel" ).modal( "show" );
    }

    priorStepOrdersIncomplete ( row ) {
        if ( row && this.workOrderOperationsList && this.workOrderOperationsList.length > 1 ) {
            let selectedRowIndex = this.workOrderOperationsList.indexOf( row );
            for ( let i = 0;i < selectedRowIndex;i++ ) {
                if ( this.workOrderOperationsList[i].operationStatus != "C" ) {
                    break;
                }
            }
            return true;
        }
        return false;
    }

    warningClickOk () {
    }

    cleanup(eventType, event) {
        switch (eventType) {
            case "stateChange": {
                const goingToState = super.getGoingToState();
                if (this.domain.isMultipleOperationStepSelected && goingToState.startsWith('app.shopfloorexecution') && !goingToState.endsWith('sfelist')) {
                    this.domain.messageDialogBoxService.show(this.getVariMessage("SELECT_SINGLE_STEP_BEFORE_CHANGING_TAB"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    event.preventDefault();
                    break;
                }
                break;
            }
            default:
                break;
        }
        return true;
    }
}

export default SfeListController;
