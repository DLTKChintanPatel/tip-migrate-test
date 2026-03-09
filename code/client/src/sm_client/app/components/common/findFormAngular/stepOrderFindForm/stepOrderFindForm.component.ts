import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormButtonRowComponent } from '../genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { GetGWorkOrderOperationStepsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getGWorkOrderOperationStepsListRequestDTO.model';
import { FindFormGWorkOrderOperationStepsDTO } from 'src/sm_client/app/common/dataservice/dto/findFormGWorkOrderOperationStepsDTO.model';

@Component({
  selector: 'tip-step-order-find-form',
  templateUrl: './stepOrderFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})

export class StepOrderFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<StepOrderFindFormEventType>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<FindFormGWorkOrderOperationStepsDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
    multipleSelect?: boolean;
    stepOrderRowData?: {};
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'stepOrderFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption:   this.lang()?.WORK_ORDER,
            },
            {
                alignment: 'center',
                dataField: 'auditTrailRevision',  // TFS-2506375: Renamed from routeRev to match backend
                caption:   this.lang()?.AUDIT_TRAIL_REVISION,  // TFS-2506375: Updated caption from ROUTE_REVISION
            },
            {
                alignment: 'center',
                dataField: 'operationCode',
                caption:   this.lang()?.OPERATION_CODE,
            },
            {
                alignment: 'center',
                dataField: 'stepOrder',
                caption:   this.lang()?.STEP_ORDER,
            },
            {
                alignment: 'center',
                dataField: 'stepOrderSub',
                caption:   this.lang()?.SUB_STEP_ORDER,
            }
    ];

        return columns;
    }

    findStepOrder(workOrder?: any, operationCode?: string, apliesToFilter?: any, additionalParams?: any) {
        // Add query method here
        this.gridInfo.gridData = [];
        let params : GetGWorkOrderOperationStepsListRequestDTO = {
            workOrder:             workOrder,
            operationCode:         operationCode,
            businessUnit:          this.userData.businessUnit,
            fromWorkOrderHoldStep: additionalParams.fromWorkorderHoldStep,
            appliesToIp: additionalParams?.appliesToIp === true ? 'T' : additionalParams?.appliesToIp === false ? 'F' : undefined,
            appliesToSn: additionalParams?.appliesToSn === true ? 'T' : additionalParams?.appliesToSn === false ? 'F' : undefined,
            ...apliesToFilter
        };

        this.angularDataService.findWorkOrderOperationStepsListFormView(params).subscribe(data =>{
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data?.operationCodeList.length > 0) {
                    this.gridInfo.gridData = data.operationCodeList;
                    this.stepOrderRowData = this.gridInfo.gridData.find(row => row.stepOrder == data.workOrderHoldStepOrder && row.stepOrderSub == data.workOrderHoldStepOrderSub);
                    this.findFormComponent.navigateToListTab();
                } else {
                    let warningMessage = this.lang()?.NO_ROUTING_EXISTS_FOR_WORK_ORDER_STEP;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    clickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.stepOrderRowData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(workOrder?: any, operationCode?: any, apliesToFilter?: any, multiSelect?: boolean, fromWorkOrderHoldStep?: boolean) {
        let additionalParams = {
            multipleSelection: multiSelect ? multiSelect : false,
            fromWorkorderHoldStep: fromWorkOrderHoldStep ? fromWorkOrderHoldStep : false
        }
        this.clearFields();
        this.multiSelect = multiSelect ? multiSelect : false;
        if (workOrder) {
            this.multipleSelect = additionalParams.multipleSelection;
            this.findStepOrder(workOrder, operationCode, apliesToFilter, additionalParams);
            this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        } else {
            let warningMessage = this.lang()?.PLEASE_ENTER_VALID_WORK_ORDER_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
        }
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

export type StepOrderFindFormEventType = FindFormGWorkOrderOperationStepsDTO[];

type FindFormDataType = {
    findFormValue?: string;
}// Missing CommonModule export
