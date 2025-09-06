import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnParamsDomain } from '../snParams.domain';
import { SnParamsCommonController } from '../snParamsCommon.controller';
import { SnParamsCommentsService } from './snParamsComments.service';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { SnParamsService } from '../snParams.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';

@Component({
	selector: 'sn-params-comments',
    templateUrl: './snParamsComments.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,        
        FormsModule,
        TipAttachmentBarComponent
    ]
})
export class SnParamsComments extends SnParamsCommonController implements OnInit, OnDestroy, AfterViewInit {
    snParamsAttachmentSettings: TipAttachmentSettings;
    snComments: string;
    @ViewChild("snParamsCommentsContainer") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("snParamsCommentsAttachment") snParamsCommentsAttachmentComponent: TipAttachmentBarComponent;

    constructor(domain: SnParamsDomain, public tipSharedService: TipSharedService, 
        private snParamsCommentsService: SnParamsCommentsService, snParamsService: SnParamsService, router: Router) {
		super("snParamsComments", domain, tipSharedService, snParamsService, router);
	}
	
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.loadSnSetupCommentsData();
        } );

        this.subscribeToEventQueueService(this.domain, 'RECORD_EDITABLE', () => {
            this.snParamsAttachmentSettings.isViewOnly = !this.domain.setScreenAccess();
        } );
    }

	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {
		this.initAttachmentBars();
        this.setEditorConfig();
		this.loadSnSetupCommentsData();
	}

    initAttachmentBars (): void {
        this.snParamsAttachmentSettings = {
            "isViewOnly":          this.domain.screenIsViewOnly,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.snParamsAttachmentSettings );
        this.domain.allAttachmentBarComponents = [ this.snParamsCommentsAttachmentComponent ];
    }

    loadSnSetupCommentsData() {
        this.snParamsAttachmentSettings.attachmentGrp = 0;
        if (this.domain.selectedListRow) {
            this.snParamsAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.snParamsAttachmentSettings.isViewOnly = !this.domain.setScreenAccess();

            if (this.domain.selectedListRow.isCommentRevised == 'T' && this.domain.dataChanged == true) {
                this.snComments = this.domain.selectedListRow.commentsText;
                return ;
            }

            let memoTextReqDto: MemoRequestDTO = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.domain.selectedListRow.commentsMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };
            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.snParamsCommentsService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snComments = data.memoHtml;
                            this.domain.selectedListRow.commentsText = this.snComments;
                        } else {
                            this.snComments = "";
                        }
                    });
            } else {
                this.snComments = "";
            }
        } else {
            this.snComments = "";
        }
    }

    snParamsAttachmentSaveEvent(attachmentGrp: number) {
        this.domain.selectedListRow.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    commentChanged() {
        this.domain.selectedListRow.commentsText = this.snComments;
        this.domain.selectedListRow.isCommentRevised = "T";
        this.dataChanged();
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
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                if(!this.allowStateChange(transitionInfo.goingToState)) {
                    this.showWarningMessage("SAVE_DATA_WARNING");
                    return false;
                }
            }
            break;
        }
        return true;
    }
}// Missing CommonModule export
