import { Component, viewChild, ChangeDetectionStrategy, OnInit, OnDestroy, signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import {RskEscalationService} from './rskEscalation.service';
import {RskEscalationDomain} from './rskEscalation.domain';
import BaseComponentController from '../../../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'rsk-escalation',
    templateUrl: './rskEscalation.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceTabsComponent,
    CommonModule,
  ],
    changeDetection: ChangeDetectionStrategy.OnPush
  })
export class RskEscalation extends BaseComponentController implements OnInit, OnDestroy {
	readonly headerButtonRowComponent = viewChild<GenericCodeMaintenanceHeaderButtonRowComponent>(GenericCodeMaintenanceHeaderButtonRowComponent);

    readonly fromEscalation = signal(false);

    constructor(
        readonly rskEscalationService: RskEscalationService,
        angularDataService: AngularDataService,
        readonly domain: RskEscalationDomain,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskEscalation", angularDataService, navigationService, domain, tipSharedService, router);
        this.userData = this.angularDataService.getUser().getUserData();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        const warningMessage = this.getVariMessage('REACTIVATE_CONFIRMATION_MESSAGE')
            .replace("%1%", this.getVariMessage('RSK_ESCALATION'));
        this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }

    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        // Add delete/reactivate logic here

        // Use following methods to remove row from grid and navigation
        const headerButtonRow = this.headerButtonRowComponent();
        if (headerButtonRow) {
            headerButtonRow.removeFromGrid();
            headerButtonRow.navToTab(CODE_MAINTENANCE_TABS.LIST);
        }
    }

    cancelChanges() {
        this.domain.clearFlags();
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CANCEL_CHANGES);
    }

    saveChanges() {
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.SAVE_CHANGES);
    }

    prevRecord() {
        const currentIndex = this.domain.currentRecordIndex();
        this.domain.setCurrentRecordIndex(currentIndex - 1);
        const gridResults = this.domain.currentGridResults();
        this.setRecord(gridResults[this.domain.currentRecordIndex()]);
    }

    nextRecord() {
        const currentIndex = this.domain.currentRecordIndex();
        this.domain.setCurrentRecordIndex(currentIndex + 1);
        const gridResults = this.domain.currentGridResults();
        this.setRecord(gridResults[this.domain.currentRecordIndex()]);
    }

    firstRecord() {
        this.domain.setCurrentRecordIndex(0);
        const gridResults = this.domain.currentGridResults();
        this.setRecord(gridResults[this.domain.currentRecordIndex()]);
    }

    lastRecord() {
        const gridResults = this.domain.currentGridResults();
        this.domain.setCurrentRecordIndex(gridResults.length - 1);
        this.setRecord(gridResults[this.domain.currentRecordIndex()]);
    }

    allowPrev() {
        return this.domain && !this.domain.recordEdited() && this.domain.currentGridResults() && this.domain.currentRecordIndex() > 0;
    }

    allowNext() {
        const gridResults = this.domain.currentGridResults();
        const currentIndex = this.domain.currentRecordIndex();
        return this.domain && !this.domain.recordEdited() && gridResults
            && currentIndex < gridResults.length - 1;
    }

    isSaveDisable() {
        return !this.domain.recordEdited() || this.domain.viewOnly();
    }

    isCancelDisable() {
        return !this.domain.recordEdited();
    }

    setRecord(record: any) {
        this.domain.setCurrentSelectedRecord(record);
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }

    isStatusInactive() {
        const selectedRecord = this.domain.currentSelectedRecord();
        if (this.domain && selectedRecord) {
            return selectedRecord["rstatus"] == "I";
        }
        return false;
    }
}
