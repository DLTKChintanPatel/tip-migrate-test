import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxHtmlEditorComponent } from "devextreme-angular";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { IpGlobalParamsController } from "../ipGlobalParams.controller";
import { IpGlobalParamsDomain } from "../ipGlobalParams.domain";
import { IpGlobalParamsService } from "../ipGlobalParams.service";
import { IpGlobalParamsCommentsService } from "./ipGlobalParamsComments.service";

@Component({
    selector: 'ip-global-params-comments',
    templateUrl: './ipGlobalParamsComments.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent
    ],    
})
export class IpGlobalParamsComments extends IpGlobalParamsController implements OnInit, AfterViewInit, OnDestroy {

    ipGlobalParamsCommentsService:IpGlobalParamsCommentsService;
    domain: IpGlobalParamsDomain;
    ipSetupAttachmentSettings: TipAttachmentSettings;
    ipSetupComments: string;

    @ViewChild("ipGlobalParamsCommentsAttachment") ipSetupAttachmentBarComponent: TipAttachmentBarComponent;
    @ViewChild("ipGlobalParamsCommentsHtmlEditor") ipSetupHtmlEditorComponent: DxHtmlEditorComponent;

    constructor(ipGlobalParamsCommentsService: IpGlobalParamsCommentsService, domain: IpGlobalParamsDomain, tipSharedService: TipSharedService, ipGlobalParamsService: IpGlobalParamsService, router: Router) {
        super("ipGlobalParamsComments", domain, tipSharedService, ipGlobalParamsService, router);

        this.domain = domain;
        this.ipGlobalParamsCommentsService = ipGlobalParamsCommentsService;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.loadIpSetupCommentsData();
        })

        this.subscribeToEventQueueService(this.domain, "INITIATE_NEW_RECORD", () => {
            this.loadIpSetupCommentsData();
        })

    }

    ngAfterViewInit() {
        this.initAttachmentBars();
        this.getEditorConfig();
        this.loadIpSetupCommentsData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initAttachmentBars () {
        this.ipSetupAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.ipSetupAttachmentSettings );
        this.domain.allAttachmentBarComponents = [ this.ipSetupAttachmentBarComponent ];
    }

    loadIpSetupCommentsData() {
        if (this.domain.selectedListRow) {
            this.ipSetupAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.ipSetupAttachmentSettings.isViewOnly = !this.domain.setScreenAccess();
            let memoTextReqDto = {
                "moduleType":   "IP",
                "rStatus":      "A",
                "mtsn":         this.domain.selectedListRow.commentsMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.ipGlobalParamsCommentsService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.ipSetupComments = data.memoHtml;
                            $("#ipSetupComments").html(this.ipSetupComments);
                            this.domain.selectedListRow.commentText = this.ipSetupComments;
                        } else {
                            this.ipSetupComments = "";
                        }
                    });
            } else {
                this.ipSetupComments = "";
            }
        } 
    }

    ipSetupAttachmentSaveEvent(attachmentGrp?: number) {
        this.domain.selectedListRow.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    commentChanged() {
        this.domain.selectedListRow.commentText = this.ipSetupComments;
        this.domain.selectedListRow.isCommentRevised = "T";
        this.dataChanged();
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.commentChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.bindingOptions = {
            "value":    'vm.ipSetupComments',
            "readOnly": '!vm.domain.setScreenAccess()',
            "disabled": 'false'
        };

        setHtmlConfigToComponent(this.ipSetupHtmlEditorComponent, editorConfig);

    }
}// Missing CommonModule export
