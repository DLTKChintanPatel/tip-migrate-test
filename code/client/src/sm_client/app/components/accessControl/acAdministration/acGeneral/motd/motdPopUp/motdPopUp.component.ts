import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { ExtendedGMotd } from '../motd.domain';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { map } from 'rxjs/operators';

@Component({
    selector: 'motd-popup',
    templateUrl: './motdPopUp.html'
})
export class MotdPopUp implements OnInit, AfterViewInit {
    motdList: ExtendedGMotd[];
    dataService: DataService;
    messageDialogBoxService: MessageDialogBoxService;
    userData: any;
    vari: any[];
    currMotd: ExtendedGMotd;
    currentRecordIndex: number;
    currMotdText: string;
    motdAttachmentSettings: TipAttachmentSettings;
    @ViewChild("popMotdMemoContainer") popMotdHtmlEditorComponent: DxHtmlEditorComponent;
    tipSharedService: TipSharedService;
    

    constructor(tipSharedService: TipSharedService) {
        // this.name = 'motdPopUp';
        this.dataService = tipSharedService.dataService;
        this.tipSharedService = tipSharedService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.currMotd = {} as ExtendedGMotd;
    }
    
    ngOnInit(): void {
        this.currMotd = {} as ExtendedGMotd;
        this.motdList = [] as ExtendedGMotd[];
        this.currentRecordIndex = 0;
        this.currMotdText = "";
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }
    
    ngAfterViewInit(): void {
        this.initializeAttachmentBar();
        this.setEditorConfig();
    }

    initialize() {
        this.currMotd = {} as ExtendedGMotd;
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

            this.tipSharedService.angularDataService.getMemoText( motdTextParams )
                .pipe(map(response => response.body)).subscribe( data => {
                    this.currMotdText = data.text;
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
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 300;
        editorConfig.readOnly = true; //need it?
        setHtmlConfigToComponent(this.popMotdHtmlEditorComponent, editorConfig);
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