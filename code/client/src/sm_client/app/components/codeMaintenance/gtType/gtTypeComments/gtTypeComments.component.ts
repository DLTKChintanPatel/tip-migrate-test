import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import $log from 'hlog';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtTypeDomain, ExtendedGtType } from '../gtType.domain';
import { GtTypeCommonController } from '../gtTypeCommon.controller';
import { GtTypeCommentsService } from './gtTypeComments.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GtTypeService } from '../gtType.service';

@Component({
	selector: 'gt-type-comments',
    templateUrl: './gtTypeComments.html'
  })
export class GtTypeComments extends GtTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
	hasSavedAttachmentBars: boolean;
    commentAttachmentSetting: TipAttachmentSettings;
    screenIsViewOnly: boolean;
    gridCanEdit: boolean;
    isScreenReadOnlyGrid: boolean;
    commentsForType: string;
    @ViewChild("gtTypeCommentsAttachment") gtTypeCommentsAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("commentsTextContainer") commentsHtmlEditorComponent: DxHtmlEditorComponent;


    constructor(domain: GtTypeDomain, public tipSharedService: TipSharedService, 
        private gtTypeCommentsService: GtTypeCommentsService, gtTypeService: GtTypeService) {
		super("gtTypeComments", domain, tipSharedService, gtTypeService);
			this.dataService = tipSharedService.dataService;
			this.hasSavedAttachmentBars = false;
		}
		
		ngOnInit(): void {
			super.onInit();
			this.manageScreenAccess();
			this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
				this.vari = this.dataService.returnLanguage();
			});

			this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
				this.commentAttachmentSetting.attachmentGrp = 0;
				this.domain.gtType.isAttachmentModified = "F";
				this.domain.gtType.isCommentRevised = "F";
				this.loadCommentData(this.domain.gtType);
			} );

			this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
				this.commentAttachmentSetting.attachmentGrp = 0;
				this.domain.gtType.isAttachmentModified = "F";
				this.domain.gtType.isCommentRevised = "F";
				this.loadCommentData(this.domain.gtType);
			} );

			this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
				this.commentAttachmentSetting.attachmentGrp = 0;
				this.domain.gtType.isAttachmentModified = "F";
				this.domain.gtType.isCommentRevised = "F";
				this.loadCommentData(this.domain.gtType);
			} );
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {
		this.initAttachmentBars();
        this.setEditorConfig();
		this.loadCommentData(this.domain.gtType);
	}

    // manageScreenAccess(): void {
    //     this.screenIsViewOnly = this.domain.screenIsViewOnly;
    //     this.gridCanEdit = !this.isScreenReadOnlyGrid;
    //     if (this.userData.businessUnit != this.domain.gtType.businessUnit) {
    //         this.screenIsViewOnly = true;
    //         this.gridCanEdit = !this.screenIsViewOnly;
    //     }
    // }

    manageScreenAccess(): boolean {
        this.screenIsViewOnly = super.manageScreenAccess();
        return this.screenIsViewOnly;
    }

    initAttachmentBars(): void {
        this.commentAttachmentSetting = {
            "isViewOnly":          this.screenIsViewOnly,
            "moduleType":          "GT",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.commentAttachmentSetting );
        this.domain.allAttachmentBarComponent = [ this.gtTypeCommentsAttachmentComponent ];
    }

    loadCommentData(gtType: ExtendedGtType): void {
        this.commentAttachmentSetting.attachmentGrp = gtType.attachmentGrp;
        this.commentAttachmentSetting.businessUnit = gtType.businessUnit;
        if (gtType && gtType.commentsMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "GT",
                "rStatus":      "A",
                "mtsn":         gtType.commentsMtsn,
                "businessUnit": gtType.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.gtTypeCommentsService.getMemo( memoRequestDto )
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
        this.domain.gtType.attachmentGrp = attachmentGrp;
        this.domain.gtType.isAttachmentModified = "T";
        this.dataModified();
    }

    commentChanged(): void {
        this.domain.gtType.commentsStringMtsn = this.commentsForType;
        this.domain.gtType.isCommentRevised = "T";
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
        };
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState );
                if (this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState(transitionInfo)) {
                    this.showWarningMessage("SAVE_DATA_WARNING");
                    return false;
                } else {
                    if (!this.hasSavedAttachmentBars) {
                        let goingToState = transitionInfo.goingToState;
                        let goingToStateParams = transitionInfo.goingToStateParams;
                        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.uiRouter.stateService.go(goingToState, goingToStateParams);
                        });
                        return false;
                    }
                }
            }
            break;
        }
        return true;
    }
}