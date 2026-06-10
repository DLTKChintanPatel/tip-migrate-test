import { OnInit, OnDestroy, Component, ViewChild, AfterViewInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DxHtmlEditorComponent, DxHtmlEditorModule } from "devextreme-angular";
import * as lodash from 'lodash';
import { AgentServersResponseDTO } from "src/sm_client/app/common/dataservice/dto/agentServersResponseDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipTrueFalseValueDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";
import { BusinessUnitSetupDomain } from "../businessUnitSetup.domain";
import { BusinessUnitSetupService } from "../businessUnitSetup.service";
import { BusinessUnitSetupCommonController } from "../businessUnitSetupCommon.controller";
import { BusinessUnitSetupDetailsService } from "./businessUnitSetupDetails.service";
import { DomSanitizer } from "@angular/platform-browser";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
var inputElem = null;

@Component({
    selector: 'business-unit-setup-details',
    templateUrl: './businessUnitSetupDetails.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        TipAttachmentBarComponent,
        TipTrueFalseValueDirective
    ],
})
export class BusinessUnitSetupDetailsComponent extends BusinessUnitSetupCommonController implements OnInit, AfterViewInit, OnDestroy {
    
    homeScreenCommentsAttachSettings: TipAttachmentSettings;
    allowedFileTypes: string[];
    agentServersToRemove: string[];
    screenIsViewOnly: boolean;
    commentsText: string;

    @ViewChild("commentsAttachment") homeScreenAttachmentmentComponent: TipAttachmentBarComponent;
    @ViewChild("commentsHtmlEditor") htmlEditorComponent: DxHtmlEditorComponent;

