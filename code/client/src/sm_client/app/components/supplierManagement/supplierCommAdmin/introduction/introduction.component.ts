import {AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { IntroductionService } from './introduction.service';
import { SupplierCommAdminDomain } from '../supplierCommAdmin.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {DxHtmlEditorComponent} from "devextreme-angular";
import {SupplierCommAdminCommonController} from "../supplierCommAdminCommon.controller";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent} from "../../../../utils/dxUtils/dxHtmlUtils";

@Component({
    selector: 'supplier-comm-admin-introduction',
    templateUrl: './introduction.html'
})
export class Introduction extends SupplierCommAdminCommonController implements OnInit, OnDestroy, AfterViewInit  {
    domain: SupplierCommAdminDomain;
    todaysDate: Date;

    @ViewChild("introductionTextEditor") introductionTextEditor: DxHtmlEditorComponent;
    constructor(supplierCommAdminFormViewService: IntroductionService, dataService: DataService,
                supplierCommAdminDomain: SupplierCommAdminDomain, messageDialogBoxService: MessageDialogBoxService,
                uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("supplierCommAdminFormView", dataService, uiRouter, supplierCommAdminDomain, tipSharedService);

        this.domain = supplierCommAdminDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.todaysDate = new Date();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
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
        };
        setHtmlConfigToComponent(this.introductionTextEditor, editorConfig);
    }

    isIntroductionTextEditorDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showIntroMtsn == 'F';
    }

    isShowTodaysDateDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showTodaysDate == 'F';
    }

    isShowAttentionDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showAttention == 'F';
    }

    isShowSubjectLineDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showSubjectLine == 'F';
    }

    isShowSalutationDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showSalutation == 'F';
    }

    isShowReportTitleDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showReportTitle == 'F';
    }

    isShowRangeLblDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showRangeLbl == 'F';
    }
}
