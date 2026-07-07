import {AfterViewInit, Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, signal} from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiClauseFormViewService } from './riClauseFormView.service';
import { RiClauseDomain } from '../riClause.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import {DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX} from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import {ClauseCodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/clauseCodeUpdateRequestDTO.model";
import {TipAttachmentBarComponent, TipAttachmentSettings} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {GenericCodeMaintenanceFormViewComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component";
import {DxHtmlEditorComponent} from "devextreme-angular";
import { Enums } from "src/sm_client/app/components/common/enums-angular";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../utils/dxUtils/dxHtmlUtils";
import * as lodash from 'lodash';
import {MemoRequestDTO} from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { FeatureFlagService } from "src/sm_client/app/common/featureFlag/featureFlag.service";
import { FeatureFlagKeys } from "src/sm_client/app/common/featureFlag/feature-flag-keys";
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
    selector: 'ri-clause-form-view',
    templateUrl: './riClauseFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceFormViewComponent,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        CapitalizeDirective
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RiClauseFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    riClauseFormViewService: RiClauseFormViewService;
    angularDataService: AngularDataService;
    domain: RiClauseDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newRiClauseRecord: any;
    recordSignal = signal<any>({});

    readOnlySignal = signal<boolean>(false);

    clauseEdited: boolean;
    memoLoading: boolean;
    // Bug 2703807: must be a signal. This component is OnPush; clauseText is set from an async getMemoText()
    // subscribe, and a plain field mutated inside an RxJS callback does not mark the view for check, so the
    // dx-html-editor kept rendering the previous record's comments until a focus event triggered change
    // detection. A signal .set() marks the OnPush view dirty so the editor repaints immediately.
    clauseText = signal<string>('');
    clauseAttachSettings?: TipAttachmentSettings;
    codeMaintenanceFormViewComponent = viewChild(GenericCodeMaintenanceFormViewComponent);
    clauseAttachmentBar = viewChild<TipAttachmentBarComponent>("clauseAttachment");
    clauseHtmlEditorComponent = viewChild<DxHtmlEditorComponent>("clauseHtmlEditor");

    get record() {
        return this.recordSignal();
    }
    set record(value: any) {
        this.recordSignal.set(value);
    }

    get readOnly() {
        return this.readOnlySignal();
    }
    set readOnly(value: boolean) {
        this.readOnlySignal.set(value);
    }

    constructor(riClauseFormViewService: RiClauseFormViewService, angularDataService: AngularDataService,
        riClauseDomain: RiClauseDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router,
        private featureFlagService: FeatureFlagService) {
        super("riClauseFormView", angularDataService, navigationService, riClauseDomain, tipSharedService, router);

        this.riClauseFormViewService = riClauseFormViewService;
        this.domain = riClauseDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};

        this.setMemoAndAttachment();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.recordChanged(this.domain.getNewRecord(this.userData));
        })
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.recordChanged(this.domain.currentSelectedRecord);
        })
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            this.saveData();
        })
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            const attachBar = this.clauseAttachmentBar();
            if (attachBar) {
                TipAttachmentBarComponent.cancelAttachmentBars([attachBar])
                    .then(() => {
                        this.recordChanged(this.domain.currentSelectedRecord);
                    });
            }
        })
    }

    ngAfterViewInit() {
        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.clauseEdited = false;
        }
        this.setEditorConfig();
    }

    onRecordPropertyChange(property: string, value: any): void {
        this.recordSignal.update(r => {
            r[property] = value;
            return r;
        });
        const formViewComp = this.codeMaintenanceFormViewComponent();
        if (formViewComp) {
            formViewComp.valueChanged();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    if (!this.memoLoading) {
                        this.clauseUpdated();
                    }
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        const htmlEditor = this.clauseHtmlEditorComponent();
        if (htmlEditor) {
            setHtmlConfigToComponent(htmlEditor, editorConfig);
        }
    }

    clauseUpdated() {
        this.clauseEdited = true;
        const formViewComp = this.codeMaintenanceFormViewComponent();
        if (formViewComp) {
            formViewComp.valueChanged();
        }
    }

    setMemoAndAttachment() {
        this.getClauseMemoText();
        this.getAttachmentSettings();
    }

    getClauseMemoText() {
        const record = this.recordSignal();
        let clauseCommentsRequestDto : MemoRequestDTO = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         record.clauseMtsn,
            "businessUnit": record.businessUnit
        };

        if (clauseCommentsRequestDto.mtsn != null && clauseCommentsRequestDto.mtsn != 0) {
            // Bug 2703807: when the flag is ON, blank the editor immediately so the previously selected
            // record's comments do not linger on screen while this record's memo is being fetched (the
            // fetch shows the load panel). Flag OFF => original behavior (no pre-blank).
            if (this.featureFlagService.isEnabled(FeatureFlagKeys.RI_2703807)) {
                this.setClauseElement('');
            }
            this.riClauseFormViewService.getMemoText( clauseCommentsRequestDto )
                .subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), new Enums().MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.setClauseElement(data.memoHtml);
                    }
                });
        } else {
            this.setClauseElement('');
        }
    }

    setClauseElement(memoHtml) {
        this.memoLoading = true;
        this.clauseText.set(memoHtml);
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }

    isFieldReadOnly() {
        return this.domain.viewOnly ||
            (this.domain.newRecord == false &&
                (objectIsEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.rstatus != 'A' ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    getAttachmentSettings() {
        const record = this.recordSignal();
        this.clauseAttachSettings = {
            "isViewOnly":          this.isFieldReadOnly(),
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        lodash.get(record, 'businessUnit', ''),
            "attachmentGrp":       lodash.get(record, 'attachmentGrp', 0),
            "viewingDoc":          false,
        };
        this.setupAttachBars(this.clauseAttachSettings);
    }

    clauseAttachmentSaveEvent(grp) {
        this.recordSignal.update(r => {
            r.attachmentGrp = grp;
            return r;
        });
        const formViewComp = this.codeMaintenanceFormViewComponent();
        if (formViewComp) {
            formViewComp.valueChanged();
        }
    }

    validationCheck() {
        const record = this.recordSignal();
        if (!record.clauseCode && record.clauseCode != "") {
            let warningMessage = this.lang().MISSING_CLAUSE_CODE;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        const attachBar = this.clauseAttachmentBar();
        if (attachBar) {
            TipAttachmentBarComponent.saveAttachmentBars([attachBar])
                .then(() => {
                    this.saveRecord();
                });
        }
    }

    saveRecord() {
        if (this.validationCheck()) {
            return;
        }
        const record = this.recordSignal();
        let params : ClauseCodeUpdateRequestDTO = {
            "clauseCode":       record,
            "isNew":            this.domain.newRecord,
            "textUpdated":      this.clauseEdited,
            "memoText":         this.clauseText(),
            "businessUnit":     this.userData.businessUnit,
        };
        this.riClauseFormViewService.saveOrUpdateClauseCode(params)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.lang().CLAUSE);
                    this.messageDialogBoxService.show(this.warningMessage,  new Enums().MESSAGE_DIALOG_BOX.OK)
                } else if (data.clauseCode) {
                    this.updateDmWhereUsedList();
                    let clauseCodeRecord = data.clauseCode;
                    const formViewComp = this.codeMaintenanceFormViewComponent();
                    if (formViewComp) {
                        formViewComp.updateRecordInGrid(clauseCodeRecord, this.filterBy.bind(this));
                        formViewComp.changeRecordTo(clauseCodeRecord);
                    }
                    this.domain.clearFlags();
                }
            });
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return item.clauseCode == record.clauseCode;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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

    recordChanged(record: any) {
        this.recordSignal.set(record);
        this.readOnlySignal.set(this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()));
        this.setMemoAndAttachment();
    }

    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    isClauseFieldDisabled() {
        return this.readOnlySignal() || this.domain?.currentSelectedRecord?.rstatus == 'I' || this.domain.newRecord != true;
    }

    isDescFieldDisabled() {
        const record = this.recordSignal();
        return this.readOnlySignal() || this.domain?.currentSelectedRecord?.rstatus == 'I' || (!this.domain.isBuIndependent()
            && !this.domain.isNewRecord() && record.businessUnit != this.userData.businessUnit)
    }

    updateDmWhereUsedList(): void {
        const attachBar = this.clauseAttachmentBar();
        const record = this.recordSignal();
        if (attachBar) {
            const settings = attachBar.settings();
            this.clauseAttachSettings = {
                ...settings,
                prevAttachGrp: settings.attachmentGrp,
                attachmentGrp: record.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData("Clause ID", null, null,
                    "Clause ID", null)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.clauseAttachSettings],
                attachBar.attachmentService,
                attachBar.lang()
            );
        }
    }
}
