// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import { ViewDpmResultsFormViewService } from './viewDpmResultsFormView.service';
import { ViewDpmResultsDomain } from '../viewDpmResults.domain';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import lodash from 'lodash';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';

@Component({
    selector: 'view-dpm-results-form-view',
    templateUrl: './viewDpmResultsFormView.html'
})
export class ViewDpmResultsFormView extends BaseComponentController implements OnInit, OnDestroy {
    viewDpmResultsFormViewService: ViewDpmResultsFormViewService;
    dataService: DataService;
    domain: ViewDpmResultsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newViewDpmResultsRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(viewDpmResultsFormViewService: ViewDpmResultsFormViewService,
            viewDpmResultsDomain: ViewDpmResultsDomain, tipSharedService: TipSharedService) {
        super("viewDpmResultsFormView", tipSharedService.dataService, tipSharedService.uiRouter, viewDpmResultsDomain, tipSharedService);

        this.viewDpmResultsFormViewService = viewDpmResultsFormViewService;
        this.domain = viewDpmResultsDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.record = {};
        
        let self = this;
        this.subscribeToEventQueueService(this.domain, 'tip:logout', () => {
            $log.info("viewDpmResultsFormView tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( lodash.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=> {
            this.vari = this.dataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            $log.info("viewDpmResultsFormView tip:logout");
            if (self.domain.currentSelectedRecord) {
                self.domain.currentSelectedRecord.calcDateString = self.domain.currentSelectedRecord ? dateToFrmtDateDetailed(self.domain.currentSelectedRecord.calcDate) : "";
            }
        });

        if (this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord.calcDateString = this.domain.currentSelectedRecord ? dateToFrmtDateDetailed(this.domain.currentSelectedRecord.calcDate) : "";
        }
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
        // this.codeMaintenanceFormViewComponent.updateRecordInGrid(record, this.filterBy.bind(this));
        // this.codeMaintenanceFormViewComponent.changeRecordTo(record);
        this.domain.clearFlags();
    }


    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    // filterBy(record, item): boolean {
    //     // return item.countryCode == record.countryCode;
    // }


    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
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
