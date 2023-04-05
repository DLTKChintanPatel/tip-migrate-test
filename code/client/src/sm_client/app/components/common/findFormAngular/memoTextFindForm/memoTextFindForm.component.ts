import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { FindFormTextAttachmentComponent } from '../genericFindForm/findFormTextAttachment/findFormTextAttachment.component';
import { FindFormTextAttachmentUtils } from '../genericFindForm/findFormTextAttachment/findFormTextAttachment.utils';
import { TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { MemoRequestDTO } from '../../../../common/dataservice/dto/memoRequestDTO.model';
import { map } from 'rxjs/operators';

export interface MemoTextFindFormResponse {
    memoText?: string,
    textAction?: string,
    attachmentGrp?: number,
    attachmentSettings?: TipAttachmentSettings
}

@Component({
  selector: 'tip-memo-text-find-form',
  templateUrl: './memoTextFindForm.html'
})
export class MemoTextFindFormComponent implements OnInit {
	@Input() lang: any;
    @Input() isStandardText: boolean = false;
    @Input() moduleType: string | undefined;
    @Output() onOkClicked= new EventEmitter<MemoTextFindFormResponse>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild(FindFormTextAttachmentComponent) findFormTextAttachmentComponent : FindFormTextAttachmentComponent; // To access components 
    
    modalTitle: string;
    attachmentSettings: TipAttachmentSettings;
    editorConfig: any;
    memoText: string | undefined;
    memoResponseObj: MemoRequestDTO | null;
    textAction: string;
    addCheckBoxForTextAction: boolean;
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
        this.prepareAttachmentSettings();
        this.prepareEditorConfig();

        if(this.isStandardText) this.modalTitle = this.lang.SELECT_STANDARD_TEXT;
        else this.modalTitle = this.lang.FIND_AUDIT_OBJECTIVE_COMMENT;

        this.textAction = 'P';
        this.addCheckBoxForTextAction = false;
    }

    prepareAttachmentSettings() {
        this.attachmentSettings = FindFormTextAttachmentUtils.getDefaultFindFormAttachmentSettings("G", this.userData);
    }
    
    prepareEditorConfig() {
        this.editorConfig = FindFormTextAttachmentUtils.getDefaultFindFormTextEditorConfig();
    }

    prepareGridInfo() {
		let gridContainer = 'memoTextFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.memoTextGridClickOK.bind(this), this.getMemoTextAndAttachment.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'shortDesc',
                caption:   this.lang.DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang.BUSINESS_UNIT,
            },
        ];

        return columns;
    }

    findMemoText() {
        // Add query method here
        this.gridInfo.gridData = [];
        let params = {
            description:  this.findFormData.description,
            businessUnit: this.userData.businessUnit,
            moduleType: this.moduleType,
        };
        if (this.moduleType == 'AM') {
            params.moduleType = undefined;
            this.angularDataService.findMemoTextListAM(params).subscribe(data =>{
                if (data?.message) {
                    let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.objectiveComments;
                    this.findFormComponent.navigateToListTab();
                }
            });
        } else if (this.moduleType) {
            this.angularDataService.findStandardText(params).subscribe(data =>{
                if (data?.message) {
                    let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.objectiveComments;
                    this.findFormComponent.navigateToListTab();
                }
            });
        }
    }

    getMemoText(memoTextRowData) {
        let params : MemoRequestDTO = {
            businessUnit: memoTextRowData.businessUnit,
            rStatus:      "A",
        };
        //Memo Text related to module AM
        if (this.moduleType == 'AM') {
            params.moduleType = "AM";
            params.mtsn =   memoTextRowData.objCommentMtsn;
        } else if (this.moduleType) {
            params.moduleType = "G";
            params.mtsn = memoTextRowData.standardTextMtsn;
        }
        this.angularDataService.getMemoText(params).pipe(map(response => response.body)).subscribe(data =>{
            if (data?.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.memoText = data?.text;
                this.memoResponseObj = data;
                this.attachmentSettings.attachmentGrp = memoTextRowData.attachmentGrp;
            }
        });
    }

    memoTextGridClickOK() {
        let response: MemoTextFindFormResponse = {
            memoText: this.memoText,
            attachmentGrp: this.attachmentSettings.attachmentGrp,
            attachmentSettings: this.attachmentSettings,
            textAction: this.textAction,
        }

        this.onOkClicked.emit(response);
        this.findFormComponent.hideFindForm();
    }

    getMemoTextAndAttachment(rowData) {
        this.getMemoText(rowData);
    }

    memoTextGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean, addCheckBoxForText?: boolean) {
        this.clearFields();
        if (addCheckBoxForText) {
            this.addCheckBoxForTextAction = addCheckBoxForText;
            this.textAction = 'P';
        }
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    description?: string;
}