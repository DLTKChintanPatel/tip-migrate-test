import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Router } from '@angular/router';import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {SupplierCommAdminDomain} from '../supplierCommAdmin.domain';
import {DxHtmlEditorComponent} from "devextreme-angular";
import {SupplierCommAdminCommonController} from "../supplierCommAdminCommon.controller";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../utils/dxUtils/dxHtmlUtils";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'supplier-comm-admin-introduction',
    templateUrl: './introduction.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ]
})
export class Introduction extends SupplierCommAdminCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: SupplierCommAdminDomain;
    todaysDate: Date;

    @ViewChild("introductionTextEditor") introductionTextEditor: DxHtmlEditorComponent;

    constructor(supplierCommAdminDomain: SupplierCommAdminDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("commIntro", supplierCommAdminDomain, tipSharedService, router);

        this.domain = supplierCommAdminDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.todaysDate = new Date();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setIntroductionTextEditor();
    }

    updateIntroText() {
        this.domain.commAdminMemoData.updateIntroText = true;
        this.valueChanged();
    }

    setIntroductionTextEditor() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateIntroText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.introductionTextEditor, editorConfig);
    }

    isIntroductionTextEditorDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showIntroMtsn == 'F';
    }

    isShowAttentionDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showAttention == 'F';
    }

    isShowSubjectLineDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showSubjectLine == 'F';
    }

    isShowSalutationDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showSalutation == 'F';
    }

    isShowReportTitleDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showReportTitle == 'F';
    }

    isShowRangeLblDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showRangeLbl == 'F';
    }
}
