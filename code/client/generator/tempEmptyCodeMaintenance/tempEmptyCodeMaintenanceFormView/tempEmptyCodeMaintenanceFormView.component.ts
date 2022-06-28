// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { TempEmptyCodeMaintenanceFormViewService } from './tempEmptyCodeMaintenanceFormView.service';
import { TempEmptyCodeMaintenanceDomain } from '../tempEmptyCodeMaintenance.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';

@Component({
    selector: 'temp-empty-code-maintenance-form-view',
    templateUrl: './tempEmptyCodeMaintenanceFormView.html'
})
export class TempEmptyCodeMaintenanceFormView extends BaseComponentController implements OnInit, OnDestroy {
    tempEmptyCodeMaintenanceFormViewService: TempEmptyCodeMaintenanceFormViewService;
    dataService: DataService;
    domain: TempEmptyCodeMaintenanceDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newTempEmptyCodeMaintenanceRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(tempEmptyCodeMaintenanceFormViewService: TempEmptyCodeMaintenanceFormViewService, dataService: DataService,
        tempEmptyCodeMaintenanceDomain: TempEmptyCodeMaintenanceDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super("tempEmptyCodeMaintenanceFormView", dataService, uiRouter, tempEmptyCodeMaintenanceDomain, rootScope)

        this.tempEmptyCodeMaintenanceFormViewService = tempEmptyCodeMaintenanceFormViewService;
        this.domain = tempEmptyCodeMaintenanceDomain;
        this.dataService = dataService;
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
        // Add your validations here
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        // Add your save data logic here

        // use following methods to update/push data in grid and change record after saving
        this.updateRecordInGrid(record);
        this.codeMaintenanceFormViewComponent.changeRecordTo(record);
        this.domain.clearFlags();
    }

    updateRecordInGrid(record: any) {
        this.domain.setCurrentSelectedRecord(record);
        
        let originalGridData = this.domain.getOriginalGridData();
        // change key value below to find index
        let index = originalGridData.findIndex(item => item.countryCode == record.countryCode);
        if (index != -1) {
            originalGridData[index] = record;
        } else {
            originalGridData.push(record);
        }
        this.domain.setOriginalGridData(originalGridData);

        let currentGridResults = this.domain.getCurrentGridResults();
        // change key value below to find index
        index = currentGridResults.findIndex(item => item.countryCode == record.countryCode);
        if (index != -1) {
            currentGridResults[index] = record;
        } else {
            currentGridResults.push(record);
        }
        this.domain.setCurrentGridResults(currentGridResults);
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
