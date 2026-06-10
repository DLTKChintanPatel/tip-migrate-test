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
import { FindFormGWorkOrderOperationStepsDTO } from 'src/sm_client/app/common/dataservice/dto/findFormGWorkOrderOperationStepsDTO.model';

@Component({
  selector: 'tip-work-order-operation-steps-find-form',
  templateUrl: './workOrderOperationStepsFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})
export class WorkOrderOperationStepsFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<FindFormGWorkOrderOperationStepsDTO[]>();
    multiSelect: boolean = false;
    findFormData: WorkOrderOperationStepsFindFormType;
    userData: any;
    gridInfo: FindFormGridInfo<FindFormGWorkOrderOperationStepsDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    lookUpParams: any;
    
	constructor(private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.userData = angularDataService.getUser().getUserData();
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = "workOrderOperationStepsListGridContainer";
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                gridContainer, 
                this.getWorkOrderOperationStepsListGridColumns(), 
                this.multiSelect, 
                this.workOrderOperationStepsGridClickOK.bind(this)
                ),
            "gridData":         []
        }
    }

    getWorkOrderOperationStepsListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   this.lang()?.STEP_ORDER,
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   this.lang()?.SUB_STEP_ORDER,
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   this.lang()?.OPERATION_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   this.lang()?.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT,
            }
    ];

        return columns;
    }

    findWorkOrderOperationSteps() {
        this.gridInfo.gridData = [];
        let params = {
            "workOrder":     this.lookUpParams.workOrder,
            "operationCode": this.findFormData.operationCode,
            "operationDesc": this.findFormData.operationDesc,
            "businessUnit":  this.userData.businessUnit,
            "appliesToSn":   'T'
        };
        this.angularDataService.findWorkOrderOperationStepsList(params)
            .subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.operationCodeList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    workOrderOperationStepsGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    workOrderOperationStepsGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
        this.lookUpParams = {};
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    showFindForm(lookUpParams: any, multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.clearFields();
        this.multiSelect = multiSelect ? multiSelect : false;
        this.lookUpParams = lookUpParams;
    }
}

type WorkOrderOperationStepsFindFormType = {
    operationCode?: string;
    operationDesc?: string;
}// Missing CommonModule export
