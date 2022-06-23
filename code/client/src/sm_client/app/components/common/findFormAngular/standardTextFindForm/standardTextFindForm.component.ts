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
import {  getDefaultHtmlEditorConfig , setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';

@Component({
  selector: 'tip-standard-text-find-form',
  templateUrl: './standardTextFindForm.html'
})

export class StandardTextFindFormComponent implements OnInit {
	@Input() lang: any;
    @Input() businessUnit: string;
    @Input() module: string;
    @Input() copyToAttachmentDTO: copyAttachDTO = null;
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;

    
    memoLoading: boolean;
    commentsText: string;
	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findFormData = {}
        this.dataService = dataService;
        this.userData = dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo();

    }

    prepareGridInfo() {
        this.gridInfo = {
            "gridContainer":    'standardTextFindFormGridContainer',
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(this.gridInfo.gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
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
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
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
        this.queryFindFormData()
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    getMemoText (self,  rowdata ) {
        let parm = {
            moduleType: 'G',
            businessUnit: rowdata.businessUnit,
            rStatus: 'A',
            mtsn: rowdata.standardTextMtsn
        };
    
        self.standardTextAttachSettings.attachmentGrp = rowdata.attachmentGrp;
        this.dataService.getStandardRemarkMemo( parm ).then( data => {
            if ( data.data.message ) {
                self.memoText = "";
            } else {
                self.memoText = data.data.text;
            }
        } );
    }

    // copyAttachments() {
    //     let copyAttachmentsDTO = {
    //         "copyFromAttachmentDTO": {
    //             moduleType: this.standardTextAttachSettings.moduleType,
    //             rStatus: "A",
    //             businessUnit: this.standardTextAttachSettings.businessUnit,
    //             attachmentGrp: this.standardTextAttachSettings.attachmentGrp
    //         },
    //         "copyToAttachmentDTO":   this.copyToAttachmentDTO
    //     };

    //     return this.dataService.copyAttachments( copyAttachmentsDTO )
    //         .then( result => {
    //             this.attachmentGrp = result.data;
    //             if (result.data) {
    //                 this.attachmentGrpUpdated = true;
    //             }
    //         } );
    // }

    // setup ( businessUnit, module, copyToAttachmentDTO ) {
    //     this.module = module;
    //     this.memoText = "";
    //     this.attachmentGrp = 0;
    //     this.attachmentGrpUpdated = false;
    //     this.businessUnit = businessUnit;
    //     this.copyToAttachmentDTO = copyToAttachmentDTO;
    //     this.findStdText();
    //     this.initAttachmentBars();
    //     this.stdTextGridConfig = this.getStdTextGridConfig( this.lang );
    // }

    // initAttachmentBars() {
    //     this.standardTextAttachSettings = {
    //         "isViewOnly":          true,
    //         "moduleType":          "G",
    //         "canInsertAttachment": false,
    //         "maxAttachmentSize":   0,
    //         "allowProprietary":    false,
    //         "canShowProprietary":  false,
    //         "businessUnit":        "",
    //         "attachmentGrp":       0,
    //         "viewingDoc":          false
    //     };
    //     this.setupAttachBars( this.standardTextAttachSettings );
    // }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    if (!this.memoLoading) {
                        // this.commentsUpdated();
                    }
                }
            });
        }
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }

    setCommentsElement(memoHtml) {
        this.memoLoading = true;
        this.commentsText = memoHtml;
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }

}

type FindFormDataType = {
    shortDesc?: string;
}


type copyAttachDTO = {
    moduleType?: string;
    rStatus?: string;
    attachmentGrp?: string;
    businessUnit?: string;

}