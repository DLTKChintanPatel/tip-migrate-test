import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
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
import { GSubscriptionIdent } from 'src/sm_client/app/common/dataservice/domain/gSubscriptionIdent.model';
import { FindFormTextAttachmentUtils } from '../genericFindForm/findFormTextAttachment/findFormTextAttachment.utils';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Properties } from "devextreme/ui/html_editor";
import { TaskPlanTemplateLowerDTO } from 'src/sm_client/app/common/dataservice/dto/taskPlanTemplateLowerDTO.model';
import { FindFormTextAttachmentComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormTextAttachment/findFormTextAttachment.component';

@Component({
  selector: 'tip-nc-task-code-find-form',
  templateUrl: './ncTaskCodeFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule,
        FindFormTextAttachmentComponent
    ]
})
export class NcTaskCodeFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<NcTaskCodeFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: NcTaskCodeFindFormType;
    userData: any;
    gridInfo: FindFormGridInfo<GSubscriptionIdent> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    attachmentSettings: TipAttachmentSettings;
    editorConfig: Properties;
    memoText: String;
    
	constructor(private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.userData = angularDataService.getUser().getUserData();
	}

    ngOnInit(): void {
        this.prepareGridInfo();
        this.prepareAttachmentSettings();
        this.prepareEditorConfig();
    }

    prepareGridInfo() {
		let gridContainer = "taskCodeListGridContainer";
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                gridContainer, 
                this.getNcTaskCodeListGridColumns(), 
                this.multiSelect, 
                this.ncTaskCodeGridClickOK.bind(this),
                this.getMemoTextAndAttachment.bind(this)
                ),
            "gridData":         []
        }
    }

    getMemoTextAndAttachment(data) {
        this.attachmentSettings.attachmentGrp = data.attachGrpTaskPlan;
        this.attachmentSettings.businessUnit = data.businessUnit;
        this.memoText = data.memoText;
    }

    getNcTaskCodeListGridColumns() {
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
                "dataField": 'skillLevel',
                "caption":   this.lang()?.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            }
    ];

        return columns;
    }

    findNcTaskCode() {
        this.gridInfo.gridData = [];
        let params = {
            "taskCode":     this.findFormData.taskCode,
            "taskDesc":     this.findFormData.taskDesc,
            "businessUnit": this.userData.businessUnit,
            "skillLevel":   this.findFormData.skillLevel
        };
        this.angularDataService.findTaskCodeList(params)
            .subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.taskCodeList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    prepareAttachmentSettings() {
        this.attachmentSettings = FindFormTextAttachmentUtils.getDefaultFindFormAttachmentSettings("NC", this.userData);
    }
    
    prepareEditorConfig() {
        this.editorConfig = FindFormTextAttachmentUtils.getDefaultFindFormTextEditorConfig();
    }

    ncTaskCodeGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    ncTaskCodeGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.clearFields();
        this.multiSelect = multiSelect ? multiSelect : false;
    }
}

type NcTaskCodeFindFormType = {
    taskCode?: string;
    taskDesc?: string;
    skillLevel?: string;
}

export type NcTaskCodeFindFormEvent = TaskPlanTemplateLowerDTO[];
