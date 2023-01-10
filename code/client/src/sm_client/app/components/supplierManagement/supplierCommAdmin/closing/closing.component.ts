import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { ClosingService } from './closing.service';
import { SupplierCommAdminDomain } from '../supplierCommAdmin.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {DxHtmlEditorComponent} from "devextreme-angular";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent} from "../../../../utils/dxUtils/dxHtmlUtils";
import {SupplierCommAdminCommonController} from "../supplierCommAdminCommon.controller";

@Component({
    selector: 'supplier-comm-admin-closing',
    templateUrl: './closing.html'
})
export class Closing extends SupplierCommAdminCommonController implements OnInit, OnDestroy, AfterViewInit  {
    domain: SupplierCommAdminDomain;

    @ViewChild("closingTextEditor") closingTextEditor: DxHtmlEditorComponent;
    constructor(supplierCommAdminFormViewService: ClosingService, dataService: DataService,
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
        };
        setHtmlConfigToComponent(this.closingTextEditor, editorConfig);
    }


    isComplementaryCloseDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showCompClose == 'F';
    }

    isShowAuthorDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showAuthor == 'F';
    }

    isShowAuthorTitleDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showAuthTitle == 'F';
    }

    isCloseTextEditorDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showCloseMtsn == 'F';
    }
}
