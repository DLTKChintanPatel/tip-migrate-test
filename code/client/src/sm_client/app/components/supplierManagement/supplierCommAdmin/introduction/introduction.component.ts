import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {SupplierCommAdminDomain} from '../supplierCommAdmin.domain';
import {DxHtmlEditorComponent} from "devextreme-angular";
import {SupplierCommAdminCommonController} from "../supplierCommAdminCommon.controller";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../utils/dxUtils/dxHtmlUtils";

@Component({
    selector: 'supplier-comm-admin-introduction',
    templateUrl: './introduction.html'
})
export class Introduction extends SupplierCommAdminCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: SupplierCommAdminDomain;
    todaysDate: Date;

    @ViewChild("introductionTextEditor") introductionTextEditor: DxHtmlEditorComponent;

    constructor(supplierCommAdminDomain: SupplierCommAdminDomain, tipSharedService: TipSharedService) {
        super("commIntro", supplierCommAdminDomain, tipSharedService);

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

    isShowTodaysDateDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showTodaysDate == 'F';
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
