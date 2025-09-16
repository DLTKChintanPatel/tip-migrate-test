// LINT_TAG CECA877B25E79F03EF198806853CF7ED2EAA73D89A42716D46F41AFE3F6C924E
'use strict';
import { Component, Inject, OnDestroy, OnInit, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { MDCategoryCodeFormViewService } from './mdCategoryCodeFormView.service';
import { MDCategoryCodeDomain } from '../mdCategoryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import lodash from 'lodash';
import { MDCategoryCodeCommonController } from '../mdCategoryCodeCommon.controller';
import $log from 'hlog';
import { isNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { triStateCheckBoxToggled } from '../../../../utils/dxUtils/dxCheckboxUtils';
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module'; 

@Component({
    selector: 'md-category-code-form-view',
    templateUrl: './mdCategoryCodeFormView.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [TipTrimSpaceModule, FormsModule, TipAttributeDirectivesModule]
})
export class MDCategoryCodeFormView extends MDCategoryCodeCommonController implements OnInit, OnDestroy {
    mdCategoryCodeFormViewService: MDCategoryCodeFormViewService;
    angularDataService: AngularDataService;
    domain: MDCategoryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    record: any;
    vari: any[];
    readOnly = signal<boolean>(false);
    segmentRecord = signal<any>({});
    viewOnly = signal<boolean>(false);
    dataChanged = signal<boolean>(false);
    
    // Domain state as signals for computed dependencies
    domainScreenIsViewOnly = signal<boolean>(false);
    domainIsNew = signal<boolean>(false);
    
    // Computed signals for form state
    isFormDisabled = computed(() => this.viewOnly() || this.segmentRecord().businessUnit !== this.userData?.businessUnit);
    isCategoryDisabled = computed(() => this.domainScreenIsViewOnly() || !this.domainIsNew());
    
    constructor(mdCategoryCodeFormViewService: MDCategoryCodeFormViewService, angularDataService: AngularDataService,
        mdCategoryCodeDomain: MDCategoryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("mdCategoryCodeFormView",mdCategoryCodeFormViewService, angularDataService, messageDialogBoxService,uiRouter, mdCategoryCodeDomain, tipSharedService);
        this.mdCategoryCodeFormViewService = mdCategoryCodeFormViewService;
        this.angularDataService = angularDataService;
        this.domain = mdCategoryCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.loadData();
        this.setAccess();
        this.setUserAccess();
        this.syncDomainToSignals();

        if (this.domain.isNew) {
            this.initNew();
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.loadData();
            this.setUserAccess();
            this.syncDomainToSignals();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            const currentRecord = this.segmentRecord();
            if (!currentRecord.category || currentRecord.category === '') {
                this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_CATEGORY"), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.saveFormData();
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.cancelChanges();
        });
        this.subscribeToEventQueueService(this.domain, "CREATE_RECORD", () => {
            this.initNew();
        });
    }

    setUserAccess() {
        this.viewOnly.set(false);
        const currentRecord = this.segmentRecord();
        if (currentRecord && !isNullOrEmpty(currentRecord.category)) {
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = this.domain.screenIsViewOnly ? true : false;
            this.viewOnly.set(currentRecord.rstatus == 'I' || this.domain.screenIsViewOnly);
        } else {
            this.domain.deleteDisable = true;
            if (this.domain.isNew) {
                this.domain.createNewDisable = true;
            } else {
                this.domain.createNewDisable = this.domain.active && !this.domain.screenIsViewOnly ? false : true;
                this.viewOnly.set(true);
            }
        }
        this.syncDomainToSignals();
    }

    loadData() {
        if (this.domain.currentSelectedRecord) {
            this.segmentRecord.set(lodash.cloneDeep(this.domain.currentSelectedRecord));
        } else {
            this.segmentRecord.set({});
        }
        this.domain.saveDataDisable = true;
        this.dataChanged.set(false);
    }

    initNew() {
        const newRecord = {
            businessUnit: this.userData.businessUnit,
            RStatus: "A",
            revisedBy: this.userData.loginId,
            appliesToCa: 'F',
            appliesToApq: 'F',
            appliesToFme: 'F',
            appliesToRsk: 'F',
            appliesToCm: 'F',
            appliesToSfe: 'F'
        };
        this.segmentRecord.set(newRecord);
        this.setAppliesToCheckBox();
        this.domain.isNew = true;
        this.domain.saveDataDisable = false;
        this.setUserAccess();
        this.syncDomainToSignals();
    }

    saveFormData() {
        const currentRecord = this.segmentRecord();
        if (isNullOrEmpty(currentRecord.category)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_CATEGORY_CODE"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            const updatedRecord = {
                ...currentRecord,
                dateRevised: dateToFrmtDateDetailedWithoutAmPm(currentRecord.dateRevised)
            };
            this.updateRecord(updatedRecord, "A", null);
        }
        this.syncDomainToSignals();
    }

    dataModified() {
        this.dataChanged.set(true);
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
    }

    cancelChanges() {
        if (this.domain.isNew) {
            this.domain.isNew = false;
        }
        this.loadData();
        this.setUserAccess();
        this.dataChanged.set(false);
        this.domain.saveDataDisable = true;
        this.syncDomainToSignals();
    }

    setAppliesToCheckBox() {
        const currentRecord = this.segmentRecord();
        const updatedRecord = { ...currentRecord };
        
        switch (this.domain.module) {
            case "CA":
                updatedRecord.appliesToCa = 'T';
                break;
            case "APQ":
                updatedRecord.appliesToApq = 'T';
                break;
            case "FME":
                updatedRecord.appliesToFme = 'T';
                break;
            case "RSK":
                updatedRecord.appliesToRsk = 'T';
                break;
            case "CM":
                updatedRecord.appliesToCm = 'T';
                break;
            case "SFE":
                updatedRecord.appliesToSfe = 'T';
                break;
        }
        
        this.segmentRecord.set(updatedRecord);
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (!this.domain.saveDataDisable && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    // Helper methods for signal updates with ngModel
    updateSegmentRecordField(field: string, value: any): void {
        const currentRecord = this.segmentRecord();
        this.segmentRecord.set({ ...currentRecord, [field]: value });
    }

    getSegmentRecordField(field: string): any {
        return this.segmentRecord()[field];
    }

    // Sync domain properties to signals for computed dependencies
    private syncDomainToSignals(): void {
        if (this.domain) {
            this.domainScreenIsViewOnly.set(this.domain.screenIsViewOnly || false);
            this.domainIsNew.set(this.domain.isNew || false);
        }
    }
}


