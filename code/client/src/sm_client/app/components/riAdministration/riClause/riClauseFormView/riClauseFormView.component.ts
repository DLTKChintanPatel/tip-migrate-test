// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import {AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiClauseFormViewService } from './riClauseFormView.service';
import { RiClauseDomain } from '../riClause.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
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
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'ri-clause-form-view',
    templateUrl: './riClauseFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class RiClauseFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    riClauseFormViewService: RiClauseFormViewService;
    angularDataService: AngularDataService;
    domain: RiClauseDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newRiClauseRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    clauseEdited: boolean;
    memoLoading: boolean;
    clauseText: string;
    clauseAttachSettings?: TipAttachmentSettings;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("clauseAttachment") clauseAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("clauseHtmlEditor") clauseHtmlEditorComponent: DxHtmlEditorComponent;

    constructor(riClauseFormViewService: RiClauseFormViewService, angularDataService: AngularDataService,
        riClauseDomain: RiClauseDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("riClauseFormView", angularDataService, navigationService, riClauseDomain, tipSharedService)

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
            TipAttachmentBarComponent.cancelAttachmentBars([this.clauseAttachmentBar])
                .then(() => {
                    this.recordChanged(this.domain.currentSelectedRecord);
                });
        })
    }

    ngAfterViewInit() {
        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.clauseEdited = false;
        }
        this.setEditorConfig();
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
        setHtmlConfigToComponent(this.clauseHtmlEditorComponent, editorConfig);
    }

    clauseUpdated() {
        this.clauseEdited = true;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    setMemoAndAttachment() {
        this.getClauseMemoText();
        this.getAttachmentSettings();
    }

    getClauseMemoText() {
        let clauseCommentsRequestDto : MemoRequestDTO = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         this.record.clauseMtsn,
            "businessUnit": this.record.businessUnit
        };

        if (clauseCommentsRequestDto.mtsn != null && clauseCommentsRequestDto.mtsn != 0) {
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
        this.clauseText = memoHtml;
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
        this.clauseAttachSettings = {
            "isViewOnly":          this.isFieldReadOnly(),
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        lodash.get(this.record, 'businessUnit', ''),
            "attachmentGrp":       lodash.get(this.record, 'attachmentGrp', 0),
            "viewingDoc":          false,
        };
        this.setupAttachBars(this.clauseAttachSettings);
    }

    clauseAttachmentSaveEvent(grp) {
        this.record.attachmentGrp = grp;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    validationCheck() {
        if (!this.record.clauseCode && this.record.clauseCode != "") {
            let warningMessage = this.vari[0].MISSING_CLAUSE_CODE;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        TipAttachmentBarComponent.saveAttachmentBars([this.clauseAttachmentBar])
            .then(() => {
                this.saveRecord();
            });
    }

    saveRecord() {
        if (this.validationCheck()) {
            return;
        }
        let params : ClauseCodeUpdateRequestDTO = {
            "clauseCode":       this.record,
            "isNew":            this.domain.newRecord,
            "textUpdated":      this.clauseEdited,
            "memoText":         this.clauseText,
            "businessUnit":     this.userData.businessUnit,
        };
        this.riClauseFormViewService.saveOrUpdateClauseCode(params)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].CLAUSE);
                    this.messageDialogBoxService.show(this.warningMessage,  new Enums().MESSAGE_DIALOG_BOX.OK)
                } else if (data.clauseCode) {
                    this.updateDmWhereUsedList();
                    let clauseCodeRecord = data.clauseCode;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(clauseCodeRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(clauseCodeRecord);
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
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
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
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        this.setMemoAndAttachment();
    }

    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    isClauseFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.rstatus == 'I' || this.domain.newRecord != true;
    }

    isDescFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.rstatus == 'I' || (!this.domain.isBuIndependent()
            && !this.domain.isNewRecord() && this.record.businessUnit != this.userData.businessUnit)
    }

    updateDmWhereUsedList(): void {
        this.clauseAttachmentBar.settings.prevAttachGrp = this.clauseAttachmentBar.settings.attachmentGrp;
        this.clauseAttachmentBar.settings.attachmentGrp = this.record.attachmentGrp;
        this.clauseAttachmentBar.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData("Clause ID", null, null,
        "Clause ID", null);
        TipAttachmentBarComponent.updateDmWhereUsedList([this.clauseAttachmentBar]);
    }
}
