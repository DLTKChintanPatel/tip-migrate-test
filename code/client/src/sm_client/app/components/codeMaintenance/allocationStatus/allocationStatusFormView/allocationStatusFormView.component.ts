// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { AllocationStatusFormViewService } from './allocationStatusFormView.service';
import { AllocationStatusDomain } from '../allocationStatus.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';

@Component({
    selector: 'allocation-status-form-view',
    templateUrl: './allocationStatusFormView.html'
})
export class AllocationStatusFormView extends BaseComponentController implements OnInit, OnDestroy {
    allocationStatusFormViewService: AllocationStatusFormViewService;
    angularDataService: AngularDataService;
    domain: AllocationStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newAllocationStatusRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(allocationStatusFormViewService: AllocationStatusFormViewService, angularDataService: AngularDataService,
        allocationStatusDomain: AllocationStatusDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("allocationStatusFormView", angularDataService, uiRouter, allocationStatusDomain, tipSharedService);

        this.allocationStatusFormViewService = allocationStatusFormViewService;
        this.domain = allocationStatusDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        if ( !this.record.allocStatus ) {
            let warningMessage = this.vari[0].ENTER_ALLOCATION_STATUS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        } else if (!this.record.description) {
            let warningMessage = this.vari[0].PLEASE_ENTER_DESCRIPTION_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    prepareRecordForUI(record) {
        record.preventMaterialUsage = (record.preventMaterialUsage == 'T') ? true : false;
        record.defaultForNewAlloc = (record.defaultForNewAllocation == 'T') ? true : false;
        record.revisedAt = dateToFrmtDateDetailed(new Date(record.authoredAt));
        record.revisedBy = record.author;
    }

    saveData(reactiveWhenDuplicate?: boolean) {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            ...this.record,
            "active":                this.domain.newRecord ? 'A' : this.domain.currentSelectedRecord.active,
            "reactiveWhenDuplicate": reactiveWhenDuplicate ? 'T' : 'F'
        };

        params.preventMaterialUsage = params.preventMaterialUsage ? 'T' : 'F';
        params.defaultForNewAlloc = params.defaultForNewAlloc ? 'T' : 'F';
        params.businessUnit = this.userData.businessUnit;

        this.allocationStatusFormViewService.saveOrUpdateAllocationStatus(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                if (data.message == 'REACTIVATE_CONFIRMATION_MESSAGE') {
                    warningMessage = warningMessage.replace('%1%', this.getVariMessage('ALLOCATION_STATUS'));
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.saveData(true);
                        }
                    });
                } else {
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else if (data.tcmAllocationStatusList) {
                let changedStatusRecordList = data.tcmAllocationStatusList;
                changedStatusRecordList.forEach(changedRecord => {
                    this.prepareRecordForUI(changedRecord);
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(changedRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(changedRecord);
                    this.domain.clearFlags();
                });

            } else if (data.tcmAllocationStatus) {
                this.prepareRecordForUI(data.tcmAllocationStatus);
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(data.tcmAllocationStatus, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(data.tcmAllocationStatus);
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
         return item.allocStatus == record.allocStatus;
    }


    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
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
    }
}
