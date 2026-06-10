'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import CaTypeCommonController from '../caTypeCommonController';
import { CaTypeService } from '../caType.service';
import { CaTypeDomain } from '../caType.domain';
import { CaTypeCommentsService } from './caTypeComments.service';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../../../../../utils/dxUtils/dxHtmlUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
@Component({
	selector: 'ca-type-comments',
	templateUrl: './catypecomments.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent
    ],    
})
export class CaTypeComments extends CaTypeCommonController implements OnInit, OnDestroy {
	caTypeCommentsService: CaTypeCommentsService;
	caTypeService: CaTypeService;
	domain: CaTypeDomain;
	angularDataService: AngularDataService;

	@ViewChild("caTypeCommentsEditor") caTypeCommentsEditorComponent: DxHtmlEditorComponent;
    @ViewChild("caTypeCommentsAttachments") caTypeAttachment: TipAttachmentBarComponent;
	caTypeAttachmentSettings: TipAttachmentSettings;
    loading: boolean;
	suppressSave: any;
	vari: any;

	constructor(caTypeCommentsService: CaTypeCommentsService,
		caTypeDomain: CaTypeDomain, caTypeService: CaTypeService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
		super("catypecomments", caTypeService, caTypeDomain, navigationService, tipSharedService, router);
		this.caTypeCommentsService = caTypeCommentsService;
		this.angularDataService = tipSharedService.angularDataService;
		this.domain = caTypeDomain;
	}

	ngOnInit(): void {
		super.onInit();
		
        this.loading = false;
		this.loadCaTypeComments();

		this.subscribeToEventQueueService(this.domain, "CA_TYPE_RECORD_CHANGED", () => {
			this.initializeAttachmentBar();
            this.loadCaTypeComments();
		});

		this.subscribeToEventQueueService(this.domain, "CA_SHOW_HISTORY_CHANGED", () => {
            this.initializeAttachmentBar();
            this.loadCaTypeComments();
        });
	}

	ngAfterViewInit(): void {
        this.setEditorConfig();
        this.initializeAttachmentBar();
    }

	ngOnDestroy(): void {
		super.onDestroy();
	}

	initializeAttachmentBar() {
        this.caTypeAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly,
            "moduleType":          "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.currentSelectedRecord.businessUnit,
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.caTypeAttachmentSettings);
        this.domain.allAttachmentBarComponents = [ this.caTypeAttachment ];
    }

	saveCaTypeAttachment(attachmentGrp) {
        if (!this.suppressSave) {
            this.dataModified();
        }
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

	loadCaTypeComments() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.caTypeCommentsUpdated) {
            let caTypeCommentsRequestDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (caTypeCommentsRequestDto.mtsn != null && caTypeCommentsRequestDto.mtsn != 0) {
                this.caTypeCommentsService.getMemoText( caTypeCommentsRequestDto ).subscribe( data => {
                    if (data?.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loading = true;
                        this.domain.currentSelectedRecord.caTypeCommentsUpdated = false;
                        this.domain.currentSelectedRecord.caTypeCommentsText = data?.memoHtml;
                        setTimeout(() => {
                            this.loading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.caTypeCommentsUpdated = false;
                this.domain.currentSelectedRecord.caTypeCommentsText = '';
            }
        }
    }

	setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.domain.currentSelectedRecord.caTypeCommentsUpdated = true;
                    this.dataModified();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        editorConfig.readOnly = this.domain.isScreenReadOnly;
        setHtmlConfigToComponent(this.caTypeCommentsEditorComponent, editorConfig);
    }

}
