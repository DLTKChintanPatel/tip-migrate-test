import { Component, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { ExtendedGMotd } from '../motd.domain';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { getDefaultHtmlEditorConfig } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';

@Component({
    selector: 'motd-popup',
    templateUrl: './motdPopUp.html'
})
export class MotdPopUp implements OnInit {
    motdList: ExtendedGMotd[];
    dataService: DataService;
    messageDialogBoxService: MessageDialogBoxService;
    userData: any;
    vari: any[];
    currMotd: ExtendedGMotd;
    currentRecordIndex: number;
    currMotdText: string;
    motdAttachmentSettings: TipAttachmentSettings;
    

    constructor(tipSharedService: TipSharedService) {
        // this.name = 'motdPopUp';
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        this.motdList = [];
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }

    initialize() {
        this.currMotd = {};
        this.motdList = [];
        this.currentRecordIndex = 0;
        this.currMotdText = "";
        this.vari = this.dataService.returnLanguage();
        //this.getPopupData();
        this.fillData();
    }

    fillData() {
        this.currMotd = this.motdList[this.currentRecordIndex];
        this.loadMotdMemo(this.currMotd, this.currentRecordIndex);
        this.initializeAttachmentBar();
    }

    loadMotdMemo(motdData: ExtendedGMotd, index) {
        if (motdData) {
            this.userData = this.dataService.getUser().getUserData();
            let motdTextParams = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         motdData.motdMtsn,
                "businessUnit": this.userData.businessUnit
            };

            this.dataService.getMemoText( motdTextParams )
                .then( data => {
                    this.currMotdText = data.data.text;
                } );
        }
    }

    initializeAttachmentBar() {
        this.motdAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.currMotd.attachmentGrp,
            "viewingDoc":          false
        };

        let userData = this.userData;
        this.motdAttachmentSettings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        this.motdAttachmentSettings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        this.motdAttachmentSettings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        this.motdAttachmentSettings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        if (!this.motdAttachmentSettings.businessUnit) {
            this.motdAttachmentSettings.businessUnit = userData.businessUnit;
        }
    }

    //navigation
    previous() {
        if (this.motdList && this.motdList.length > 1 && this.currentRecordIndex > 0) {
            this.currentRecordIndex--;
            this.changeRecord();
        }
    }

    next() {
        if (this.motdList && this.motdList.length > 1 && this.currentRecordIndex < this.motdList.length - 1) {
            this.currentRecordIndex++;
            this.changeRecord();
        }
    }

    nextDisabled() {
        return (this.motdList.length - 1 == this.currentRecordIndex);
    }

    prevDisabled() {
        return this.currentRecordIndex == 0;
    }

    changeRecord() {
        this.currMotd = this.motdList[this.currentRecordIndex];
        this.loadMotdMemo(this.currMotd, this.currentRecordIndex);
        this.initializeAttachmentBar();
        //this.scope.$broadcast('MOTD_POP_RECORD_CHANGED');
    }

    getEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 300;
        editorConfig.readOnly = true;
        editorConfig.bindingOptions = {
            "value":    'currMotdText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    popMotdPopUp(list: ExtendedGMotd[]) {
        setTimeout(() => { //Timeout will push the execution until modal is loaded in DOM
            showModal('#popMotdModal');
        }, 0);
        if (list.length > 0) {
            this.motdList = list;
            this.initialize();
        }
    }
}