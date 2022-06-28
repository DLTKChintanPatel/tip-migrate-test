// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
// var template = require('./countryCodeFormView.html');
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { CountryCodeFormViewService } from './countryCodeFormView.service';
import { CountryCodeDomain } from '../countryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { dateToFrmtDateDetailed } from '../../../../utils/dateUtils';
import { SaveCountryCodeRequestDTO } from '../../../../common/dataservice/dto/saveCountryCodeRequestDTO.model';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'country-code-form-view',
    templateUrl: './countryCodeFormView.html'
})
export class CountryCodeFormView extends BaseComponentController implements OnInit, OnDestroy {
    countryCodeFormViewService: CountryCodeFormViewService;
    dataService: DataService;
    domain: CountryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newCountryCodeRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(countryCodeFormViewService: CountryCodeFormViewService, dataService: DataService,
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super("countryCodeFormView", dataService, uiRouter, countryCodeDomain, rootScope)

        this.countryCodeFormViewService = countryCodeFormViewService;
        this.domain = countryCodeDomain;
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
                    this.updateRecordInGrid(countryCodeRecord);
                    this.codeMaintenanceFormViewComponent.changeRecordTo(countryCodeRecord);
                    this.domain.clearFlags();
                }
            });
    }

    updateRecordInGrid(record: any) {
        this.domain.setCurrentSelectedRecord(record);
        
        let originalGridData = this.domain.getOriginalGridData();
        let index = originalGridData.findIndex(item => item.countryCode == record.countryCode);
        if (index != -1) {
            originalGridData[index] = record;
        } else {
            originalGridData.push(record);
        }
        this.domain.setOriginalGridData(originalGridData);

        let currentGridResults = this.domain.getCurrentGridResults();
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
