'use strict';

import { Component, OnInit, Input, input, output} from '@angular/core';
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
import * as lodash from 'lodash';
@Component({
	selector: 'tip-code-maintenance-header-button-row',
	templateUrl: './genericCodeMaintenanceHeaderButtonRow.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],
    // TODO: enable change detection after migrating all code maintenance components to signals
    // changeDetection: ChangeDetectionStrategy.OnPush
})
export class GenericCodeMaintenanceHeaderButtonRowComponent extends GenericCodeMaintenanceCommonController implements OnInit {
    @Input() domain: CodeMaintenanceDomainInterface<any, any>;
    @Input() externalLockedByOther: boolean = false;
    statusFieldName = input<string>("rstatus");
    tabMoveTo = input<string>("formView");
    sampleType = input<string>("");
    showNewButton = input<boolean>(true);
    showDeleteButton = input<boolean>(true);
    showSaveCancelButton = input<boolean>(true);
    showReactivateButton = input<boolean>(true);
    disableNavigation = input<boolean>(false);
    disableNewButton = input<boolean>(false);
    disableDeleteButton = input<boolean>(false);
    disalbeSaveCancelButton = input<boolean>(false);
    onDelete = output<void>();
    onReactivate = output<void>();

    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, router: Router) {
        super("codeMaintenanceHeaderButtonRow", angularDataService, navigationService, tipSharedService, router);
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit(this.domain);
    }

    // TODO: replace with computed signal after all code maintenance components are migrated to signals
    checkBusinessUnit() {
        return (!this.domain.isBuIndependent() && this.domain?.getCurrentSelectedRecord()?.businessUnit && this.domain?.getCurrentSelectedRecord()?.businessUnit != this.userData?.businessUnit);
    }

    // TODO: replace with computed signal after all code maintenance components are migrated to signals
    isNewDisable() {
        return this.domain.isRecordEdited() || this.hasUnsavedChangesInParent() || this.disableNewButton() || this.domain.isViewOnly() || this.isDisabledForSampling();
    }

    // TODO: replace with computed signal after all code maintenance components are migrated to signals
    isDeleteDisable() {
        return this.domain.isRecordEdited() || this.hasUnsavedChangesInParent() || this.disableDeleteButton() || this.domain.isViewOnly() || isObjectNullOrEmpty(this.domain.getCurrentSelectedRecord())
            || this.checkBusinessUnit() || this.isDisabledForSampling();
    }

    // TODO: replace with computed signal after all code maintenance components are migrated to signals
    isSaveDisable() {
        return !this.domain.isRecordEdited() || this.hasUnsavedChangesInParent() || this.domain.isViewOnly() || this.disalbeSaveCancelButton();
    }

    // TODO: replace with computed signal after all code maintenance components are migrated to signals
    isCancelDisable() {
        return !this.domain.isRecordEdited() || this.hasUnsavedChangesInParent() || this.disalbeSaveCancelButton();
    }

    // TODO: replace with computed signal after all code maintenance components are migrated to signals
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

    // TODO: replace with computed signal after all code maintenance components are migrated to signals
    allowPrev() {
        return this.domain && !this.domain.isRecordEdited() && !this.disableNavigation() && this.domain.getCurrentGridResults() && this.domain.getCurrentRecordIndex() > 0;
    }

    // TODO: replace with computed signal after all code maintenance components are migrated to signals
    allowNext() {
        return this.domain && !this.domain.isRecordEdited() && !this.disableNavigation() && this.domain.getCurrentGridResults()
            && this.domain.getCurrentRecordIndex() < this.domain.getCurrentGridResults().length - 1;
    }

    deleteClicked() {
        let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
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
        // Bug 2667612 follow-up: was lodash.cloneDeep — that produced cloned
        // object refs in currentGridResults, breaking the reference-based
        // filter on the next delete. Shallow spread preserves refs so the
        // filter continues to match across consecutive delete/reactivate.
        const updatedResults = [...this.domain.getCurrentGridResults()];
        updatedResults.splice(this.domain.getCurrentRecordIndex(), 1);
        this.domain.setCurrentGridResults(updatedResults);

        const recordToRemove = this.domain.getCurrentSelectedRecord();
        const originalBefore = this.domain.getOriginalGridData();
        const updatedOriginal = originalBefore.filter((item) => item !== recordToRemove);
        console.log('[removeFromGrid] currentSelectedRecord ref present in originalGridData?',
            originalBefore.includes(recordToRemove),
            '| original length before:', originalBefore.length,
            '| after filter:', updatedOriginal.length);
        this.domain.setOriginalGridData(updatedOriginal);
        if (this.domain.getCurrentGridResults().length == 0) {
            this.domain.setCurrentRecordIndex(0);
            this.domain.setCurrentSelectedRecord({});
            // Force grid to re-render when last record is removed; without this
            // dxDataGrid keeps showing the stale row until the user clicks the grid.
            this.domain.getDataGrid()?.getGridInstance()?.refresh();
            this.navToTab(CODE_MAINTENANCE_TABS.LIST);
        } else if (this.domain.getCurrentRecordIndex() == this.domain.getCurrentGridResults().length) {
            this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
        }
        if(this.domain.getCurrentGridResults().length > 0) {
            this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
        }
    }

    createNewRecord() {
        this.navToTab(this.tabMoveTo()).then(success => {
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

    // TODO: replace with computed signal after all code maintenance components are migrated to signals
    isStatusInactive() {
        if (this.domain?.getCurrentSelectedRecord()) {
            return this.domain.getCurrentSelectedRecord()[this.statusFieldName()] == "I";
        }
        return false;
    }

    isDisabledForSampling() {
        const sampleType = this.sampleType();
        if (this.domain && sampleType && this.domain[sampleType] != 'AUTO') {
            return true;
        }
        return false;
    }
}
