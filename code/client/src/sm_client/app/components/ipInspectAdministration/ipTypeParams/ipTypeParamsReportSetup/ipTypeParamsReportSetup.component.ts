'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { IpTypeParamsReportSetupService } from './ipTypeParamsReportSetup.service';
import { IpTypeParamsService } from '../ipTypeParams.service';
import { IpTypeParamsDomain } from '../ipTypeParams.domain';
import { IpTypeParamsCommonController } from '../ipTypeParamsCommonController';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'ip-type-params-report-stup',
	templateUrl: './ipTypeParamsReportSetup.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
  })
export class IpTypeParamsReportSetup extends IpTypeParamsCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: IpTypeParamsDomain;
    reportHeaderCommentsText: string;
    reportFooterCommentsText: string;
    @ViewChild("reportHeaderComments") reportHeaderComments: DxHtmlEditorComponent;
    @ViewChild("reportFooterComments") reportFooterComments: DxHtmlEditorComponent;

    constructor(public ipTypeParamsReportSetupService: IpTypeParamsReportSetupService, ipTypeParamsDomain: IpTypeParamsDomain, 
        ipTypeParamsService: IpTypeParamsService, public tipSharedService: TipSharedService, router: Router) {
        super("ipTypeParamsReportSetup", ipTypeParamsService, ipTypeParamsDomain, tipSharedService, router);
        this.domain = ipTypeParamsDomain;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.loadIpTypeReportMemoData("reportHeaderComments", "reportHeaderCommentsText", this.domain.selectedListRow ? this.domain.selectedListRow.pageHeaderMtsn : 0);
            this.loadIpTypeReportMemoData("reportFooterComments", "reportFooterCommentsText", this.domain.selectedListRow ? this.domain.selectedListRow.pageFooterMtsn : 0);
            this.domain.currentRecordReportMemoFetched = true;
        });
    }

    ngAfterViewInit(): void {
        this.setEditorConfigHeader();
        this.setEditorConfigFooter();

        if (!this.domain.currentRecordReportMemoFetched) {
            this.loadIpTypeReportMemoData("reportHeaderComments", "reportHeaderCommentsText", this.domain.selectedListRow ? this.domain.selectedListRow.pageHeaderMtsn : 0);
            this.loadIpTypeReportMemoData("reportFooterComments", "reportFooterCommentsText", this.domain.selectedListRow ? this.domain.selectedListRow.pageFooterMtsn : 0);
            this.domain.currentRecordReportMemoFetched = true;
        } else {
            this.reportHeaderCommentsText = this.domain.selectedListRow.reportHeaderCommentsText;
            this.reportFooterCommentsText = this.domain.selectedListRow.reportFooterCommentsText;
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadIpTypeReportMemoData(elementId: string, modelProperty: string, mtsn: number) {
        if (this.domain.selectedListRow) {
            let memoTextReqDto: MemoRequestDTO = {
                "moduleType":   "IP",
                "rStatus":      "A",
                "mtsn":         mtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.ipTypeParamsReportSetupService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this[modelProperty] = data.memoHtml;
                            this.domain.selectedListRow[modelProperty] = this[modelProperty];
                        } else {
                            this[modelProperty] = "";
                        }
                    });
            } else {
                this[modelProperty] = "";
            }
        }
    }

    reportHeaderChanged() {
        this.domain.selectedListRow.reportHeaderCommentsText = this.reportHeaderCommentsText;
        this.domain.selectedListRow.isHeaderTextRevised = "T";
        setTimeout(() => {
            this.dataChanged();
        }, 0);
    }

    reportFooterChanged() {
        this.domain.selectedListRow.reportFooterCommentsText = this.reportFooterCommentsText;
        this.domain.selectedListRow.isFooterTextRevised = "T";
        setTimeout(() => {
            this.dataChanged();
        }, 0);
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }

    setEditorConfigHeader() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.reportHeaderChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };

        editorConfig.bindingOptions = {
            "disabled": 'false'
        };

        setHtmlConfigToComponent(this.reportHeaderComments, editorConfig);
    }

    setEditorConfigFooter() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.reportFooterChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };

        editorConfig.bindingOptions = {
            "disabled": 'false'
        };

        setHtmlConfigToComponent(this.reportFooterComments, editorConfig);
    }
}
