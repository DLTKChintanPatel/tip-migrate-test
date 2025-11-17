import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiPriorityByPartNumberFormViewService } from './riPriorityByPartNumberFormView.service';
import { RiPriorityByPartNumberDomain } from '../riPriorityByPartNumber.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { RiPriorityWithNamesDTO } from 'src/sm_client/app/common/dataservice/dto/riPriorityWithNamesDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
    selector: 'ri-priority-by-part-number-form-view',
    templateUrl: './riPriorityByPartNumberFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipDateFieldModule,
        PartNumberFindFormComponent,
        CapitalizeDirective
    ]
})
export class RiPriorityByPartNumberFormView extends BaseComponentController implements OnInit, OnDestroy {
    riPriorityByPartNumberFormViewService: RiPriorityByPartNumberFormViewService;
    angularDataService: AngularDataService;
    domain: RiPriorityByPartNumberDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newRiPriorityByPartNumberRecord: any;
    record: RiPriorityWithNamesDTO;
    vari: any[];
    readOnly: boolean;
    partNumberMRUValues: string[];
    priorityComboList: string[];

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;

    constructor(riPriorityByPartNumberFormViewService: RiPriorityByPartNumberFormViewService, angularDataService: AngularDataService,
        riPriorityByPartNumberDomain: RiPriorityByPartNumberDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("riPriorityByPartNumberFormView", angularDataService, navigationService, riPriorityByPartNumberDomain, tipSharedService, router);

        this.riPriorityByPartNumberFormViewService = riPriorityByPartNumberFormViewService;
        this.domain = riPriorityByPartNumberDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
        this.partNumberMRUValues = this.angularDataService.getMRUList('partNumberMRU');
        this.priorityComboList = ['','0','1','2','3','4','5','6','7','8','9'];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        if (!this.record.partNumber && this.domain.newRecord) {
            let warningMessage = this.vari[0]['PARTNUM_REQUIRED'] ? this.vari[0]['PARTNUM_REQUIRED'] : 'PARTNUM_REQUIRED';
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    updateMRUs () {
        if (this.record.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
    }

    copyAndConvertDataForServer(item) {
        let newItem = lodash.cloneDeep(item);
        newItem.clearDate = dateToFrmtDate(item.clearDateText);
        delete newItem.addedByName;
        delete newItem.editByName;
        return newItem;
    }

    convertDataForUI(item) {
        item.clearDateText = dateToFrmtDateYyyyMmDd(item.clearDate);
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        this.updateMRUs();
        let params = {
            "riPriorityRecord": this.copyAndConvertDataForServer(this.record),
            "isNew":            this.domain.newRecord
        };

        this.riPriorityByPartNumberFormViewService.saveOrUpdateRiPriority(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (data.riPriorityRecord) {
                this.record = data.riPriorityRecord;
                this.convertDataForUI(this.record);
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                this.domain.clearFlags();
                if (data.priorityChangeList && data.priorityChangeList.length > 0) {
                    let warningMessage = this.vari[0].OPEN_RECEIPTS_AGAINST_NEW_PRIORITY;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PART_NUMBER);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == MESSAGE_DIALOG_BOX.YES) {
                            this.updateRiRecordsPrioritys();
                        }
                    });
                }
            }
        });
      
    }

    updateRiRecordsPrioritys() {
        let params = {
            "riPriorityRecord": this.copyAndConvertDataForServer(this.record),
            "loginId":          this.userData.loginId,
            "businessUnit":     this.userData.businessUnit
        };

        this.riPriorityByPartNumberFormViewService.updateRiRecordsPriority(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    filterBy(record: RiPriorityWithNamesDTO, item: RiPriorityWithNamesDTO) {
         return item.partNumber == record.partNumber;
    }

    partNumberFindFormGridClickOK ( rows ) {

        this.record.partNumber = rows[0].partNumber;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    openPartNumberFindForm() {
        if(this.domain.newRecord) {
            this.partNumberFindFormComponent.showFindForm();
        }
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
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) || record.businessUnit != this.userData.businessUnit;
    }
}
