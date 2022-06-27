import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../findForm/findFormGrid/findFormGrid.utils';
import { FindFormTextAttachmentUtils } from '../findForm/findFormTextAttachment/findFormTextAttachment.utils';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../findForm/findForm.types';
import { FindFormComponent } from '../findForm/findForm.component';
import { FindFormGridComponent } from '../findForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { Properties } from "devextreme/ui/html_editor";
import { TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

@Component({
  selector: 'tip-standard-text-find-form',
  templateUrl: './standardTextFindForm.html'
})

export class StandardTextFindFormComponent implements OnInit {
	@Input() lang: any;
    @Input() businessUnit: string;
    @Input() module: string;
    @Output() onOkClicked= new EventEmitter<StandardTextFindFormOkClickEvent>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    editorConfig: Properties;
    attachmentSettings: TipAttachmentSettings;
    memoText: string;
    copyToAttachmentDTO: any;
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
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
            "gridContainer":    'standardTextFindFormGridContainer',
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

    getMemoTextAndAttachment (rowdata) {
        let param = {
            "moduleType": 'G',
            "businessUnit": rowdata.businessUnit,
            "rStatus": 'A',
            "mtsn": rowdata.standardTextMtsn
        };
        this.attachmentSettings.attachmentGrp = rowdata.attachmentGrp;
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
                "caption":   this.lang.DESCRIPTION
            },
            {
                "alignment": "center",
                "dataField": 'businessUnit',
                "caption":   this.lang.BUSINESS_UNIT
            }
        ];

        return columns;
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

    queryFindFormData() {
        // Add query method here
        this.gridInfo.gridData = [];

        let params = {
            businessUnit : this.businessUnit,
            module : this.module,
            shortDesc : this.findFormData.shortDesc,
        }

        this.angularDataService.getGStandardText( params ).subscribe( data => {
            if ( data.message ) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.standardRemarks;
                this.findFormComponent.navigateToListTab();
 
            }
        } );
    }

    clickOK() {
        let okClickEvent : StandardTextFindFormOkClickEvent = {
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

    showFindForm(multiSelect?: boolean, copyToAttachmentDTO?: any) {
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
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

type StandardTextFindFormOkClickEvent = {
    memoText: string;
    attachmentGrp: number;
    attachmentGrpUpdated: boolean;
}