    constructor(private businessUnitSetupDetailsService: BusinessUnitSetupDetailsService, public domain: 
        BusinessUnitSetupDomain, tipSharedService: TipSharedService, businessUnitSetupService: BusinessUnitSetupService,
        public domSanitizer: DomSanitizer, router: Router) {
        super("businessUnitSetupDetails", domain, tipSharedService,businessUnitSetupService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED',  () => {
            this.initAttachmentBars();
            this.domain.currentBuRecord.isCommentRevised = "F";
            this.homeScreenCommentsAttachSettings.attachmentGrp = 0;
            this.loadData();
        } );

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA',  () => {
            this.initAttachmentBars();
            this.domain.currentBuRecord.isCommentRevised = "F";
            this.homeScreenCommentsAttachSettings.attachmentGrp = 0;
            this.loadData();
        } );

        this.subscribeToEventQueueService(this.domain,'RECORD_SAVED',  () => {
            this.updateDmWhereUsedList();
            this.updateTimeZone();
        });
    }

    ngAfterViewInit(): void {
        this.setEditorConfig();
        this.initAttachmentBars();
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {
        super.activate();
        this.commentsText = "";
        this.allowedFileTypes = [ "PNG", "BMP", "GIF" ];
        this.agentServersToRemove = [];
        this.loadAllTimeZoneList();
      
    }

    initAttachmentBars (): void {
        this.homeScreenCommentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "AC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.homeScreenCommentsAttachSettings );
        this.domain.allAttachmentBarComponents = [ this.homeScreenAttachmentmentComponent ];
        this.homeScreenCommentsAttachSettings.businessUnit = this.domain.currentBuRecord.businessUnit;
        this.homeScreenCommentsAttachSettings.canInsertAttachment = this.domain.currentBuRecord.attachmentInsert == "T";
        this.homeScreenCommentsAttachSettings.canShowProprietary = this.domain.currentBuRecord.proprietaryAttachments == "T";
    }

    loadData(): void {
        this.screenIsViewOnly = false;
        if (this.domain.currentBuRecord) {
            this.homeScreenCommentsAttachSettings.attachmentGrp = this.domain.currentBuRecord.attachGrpComments;
            this.setScreenAcess();
            this.setBuImage();
        } else {
            this.screenIsViewOnly = true;
        }
        this.getCommentText();
        this.updateTimeZone();
        this.homeScreenCommentsAttachSettings.isViewOnly = this.screenIsViewOnly;
    }

    setScreenAcess(): void {
        if (this.domain.accessType != "E" || this.domain.showBuHistory) {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }
    }

    getCommentText(): void {
  
        if (this.domain.currentBuRecord && this.domain.currentBuRecord) {
            let memoRequestDto: MemoRequestDTO = {
                "moduleType":   "AC",
                "rStatus":      "A",
                "mtsn":         this.domain.currentBuRecord.homescreenCommentsMtsn,
                "businessUnit": this.domain.currentBuRecord.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.businessUnitSetupDetailsService.getMemo( memoRequestDto )
                    .subscribe( data => {
                        this.commentsText = data.memoHtml;
                    } );
            } else {
                this.commentsText = "";
            }
        } else {
            this.commentsText = "";
        }
    }

    commentAttachmentSaveEvent(attachmentGrp: number): void {
        this.domain.currentBuRecord.attachGrpComments = attachmentGrp;
        this.dataModified();
    }

    commentChanged(): void {
        this.domain.currentBuRecord.commentText = this.commentsText;
        this.domain.currentBuRecord.isCommentRevised = "T";
        this.dataModified();
    }

    setBuImage(): void {
        this.domain.buHeaderImage = null;
        if (this.domain.currentBuRecord.reportHeaderImage && this.domain.currentBuRecord.reportHeaderImage != null) {
            this.domain.buHeaderImage = this.domain.currentBuRecord.reportHeaderImage;
        } else {
            this.domain.buHeaderImage = TRANSPARENT_IMAGE;
        }
    }

    removeImage(): void {
        this.domain.buHeaderImage = TRANSPARENT_IMAGE;
        this.domain.currentBuRecord.reportHeaderImage = null;
        this.domain.currentBuRecord.reportImageFilename = null;
        this.dataModified();
    }

    getImage(): void {
        if ( inputElem == null ) {
            inputElem = document.createElement( "INPUT" );
            inputElem.setAttribute( "type", "file" );

            inputElem.addEventListener( 'change', ( evt ) => {
                var selectedFiles = evt.target.files;
                var fileRef = selectedFiles[0];
                this.convertFile(fileRef);
                evt.target.value = null; //JPC 3/16/16 Joe found that inserting the same attachment again does nothing.
            }, false );
        }
        inputElem.click();
    }

    convertFile(file: any): void {
        let reader = new FileReader();

        let filenameSplit = file.name.split(".");
        let fileExtention = filenameSplit[filenameSplit.length - 1];
        if (this.allowedFileTypes.indexOf(fileExtention.toUpperCase()) == -1) {
            this.tipSharedService.messageDialogBoxService.show(this.lang().INVALID_FILE_TYPE, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let oldReportHeaderImage = lodash.cloneDeep(this.domain.currentBuRecord.reportImageFilename);
            this.domain.currentBuRecord.reportImageFilename = file.name;
            reader.readAsBinaryString(file);

            reader.onload = ((evt: any) => {
                let headerImage = window.btoa( evt.target.result );
                var realImage = new Image();
                realImage.onload = ( (e: any) => {
                    if (e.target.naturalHeight && e.target.naturalHeight <= 100 && e.target.naturalWidth && e.target.naturalWidth <= 300) {
                        this.domain.buHeaderImage = headerImage;
                        this.domain.currentBuRecord.reportHeaderImage = this.domain.buHeaderImage;
                        this.dataModified();
                    } else {
                        this.domain.currentBuRecord.reportImageFilename = oldReportHeaderImage ? oldReportHeaderImage : "";
                        this.tipSharedService.messageDialogBoxService.show(this.lang().INVALID_IMAGE_SIZE, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
                realImage.src = "data:image/*;base64," + headerImage;
                setTimeout( () => {
                // just a sync
                }, 0);
            });
        }
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.commentChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.htmlEditorComponent, editorConfig);
        
    }

    updateTimeZone(): void {
        let timezoneId = this.domain.currentServerTimeZone;
        if (this.domain.currentBuRecord.gBusinessUnitExt) {
            timezoneId = this.domain.currentBuRecord.gBusinessUnitExt.timeZoneId;
        }
        this.domain.currentBuRecord.timeZoneInfo = this.domain.allTimeZoneList.find(timezone => timezone.zoneId === timezoneId);
    }

    refreshServer(): void {
        this.businessUnitSetupDetailsService.refreshAgentServers().subscribe(data => {
            if (data.agentServers) {
                this.domain.agentServers = data.agentServers;
                this.domain.agentServers.sort();
            }
        });
    }

    removeServers(): void {
        let params: AgentServersResponseDTO = {
            "agentServers": this.agentServersToRemove
        };

        this.businessUnitSetupDetailsService.removeAgentServers(params).subscribe(data => {
            if (data.agentServers) {
                this.domain.agentServers = data.agentServers;
                this.domain.agentServers.sort();
            }
        });
    }

    selectAllServers(): void {
        this.agentServersToRemove = this.domain.agentServers;
    }

    clearSelectedServers(): void {
        this.agentServersToRemove = [];
    }

    getImageHeader(): string {
         
         let img: any = `data:image/*;base64,${this.domain.buHeaderImage}`;
         img = this.domSanitizer.bypassSecurityTrustResourceUrl(img)
         return img;

    }

    updateDmWhereUsedList(): void {
        const currentSettings = this.homeScreenAttachmentmentComponent.settings();
        this.homeScreenCommentsAttachSettings = {
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.domain.currentBuRecord.attachGrpComments,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, null,
                "Home Screen Comments", null)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.homeScreenCommentsAttachSettings],
            this.homeScreenAttachmentmentComponent.attachmentService,
            this.homeScreenAttachmentmentComponent.lang()
        );
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!this.domain.saveDataDisable && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}// Missing CommonModule export
