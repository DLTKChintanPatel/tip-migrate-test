'use strict';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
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
    segmentRecord: any;
    viewOnly: boolean;
    dataChanged: boolean;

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
            if (!this.segmentRecord?.category || this.segmentRecord.category === '') {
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
        this.viewOnly = false;
        if (this.segmentRecord && !isNullOrEmpty(this.segmentRecord.category)) {
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = this.domain.screenIsViewOnly ? true : false;
            this.viewOnly = (this.segmentRecord.RStatus == 'I' || this.domain.screenIsViewOnly);
        } else {
            this.domain.deleteDisable = true;
            if (this.domain.isNew) {
                this.domain.createNewDisable = true;
            } else {
                this.domain.createNewDisable = this.domain.active && !this.domain.screenIsViewOnly ? false : true;
                this.viewOnly = true;
            }
        }
    }

    loadData() {
        if (this.domain.currentSelectedRecord) {
            this.segmentRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else {
            this.segmentRecord = {};
        }
        this.domain.saveDataDisable = true;
        this.dataChanged = false;
    }

    initNew() {
        this.segmentRecord = {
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

        this.setAppliesToCheckBox();

        this.domain.isNew = true;
        this.domain.saveDataDisable = false;
        this.setUserAccess();
    }

    saveFormData() {
        if (isNullOrEmpty(this.segmentRecord.category)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_CATEGORY_CODE"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.segmentRecord.dateRevised = dateToFrmtDateDetailedWithoutAmPm(this.segmentRecord.dateRevised);
            this.updateRecord(this.segmentRecord, "A", null);
        }
    }

    onFormDataChange(property: string, value: any): void {
        if (this.segmentRecord) {
            this.segmentRecord[property] = value;
        }
        this.dataModified();
    }

    dataModified() {
        this.dataChanged = true;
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
        this.dataChanged = false;
        this.domain.saveDataDisable = true;
    }

    setAppliesToCheckBox() {
        switch (this.domain.module) {
            case "CA":
                this.segmentRecord.appliesToCa = 'T';
                break;
            case "APQ":
                this.segmentRecord.appliesToApq  = 'T';
                break;
            case "FME":
                this.segmentRecord.appliesToFme  = 'T';
                break;
            case "RSK":
                this.segmentRecord.appliesToRsk  = 'T';
                break;
            case "CM":
                this.segmentRecord.appliesToCm  = 'T';
                break;
            case "SFE":
                this.segmentRecord.appliesToSfe = 'T';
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
