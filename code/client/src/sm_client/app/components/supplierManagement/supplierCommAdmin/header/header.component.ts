import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Router } from '@angular/router';import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {SupplierCommAdminDomain} from '../supplierCommAdmin.domain';
import {DxHtmlEditorComponent} from "devextreme-angular";
import {SupplierCommAdminCommonController} from "../supplierCommAdminCommon.controller";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../utils/dxUtils/dxHtmlUtils";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'supplier-comm-admin-header',
    templateUrl: './header.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ]
})
export class Header extends SupplierCommAdminCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: SupplierCommAdminDomain;

    @ViewChild("addressTextEditor") addressTextEditor: DxHtmlEditorComponent;

    constructor(supplierCommAdminDomain: SupplierCommAdminDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("commHeader", supplierCommAdminDomain, tipSharedService, router);
        this.domain = supplierCommAdminDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setAddressTextEditor();
    }

    updateAddressText() {
        this.domain.commAdminMemoData.updateAddressText = true;
        this.valueChanged();
    }

    setAddressTextEditor() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateAddressText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.addressTextEditor, editorConfig);
    }

    isAddressTextEditorDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showAddressMtsn == 'F';
    }
}
