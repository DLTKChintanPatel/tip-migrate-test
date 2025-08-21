// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router replaced with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TempEmptyCodeMaintenanceFormViewService } from './tempEmptyCodeMaintenanceFormView.service';
import { TempEmptyCodeMaintenanceDomain } from '../tempEmptyCodeMaintenance.domain';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';

@Component({
    selector: 'temp-empty-code-maintenance-form-view',
    templateUrl: './tempEmptyCodeMaintenanceFormView.html'
})
export class TempEmptyCodeMaintenanceFormView extends BaseComponentController implements OnInit, OnDestroy {
    tempEmptyCodeMaintenanceFormViewService: TempEmptyCodeMaintenanceFormViewService;
    angularDataService: AngularDataService;
    domain: TempEmptyCodeMaintenanceDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newTempEmptyCodeMaintenanceRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(tempEmptyCodeMaintenanceFormViewService: TempEmptyCodeMaintenanceFormViewService,
            tempEmptyCodeMaintenanceDomain: TempEmptyCodeMaintenanceDomain, tipSharedService: TipSharedService) {
        super("tempEmptyCodeMaintenanceFormView", tipSharedService.angularDataService, tipSharedService.navigationService, tempEmptyCodeMaintenanceDomain, tipSharedService);

        this.tempEmptyCodeMaintenanceFormViewService = tempEmptyCodeMaintenanceFormViewService;
        this.domain = tempEmptyCodeMaintenanceDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck(): boolean {
        // Add your validations here
        return false;
    }

    saveData(): void {
        if (this.validationCheck()) {
            return;
        }
        // Add your save data logic here

        // use following methods to update/push data in grid and change record after saving
        // record is the record which has been just saved
        this.codeMaintenanceFormViewComponent.updateRecordInGrid(record, this.filterBy.bind(this));
        this.codeMaintenanceFormViewComponent.changeRecordTo(record);
        this.domain.clearFlags();
    }


    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item): boolean {
        // return item.countryCode == record.countryCode;
    }


    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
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
    }
}
