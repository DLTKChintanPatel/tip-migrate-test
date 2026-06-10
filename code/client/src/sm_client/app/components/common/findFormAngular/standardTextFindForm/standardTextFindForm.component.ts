import { Component, EventEmitter, Input, OnInit, Output, ViewChild, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { FindFormTextAttachmentUtils } from '../genericFindForm/findFormTextAttachment/findFormTextAttachment.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { Properties } from "devextreme/ui/html_editor";
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { StandardRemarkDTO } from 'src/sm_client/app/common/dataservice/dto/standardRemarkDTO.model';
import { UserData } from 'src/sm_client/app/common/user/user';
import { StandardRemarkRequestDTO } from 'src/sm_client/app/common/dataservice/dto/standardRemarkRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AttachmentCopyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model';
import { FindFormTextAttachmentComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormTextAttachment/findFormTextAttachment.component';

@Component({
  selector: 'tip-standard-text-find-form',
  templateUrl: './standardTextFindForm.html',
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

export class StandardTextFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() businessUnit: string;
    @Input() module: string;
    @Output() onOkClicked= new EventEmitter<StandardTextFindFormOkClickEvent>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: UserData;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<StandardRemarkDTO> = {};
    editorConfig: Properties;
    attachmentSettings: TipAttachmentSettings;
    memoText: string;
    copyToAttachmentDTO: AttachmentRequestDTO;
    attachmentGrpTemplate: number;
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
        this.prepareGridInfo();
        this.prepareAttachmentSettings();
        this.prepareEditorConfig();
    }

    prepareGridInfo() {
		let gridContainer = 'standardTextFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this), this.getMemoTextAndAttachment.bind(this)),
            "gridData":         []
        }
    }

    prepareAttachmentSettings() {
        this.attachmentSettings = FindFormTextAttachmentUtils.getDefaultFindFormAttachmentSettings("G", this.userData);
    }

    prepareEditorConfig() {
        this.editorConfig = FindFormTextAttachmentUtils.getDefaultFindFormTextEditorConfig();
    }

    getMemoTextAndAttachment(rowdata: StandardRemarkDTO): void {
        const param: MemoRequestDTO = {
            "moduleType": 'G',
            "businessUnit": rowdata.businessUnit,
            "rStatus": 'A',
            "mtsn": rowdata.standardTextMtsn
        };
        this.attachmentGrpTemplate = rowdata.attachmentGrpTemplate;
        this.attachmentSettings.attachmentGrp = rowdata.attachmentGrp;
        this.attachmentSettings.businessUnit = rowdata.businessUnit;
        this.angularDataService.getStandardRemarkMemo( param ).subscribe( data => {
            if ( data.message ) {
                this.memoText = "";
            } else {
                this.memoText = data.text;
            }
        });
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": "center",
                "dataField": 'shortDesc',
                "caption":   this.lang()?.DESCRIPTION
            },
            {
                "alignment": "center",
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    copyAttachments() {
        const copyAttachmentsDTO: AttachmentCopyRequestDTO = {
            "copyFromAttachmentDTO": {
                "moduleType":            this.attachmentSettings.moduleType,
                "rStatus":               "A",
                "businessUnit":          this.attachmentSettings.businessUnit,
                "attachmentGrp":         this.attachmentSettings.attachmentGrp,
                "attachmentGrpTemplate": this.attachmentGrpTemplate
            },
            "copyToAttachmentDTO":   this.copyToAttachmentDTO
        };

    return this.angularDataService.copyAttachments(copyAttachmentsDTO);
    }

    queryFindFormData() {
        // Add query method here
        this.gridInfo.gridData = [];

        const params: StandardRemarkRequestDTO = {
            businessUnit : this.businessUnit || this.userData.businessUnit,
            module : this.module,
            shortDesc : this.findFormData.shortDesc,
        }

        this.angularDataService.getGStandardText( params ).subscribe( data => {
            if ( data.message ) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.standardRemarks;
                this.findFormComponent.navigateToListTab();
 
            }
        } );
    }

    clickOK() {

        let rowdata = this.findFormGridComponent.getSelectedRows();

        let okClickEvent : StandardTextFindFormOkClickEvent = {
            "memoText":             this.memoText,
            "attachmentGrp":        0,
            "attachmentGrpUpdated": false,
            ...rowdata[0]
        }
        this.findFormComponent.hideFindForm();
        if (this.attachmentSettings.attachmentGrp || this.attachmentGrpTemplate) {
            this.copyAttachments().subscribe(res => {
                if(res) {
                 okClickEvent.attachmentGrp = res;
                 okClickEvent.attachmentGrpUpdated = true;
                }
                this.onOkClicked.emit(okClickEvent);
            })

        } else {
            this.onOkClicked.emit(okClickEvent);
        }
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
        this.memoText = "";
    }

    showFindForm(multiSelect?: boolean, copyToAttachmentDTO?: any, module?: any) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
        this.module = module;
        this.copyToAttachmentDTO = copyToAttachmentDTO;
        this.queryFindFormData();
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    shortDesc?: string;
}

export type StandardTextFindFormOkClickEvent = {
    memoText: string;
    attachmentGrp: number;
    attachmentGrpUpdated: boolean;
}// Missing CommonModule export
