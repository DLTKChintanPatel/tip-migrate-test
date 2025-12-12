import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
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
import { triStateCheckBoxToggled, prepareCheckboxParams } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { FindFormTextAttachmentUtils } from '../genericFindForm/findFormTextAttachment/findFormTextAttachment.utils';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Properties } from "devextreme/ui/html_editor";
import { GTaskCode } from 'src/sm_client/app/common/dataservice/domain/gTaskCode.model';
import { FindFormTextAttachmentComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormTextAttachment/findFormTextAttachment.component';

@Component({
  selector: 'tip-dm-task-code-find-form',
  templateUrl: './dmTaskCodeFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        DxCheckBoxModule,
        FormsModule,
        FindFormTextAttachmentComponent
    ]
})
export class DmTaskCodeFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<DmTaskCodeFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: DmTaskCodeFindFormType;
    userData: any;
    gridInfo: FindFormGridInfo<GTaskCode> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    fromDmModule: boolean;
    fromAPQModule: boolean;
    fromCmModule: boolean;
    attachmentSettings: TipAttachmentSettings;
    editorConfig: Properties;
    memoText: String;
    
	constructor(private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.userData = angularDataService.getUser().getUserData();
	}

    ngOnInit(): void {
        this.prepareAttachmentSettings();
        this.prepareEditorConfig();
    }

    prepareGridInfo(): void {
		let gridContainer = "taskCodeListGridContainer";
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                gridContainer, 
                this.getDmTaskCodeListGridColumns(), 
                this.multiSelect, 
                this.dmTaskCodeGridClickOK.bind(this),
                this.getMemoTextAndAttachment.bind(this)
                ),
            "gridData":         []
        }
    }

    getMemoTextAndAttachment (data: any): void {
        if (data) {
            this.attachmentSettings.attachmentGrp = data.attachGrpTaskPlan;
            this.attachmentSettings.businessUnit = data.businessUnit;
            this.memoText = data.stringTaskPlanMtsn;
        }
    }

    filterGridColumns(columns: TipGridColumn[]): void {
        let activeModuleColumn = '';
        let columnsToDelete = [
            'appliesToDM',
            'appliesToAPQ',
            'appliesToCM'
    ];
        if (this.fromDmModule) {
            activeModuleColumn = 'appliesToDM';
        } else if (this.fromAPQModule) {
            activeModuleColumn = 'appliesToAPQ';
        } else if (this.fromCmModule) {
            activeModuleColumn = 'appliesToCM';
            columnsToDelete.push('header');
        }
        columnsToDelete.forEach(column => {
            if (column == activeModuleColumn) {
                return;
            }
            let index = columns.findIndex(item => item["dataField"] == column);
            if (index > -1) {
                columns.splice(index, 1);
            }
        });
    }

    getDmTaskCodeListGridColumns() {
        let columns: TipGridColumn[]  = [
            {
                alignment: 'center',
                dataField: 'taskCode',
                caption:   this.lang()?.TASK_CODE
            },
            {
                alignment: 'center',
                dataField: 'taskDesc',
                caption:   this.lang()?.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'appliesToDM',
                caption:   this.lang()?.APPLIES_TO_DM
            },
            {
                alignment: 'center',
                dataField: 'appliesToAPQ',
                caption:   this.lang()?.APPLIES_TO_APQ
            },
            {
                alignment: 'center',
                dataField: 'appliesToCM',
                caption:   this.lang()?.APPLIES_TO_CM
            },
            {
                alignment:          'center',
                dataField:          'header',
                caption:            this.lang()?.HEADER,
                dataType:           'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.header == 'T') ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'taskPlanCompletion',
                caption:   this.lang()?.TASK_COMPLETION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT
            }
    ];
        return columns;
    }

    findDmTaskCode() {
        this.gridInfo.gridData = [];
        let params = {
            "taskCode":     this.findFormData.dmTaskCode,
            "taskDesc":     this.findFormData.taskDesc,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit,
            "header":       prepareCheckboxParams(this.findFormData, "header"),
            "appliesToDM":  prepareCheckboxParams(this.findFormData, "appliesToDM"),
            "appliesToAPQ": prepareCheckboxParams(this.findFormData, "appliesToAPQ"),
            "appliesToCM":  prepareCheckboxParams(this.findFormData, "appliesToCM"),
        };
        this.angularDataService.getMDTaskCode(params)
            .subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.dmTaskCodeList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    prepareAttachmentSettings(): void {
        this.attachmentSettings = FindFormTextAttachmentUtils.getDefaultFindFormAttachmentSettings("G", this.userData);
    }
    
    prepareEditorConfig(): void {
        this.editorConfig = FindFormTextAttachmentUtils.getDefaultFindFormTextEditorConfig();
    }

    dmTaskCodeGridClickOK(): void {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    dmTaskCodeGridClickCancel(): void {
        this.findFormComponent.hideFindForm();
    }

    clearFields(): void {
        this.findFormData = {};
        this.gridInfo.gridData = [];
        if (this.fromDmModule) {
            this.findFormData.appliesToDM = true;
        } else if (this.fromAPQModule) {
            this.findFormData.appliesToAPQ = true;
        } else if (this.fromCmModule) {
            this.findFormData.appliesToCM = true;
        }
    }

    isOkDisable(): boolean {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    showFindForm(fromModule: string, multiSelect?: boolean): void {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
        if (fromModule == 'DM') {
            this.fromDmModule = true;
        } else if (fromModule == 'APQ') {
            this.fromAPQModule = true;
        }  else if (fromModule == 'CM') {
            this.fromCmModule = true;
        }
        this.prepareGridInfo();
        this.clearFields();
        this.filterGridColumns(this.gridInfo.gridConfig.columns);
    }
}

type DmTaskCodeFindFormType = {
    dmTaskCode?: string;
    taskDesc?: string;
    header?: boolean;
    appliesToDM?: boolean;
    appliesToAPQ?: boolean;
    appliesToCM?: boolean;
    taskPlanCompletion?: string;
}

export type DmTaskCodeFindFormEvent = GTaskCode[]
