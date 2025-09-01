import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmTypeDomain, ExtendedDmType } from '../dmType.domain';
import { DmTypeCommonController } from '../dmTypeCommon.controller';
import { DmTypeCommentsService } from './dmTypeComments.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { DmTypeService } from '../dmType.service';

@Component({
	selector: 'dm-type-comments',
    templateUrl: './dmTypeComments.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent
    ]
})
export class DmTypeComments extends DmTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
	hasSavedAttachmentBars: boolean;
    commentAttachmentSetting: TipAttachmentSettings;
    screenIsViewOnly: boolean;
    gridCanEdit: boolean;
    isScreenReadOnlyGrid: boolean;
    commentsForType: string;
    @ViewChild("dmTypeCommentsAttachment") dmTypeCommentsAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("commentsTextContainer") commentsHtmlEditorComponent: DxHtmlEditorComponent;

    constructor(domain: DmTypeDomain, public tipSharedService: TipSharedService, private dmTypeCommentsService: DmTypeCommentsService, dmTypeService: DmTypeService, private router: Router) {
		super("dmTypeComments", domain, tipSharedService, dmTypeService);
			this.angularDataService = tipSharedService.angularDataService;
			this.hasSavedAttachmentBars = false;
			
		}
		
		ngOnInit(): void {
			super.onInit();
			this.manageScreenAccess();
			this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
				this.vari = this.angularDataService.returnLanguage();
			});

			this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
				this.commentAttachmentSetting.attachmentGrp = 0;
				this.domain.dmType.isAttachmentModified = "F";
				this.domain.dmType.isCommentRevised = "F";
				this.loadCommentData(this.domain.dmType);
			} );

			this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
				this.commentAttachmentSetting.attachmentGrp = 0;
				this.domain.dmType.isAttachmentModified = "F";
				this.domain.dmType.isCommentRevised = "F";
				this.loadCommentData(this.domain.dmType);
			} );

			this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
				this.commentAttachmentSetting.attachmentGrp = 0;
				this.domain.dmType.isAttachmentModified = "F";
				this.domain.dmType.isCommentRevised = "F";
				this.loadCommentData(this.domain.dmType);
			} );
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {
		this.initAttachmentBars();
        this.setEditorConfig();
		this.loadCommentData(this.domain.dmType);
	}

    manageScreenAccess(): void {
        this.screenIsViewOnly = this.domain.screenIsViewOnly;
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
        if (this.userData.businessUnit != this.domain.dmType.businessUnit) {
            this.screenIsViewOnly = true;
            this.gridCanEdit = !this.screenIsViewOnly;
        }
    }

    initAttachmentBars(): void {
        this.commentAttachmentSetting = {
            "isViewOnly":          this.screenIsViewOnly,
            "moduleType":          "DM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.commentAttachmentSetting );
        this.domain.allAttachmentBarComponent = [ this.dmTypeCommentsAttachmentComponent ];
    }

    loadCommentData(dmType: ExtendedDmType): void {
        this.commentAttachmentSetting.attachmentGrp = dmType.attachmentGrp;
        this.commentAttachmentSetting.businessUnit = dmType.businessUnit;
        if (dmType && dmType.commentsMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "DM",
                "rStatus":      "A",
                "mtsn":         dmType.commentsMtsn,
                "businessUnit": dmType.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.dmTypeCommentsService.getMemo( memoRequestDto )
                    .subscribe( data => {
                        this.commentsForType = data.memoHtml;
                    } );
            } else {
                this.commentsForType = "";
            }
        } else {
            this.commentsForType = "";
        }
    }

    commentAttachmentSaveEvent(attachmentGrp: number): void {
        this.domain.dmType.attachmentGrp = attachmentGrp;
        this.domain.dmType.isAttachmentModified = "T";
        this.dataModified();
    }

    commentChanged(): void {
        this.domain.dmType.commentsStringMtsn = this.commentsForType;
        this.domain.dmType.isCommentRevised = "T";
        this.dataModified();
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
                if (this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState(transitionInfo)) {
                    this.showWarningMessage("SAVE_DATA_WARNING");
                    return false;
                } else {
                    if (!this.hasSavedAttachmentBars) {
                        let goingToState = transitionInfo.goingToState;
                        let goingToStateParams = transitionInfo.goingToStateParams;
                        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.router.navigate([this.navigationService.getRouteForState(goingToState)], { queryParams: goingToStateParams });
                        });
                        return false;
                    }
                }
            }
            break;
        }
        return true;
    }
}// Missing CommonModule export
