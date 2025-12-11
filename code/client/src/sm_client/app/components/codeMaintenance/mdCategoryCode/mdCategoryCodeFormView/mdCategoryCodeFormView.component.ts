'use strict';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MDCategoryCodeFormViewService } from './mdCategoryCodeFormView.service';
import { MDCategoryCodeDomain } from '../mdCategoryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { MDCategoryCodeCommonController } from '../mdCategoryCodeCommon.controller';
import { isNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { triStateCheckBoxToggled } from '../../../../utils/dxUtils/dxCheckboxUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CategoryCodeFormViewState } from 'src/sm_client/app/interfaces/categoryCodeFormView.interface';

@Component({
	selector: 'md-category-code-form-view',
	templateUrl: './mdCategoryCodeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MDCategoryCodeFormView extends MDCategoryCodeCommonController implements OnInit, OnDestroy {
    mdCategoryCodeFormViewService: MDCategoryCodeFormViewService;
    angularDataService: AngularDataService;
    domain: MDCategoryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    readOnly: boolean;

    formViewState = signal<CategoryCodeFormViewState>({
        segmentRecord: null,
        viewOnly: false,
        dataChanged: false,
        screenIsViewOnly: false,
        isNew: false,
        currentUserBusinessUnit: ''
    });

    segmentRecord = computed(() => this.formViewState().segmentRecord);
    viewOnly = computed(() => this.formViewState().viewOnly);
    dataChanged = computed(() => this.formViewState().dataChanged);
    screenIsViewOnly = computed(() => this.formViewState().screenIsViewOnly);
    isNew = computed(() => this.formViewState().isNew);
    currentUserBusinessUnit = computed(() => this.formViewState().currentUserBusinessUnit);

    constructor(mdCategoryCodeFormViewService: MDCategoryCodeFormViewService, angularDataService: AngularDataService,
        mdCategoryCodeDomain: MDCategoryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("mdCategoryCodeFormView",mdCategoryCodeFormViewService, angularDataService, messageDialogBoxService,navigationService, mdCategoryCodeDomain, tipSharedService, router);
        this.mdCategoryCodeFormViewService = mdCategoryCodeFormViewService;
        this.angularDataService = angularDataService;
        this.domain = mdCategoryCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.loadData();
        this.setAccess();
        this.setUserAccess();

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
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            const currentData = this.formViewState().segmentRecord;
            if (!currentData?.category || currentData.category === '') {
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
        const currentData = this.formViewState().segmentRecord;
        let newViewOnly = false;

        if (currentData && !isNullOrEmpty(currentData.category)) {
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = this.domain.screenIsViewOnly ? true : false;
            newViewOnly = (currentData.RStatus == 'I' || this.domain.screenIsViewOnly);
        } else {
            this.domain.deleteDisable = true;
            if (this.domain.isNew) {
                this.domain.createNewDisable = true;
            } else {
                this.domain.createNewDisable = this.domain.active && !this.domain.screenIsViewOnly ? false : true;
                newViewOnly = true;
            }
        }

        this.formViewState.update(current => ({
            ...current,
            viewOnly: newViewOnly,
            screenIsViewOnly: this.domain.screenIsViewOnly,
            isNew: this.domain.isNew || false
        }));
    }

    loadData() {
        let loadedData: any | null = null;

        if (this.domain.currentSelectedRecord) {
            loadedData = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        this.formViewState.set({
            segmentRecord: loadedData,
            viewOnly: false,
            dataChanged: false,
            screenIsViewOnly: this.domain.screenIsViewOnly,
            isNew: this.domain.isNew || false,
            currentUserBusinessUnit: this.userData.businessUnit
        });

        this.domain.saveDataDisable = true;
    }

    initNew() {
        const newRecord: any = {
            category: '',
            categoryDesc: '',
            businessUnit: this.userData.businessUnit,
            revisedBy: this.userData.loginId,
            dateRevised: '',
            RStatus: "A",
            appliesToCa: 'F',
            appliesToApq: 'F',
            appliesToFme: 'F',
            appliesToRsk: 'F',
            appliesToCm: 'F',
            appliesToSfe: 'F'
        };

        this.setAppliesToCheckBoxForData(newRecord);

        this.formViewState.set({
            segmentRecord: newRecord,
            viewOnly: false,
            dataChanged: false,
            screenIsViewOnly: this.domain.screenIsViewOnly,
            isNew: true,
            currentUserBusinessUnit: this.userData.businessUnit
        });

        this.domain.isNew = true;
        this.domain.saveDataDisable = false;
        this.setUserAccess();
    }

    saveFormData() {
        const currentData = this.formViewState().segmentRecord;
        if (!currentData) return;

        if (isNullOrEmpty(currentData.category)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_CATEGORY_CODE"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            const dataToSave = { ...currentData };
            dataToSave.dateRevised = dateToFrmtDateDetailedWithoutAmPm(dataToSave.dateRevised);
            this.updateRecord(dataToSave, "A", null);
        }
    }

    onFormDataChange(property: string, value: any): void {
        this.formViewState.update(current => ({
            ...current,
            segmentRecord: current.segmentRecord ? {
                ...current.segmentRecord,
                [property]: value
            } : null
        }));
        this.dataModified();
    }

    dataModified() {
        this.formViewState.update(current => ({
            ...current,
            dataChanged: true
        }));

        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;

        // Notify container component to update its signal state
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    cancelChanges() {
        if (this.domain.isNew) {
            this.domain.isNew = false;
        }
        this.loadData();
        this.setUserAccess();
        this.domain.saveDataDisable = true;

        // Notify container component to update its signal state
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    setAppliesToCheckBoxForData(data: any) {
        switch (this.domain.module) {
            case "CA":
                data.appliesToCa = 'T';
                break;
            case "APQ":
                data.appliesToApq  = 'T';
                break;
            case "FME":
                data.appliesToFme  = 'T';
                break;
            case "RSK":
                data.appliesToRsk  = 'T';
                break;
            case "CM":
                data.appliesToCm  = 'T';
                break;
            case "SFE":
                data.appliesToSfe = 'T';
                break;
        }
    }

    cleanup(eventType, transitionInfo?) {
        switch (eventType) {
            case "stateChange":
                super.cleanup()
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
}
