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
import { Properties } from "devextreme/ui/html_editor";
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { FindFormTextAttachmentUtils } from '../genericFindForm/findFormTextAttachment/findFormTextAttachment.utils';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { GStandardDisp } from 'src/sm_client/app/common/dataservice/domain/gStandardDisp.model';
import { map } from 'rxjs/operators';
import { FindFormTextAttachmentComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormTextAttachment/findFormTextAttachment.component';

@Component({
  selector: 'tip-standard-disposition-find-form',
  templateUrl: './standardDispositionFindForm.html',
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

export class StandardDispositionFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<any>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GStandardDisp> = {};

    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

    editorConfig: Properties;
    attachmentSettings: TipAttachmentSettings;
    memoText: string;
    copyToAttachmentDTO: AttachmentRequestDTO;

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
		let gridContainer = 'standardDispositionFindFormGridContainer';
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

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'shortDesc',
                "caption":   this.lang()?.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   this.lang()?.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'ndate',
                "dataType":  'date',
                "caption":   this.lang()?.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    queryFindFormData() {
        // Add query method here
        this.gridInfo.gridData = [];
          let params = {
            "shortDesc":    this.findFormData.shortDesc ? this.findFormData.shortDesc : "",
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        this.angularDataService.getStandardDispositionList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.dispositionRecordList;
                this.findFormComponent.navigateToListTab();

            }
        });
    }

    clickOK() {

        let rowdata = this.findFormGridComponent.getSelectedRows();
        rowdata['memoText'] = this.memoText;
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(rowdata);
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
        this.memoText = "";
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    getMemoTextAndAttachment (rowdata) {
        let param = {
             "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         rowdata.standDispMtsn,
            "businessUnit": rowdata.businessUnit
        };
        this.attachmentSettings.attachmentGrp = rowdata.attachmentGrp;
        
        this.angularDataService.getMemo( param ).pipe(
            map(response => response.body)
        ).subscribe( data => {
            if ( data.message ) {
                this.memoText = "";
            } else {
                this.memoText = data.text;
            }
        });
    }

}

type FindFormDataType = {
    shortDesc?: string;
}
