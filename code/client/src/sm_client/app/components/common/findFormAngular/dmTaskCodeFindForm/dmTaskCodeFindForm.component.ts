import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../findForm/findFormGrid/findFormGrid.utils';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../findForm/findForm.types';
import { FindFormComponent } from '../findForm/findForm.component';
import { FindFormGridComponent } from '../findForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { GSubscriptionIdent } from '../../../../common/dataservice/domain/gSubscriptionIdent.model';
import { triStateCheckBoxToggled, prepareCheckboxParams } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { FindFormTextAttachmentUtils } from '../FindForm/findFormTextAttachment/findFormTextAttachment.utils';
import { TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Properties } from "devextreme/ui/html_editor";

@Component({
  selector: 'tip-dm-task-code-find-form',
  templateUrl: './dmTaskCodeFindForm.html'
})
export class DmTaskCodeFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<GSubscriptionIdent[]>();
    multiSelect: boolean = false;
    findFormData: DmTaskCodeFindFormType;
    userData: any;
    gridInfo: FindFormGridInfo<GSubscriptionIdent> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    fromDmModule: boolean;
    fromAPQModule: boolean;
    fromCmModule: boolean;
    attachmentSettings: TipAttachmentSettings;
    editorConfig: Properties;
    memoText: String;
    
	constructor(private dataService: DataService, private messageDialogBoxService: MessageDialogBoxService, private angularDataService: AngularDataService) {
		this.findFormData = {}
        this.userData = dataService.getUser().getUserData();
	}

    ngOnInit(): void {
        this.prepareGridInfo();
        this.prepareAttachmentSettings();
        this.prepareEditorConfig();
    }

    prepareGridInfo() {
        this.gridInfo = {
            "gridContainer":    "taskCodeListGridContainer",
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                this.gridInfo.gridContainer, 
                this.getDmTaskCodeListGridColumns(), 
                this.multiSelect, 
                this.dmTaskCodeGridClickOK.bind(this),
                this.getMemoTextAndAttachment.bind(this)
                ),
            "gridData":         []
        }
    }

    getMemoTextAndAttachment (data) {
        if (data) {
            this.attachmentSettings.attachmentGrp = data.attachGrpTaskPlan;
            this.attachmentSettings.businessUnit = data.businessUnit;
            this.memoText = data.stringTaskPlanMtsn;
        }
    }

    filterGridColumns(columns) {
        let activeModuleColumn = '';
        let columnsToDelete = [
            'appliesToDM',
            'appliesToAPQ',
            'appliesToCM',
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

        return columns;
    }

    getDmTaskCodeListGridColumns() {
        let columns: TipGridColumn[]  = [
            {
                alignment: 'center',
                dataField: 'taskCode',
                caption:   this.lang.TASK_CODE
            },
            {
                alignment: 'center',
                dataField: 'taskDesc',
                caption:   this.lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'appliesToDM',
                caption:   this.lang.APPLIES_TO_DM
            },
            {
                alignment: 'center',
                dataField: 'appliesToAPQ',
                caption:   this.lang.APPLIES_TO_APQ
            },
            {
                alignment: 'center',
                dataField: 'appliesToCM',
                caption:   this.lang.APPLIES_TO_CM
            },
            {
                alignment:          'center',
                dataField:          'header',
                caption:            this.lang.HEADER,
                dataType:           'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.header == 'T') ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'taskPlanCompletion',
                caption:   this.lang.TASK_COMPLETION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang.BUSINESS_UNIT
            },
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
                    let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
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

    prepareAttachmentSettings() {
        this.attachmentSettings = FindFormTextAttachmentUtils.getDefaultFindFormAttachmentSettings("G", this.userData);
    }
    
    prepareEditorConfig() {
        this.editorConfig = FindFormTextAttachmentUtils.getDefaultFindFormTextEditorConfig();
    }

    dmTaskCodeGridClickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    dmTaskCodeGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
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

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    showFindForm(fromModule: string, multiSelect?: boolean) {
        this.findFormComponent.showFindForm();
        this.clearFields();
        this.multiSelect = multiSelect ? multiSelect : false;
        if (fromModule == 'DM') {
            this.fromDmModule = true;
            this.findFormData.appliesToDM = true;
        } else if (fromModule == 'APQ') {
            this.fromAPQModule = true;
            this.findFormData.appliesToAPQ = true;
        }  else if (fromModule == 'CM') {
            this.fromCmModule = true;
            this.findFormData.appliesToCM = true;
        }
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