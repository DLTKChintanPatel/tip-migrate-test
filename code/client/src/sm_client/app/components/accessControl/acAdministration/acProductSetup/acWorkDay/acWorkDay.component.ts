// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import { NavigationService } from '../../../../../services/navigation.service';
import {AcWorkDayService} from './acWorkDay.service';
import {AcWorkDayDomain} from './acWorkDay.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { WorkDaysNewRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workDaysNewRequestDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
// TODO: Fix hlog import - import $log from "hlog";
import { WorkDayRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workDayRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
	selector: 'ac-work-day',
    templateUrl: './acWorkDay.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipDateFieldModule
    ],
    
  })
export class AcWorkDay extends BaseComponentController implements OnInit, OnDestroy {
    acWorkDayService: AcWorkDayService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AcWorkDayDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    
    showNewButton: boolean = true;
    showDeleteButton: boolean = true;
    showSaveCancelButton: boolean = true;

    newStart: string;
    newEnd: string;
    sun: boolean = false;
    mon: boolean = false;
    tue: boolean = false;
    wed: boolean = false;
    thu: boolean = false;
    fri: boolean = false;
    sat: boolean = false;

    constructor(acWorkDayService: AcWorkDayService, angularDataService: AngularDataService,
        acWorkDayDomain: AcWorkDayDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("acWorkDay", angularDataService, navigationService, acWorkDayDomain, tipSharedService);

        this.domain = acWorkDayDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.acWorkDayService = acWorkDayService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].AC_WORK_DAY);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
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
        let params : WorkDayRequestDTO = {
            workDay: { ...this.domain.currentSelectedRecord }
        };
        this.acWorkDayService.deleteWorkDay(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("deleteWorkDay: ", data);
            if (data.success) {
                this.removeFromGrid();
                this.domain.currentSelectedRecord = (this.domain.currentGridResults.length > 0 ? this.domain.currentGridResults[0] : null);
                this.domain.currentRecordIndex = 0;
            }
        });
    }

    addRangeClickOk() {
        hideModal('#addRange');
        if (!this.newStart) {
            let message = this.vari[0].ENTER_START_END;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                $('#sdate').focus();
            });
            return;
        }
        if (!this.newEnd) {
            let message = this.vari[0].ENTER_START_END;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                $('#edate').focus();
            });
            return;
        }
        if (this.newEnd < this.newStart) {
            let message = this.vari[0].END_BEFORE_START;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                $('#edate').focus();
            });
            return;
        }
        let params : WorkDaysNewRequestDTO= {};
        params.businessUnit = this.userData.businessUnit;
        params.rangeStart = dateToFrmtDate(this.newStart);
        params.rangeEnd = dateToFrmtDate(this.newEnd);
        params.sun = this.sun;
        params.mon = this.mon;
        params.tue = this.tue;
        params.wed = this.wed;
        params.thu = this.thu;
        params.fri = this.fri;
        params.sat = this.sat;
        this.acWorkDayService.newWorkDays(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("addRangeClickOK: ", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.records;
                this.domain.currentRecordIndex = 0;
                if (data.records && data.records.length > 0) {
                    this.domain.currentSelectedRecord = data.records[0];
                } else {
                    this.domain.currentSelectedRecord = {};
                }
            }
            this.domain.dispatchEvent("DATE_RANGE_ADDED");
            this.domain.dataGrid.getGridInstance().refresh();
        });
    
    }

    checkBusinessUnit() {
        return (!this.domain.isBuIndependent() && this.domain?.getCurrentSelectedRecord()?.businessUnit && this.domain?.getCurrentSelectedRecord()?.businessUnit != this.userData?.businessUnit);
    }

    isNewDisable() {
        return this.domain.isRecordEdited() || this.domain.isViewOnly();
    }

    isDeleteDisable() {
        return this.domain.isRecordEdited() || this.domain.isViewOnly() || isObjectNullOrEmpty(this.domain.getCurrentSelectedRecord())
            || this.checkBusinessUnit();
    }

    isSaveDisable() {
        return !this.domain.isRecordEdited() || this.domain.isViewOnly();
    }

    isCancelDisable() {
        return !this.domain.isRecordEdited();
    }

    prevRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    nextRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() + 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    firstRecord() {
        this.domain.setCurrentRecordIndex(0);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    lastRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentGridResults().length - 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    allowPrev() {
        return this.domain && !this.domain.isRecordEdited() && this.domain.getCurrentGridResults() && this.domain.getCurrentRecordIndex() > 0;
    }

    allowNext() {
        return this.domain && !this.domain.isRecordEdited() && this.domain.getCurrentGridResults()
            && this.domain.getCurrentRecordIndex() < this.domain.getCurrentGridResults().length - 1;
    }

    deleteClicked() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    createNewRecord() {
        showModal('#addRange')
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CREATE_RECORD);
    }

    cancelChanges() {
        this.domain.clearFlags();
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CANCEL_CHANGES);
    }

    saveChanges() {
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.SAVE_CHANGES);
    }

    isStatusInactive() {
        return false;
    }

    setRecord(record: any) {
        this.domain.setCurrentSelectedRecord(record);
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }

    removeFromGrid() {
        this.domain.getCurrentGridResults().splice(this.domain.getCurrentRecordIndex(), 1);
        this.domain.setOriginalGridData(this.domain.getOriginalGridData().filter((item) => item !== this.domain.getCurrentSelectedRecord()));
        if (this.domain.getCurrentGridResults().length == 0) {
            this.domain.setCurrentRecordIndex(0);
            this.domain.setCurrentSelectedRecord(null);
            this.navigationService.goToState("app.accesscontrol.acworkday.acworkdaylist");
        } else if (this.domain.getCurrentRecordIndex() == this.domain.getCurrentGridResults().length) {
            this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
        }
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }
}
