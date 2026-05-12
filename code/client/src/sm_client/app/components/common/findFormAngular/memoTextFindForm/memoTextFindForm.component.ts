import { Component, EventEmitter, Input, OnInit, Output, ViewChild, input, signal } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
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
import { FindFormTextAttachmentComponent } from '../genericFindForm/findFormTextAttachment/findFormTextAttachment.component';
import { FindFormTextAttachmentUtils } from '../genericFindForm/findFormTextAttachment/findFormTextAttachment.utils';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { map } from 'rxjs/operators';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { AttachmentCopyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

export interface MemoTextFindFormResponse {
    memoText?: string,
    textAction?: string,
    attachmentGrp?: number
}

@Component({
  selector: 'tip-memo-text-find-form',
  templateUrl: './memoTextFindForm.html',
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
export class MemoTextFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() isStandardText: boolean = false;
    @Input() moduleType: string | undefined;
    @Output() onOkClicked= new EventEmitter<MemoTextFindFormResponse>();
    multiSelect: boolean = false;
    copyToAttachmentDTO: AttachmentRequestDTO;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild(FindFormTextAttachmentComponent) findFormTextAttachmentComponent : FindFormTextAttachmentComponent; // To access components 
    
    modalTitle: string;
    attachmentSettings = signal<TipAttachmentSettings | null>(null);
    editorConfig: any;
    memoText = signal<string | undefined>(undefined);
    memoResponseObj: MemoRequestDTO | null;
    textAction: string;
    addCheckBoxForTextAction: boolean;
    attachmentGrpTemplate: number;
    attachmentGrp: number;
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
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

        if(this.isStandardText) this.modalTitle = this.lang()?.SELECT_STANDARD_TEXT;
        else this.modalTitle = this.lang()?.FIND_AUDIT_OBJECTIVE_COMMENT;

        this.textAction = 'P';
        this.addCheckBoxForTextAction = false;
    }

    prepareAttachmentSettings() {
        this.attachmentSettings.set(FindFormTextAttachmentUtils.getDefaultFindFormAttachmentSettings("G", this.userData));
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
                caption:   this.lang()?.DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT,
            }
    ];

        return columns;
    }

    findMemoText() {
        // Add query method here
        this.gridInfo.gridData = [];
        let params = {
            shortDesc:  this.findFormData.description,
            businessUnit: this.userData.businessUnit,
            moduleType: this.moduleType,
        };
        if (this.moduleType == 'AM') {
            params.moduleType = undefined;
            this.angularDataService.findMemoTextListAM(params).subscribe(data =>{
                if (data?.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.objectiveComments;
                    this.findFormComponent.navigateToListTab();
                }
            });
        } else if (this.moduleType) {
            this.angularDataService.findStandardText(params).subscribe(data =>{
                if (data?.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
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
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.memoText.set(data?.text);
                this.memoResponseObj = data;
                this.attachmentGrp = memoTextRowData.attachmentGrp;
                this.attachmentGrpTemplate = memoTextRowData.attachmentGrpTemplate;
                this.attachmentSettings.set({
                    ...this.attachmentSettings(),
                    businessUnit:      memoTextRowData.businessUnit,
                    attachmentGrp:     0,
                    attachmentGrpList: [memoTextRowData.attachmentGrp, memoTextRowData.attachmentGrpTemplate].filter(g => g),
                    useDmTemplate:     !!memoTextRowData.attachmentGrpTemplate
                });
            }
        });
    }

    async memoTextGridClickOK() {
        let response: MemoTextFindFormResponse = {
            memoText: this.memoText(),
            attachmentGrp: await this.copyAttachments(),
            textAction: this.textAction,
        }
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(response);
    }

    async copyAttachments(): Promise<number> {
        if (!this.copyToAttachmentDTO || !(this.attachmentGrp || this.attachmentGrpTemplate)) {
            return 0;
        }
        if (this.textAction == 'R') {
            this.copyToAttachmentDTO.attachmentGrp = 0;
        }
        const settings = this.attachmentSettings();
        const copyAttachmentsDTO: AttachmentCopyRequestDTO = {
            copyFromAttachmentDTO: {
                moduleType:            settings?.moduleType,
                rStatus:               'A',
                businessUnit:          settings?.businessUnit,
                attachmentGrp:         this.attachmentGrp,
                attachmentGrpTemplate: this.attachmentGrpTemplate
            },
            "copyToAttachmentDTO":   this.copyToAttachmentDTO
        };
        return firstValueFrom(this.angularDataService.copyAttachments(copyAttachmentsDTO));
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

    showFindForm(multiSelect?: boolean, addCheckBoxForText?: boolean, copyToAttachmentDTO?: AttachmentRequestDTO) {
        this.clearFields();
        if (addCheckBoxForText) {
            this.addCheckBoxForTextAction = addCheckBoxForText;
            this.textAction = 'P';
        }
        this.copyToAttachmentDTO = copyToAttachmentDTO;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    description?: string;
}// Missing CommonModule export
