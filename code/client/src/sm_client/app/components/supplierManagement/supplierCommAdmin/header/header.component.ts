import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { HeaderService } from './header.service';
import { SupplierCommAdminDomain } from '../supplierCommAdmin.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {DxHtmlEditorComponent} from "devextreme-angular";
import {SupplierCommAdminCommonController} from "../supplierCommAdminCommon.controller";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent} from "../../../../utils/dxUtils/dxHtmlUtils";

@Component({
    selector: 'supplier-comm-admin-header',
    templateUrl: './header.html'
})
export class Header extends SupplierCommAdminCommonController implements OnInit, OnDestroy, AfterViewInit  {
    domain: SupplierCommAdminDomain;

    @ViewChild("addressTextEditor") addressTextEditor: DxHtmlEditorComponent;
    constructor(supplierCommAdminFormViewService: HeaderService, dataService: DataService,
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
        };
        setHtmlConfigToComponent(this.addressTextEditor, editorConfig);
    }

    isAddressTextEditorDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showAddressMtsn == 'F';
    }
}
