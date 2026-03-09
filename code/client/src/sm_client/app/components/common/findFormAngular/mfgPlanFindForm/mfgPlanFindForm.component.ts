import { Component, EventEmitter, OnInit, Output, ViewChild, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormButtonRowComponent } from '../genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { GManufacturingPlan } from "src/sm_client/app/common/dataservice/domain/gManufacturingPlan.model";
import { ManufacturingPlanListRequestDTO } from "src/sm_client/app/common/dataservice/dto/manufacturingPlanListRequestDTO.model";

@Component({
  selector: 'tip-mfg-plan-find-form',
  templateUrl: './mfgPlanFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})

export class MfgPlanFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<GManufacturingPlan[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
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
		let gridContainer = 'mfgPlanFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   this.lang()?.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   this.lang()?.PART_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'mrbRevision',
                "caption":   this.lang()?.MRB_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   this.lang()?.ALTERNATE,
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   this.lang()?.PLAN_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   this.lang()?.PLAN_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'planningApprovalType',
                "caption":   this.lang()?.PLANNING_APPROVAL_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT,
            }
    ];

        return columns;
    }

    queryFindFormData() {
        this.gridInfo.gridData = [];
        let params : ManufacturingPlanListRequestDTO = {
            "partNumber":           this.findFormData.partNumber,
            "partRevision":         this.findFormData.partRevision,
            "mrbRevision":          this.findFormData.mrbRevision,
            "alternate":            this.findFormData.alternate,
            "planNumber":           this.findFormData.planNumber,
            "planRevision":         this.findFormData.planRevision,
            "planningApprovalType": this.findFormData.planningApprovalType,
            "rStatus":              'A',
            "businessUnit":         this.userData.businessUnit,
            "planApprovalStatus":   this.findFormData.planApprovalStatus,
            "useCase":              this.findFormData.useCase
        };
        this.angularDataService.getManufacturingPlanList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.manufacturingPlanList;
                this.findFormComponent.navigateToListTab();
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
        this.gridInfo.gridData = [];
    }

    showFindForm(params?: any, multiSelect?: boolean) {
	    this.findFormData.planApprovalStatus = params?.planApprovalStatus ? params.planApprovalStatus : null;
	    this.findFormData.useCase = params?.useCase ? params.useCase : null;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    partNumber?: string;
    partRevision?: string;
    mrbRevision?: string;
    alternate?: string;
    planNumber?: number;
    planRevision?: number;
    planningApprovalType?: string;
    planApprovalStatus?: string
    useCase?: string
}// Missing CommonModule export
