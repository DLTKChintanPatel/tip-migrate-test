import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {SupplierCommAdminDomain} from '../supplierCommAdmin.domain';
import {DxHtmlEditorComponent} from "devextreme-angular";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../utils/dxUtils/dxHtmlUtils";
import {SupplierCommAdminCommonController} from "../supplierCommAdminCommon.controller";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'supplier-comm-admin-body-text',
    templateUrl: './bodytext.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttributeDirectivesModule
    ]
})
export class Bodytext extends SupplierCommAdminCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: SupplierCommAdminDomain;

    @ViewChild("trendsParagraphTextEditor") trendsParagraphTextEditor: DxHtmlEditorComponent;
    @ViewChild("goalsTextEditor") goalsTextEditor: DxHtmlEditorComponent;

    constructor(supplierCommAdminDomain: SupplierCommAdminDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("commBody", supplierCommAdminDomain, tipSharedService, router);

        this.domain = supplierCommAdminDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setTrendsParagraphTextEditor();
        this.setDisplayGoalsTextEditor();
    }

    updateTrendsText() {
        this.domain.commAdminMemoData.updateTrendsText = true;
        this.valueChanged();
    }

    updateGoalsText() {
        this.domain.commAdminMemoData.updateGoalsText = true;
        this.valueChanged();
    }

    setTrendsParagraphTextEditor() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateTrendsText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.trendsParagraphTextEditor, editorConfig);
    }

    setDisplayGoalsTextEditor() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateGoalsText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.goalsTextEditor, editorConfig);
    }

    isReceiverDetailsDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showDeliveryDtl == 'F';
    }

    isPODetailsDisabled() {
        return this.isFieldReadOnly() || this.domain.letterSetupQmData.showPoDelivery == 'F';
    }

    isYearMonthDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showYearMonth == 'F';
    }

    isOneMonthRatingHistoryDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.show6MonthTrend == 'F';
    }

    isCASummaryDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showCaSummary == 'F';
    }

    isBlendedRatingDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showBlendedRating == 'F';
    }

    isNCSummaryDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showNcSummary == 'F';
    }

    isTrendsParagraphTextEditorReadOnly() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showTrendsMtsn == 'F';
    }

    isDisplayGoalsTextEditorReadOnly() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showGoalsMtsn == 'F';
    }
}
