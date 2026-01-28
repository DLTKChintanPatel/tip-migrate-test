import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ReportSetupService } from './reportSetup.service';
import { RiParametersDomain } from '../riParameters.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { RiParametersCommonController } from '../riParametersCommon.controller';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { RiParametersService } from '../riParameters.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'ri-parameters-report-setup',
    templateUrl: './reportSetup.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective,
        TipZoomMemoFormComponent,
        DxHtmlEditorModule
    ]
})
export class ReportSetup extends RiParametersCommonController implements OnInit, OnDestroy, AfterViewInit {
    reportSetupService: ReportSetupService;
    angularDataService: AngularDataService;
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChild("headerHtmlEditor") headerHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("footerHtmlEditor") footerHtmlEditorComponent: DxHtmlEditorComponent;
    pageHeaderLoading: boolean;
    pageFooterLoading: boolean;
    unusedHeaderModel2: string;
    unusedHeaderModel3: string;
    showFooterTruncationWarning: boolean = false;
    constructor(reportSetupService: ReportSetupService,
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService,
            riParametersService: RiParametersService, router: Router) {
        super("reportSetup", riParametersService, riParametersDomain, tipSharedService, router);

        this.reportSetupService = reportSetupService;
        this.domain = riParametersDomain;
        this.angularDataService = tipSharedService.angularDataService;

    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain as any, 'RI_SETUP_LOADED', () => {

            this.loadMemoFields();
            this.showFooterTruncationWarning = false;
        });

        this.pageHeaderLoading = false;

        this.pageFooterLoading = false;

        this.loadMemoFields();
        this.subscribeToEventQueueService(this.domain as any,'CANCEL_RI_PARAMETERS_CHANGES', ()=>{

            this.loadMemoFields();
            this.showFooterTruncationWarning = false;
        });
        this.subscribeToEventQueueService(this.domain as any,'CREATE_RI_PARAMETER_REVISION', () => {
            this.loadMemoFields();
            this.showFooterTruncationWarning = false;
        });

    }

    ngAfterViewInit(): void {
        this.setEditorConfigHeader();
        this.setEditorConfigFooter();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setPageHeaderElement() {
        this.pageHeaderLoading = true;
        // $('#riSetupPageHeader').html(this.domain.currentSelectedRevision.pageHeaderText);
        this.unusedHeaderModel2 = this.domain.currentSelectedRevision.pageHeaderText;
        setTimeout(() => {
            this.pageHeaderLoading = false;
        }, 300);
    }

    loadMemoFields() {
        if (!this.objectIsEmpty(this.domain.currentSelectedRevision)) {
            if (!this.domain.pageHeaderTextUpdated) {
                this.loadPageHeaderMemo().then(() => {
                    this.setPageHeaderElement();
                });
            } else {
                this.setPageHeaderElement();
            }
            if (!this.domain.pageFooterTextUpdated) {
                this.loadPageFooterMemo().then(() => {
                    this.setPageFooterElement();
                });
            } else {
                this.setPageFooterElement();
            }
        } else {
            this.unusedHeaderModel2 = "";
            $('#riSetupPageFooter').html('');
            this.showFooterTruncationWarning = false;
        }
    }

    updateRIParamsPageHeaderText() {
        if (!this.pageHeaderLoading && this.unusedHeaderModel2 != this.domain.currentSelectedRevision.pageHeaderText) {
            this.domain.pageHeaderTextUpdated = true;
            this.domain.currentSelectedRevision.pageHeaderText = this.unusedHeaderModel2;
            this.valueChanged();
        }
    }

    setPageFooterElement() {
        this.pageFooterLoading = true;
        $('#riSetupPageFooter').html(this.domain.currentSelectedRevision.pageFooterText);
        this.unusedHeaderModel3 = this.domain.currentSelectedRevision.pageFooterText;
        setTimeout(() => {
            this.pageFooterLoading = false;
        }, 300);
    }

    updateRIParamsPageFooterText() {
        if (!this.pageFooterLoading && this.unusedHeaderModel3 != this.domain.currentSelectedRevision.pageFooterText) {
            this.domain.pageFooterTextUpdated = true;
            this.domain.currentSelectedRevision.pageFooterText = this.unusedHeaderModel3;
            this.showFooterTruncationWarning = true;
         
            this.valueChanged();
        }
    }

    setEditorConfigHeader() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateRIParamsPageHeaderText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.headerHtmlEditorComponent, editorConfig);
    }

    setEditorConfigFooter() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateRIParamsPageFooterText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.footerHtmlEditorComponent, editorConfig);
    }
}
