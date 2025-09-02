import {Component, EventEmitter, Input, OnInit, Output, ViewChild, ElementRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { StandardTextListRequestDTO } from "src/sm_client/app/common/dataservice/dto/standardTextListRequestDTO.model";
import { GStandardText } from "src/sm_client/app/common/dataservice/domain/gStandardText.model";
import { TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { Properties } from "devextreme/ui/html_editor";
import { FindFormTextAttachmentUtils } from "../genericFindForm/findFormTextAttachment/findFormTextAttachment.utils";
import { FindFormTextAttachmentComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormTextAttachment/findFormTextAttachment.component';

@Component({
  selector: 'tip-ca-std-texts-find-form',
  templateUrl: './caStdTextsFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        FindFormGridComponent,
        GridComponent,
        FindFormTextAttachmentComponent
    ]
})

export class CaStdTextsFindFormComponent implements OnInit{
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<GStandardText[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    editorConfig: Properties;
    @ViewChild('findFormElement', { static: false }) findFormElement: ElementRef;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    currentStdTextCode: string;
    caStdTextCommentsModel: string;
    caStdTextAttachmentSettings: TipAttachmentSettings;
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
		let gridContainer = "caStdTextsFindFormGridContainer";
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":        new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(),
                                                    this.multiSelect, this.clickOK.bind(this), this.getMemoTextAndAttachment.bind(this)),
            "gridData":         []
        }
    }

    prepareAttachmentSettings() {
        this.caStdTextAttachmentSettings = FindFormTextAttachmentUtils.getDefaultFindFormAttachmentSettings("G", this.userData);
    }

    prepareEditorConfig() {
        this.editorConfig = FindFormTextAttachmentUtils.getDefaultFindFormTextEditorConfig();
    }

    getMemoTextAndAttachment (rowData) {
        this.currentStdTextCode = rowData.messagenum;
        let param = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         rowData.standMessMtsn,
            "businessUnit": rowData.businessUnit
        };
        this.caStdTextAttachmentSettings.attachmentGrp = rowData.attachmentGrp;
        if (param.mtsn != null && param.mtsn != 0) {
            this.angularDataService.getFindFormMemo(param).subscribe(data => {
                if ( data.message ) {
                    this.caStdTextCommentsModel = "";
                } else {
                    this.caStdTextCommentsModel = data.memoHtml;
                }
            });
        } else {
            this.caStdTextCommentsModel = "";
        }
    }

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'messagenum',
                "caption":   this.lang.STANDARD_TEXT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    queryFindFormData() {
        this.gridInfo.gridData = [];

        let params : StandardTextListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "standardText": {
                "businessUnit": this.userData.businessUnit,
            }
        };

        this.angularDataService.getStandardTextListForCa(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                data.standardTextList.forEach(row => {
                    row['messagenum'] = row.shortDesc;
                    row['standMessMtsn'] = row.standardTextMtsn;
                });
                this.gridInfo.gridData = data.standardTextList;
                ($(this.findFormElement.nativeElement) as any).modal('show');
            }
        });
    }

    clickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
        this.hideFindForm();
    }

    clickCancel() {
        this.hideFindForm();
        this.clearFields();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.multiSelect = multiSelect ? multiSelect : false;
        this.queryFindFormData();
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    hideFindForm() {
        ($(this.findFormElement.nativeElement) as any).modal('hide');
    }
}

type FindFormDataType = {
}
