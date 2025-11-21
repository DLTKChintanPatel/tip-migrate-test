// var template = require('./countryCodeFormView.html');
import { Component, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CountryCodeFormViewService } from './countryCodeFormView.service';
import { CountryCodeDomain } from '../countryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { dateToFrmtDateDetailed } from '../../../../utils/dateUtils';
import { SaveCountryCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveCountryCodeRequestDTO.model';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GCountryCode } from 'src/sm_client/app/common/dataservice/domain/gCountryCode.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
    selector: 'country-code-form-view',
    templateUrl: './countryCodeFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    TipTrimSpaceModule
  ]
})
export class CountryCodeFormView extends BaseComponentController {
    countryCodeFormViewService: CountryCodeFormViewService;
    angularDataService: AngularDataService;
    domain: CountryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newCountryCodeRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(countryCodeFormViewService: CountryCodeFormViewService, angularDataService: AngularDataService,
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("countryCodeFormView", angularDataService, navigationService, countryCodeDomain, tipSharedService, router);

        this.countryCodeFormViewService = countryCodeFormViewService;
        this.domain = countryCodeDomain;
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
        if (!this.record.countryCode) {
            let warningMessage = this.vari[0].ENTER_COUNTRY_CODE;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params: SaveCountryCodeRequestDTO = {
            "gCountryCode": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus
            },
        };

        this.countryCodeFormViewService.saveOrUpdateCountryCode(params)
            .subscribe(data => {
                if (data.message) {
                    let message = data.message;
                    let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else if (data.gCountryCode) {
                    let countryCodeRecord = data.gCountryCode;
                    countryCodeRecord["dateModifiedValue"] = dateToFrmtDateDetailed(countryCodeRecord.dateModified);
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(countryCodeRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(countryCodeRecord);
                    this.domain.clearFlags();
                }
            });
    }

    filterBy(record: GCountryCode, item: GCountryCode) {
        return record.countryCode == item.countryCode;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
