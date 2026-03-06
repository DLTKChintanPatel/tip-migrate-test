import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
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
import { CaTaskPlanTemplateUpperDTO } from 'src/sm_client/app/common/dataservice/dto/caTaskPlanTemplateUpperDTO.model';
import { CaTaskPlanTemplateLowerDTO } from 'src/sm_client/app/common/dataservice/dto/caTaskPlanTemplateLowerDTO.model';

@Component({
  selector: 'tip-ca-task-plan-template-find-form',
  templateUrl: './caTaskPlanTemplateFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormButtonRowComponent,
        FindFormComponent,
        FindFormGridComponent,
        FormsModule
    ]
})

export class CaTaskPlanTemplateFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<CaTaskPlanTemplateUpperDTO[]>();
    multiSelect: boolean = false;
    findFormData: CaTaskPlanTemplateFindFormType;
    userData: any;
    caTaskPlanTemplateUpperGridInfo: FindFormGridInfo<CaTaskPlanTemplateUpperDTO> = {};
    caTaskPlanTemplateLowerGridInfo: FindFormGridInfo<CaTaskPlanTemplateLowerDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    caTaskPlanTemplateMRUValues: string[];
    caTaskPlanTemplateLowerData: CaTaskPlanTemplateLowerDTO[][];
    
	constructor(private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.userData = angularDataService.getUser().getUserData();
        this.caTaskPlanTemplateMRUValues = this.angularDataService.getMRUList("caTaskPlanTemplateMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = "caTaskPlanTemplateUpperListGridContainer";
        this.caTaskPlanTemplateUpperGridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                gridContainer, 
                this.getCaTaskPlanTemplateUpperListGridColumns(), 
                this.multiSelect, 
                this.caTaskPlanTemplateGridClickOK.bind(this)
                ),
            "gridData":         []
        }
		gridContainer = "caTaskPlanTemplateLowerListGridContainer";
        this.caTaskPlanTemplateLowerGridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                gridContainer, 
                this.getCaTaskPlanTemplateLowerListGridColumns(), 
                this.multiSelect,
                ),
            "gridData":         []
        }
        this.caTaskPlanTemplateUpperGridInfo.gridConfig.onSelectionChanged = (e) => {
            if (this.findFormGridComponent.getSelectedRows().length === 1) {
                let index = this.caTaskPlanTemplateUpperGridInfo.gridData.indexOf(this.findFormGridComponent.getSelectedRows()[0]);
                if(index != -1){
                    this.caTaskPlanTemplateLowerGridInfo.gridData = this.caTaskPlanTemplateLowerData[index];
                }
            } else {
                this.caTaskPlanTemplateLowerGridInfo.gridData = [];
            }
        }
    }

    getCaTaskPlanTemplateUpperListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'templateName',
                "caption":   this.lang()?.TASK_PLAN_TEMPLATE
            },
            {
                "alignment": 'center',
                "dataField": 'templateDesc',
                "caption":   this.lang()?.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    getCaTaskPlanTemplateLowerListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'correctCode',
                "caption":   this.lang()?.CORRECTIVE_ACTION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'correctDesc',
                "caption":   this.lang()?.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   this.lang()?.TASK_SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   this.lang()?.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   this.lang()?.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'assignedTo',
                "caption":   this.lang()?.ASSIGNED_TO
            }
        ];

        return columns;
    }

    findCaTaskPlanTemplate() {
        this.caTaskPlanTemplateUpperGridInfo.gridData = [];
        if (this.findFormData.templateName) {
            this.angularDataService.addMRUEntry("caTaskPlanTemplateMRU", this.findFormData.templateName);
        }
        let params = {
            "templateName": this.findFormData.templateName || null,
            "templateDesc": this.findFormData.templateDesc || null,
            "businessUnit": this.userData.businessUnit,
            "RStatus":      'A'
        };

        this.angularDataService.getCaTaskPlanTemplateList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.caTaskPlanTemplateUpperGridInfo.gridData = data.taskPlanTemplates.map(record =>  record.taskPlanTemplateUpper);
                    this.caTaskPlanTemplateLowerData = data.taskPlanTemplates.map(record =>  record.taskPlanTemplateLower);
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    caTaskPlanTemplateGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    caTaskPlanTemplateGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.caTaskPlanTemplateUpperGridInfo.gridData = [];
        this.caTaskPlanTemplateLowerGridInfo.gridData = [];
        this.caTaskPlanTemplateLowerData = [];
    }

    isOkDisable() {
        return !(this.caTaskPlanTemplateUpperGridInfo?.gridData?.length > 0);
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, null);
        this.clearFields();
        this.multiSelect = multiSelect ? multiSelect : false;
    }
}

type CaTaskPlanTemplateFindFormType = {
    templateName?: string;
    templateDesc?: string;
}// Missing CommonModule export
