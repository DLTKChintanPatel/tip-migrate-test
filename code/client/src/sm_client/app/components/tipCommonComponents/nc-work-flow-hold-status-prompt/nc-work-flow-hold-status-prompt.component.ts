import { Component, EventEmitter, Output, ViewChild, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NcWorkflowHoldSerialsDTO } from 'src/sm_client/app/common/dataservice/dto/ncWorkflowHoldSerialsDTO.model';
import { NcWorkflowHoldStatusRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncWorkflowHoldStatusRequestDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import BaseComponentController from '../../baseComponent.controller';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Component({
  selector: 'nc-work-flow-hold-status-prompt',
  templateUrl: './nc-work-flow-hold-status-prompt.component.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class NcWorkFlowHoldStatusPromptComponent extends BaseComponentController {
    @Output() promptOkClicked= new EventEmitter();
	ncWorkflowHoldStatusGridContainer: string;
	parentInfo: NcWorkflowHoldStatusRequestDTO;
    private workFlowResolveFn: () => any;
    private workFlowRejectFn: () => any;
	ncWorkflowHoldStatusGridData: NcWorkflowHoldSerialsDTO[]; 
	ncWorkflowHoldStatusGridConfig: TipGridConfig<NcWorkflowHoldSerialsDTO>; 
    @ViewChild('ncWorkflowHoldStatusGrid') ncWorkflowHoldStatusGrid: GridComponent;

	constructor(public tipSharedService: TipSharedService, router: Router) { 
		super("ncWorkFlowHoldStatusPrompt", tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService, router);

		this.userData = this.angularDataService.getUser().getUserData();
		this.ncWorkflowHoldStatusGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.NC_WORKFLOW_HOLD_STATUS_GRID_CONTAINER;
	}

    configure() {
        this.ncWorkflowHoldStatusGridData = [];
        this.ncWorkflowHoldStatusGridConfig = this.getNcWorkflowHoldStatusGridConfig();
        this.loadNcWorkflowHoldStatusList();
    }

    loadNcWorkflowHoldStatusList() {
        this.tipSharedService.angularDataService.checkSerialsForNcHoldStatusWorkflow(this.parentInfo).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.workFlowRejectFn();
            } else if (data.serialList && data.serialList.length > 0) {
                let showPrompt = true;
                if (this.parentInfo.moduleType == "SFE" || this.parentInfo.moduleType == "IP") {
                    let index = data.serialList.findIndex(row => row.hold == true);
                    if (index < 0) {
                        showPrompt = false;
                    }
                }
                if (showPrompt) {
                    this.ncWorkflowHoldStatusGridData = data.serialList;
                    let warningMessage = this.parentInfo.moduleType == "NC" ?
                        this.getVariMessage("ONE_OR_MORE_SERIAL_UNDER_NC_WORKFLOW_AND_CANT_BE_ADDED_TO_SECOND_NC")
                        : this.getVariMessage("ONE_OR_MORE_SERIAL_UNDER_NC_WORKFLOW_AND_CANT_BE_TRANSACTED") ;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        showModal('#ncWorkFlowHoldStatusPrompt');
                        this.ncWorkflowHoldStatusGrid.getGridInstance().refresh();
                        this.ncWorkflowHoldStatusGrid.getGridInstance().repaint();
                    });
                    this.workFlowRejectFn();
                } else {
                    this.workFlowResolveFn();
                }
            } else {
                this.workFlowResolveFn();
            }
        });
    }

    getNcWorkflowHoldStatusGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncWorkflowHoldStatusGridContainer);
        gridConfig.columns = this.getNcWorkflowHoldStatusGridColumns();
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 550;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };
        
        return gridConfig;
    }

    getNcWorkflowHoldStatusGridColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'serialNumber',
                "caption":      this.lang()?.["SERIAL_NUMBER"],
                "cellTemplate": "serialNumber"
            },
            {
                "alignment":    'center',
                "dataField":    'hold',
                "dataType":     'boolean',
                "caption":      this.lang()?.["HOLD"],
                "cellTemplate": "hold"
            },
            {
                "alignment": 'center',
                "dataField": 'ncNumber',
                "caption":   this.lang()?.["NCNUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption":   this.lang()?.["NC_STATUS"]
            },
            {
                "alignment": 'center',
                "dataField": 'foundStepOrder',
                "dataType":  'number',
                "caption":   this.lang()?.["FOUND_STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'foundStepOrderSub',
                "dataType":  'number',
                "caption":   this.lang()?.["FOUND_SUB_STEP_ORDER"]
            },
            {
                "alignment":    'center',
                "dataField":    'holdStepOrder',
                "dataType":     'number',
                "caption":      this.lang()?.["HOLD_STEP_ORDER"],
                "cellTemplate":"holdStepOrder"
            },
            {
                "alignment":    'center',
                "dataField":    'holdStepOrderSub',
                "dataType":     'number',
                "caption":      this.lang()?.["HOLD_SUB_STEP_ORDER"],
                "cellTemplate": "holdStepOrderSub"
            },
            {
                "alignment":    'center',
                "dataField":    'reworkStepOrder',
                "dataType":     'number',
                "caption":      this.lang()?.["REWORK_REPAIR_BEFORE_STEP_ORDER"],
                "cellTemplate": "reworkStepOrder"
            },
            {
                "alignment":    'center',
                "dataField":    'reworkStepOrderSub',
                "dataType":     'number',
                "caption":      this.lang()?.["REWORK_REPAIR_BEFORE_SUB_STEP_ORDER"],
                "cellTemplate": "reworkStepOrderSub"
            }
        ];
        return columns;
    }

    ncWorkFlowHoldStatusPromptOkClicked() {
        if (this.promptOkClicked) {
            this.promptOkClicked.emit();
        }
    }

	openNcWorkflowHoldStatusPrompt(params: NcWorkflowHoldStatusRequestDTO): Promise<void> {
		this.parentInfo = params;
		this.configure();
		return new Promise<void>((resolve, reject) => 
			{ this.workFlowResolveFn = resolve; this.workFlowRejectFn = reject; });
	}
}
