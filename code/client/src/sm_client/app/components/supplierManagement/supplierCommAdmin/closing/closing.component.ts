import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Router } from '@angular/router';import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {SupplierCommAdminDomain} from '../supplierCommAdmin.domain';
import {DxHtmlEditorComponent} from "devextreme-angular";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../utils/dxUtils/dxHtmlUtils";
import {SupplierCommAdminCommonController} from "../supplierCommAdminCommon.controller";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'supplier-comm-admin-closing',
    templateUrl: './closing.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ]
})
export class Closing extends SupplierCommAdminCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: SupplierCommAdminDomain;

    @ViewChild("closingTextEditor") closingTextEditor: DxHtmlEditorComponent;

    constructor(supplierCommAdminDomain: SupplierCommAdminDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("commClosing", supplierCommAdminDomain, tipSharedService, router);

        this.domain = supplierCommAdminDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setClosingTextEditor();
    }

    updateClosingText() {
        this.domain.commAdminMemoData.updateCloseText = true;
        this.valueChanged();
    }

    setClosingTextEditor() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateClosingText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.closingTextEditor, editorConfig);
    }

    isComplementaryCloseDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showCompClose == 'F';
    }

    isShowAuthorDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showAuthor == 'F';
    }

    isShowAuthorTitleDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showAuthTitle == 'F';
    }

    isCloseTextEditorDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showCloseMtsn == 'F';
    }
}
