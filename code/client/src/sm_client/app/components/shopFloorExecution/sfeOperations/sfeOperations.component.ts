import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, viewChild } from "@angular/core";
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
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SfeOperationsComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy, AfterViewInit {
    
    fromState: string;

    // ViewChild as signal
    sfeOperationsDataGrid = viewChild<GridComponent>('sfeOperationGrid');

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
        const operationsGrid = this.sfeOperationsDataGrid();
        if (operationsGrid) {
            this.domain.sfeOperationsGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.domain.opGridController, this.domain.sfeOperationsGenericName,
                operationsGrid.getGridInstance());
            this.domain.sfeOperationsDataGrid = operationsGrid;
            this.domain.opGridConfig = this.opListGetGridConfig();
        }
    }

    openWarningModel () {
        showModal("#sfeOperationListWarnModel");
    }

    warningClickOk (): void {
    }

    cleanup(eventType?: CleanUpEvents,  transitionInfo?: StateTransitionInfo): boolean {
        switch (eventType) {
            case "stateChange": {
                const goingToState = transitionInfo.goingToState;
                if (this.domain.isMultipleOperationStepSelected() && goingToState.startsWith('/app/shopfloorexecution') && !goingToState.endsWith('sfelist')) {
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
