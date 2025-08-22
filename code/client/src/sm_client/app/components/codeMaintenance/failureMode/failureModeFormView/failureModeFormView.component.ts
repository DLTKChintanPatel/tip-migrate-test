// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FailureModeFormViewService } from './failureModeFormView.service';
import { FailureModeDomain } from '../failureMode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { FmeFailureMode } from 'src/sm_client/app/common/dataservice/domain/fmeFailureMode.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'failure-mode-form-view',
    templateUrl: './failureModeFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class FailureModeFormView extends BaseComponentController implements OnInit, OnDestroy {
    failureModeFormViewService: FailureModeFormViewService;
    angularDataService: AngularDataService;
    domain: FailureModeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newFailureModeRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(failureModeFormViewService: FailureModeFormViewService, angularDataService: AngularDataService,
        failureModeDomain: FailureModeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("failureModeFormView", angularDataService, navigationService, failureModeDomain, tipSharedService);

        this.failureModeFormViewService = failureModeFormViewService;
        this.domain = failureModeDomain;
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
        let result = true;
        if (this.record) {
            let rec = this.record;
            rec.failureMode = rec.failureMode?.toUpperCase();
            if (!rec.failureMode) {
                this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#failureMode').focus();
                });
                result = false;
            }
        }
        return result;
    }

    saveData() {
        if (this.validationCheck()) {
            if (this.domain.newRecord && this.record.failureMode) {
                this.angularDataService.addMRUEntry('failureModeMRU', this.record.failureMode);
            }
    
            let params = {
                "isNew":        this.domain.newRecord,
                "failureMode":  this.record,
                "businessUnit": this.userData.businessUnit
            };
    
            this.failureModeFormViewService.saveUpdateFailureMode( params )
                .subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'failureMode: ', data );
                    if ( data?.message ) {
                        if ( data.message.includes("DUPLICATE") ) {
                            let warningMessage = this.getVariMessage(data.message);
                            //DUPLICATE_RECORD_IN_OTHER_BU
                            warningMessage = warningMessage.replace("%1%", this.vari[0].FAILURE_MODE);
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                setTimeout(() => {
                                    $('#failureMode').focus();
                                }, 100);
                            });
                        } else {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        let failureModeRecord = data?.failureMode;
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(failureModeRecord, this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(data?.failureMode);
                        this.domain.clearFlags();
                    }
                } );
        }
    }

    filterBy(record: FmeFailureMode, item: FmeFailureMode) {
        return record.fmeFailureModePk == item.fmeFailureModePk;
    }

    dateToFrmtDateDetailedWithoutAmPm(date) {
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

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
