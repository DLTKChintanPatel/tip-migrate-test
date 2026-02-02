import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { ShopFloorExecutionDomain } from "../shopFloorExecution.domain";
import { ShopFloorExecutionService } from "../shopFloorExecution.service";
import { ShopFloorExecutionCommonController } from "../shopFloorExecutionCommon.controller";
import { SfeOperationsService } from "./sfeOperations.service";

@Component({
    selector: "sfe-operations",
    templateUrl: "./sfeOperations.html",
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ]
})
export class SfeOperationsComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy, AfterViewInit {
    
    fromState: string;
    @ViewChild("sfeOperationGrid") sfeOperationsDataGrid: GridComponent;

    constructor(public sfeOperationsService: SfeOperationsService, public domain: ShopFloorExecutionDomain, public tipSharedService: TipSharedService, 
        public shopFloorExecutionService: ShopFloorExecutionService, router: Router) {
        super("sfeOperations", domain, tipSharedService, shopFloorExecutionService, tipSharedService.navigationService, router);
    }
    ngOnInit(): void {
        this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
        this.domain.sfeOperationsGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SFE_OPERATIONS_LIST_GENERIC_NAME;
        super.viewTimeEnable( );
        //this.sfeOperationsGridData = [];
        // this.fromBroadcast= false
        // if(this.internalUserOrAdmin){
        //     this.qyeryButton = true;
        // }else{
        //     this.qyeryButton = false;
        // }
        this.domain.tab = 'OP';

        var self = this;

        this.subscribeToEventQueueService(this.domain, "LOAD_OPERATIONS", () => {
            //self.loadOperationsList();
        });

        //this.loadOperationsList();
        this.hideSideBar();
        this.domain.fullScreenDisable = true;
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes('sfeoperations') 
            && !this.tipSharedService.stateInfoService.getPreviousState().includes('sfeinstructions')) {
            this.domain.dispatchEvent("CHECK_OP_VALIDATION");
        }
        super.activate();
        this.domain.refreshPromise.then(() => {
            this.focusElementById("barCodeInput", 0);
        });
    }
    ngOnDestroy(): void{
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        if ( this.vari ) {
            // this.sfeOperationsGridConfig = this.listGetGridConfig(this);
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', ()=> {
                this.vari = this.angularDataService.returnLanguage();
                // self.sfeOperationsGridConfig = self.listGetGridConfig(self);
            } );
        }
        this.domain.sfeOperationsGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.domain.opGridController, this.domain.sfeOperationsGenericName, 
            this.sfeOperationsDataGrid.getGridInstance());
        this.domain.sfeOperationsDataGrid = this.sfeOperationsDataGrid;
        this.domain.opGridConfig = this.opListGetGridConfig();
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
        showModal("#sfeOperationListWarnModel");
    }

    //This method has no usage
    // priorStepOrdersIncomplete ( row ) {
    //     if ( row && this.workOrderOperationsList && this.workOrderOperationsList.length > 1 ) {
    //         let selectedRowIndex = this.workOrderOperationsList.indexOf( row );
    //         for ( let i = 0;i < selectedRowIndex;i++ ) {
    //             if ( this.workOrderOperationsList[i].operationStatus != "C" ) {
    //                 break;
    //             }
    //         }
    //         return true;
    //     }
    //     return false;
    // }

    warningClickOk (): void {
    }

    cleanup(eventType?: CleanUpEvents,  transitionInfo?: StateTransitionInfo): boolean {
        switch (eventType) {
            case "stateChange": {
                const goingToState = transitionInfo.goingToState;
                if (this.domain.isMultipleOperationStepSelected && goingToState.startsWith('/app/shopfloorexecution') && !goingToState.endsWith('sfelist')) {
                    this.messageDialogBoxService.show(this.getVariMessage("SELECT_SINGLE_STEP_BEFORE_CHANGING_TAB"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            }
            default:
                break;
        }
        return true;
    }
}
