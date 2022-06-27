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
import { Properties } from "devextreme/ui/html_editor";
import { TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { FindFormTextAttachmentUtils } from '../findForm/findFormTextAttachment/findFormTextAttachment.utils';


@Component({
  selector: 'tip-standard-disposition-find-form',
  templateUrl: './standardDispositionFindForm.html'
})

export class StandardDispositionFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<StandardDispositionFindFormOkClickEvent>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};

    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

    editorConfig: Properties;
    attachmentSettings: TipAttachmentSettings;
    memoText: string;
    copyToAttachmentDTO: any;

	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findFormData = {}
        this.dataService = dataService;
        this.userData = dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo();
        this.prepareAttachmentSettings();
        this.prepareEditorConfig();
    }

    prepareGridInfo() {
        this.gridInfo = {
            "gridContainer":    'standardDispositionFindFormGridContainer',
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(this.gridInfo.gridContainer, this.getGridColumns(), 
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
                "caption":   this.lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   this.lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'ndate',
                "dataType":  'date',
                "caption":   this.lang.DATE_REVISED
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
        // Add query method here
        this.gridInfo.gridData = [];
          let params = {
            "shortDesc":    this.findFormData.shortDesc ? this.findFormData.shortDesc : "",
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        this.angularDataService.getStandardDispositionList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.dispositionRecordList;
                this.findFormComponent.navigateToListTab();

            }
        });
    }

    copyAttachments() {
        var copyAttachmentsDTO = {
            "copyFromAttachmentDTO": {
                "moduleType": this.attachmentSettings.moduleType,
                "rStatus": "A",
                "businessUnit": this.attachmentSettings.businessUnit,
                "attachmentGrp": this.attachmentSettings.attachmentGrp,
            },
            "copyToAttachmentDTO":   this.copyToAttachmentDTO
        };

        // return this.angularDataService.copyAttachments( copyAttachmentsDTO )
        //     .subscribe( result => {
        //         if (result.data) {
        //             return result.data;
        //         } else {
        //             return 0;
        //         }
        //     } );

    return this.angularDataService.copyAttachments(copyAttachmentsDTO);
    }

    clickOK() {
        let okClickEvent : StandardDispositionFindFormOkClickEvent = {
            "memoText":             this.memoText,
            "attachmentGrp":        0,
            "attachmentGrpUpdated": false
        }
        // if ( this.attachmentSettings.attachmentGrp ) {
        //     this.copyAttachments().subcribe(data => {
        //         if (data) {
        //             okClickEvent.attachmentGrp = data;
        //             okClickEvent.attachmentGrpUpdated = true;
        //         }
        //         this.onOkClicked.emit(okClickEvent);
        //     });
        // } else {
        //     this.onOkClicked.emit(okClickEvent);
        // }

        if(this.attachmentSettings.attachmentGrp ) {
            this.copyAttachments().subscribe(res => {
            if(res.copyToAttachmentDTO) {
                 okClickEvent.attachmentGrp = res.copyToAttachmentDTO.attachmentGrp;
                 okClickEvent.attachmentGrpUpdated = true;
                }
                this.onOkClicked.emit(okClickEvent);
            })

        } else {
            this.onOkClicked.emit(okClickEvent);
        }
        this.findFormComponent.hideFindForm();
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm();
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
        this.angularDataService.getMemoText( param ).subscribe( data => {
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

type StandardDispositionFindFormOkClickEvent = {
    memoText: string;
    attachmentGrp: number;
    attachmentGrpUpdated: boolean;
}