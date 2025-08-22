// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// TODO: Fix hlog import - import $log from "hlog";
import { ViewDpmResultsFormViewService } from './viewDpmResultsFormView.service';
import { ViewDpmResultsDomain } from '../viewDpmResults.domain';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { NavigationService } from '../../../../../services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'view-dpm-results-form-view',
    templateUrl: './viewDpmResultsFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class ViewDpmResultsFormView extends BaseComponentController implements OnInit, OnDestroy {
    viewDpmResultsFormViewService: ViewDpmResultsFormViewService;
    angularDataService: AngularDataService;
    domain: ViewDpmResultsDomain;
    navigationService: NavigationService;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(viewDpmResultsFormViewService: ViewDpmResultsFormViewService,
            viewDpmResultsDomain: ViewDpmResultsDomain, tipSharedService: TipSharedService) {
        super("viewDpmResultsFormView", tipSharedService.angularDataService, tipSharedService.navigationService, viewDpmResultsDomain, tipSharedService);

        this.viewDpmResultsFormViewService = viewDpmResultsFormViewService;
        this.domain = viewDpmResultsDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        
        let self = this;
        this.subscribeToEventQueueService(this.domain, 'tip:logout', () => {
            // TODO: Fix hlog usage - $log.info("viewDpmResultsFormView tip:logout");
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
            this.vari = this.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            // TODO: Fix hlog usage - $log.info("viewDpmResultsFormView tip:logout");
            if (self.domain.currentSelectedRecord) {
                self.domain.currentSelectedRecord.calcDateString = self.domain.currentSelectedRecord ? dateToFrmtDateDetailed(self.domain.currentSelectedRecord.calcDate) : "";
            }
        });

        if (this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord.calcDateString = this.domain.currentSelectedRecord ? dateToFrmtDateDetailed(this.domain.currentSelectedRecord.calcDate) : "";
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck(): boolean {
        return false;
    }

    saveData(): void {
        if (this.validationCheck()) {
            return;
        }
        this.domain.clearFlags();
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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
