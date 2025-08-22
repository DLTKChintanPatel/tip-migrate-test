// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PreventionControlFormViewService } from './preventionControlFormView.service';
import { PreventionControlDomain } from '../preventionControl.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { FmePreventionControl } from 'src/sm_client/app/common/dataservice/domain/fmePreventionControl.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'prevention-control-form-view',
    templateUrl: './preventionControlFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class PreventionControlFormView extends BaseComponentController implements OnInit, OnDestroy {
    preventionControlFormViewService: PreventionControlFormViewService;
    angularDataService: AngularDataService;
    domain: PreventionControlDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newPreventionControlRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(preventionControlFormViewService: PreventionControlFormViewService, angularDataService: AngularDataService,
        preventionControlDomain: PreventionControlDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("preventionControlFormView", angularDataService, navigationService, preventionControlDomain, tipSharedService)

        this.preventionControlFormViewService = preventionControlFormViewService;
        this.domain = preventionControlDomain;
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
            rec.preventionControl = rec.preventionControl?.toUpperCase();
            if (!rec.preventionControl) {
                this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#preventionControl').focus();
                });
                result = false;
            }
        }
        return result;
    }

    saveData() {
        if (this.validationCheck()) {
            let params = {
                "isNew": this.domain.newRecord,
                "preventionControl": this.record,
                "businessUnit": this.userData.businessUnit
            };

            if (this.domain.newRecord && this.record.preventionControl) {
                this.angularDataService.addMRUEntry('preventionControlMRU', this.record.preventionControl);
            }

            this.preventionControlFormViewService.saveUpdatePreventionControl(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('preventionControl: ', data);
                    if (data?.message) {
                        if (data.message.includes("DUPLICATE")) {
                            let warningMessage = this.getVariMessage(data.message);
                            //DUPLICATE_RECORD_IN_OTHER_BU
                            warningMessage = warningMessage.replace("%1%", this.vari[0].PREVENTION_CONTROL);
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                setTimeout(() => {
                                    $('#preventionControl').focus();
                                }, 100);
                            });
                        } else {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        let preventionControlRecord = data?.preventionControl;
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(preventionControlRecord, this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(data?.preventionControl);
                        this.domain.clearFlags();
                    }
                });
        }
    }

    filterBy(record: FmePreventionControl, item: FmePreventionControl) {
        return record.fmePreventionControlPk == item.fmePreventionControlPk;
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
