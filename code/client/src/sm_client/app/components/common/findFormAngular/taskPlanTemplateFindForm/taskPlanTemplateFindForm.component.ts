import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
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
import { triStateCheckBoxToggled } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 

@Component({
  selector: 'tip-task-plan-template-find-form',
  templateUrl: './taskPlanTemplateFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        DxCheckBoxModule,
        FormsModule
    ]
})

export class TaskPlanTemplateFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() appliesTo: string;
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findForm: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    upperGridInfo: FindFormGridInfo<any> = {};
    lowerGridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    taskPlanTemplateMRUValues: string[];
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findForm = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.taskPlanTemplateMRUValues = this.angularDataService.getMRUList("taskPlanTemplateMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
        this.clearFields();
    }

    prepareGridInfo() {
		let gridContainer = 'upperTaskPlanTemplateFindFormGridContainer';
        this.upperGridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getUpperGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }

        gridContainer = 'lowerTaskPlanTemplateFindFormGridContainer';
        this.lowerGridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getLowerGridColumns(), 
                                            this.multiSelect),
            "gridData":         []
        }

        this.upperGridInfo.gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length === 1) {
                this.lowerGridInfo.gridData = e.selectedRowsData[0].templateLower;
            } else {
                this.lowerGridInfo.gridData = [];
            }
        }

    }

    getUpperGridColumns() {
        // Add grid columns here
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

    getLowerGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   this.lang()?.TASK_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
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
                "dataField": 'assignTo',
                "caption":   this.lang()?.ASSIGNED_TO
            }
        ];

        return columns;
    }

    isNullOrUndefined(field) {
        return (field == null || field == undefined);
    }

    queryFindFormData() {

        if (this.findForm.templateName) {
            this.angularDataService.addMRUEntry("taskPlanTemplateMRU", this.findForm.templateName);
        }

        this.upperGridInfo.gridData = [];
        this.lowerGridInfo.gridData = [];

        let params = {
            "templateName": this.findForm.templateName,
            "templateDesc": this.findForm.templateDesc,
            "businessUnit": this.userData.businessUnit,
            "RStatus":      'A',
            "appliesToDM":  this.findForm.appliesToDm ? 'T' : !this.isNullOrUndefined(this.findForm.appliesToDm) ? 'F' : null,
            "appliesToAPQ": this.findForm.appliesToApq  ? 'T' : !this.isNullOrUndefined(this.findForm.appliesToApq) ? 'F' : null,
            "appliesToCM": this.findForm.appliesToCm  ? 'T' : !this.isNullOrUndefined(this.findForm.appliesToCm) ? 'F' : null,

        };

        this.angularDataService.getGTaskPlanTemplates(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                for (let template of data.taskPlanTemplates) {
                     let entry = {};
                     entry = template.gtaskPlanTemplateUpper;
                     entry['templateLower'] = template.gtaskPlanTemplateLower;
                     this.upperGridInfo.gridData.push(template.gtaskPlanTemplateUpper);
                }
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
        this.findForm = {};
        this.upperGridInfo.gridData = [];
        this.lowerGridInfo.gridData = [];
        switch (this.appliesTo) {
            case "DM":
                this.findForm.appliesToDm = true;
                break;
            case "APQ":
                this.findForm.appliesToApq = true;
                break;
            case "CM":
                this.findForm.appliesToCm = true;
                break;
        }
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, null);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.upperGridInfo?.gridData?.length > 0);
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}

type FindFormDataType = {
    templateName?: string;
    templateDesc?: string;
    appliesToDm?: boolean;
    appliesToApq?: boolean;
    appliesToCm?: boolean;
}

