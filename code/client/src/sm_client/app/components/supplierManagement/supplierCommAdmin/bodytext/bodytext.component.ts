import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { BodytextService } from './bodytext.service';
import { SupplierCommAdminDomain } from '../supplierCommAdmin.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { DxHtmlEditorComponent } from "devextreme-angular";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "../../../../utils/dxUtils/dxHtmlUtils";
import { SupplierCommAdminCommonController } from "../supplierCommAdminCommon.controller";

@Component({
    selector: 'supplier-comm-admin-body-text',
    templateUrl: './bodytext.html'
})
export class Bodytext extends SupplierCommAdminCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: SupplierCommAdminDomain;

    @ViewChild("trendsParagraphTextEditor") trendsParagraphTextEditor: DxHtmlEditorComponent;
    @ViewChild("goalsTextEditor") goalsTextEditor: DxHtmlEditorComponent;

    constructor(supplierCommAdminFormViewService: BodytextService, dataService: DataService,
                supplierCommAdminDomain: SupplierCommAdminDomain, messageDialogBoxService: MessageDialogBoxService,
                uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("supplierCommAdminFormView", dataService, uiRouter, supplierCommAdminDomain, tipSharedService);

        this.domain = supplierCommAdminDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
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
        };
        setHtmlConfigToComponent(this.goalsTextEditor, editorConfig);
    }

    isReceiverDetailsDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showDeliveryDtl == 'F';
    }

    isPODetailsDisabled() {
        return this.isFieldReadOnly() || this.domain.letterSetupQmData.showPoDelivery == 'F';
    }

    isYearMonthDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showYearMonth == 'F';
    }

    isOneMonthRatingHistoryDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.show6MonthTrend == 'F';
    }

    isCASummaryDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showCaSummary == 'F';
    }

    isBlendedRatingDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showBlendedRating == 'F';
    }

    isNCSummaryDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showNcSummary == 'F';
    }

    isTrendsParagraphTextEditorReadOnly() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showTrendsMtsn == 'F';
    }

    isDisplayGoalsTextEditorReadOnly() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showGoalsMtsn == 'F';
    }
}
