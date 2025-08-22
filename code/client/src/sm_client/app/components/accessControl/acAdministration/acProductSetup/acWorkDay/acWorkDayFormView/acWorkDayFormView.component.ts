// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AcWorkDayFormViewService } from './acWorkDayFormView.service';
import { AcWorkDayDomain } from '../acWorkDay.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { dateToFrmtDateYyyyMmDd, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { WorkDayRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workDayRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'ac-work-day-form-view',
    templateUrl: './acWorkDayFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule,
        TipDateFieldModule
    ],
    
})
export class AcWorkDayFormView extends BaseComponentController implements OnInit, OnDestroy {
    acWorkDayFormViewService: AcWorkDayFormViewService;
    angularDataService: AngularDataService;
    domain: AcWorkDayDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newAcWorkDayRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;
    textDate: string;
    dateOptions: any;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(acWorkDayFormViewService: AcWorkDayFormViewService, angularDataService: AngularDataService,
        acWorkDayDomain: AcWorkDayDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("acWorkDayFormView", angularDataService, navigationService, acWorkDayDomain, tipSharedService);

        this.acWorkDayFormViewService = acWorkDayFormViewService;
        this.domain = acWorkDayDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
        this.dateOptions = {
            "weekday": 'long',
            "year":    'numeric',
            "month":   'long',
            "day":     'numeric',
        };
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        return true;
    }

    saveData() {
        if (this.validationCheck()) {
            let params : WorkDayRequestDTO = {
                workDay: { ...this.record }
            };
            params.workDay.calendarDate = dateToFrmtDate(params.workDay.calendarDate);
            this.acWorkDayFormViewService.saveWorkDay(params).subscribe( data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.success) {
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                        this.domain.clearFlags();
                    }
                }
            });
        }
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return record.GWorkDaysPk == item.GWorkDaysPk;
    }

    wdChangeEvent() {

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
        if(this.record.calendarDate) {
            let dateForInputField = dateToFrmtDateYyyyMmDd(this.record.calendarDate);
            let realDate = frmtDateToDate(this.record.calendarDate);
            this.record.calendarDate = dateForInputField;
            this.textDate = realDate.toLocaleString(this.locale, this.dateOptions);
        }
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

}
