import { Component, OnDestroy, OnInit, viewChild, signal, computed, ChangeDetectionStrategy, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RskVoidFormViewService } from './rskVoidFormView.service';
import { RskVoidDomain } from '../rskVoid.domain';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController, { StateTransitionInfo } from '../../../baseComponent.controller';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { RskVoidRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskVoidRequestDTO.model';
import { CODE_MAINTENANCE_TABS } from '../../../common/enums-angular';
@Component({
    selector: 'rsk-void-form-view',
    templateUrl: './rskVoidFormView.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceFormViewComponent,
        CommonModule,
        TipQaUiSignalComponent,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        TipTrimSpaceModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskVoidFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    readonly commentsAttachmentBar = viewChild<TipAttachmentBarComponent>("commentsAttachment");
    readonly commentsHtmlEditorComponent = viewChild<DxHtmlEditorComponent>("commentsHtmlEditor");
    readonly rskVoidRecord = signal<RskVoidRequestDTO>({});

    readonly criticalView = computed<TipQaUiElement[]>(() => {
        const rskVoidRecord = this.rskVoidRecord();
        return this.rskVoidFormViewService.getFormFields(rskVoidRecord);
    });

    readonly commentsAttachSettings = signal<TipAttachmentSettings>(null);

    constructor(
        readonly rskVoidFormViewService: RskVoidFormViewService,
        readonly domain: RskVoidDomain,
        angularDataService: AngularDataService,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskVoidFormView", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.initializeUi();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setEditorConfig();
        this.setMemoAndAttachment();
    }

    initializeUi() {
        if (this.domain.getCurrentSelectedRecord()) {
            this.rskVoidRecord.set(structuredClone(this.domain.getCurrentSelectedRecord()));
        } else {
            this.rskVoidRecord.set({});
        }
        this.setMemoAndAttachment();
    }

    setMemoAndAttachment() {
        this.getVoidAttachmentSetting();
    }

    getVoidAttachmentSetting() {
        const settings: TipAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "RSK",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(settings);
        this.commentsAttachSettings.set(settings);
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        }
        const commentsEditor = this.commentsHtmlEditorComponent();
        if (commentsEditor) {
            setHtmlConfigToComponent(commentsEditor, editorConfig);
        }
    }

    recordChanged(record: any) {
        this.rskVoidRecord.set(structuredClone(record));
        this.initializeUi();
    }

    confirmVoid() {
        this.showMessageBox('RSK_VOID_WARNING', this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.getVoidAttachmentSetting();
                    showModal('#voidCommentModal');
                }
            });
    }

    commentsAttachmentSaveEvent(grp) {
        this.updateRecordField('voidAttachmentGrp', grp);
    }

    updateRecordField<K extends keyof RskVoidRequestDTO>(field: K, value: RskVoidRequestDTO[K]): void {
        this.rskVoidRecord.update(record => ({...record, [field]: value}));
    }

    voidCommentCancel() {
        hideModal('#voidCommentModal');
        this.updateRecordField('voidComment', "");
    }

    voidCommentOK() {
        hideModal('#voidCommentModal');
        this.doVoid();
    }

    doVoid() {
        const record = this.rskVoidRecord();
        this.rskVoidFormViewService.voidRsk(record).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.success) {
                this.updateDmWhereUsedList();
                this.removeCurrentRecord();
            }
        });
    }

    updateDmWhereUsedList(): void {
        const commentsBar = this.commentsAttachmentBar();
        if (!commentsBar) return;

        const currentSettings = commentsBar.settings();
        this.commentsAttachSettings.set({
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.rskVoidRecord().voidAttachmentGrp
        } as TipAttachmentSettings);
        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.commentsAttachSettings()],
            commentsBar.attachmentService,
            commentsBar.lang()
        );
    }

    removeCurrentRecord() {  
        this.domain.getCurrentGridResults().splice(this.domain.getCurrentRecordIndex(), 1);
        this.domain.setOriginalGridData(this.domain.getOriginalGridData().filter((item) => item !== this.domain.getCurrentSelectedRecord()));
        if (this.domain.getCurrentGridResults().length == 0) {
            this.domain.setCurrentRecordIndex(0);
            this.domain.setCurrentSelectedRecord({});
            this.navToTab(CODE_MAINTENANCE_TABS.QUERY);
        } else {
            if (this.domain.getCurrentRecordIndex() == this.domain.getCurrentGridResults().length) {
                this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
            }
            this.domain.setCurrentSelectedRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
            this.navToTab(CODE_MAINTENANCE_TABS.LIST);
        }
    }

    navToTab(tabName: string): void {
        let tab = this.domain.getTabInfoList().find((tab) => tab.name == tabName);
        if (tab) {
            this.navigate([tab.url]);
        }
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo): boolean {
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (this.domain.isRecordEdited() && transitionInfo.goingToState != transitionInfo.leavingState) {
                    this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
