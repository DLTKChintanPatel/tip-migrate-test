import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { AfterViewInit, Component, OnInit, ViewChild , input, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { ExtendedGMotd } from '../motd.domain';
import { showModal } from '../../../../../../utils/htmlComponentUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../../../../../utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent, DxHtmlEditorModule } from 'devextreme-angular';
import { map } from 'rxjs/operators';

@Component({
    selector: 'motd-popup',
    templateUrl: './motdPopUp.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        FormsModule,
        DxHtmlEditorModule
    ],    
})
export class MotdPopUp implements OnInit, AfterViewInit {
    lang = input<any>();
    motdList: ExtendedGMotd[];
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    userData: any;
    currMotd: ExtendedGMotd;
    currentRecordIndex: number;
    currMotdText: string;
    motdAttachmentSettings: TipAttachmentSettings;
    @ViewChild("popMotdMemoContainer") popMotdHtmlEditorComponent: DxHtmlEditorComponent;
    tipSharedService: TipSharedService;

    // Signal-based refresh for change detection after async data load
    refreshDataSource = signal<number>(0);

    constructor(tipSharedService: TipSharedService) {
        this.angularDataService = tipSharedService.angularDataService;
        this.tipSharedService = tipSharedService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.currMotd = {} as ExtendedGMotd;
    }
    
    ngOnInit(): void {
        this.currMotd = {} as ExtendedGMotd;
        this.motdList = [] as ExtendedGMotd[];
        this.currentRecordIndex = 0;
        this.currMotdText = "";
        this.userData = this.angularDataService.getUser().getUserData();
    }
    
    ngAfterViewInit(): void {
        this.initializeAttachmentBar();
        this.setEditorConfig();
    }

    initialize() {
        this.currMotd = {} as ExtendedGMotd;
        this.currentRecordIndex = 0;
        this.currMotdText = "";
        this.fillData();
    }

    fillData() {
        this.currMotd = this.motdList[this.currentRecordIndex];
        this.loadMotdMemo(this.currMotd, this.currentRecordIndex);
        this.initializeAttachmentBar();
    }

    loadMotdMemo(motdData: ExtendedGMotd, index) {
        if (motdData) {
            this.userData = this.angularDataService.getUser().getUserData();
            let motdTextParams = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         motdData.motdMtsn,
                "businessUnit": this.userData.businessUnit
            };

            this.tipSharedService.angularDataService.getMemoText( motdTextParams )
                .pipe(map(response => (response as any).body)).subscribe( (data: any) => {
                    this.currMotdText = data.text;
                    // Fix for Signal Migration: Update signal to trigger change detection
                    this.refreshDataSource.update(v => v + 1);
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

        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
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
}// Missing CommonModule export
