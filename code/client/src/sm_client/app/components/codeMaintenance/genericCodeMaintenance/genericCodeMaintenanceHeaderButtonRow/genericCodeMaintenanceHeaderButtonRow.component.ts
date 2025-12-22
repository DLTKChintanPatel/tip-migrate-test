'use strict';

import { Component, OnInit, OnDestroy, Inject, Input, Output, EventEmitter} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceCommonController } from '../genericCodeMaintenanceCommon.controller';
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { CodeMaintenanceDomainInterface } from '../../../../interfaces/codeMaintenanceDomain.interface';
import {isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";

@Component({
	selector: 'tip-code-maintenance-header-button-row',
	templateUrl: './genericCodeMaintenanceHeaderButtonRow.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],  })
export class GenericCodeMaintenanceHeaderButtonRowComponent extends GenericCodeMaintenanceCommonController implements OnInit {
    @Input() domain: CodeMaintenanceDomainInterface<any, any>;
	@Input() lang: Map<string, string>;
    @Input() statusFieldName: string = "rstatus";
    @Input() tabMoveTo: string = "formView";
    @Input() sampleType: string = "";
    @Input() showNewButton: boolean = true;
    @Input() showDeleteButton: boolean = true;
    @Input() showSaveCancelButton: boolean = true;
    @Input() showReactivateButton: boolean = true; 
    @Input() disableNavigation: boolean = false;
    @Input() disableNewButton: boolean = false;
    @Input() disableDeleteButton: boolean = false;
    @Input() disalbeSaveCancelButton: boolean = false;
    @Input() externalLockedByOther?: boolean;
    @Output() onDelete = new EventEmitter();
    @Output() onReactivate = new EventEmitter();

    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, router: Router) {
        super("codeMaintenanceHeaderButtonRow", angularDataService, navigationService, tipSharedService, router);
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit(this.domain);
    }

    checkBusinessUnit() {
        return (!this.domain.isBuIndependent() && this.domain?.getCurrentSelectedRecord()?.businessUnit && this.domain?.getCurrentSelectedRecord()?.businessUnit != this.userData?.businessUnit);
    }

    isNewDisable() {
        return this.domain.isRecordEdited() || this.hasUnsavedChangesInParent() || this.disableNewButton || this.domain.isViewOnly() || this.isDisabledForSampling();
    }

    isDeleteDisable() {
        return this.domain.isRecordEdited() || this.hasUnsavedChangesInParent() || this.disableDeleteButton || this.domain.isViewOnly() || isObjectNullOrEmpty(this.domain.getCurrentSelectedRecord())
            || this.checkBusinessUnit() || this.isDisabledForSampling();
    }

    isSaveDisable() {
        return !this.domain.isRecordEdited() || this.hasUnsavedChangesInParent() || this.domain.isViewOnly() || this.disalbeSaveCancelButton;
    }

    isCancelDisable() {
        return !this.domain.isRecordEdited() || this.hasUnsavedChangesInParent() || this.disalbeSaveCancelButton;
    }

    isReactiveDisable() {
        return this.domain.isViewOnly() || this.checkBusinessUnit();
    }

    hasUnsavedChangesInParent(): boolean {
        // For Module 4, only check if record is locked by another user
        // Same user should be able to use buttons even with unsaved changes
        return this.externalLockedByOther === true;
    }

	prevRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    nextRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() + 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    firstRecord() {
        this.domain.setCurrentRecordIndex(0);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    lastRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentGridResults().length - 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    allowPrev() {
        return this.domain && !this.domain.isRecordEdited() && !this.disableNavigation && this.domain.getCurrentGridResults() && this.domain.getCurrentRecordIndex() > 0;
    }

    allowNext() {
        return this.domain && !this.domain.isRecordEdited() && !this.disableNavigation && this.domain.getCurrentGridResults()
            && this.domain.getCurrentRecordIndex() < this.domain.getCurrentGridResults().length - 1;
    }

    deleteClicked() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.onDelete.emit();
                }
            });
    }

    reactivateSelectedRecord() {
        this.onReactivate.emit();
    }

    removeFromGrid() {
        this.domain.getCurrentGridResults().splice(this.domain.getCurrentRecordIndex(), 1);
        this.domain.setOriginalGridData(this.domain.getOriginalGridData().filter((item) => item !== this.domain.getCurrentSelectedRecord()));
        if (this.domain.getCurrentGridResults().length == 0) {
            this.domain.setCurrentRecordIndex(0);
            this.domain.setCurrentSelectedRecord({});
            this.navToTab(CODE_MAINTENANCE_TABS.LIST);
        } else if (this.domain.getCurrentRecordIndex() == this.domain.getCurrentGridResults().length) {
            this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
        }
        if(this.domain.getCurrentGridResults().length > 0) {
            this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
        }
    }

    createNewRecord() {
        this.navToTab(this.tabMoveTo).then(success => {
            if (success) {
                this.domain.setRecordEdited(true);
                this.domain.setNewRecord(true);
                this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CREATE_RECORD);
            }
        });
    }

    cancelChanges() {
        this.domain.clearFlags();
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CANCEL_CHANGES);
    }

    saveChanges() {
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.SAVE_CHANGES);
    }

    isStatusInactive() {
        if (this.domain && this.domain.getCurrentSelectedRecord()) {
            return this.domain.getCurrentSelectedRecord()[this.statusFieldName] == "I";
        }
        return false;
    }

    isDisabledForSampling() {
        if (this.domain && this.sampleType && this.domain[this.sampleType] != 'AUTO') {
            return true;
        }
        return false;
    }
}
