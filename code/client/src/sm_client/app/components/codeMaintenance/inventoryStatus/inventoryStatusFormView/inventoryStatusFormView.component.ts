import { Component, Inject, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, signal } from '@angular/core';
import { TipSharedService } from '../../../../../app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { InventoryStatusFormViewService } from './inventoryStatusFormView.service';
import { InventoryStatusDomain } from '../inventoryStatus.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';

import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import * as lodash from 'lodash';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
    selector: 'inventory-status-form-view',
    templateUrl: './inventoryStatusFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule
  ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class InventoryStatusFormView extends BaseComponentController implements OnInit, OnDestroy {
    inventoryStatusFormViewService: InventoryStatusFormViewService;
    angularDataService: AngularDataService;
    domain: InventoryStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newInventoryStatusRecord: any;
    recordSignal = signal<any>({});
    readOnlySignal = signal<boolean>(false);
    refreshDataSource = signal<number>(0);

    codeMaintenanceFormViewComponent = viewChild(GenericCodeMaintenanceFormViewComponent);
    disabledState: any;
    inActive: boolean;
    preReleaseState: boolean;
    preventCheckIn: boolean;
    preventCheckOut: boolean;
    defaultForNew: boolean;
    dfltOpnCntnrTransVal: boolean;
    alwTransAllocLabWorkOnly: boolean;
    defaultForTraceConfig: boolean;
    preventUseExpiredMaterial: boolean;

    constructor(inventoryStatusFormViewService: InventoryStatusFormViewService, angularDataService: AngularDataService,
        inventoryStatusDomain: InventoryStatusDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("inventoryStatusFormView", angularDataService, navigationService, inventoryStatusDomain, tipSharedService, router);

        this.inventoryStatusFormViewService = inventoryStatusFormViewService;
        this.domain = inventoryStatusDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();

        this.newInventoryStatusRecord = {
            "revisedBy":    this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        if (this.domain.newRecord) {
            this.disabledState = {
                "inventoryStatus":     false,
                "inventoryStatusDesc": false,
            };
            this.changeRecordTo(this.newInventoryStatusRecord);
            this.setFormNewMode();
        } else {
            this.disabledState = {
                "inventoryStatus":     true,
                "inventoryStatusDesc": false,
            };
            this.setFormBrowseMode();
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getCheckBoxValue(value) {
        if (value === 'T') return true;
        else return false;
    }

    setFormBrowseMode() {
        let record = this.domain.currentSelectedRecord;
        this.disabledState.inventoryStatus = true;

        let calculateReadOnly = this.readOnlySignal()
            || objectIsEmpty(record)
            || this.domain.currentRecordIndex == -1
            || record.rstatus == 'I'
            || record.businessUnit != this.userData.businessUnit;

        this.disabledState.inventoryStatusDesc = calculateReadOnly;

        this.disabledState.businessUnit = true;

        if (record == null) record = {};

        setTimeout(() => {
            this.recordSignal.set(lodash.cloneDeep(record));
            this.setInventoryCheckBoxToBoolean();
        }, 0);
    }

    setInventoryCheckBoxToBoolean() {
        const record = this.recordSignal();
        if (this.domain.newRecord) {
            this.domain.formMode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW;
            this.inActive = false;
            this.preReleaseState = false;
            this.preventCheckIn = false;
            this.preventCheckOut = false;
            this.defaultForNew = false;
            this.dfltOpnCntnrTransVal = true;
            this.alwTransAllocLabWorkOnly = false;
            this.defaultForTraceConfig = false;
            this.preventUseExpiredMaterial = false;
        } else {
            this.inActive = this.getCheckBoxValue(record.inActive);
            this.preReleaseState = this.getCheckBoxValue(record.preReleaseState);
            this.preventCheckIn = this.getCheckBoxValue(record.preventCheckIn);
            this.preventCheckOut = this.getCheckBoxValue(record.preventCheckOut);
            this.defaultForNew = this.getCheckBoxValue(record.defaultForNew);
            this.dfltOpnCntnrTransVal = this.getCheckBoxValue(record.dfltOpnCntnrTransVal);
            this.alwTransAllocLabWorkOnly = this.getCheckBoxValue(record.alwTransAllocLabWorkOnly);
            this.defaultForTraceConfig = this.getCheckBoxValue(record.defaultForTraceConfig);
            this.preventUseExpiredMaterial = this.getCheckBoxValue(record.preventUseExpiredMaterial);
        }
    }

    changeRecordTo(record) {
        setTimeout(() => {
            this.recordSignal.set(lodash.cloneDeep(record));
            this.setInventoryCheckBoxToBoolean();
        }, 0);
    }

    setFormNewMode() {
        //Update model
        setTimeout(() => {
            this.recordSignal.set({
                "title":                     '',
                "status":                    'INV',
                "desc":                      '',
                "businessUnit":              this.userData.businessUnit,
                "revisedBy":                 this.userData.loginId,
                "revisedAt":                 '',
                "defaultForNew":             'F',
                "preventCheckOut":           'F',
                "preventCheckIn":            'F',
                "preReleaseState":           'F',
                "dfltOpnCntnrTransVal":      'T',
                "inActive":                  'F',
                "rStatus":                   "A",
                "alwTransAllocLabWorkOnly":  "F",
                'defaultForTraceConfig':     'F',
                'preventUseExpiredMaterial': 'F'
            });

            this.disabledState = {
                "inventoryStatus":     false,
                "inventoryStatusDesc": false,
            };
        }, 0);
    }

    cancelEditChanges() {
        this.domain.formMode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
        this.setFormBrowseMode();
    }

    validationCheck() {
        const record = this.recordSignal();
        if (!record.title) {
            let warningMessage = this.lang().PLEASE_ENTER_INVENTORY_STATUS_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        if (!record.desc) {
            let warningMessage = this.lang().PLEASE_ENTER_DESCRIPTION_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }

        return false;
    }

    changeInventoryCheckboxFromBoolean() {
        this.recordSignal.update(r => ({
            ...r,
            inActive:                 this.inActive ? 'T' : 'F',
            preReleaseState:          this.preReleaseState ? 'T' : 'F',
            preventCheckIn:           this.preventCheckIn ? 'T' : 'F',
            preventCheckOut:          this.preventCheckOut ? 'T' : 'F',
            defaultForNew:            this.defaultForNew ? 'T' : 'F',
            dfltOpnCntnrTransVal:     this.dfltOpnCntnrTransVal ? 'T' : 'F',
            alwTransAllocLabWorkOnly: this.alwTransAllocLabWorkOnly ? 'T' : 'F',
            defaultForTraceConfig:    this.defaultForTraceConfig ? 'T' : 'F',
            preventUseExpiredMaterial: this.preventUseExpiredMaterial ? 'T' : 'F',
            rStatus:                  'A',
            revisedAt:                ""
        }));
    }

    saveData(reactiveWhenDuplicate?: boolean) {
        if (this.validationCheck()) {
            return;
        }
        this.changeInventoryCheckboxFromBoolean();
        const record = this.recordSignal();
        let params = {
            ...record,
            "active":                this.domain.newRecord ? "A" : record.active,
            "reactiveWhenDuplicate": reactiveWhenDuplicate ? 'T' : 'F',
            "businessUnit": this.domain.newRecord ? this.userData.businessUnit : record.businessUnit
        };
        delete params.authoredAt;
        delete params.revisedAt;
        if (this.domain.newRecord) {
            this.inventoryStatusFormViewService.createInventoryStatus(params).subscribe(response => {
                let self = this;
                if (response.message) {
                    let message = response.message;
                    if (message == 'REACTIVATE_CONFIRMATION_MESSAGE') {
                        message = this.getVariMessage('REACTIVATE_CONFIRMATION_MESSAGE');
                        message = message.replace('%1%', this.getVariMessage('INVENTORY_STATUS'));
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.saveData(true);
                            }
                        });
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else if (response.tcmInventoryStatus) {
                    
                    let inventoryStatusRecord: any = response.tcmInventoryStatus;
                    if (inventoryStatusRecord.defaultForNew === "T") {
                        self.domain.originalGridData.forEach(record => {
                            if (inventoryStatusRecord.status == record.status && inventoryStatusRecord.title != record.title) {
                                record.defaultForNew = "F";
                            }
                        });
                    }
                    if (inventoryStatusRecord.defaultForTraceConfig === "T") {
                        this.updateDefaultTraceConfigRecord(inventoryStatusRecord);
                    }
                    inventoryStatusRecord.revisedAt = dateToFrmtDateDetailed(inventoryStatusRecord.authoredAt);
                    inventoryStatusRecord.revisedBy = inventoryStatusRecord.author;
                    inventoryStatusRecord.desc = inventoryStatusRecord.description;
                    const formViewComp = this.codeMaintenanceFormViewComponent();
                    if (formViewComp) {
                        formViewComp.updateRecordInGrid(inventoryStatusRecord, this.filterBy.bind(this));
                        formViewComp.changeRecordTo(inventoryStatusRecord);
                    }
                    this.domain.clearFlags();
                    this.setFormBrowseMode();
                }
            });
        } else {
            this.inventoryStatusFormViewService.updateInventoryStatus(params).subscribe(response => {
                let self = this;
                if (response.message) {
                    let message = response.message;
                    let warningMessage = this.lang().DUPLICATE_RECORD;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (response.tcmInventoryStatus) {
                    this.domain.formMode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
                    let inventoryStatusRecord: any = response.tcmInventoryStatus;
                    if (inventoryStatusRecord.defaultForNew === "T") {
                        self.domain.originalGridData.forEach(record => {
                            if (inventoryStatusRecord.status == record.status && inventoryStatusRecord.title != record.title) {
                                record.defaultForNew = "F";
                            }
                        });
                    }
                    if (inventoryStatusRecord.defaultForTraceConfig === "T") {
                        this.updateDefaultTraceConfigRecord(inventoryStatusRecord);
                    }
                    inventoryStatusRecord.revisedAt = dateToFrmtDateDetailed(inventoryStatusRecord.authoredAt);
                    inventoryStatusRecord.revisedBy = inventoryStatusRecord.author;
                    inventoryStatusRecord.desc = inventoryStatusRecord.description;
                    const formViewComp = this.codeMaintenanceFormViewComponent();
                    if (formViewComp) {
                        formViewComp.updateRecordInGrid(inventoryStatusRecord, this.filterBy.bind(this));
                        formViewComp.changeRecordTo(inventoryStatusRecord);
                    }
                    this.domain.clearFlags();
                    this.setFormBrowseMode();
                }
            });
        }
    }

    outStatusChanged () {
        const formViewComp = this.codeMaintenanceFormViewComponent();
        if (formViewComp) {
            formViewComp.valueChanged();
            this.refreshDataSource.update(val => val + 1);
        }
        this.updateDefaultForTraceConfigValue();
    }

    preventCheckOutValueChanged () {
        const formViewComp = this.codeMaintenanceFormViewComponent();
        if (formViewComp) {
            formViewComp.valueChanged();
            this.refreshDataSource.update(val => val + 1);
        }
        this.updateDefaultForTraceConfigValue();
    }

    updateDefaultForTraceConfigValue() {
        if (this.isDefaultForTraceDisable()) {
            this.defaultForTraceConfig = false;
        }
    }

    updateDefaultTraceConfigRecord(inventoryStatusRecord) {
        this.domain.originalGridData.forEach(record => {
            if (inventoryStatusRecord.title !== record.title) {
                record.defaultForTraceConfig = "F";
            }
        });
    }

    isDefaultForTraceDisable() {
        const record = this.recordSignal();
        return this.disabledState.inventoryStatusDesc  || (record && (record.status !== "OUT" || this.preventCheckOut));
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
         return item.title == record.title;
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
    }

    onRecordPropertyChange(property: string, value: any) {
        this.recordSignal.update(r => ({ ...r, [property]: value }));
        const formViewComp = this.codeMaintenanceFormViewComponent();
        if (formViewComp) {
            formViewComp.valueChanged();
            this.refreshDataSource.update(val => val + 1);
        }
    }
}
