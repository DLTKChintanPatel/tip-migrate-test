import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CommodityCodeFormViewService } from './commodityCodeFormView.service';
import { CommodityCodeDomain } from '../commodityCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';
import { CommCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeUpdateRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
    selector: 'commodity-code-form-view',
    templateUrl: './commodityCodeFormView.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceFormViewComponent,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ]
})
export class CommodityCodeFormView extends BaseComponentController implements OnInit, OnDestroy {
    commodityCodeFormViewService: CommodityCodeFormViewService;
    angularDataService: AngularDataService;
    domain: CommodityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record = signal<GCommCode>({});
    vari: any[];
    domainIsNew = signal<boolean>(false);
    readOnly = computed(() => {
        const rec = this.record();
        return this.domain.isViewOnly() ||
               (objectIsEmpty(rec) && !this.domainIsNew()) ||
               rec.businessUnit != this.userData.businessUnit ||
               rec.rstatus == 'I';
    });

    codeMaintenanceFormViewComponent = viewChild<GenericCodeMaintenanceFormViewComponent>(GenericCodeMaintenanceFormViewComponent);

    constructor(commodityCodeFormViewService: CommodityCodeFormViewService, angularDataService: AngularDataService,
        commodityCodeDomain: CommodityCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("commodityCodeFormView", angularDataService, navigationService, commodityCodeDomain, tipSharedService, router);

        this.commodityCodeFormViewService = commodityCodeFormViewService;
        this.domain = commodityCodeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.syncDomainSignals();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.syncDomainSignals();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        const rec = this.record();
        if (rec.opportunityCount !== undefined && rec.opportunityCount !== null) {
            if (rec.commRefNum && rec.commRefNum != "") {
                return false;
            } else {
                let warningMessage = this.vari[0].ENTER_COMMODITY_CODE;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus("commRefNum")
                })
                return true;
            }
        } else {
            let warningMessage = this.vari[0].OPPORTUNITY_COUNT_MUST_BE_A_NUMBER;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus("opportunityCount")
            })
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }

        let params : CommCodeUpdateRequestDTO = {
            "isNew":          this.domain.newRecord,
            "commRecord":     this.record(),
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        this.commodityCodeFormViewService.saveUpdateCommodityCode( params )
            .subscribe( data => {
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].COMMODITY_CODE);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.record.set(data.commRecord);
                    this.codeMaintenanceFormViewComponent()?.updateRecordInGrid(this.record(), this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent()?.changeRecordTo(this.record());
                    this.domain.clearFlags();
                }
                this.syncDomainSignals();
            } );
    }

    filterBy(record: GCommCode, item: GCommCode) {
        return item.commRefNum == record.commRefNum;
    }

    opportunityCountIsBlurred () {
        if (this.record().opportunityCount === null) {
            this.record.update(rec => ({...rec, opportunityCount: 1}));
        }
    }

    dateToFrmtDateDetailedWithoutAmPm(date: string) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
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

    recordChanged(record: GCommCode) {
        this.record.set(record);
        this.syncDomainSignals();
    }

    // Helper methods for signal updates with ngModel
    updateRecordField(field: string, value: any): void {
        this.record.update(rec => ({ ...rec, [field]: value }));
        this.codeMaintenanceFormViewComponent()?.valueChanged();
    }

    getRecordField(field: string): any {
        return this.record()[field];
    }

    // Sync domain properties to signals for computed dependencies
    private syncDomainSignals(): void {
        if (this.domain) {
            this.domainIsNew.set(this.domain.newRecord);
        }
    }
}
