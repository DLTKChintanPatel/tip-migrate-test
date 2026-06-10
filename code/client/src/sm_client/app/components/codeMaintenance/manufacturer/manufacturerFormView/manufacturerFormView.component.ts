'use strict';
import { Component, Inject, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import * as lodash from 'lodash';
import {ManufacturerDomain} from "../manufacturer.domain";
import { ManufacturerCommonController } from "../manufacturerCommon.controller";
import { ManufacturerFormViewService } from "./manufacturerFormView.service";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { ManufacturerUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/manufacturerUpdateRequestDTO.model';
import { CountryCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/countryCodeFindForm/countryCodeFindForm.component';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'manufacturer-form-view',
    templateUrl: './manufacturerFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        CountryCodeFindFormComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})

export class ManufacturerFormView extends ManufacturerCommonController implements OnInit, OnDestroy {
    manufacturerFormViewService: ManufacturerFormViewService;
    angularDataService: AngularDataService;
    domain: ManufacturerDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    record: any;
    focusId: string;
    warningMessOkClickAction = null;
    @ViewChild(CountryCodeFindFormComponent) countryCodeFindFormComponent: CountryCodeFindFormComponent;
    constructor(manufacturerFormViewService: ManufacturerFormViewService, angularDataService: AngularDataService,
        manufacturerDomain: ManufacturerDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router){
        super("manufacturerFormView", angularDataService, navigationService, manufacturerDomain, tipSharedService, router);
    
        this.manufacturerFormViewService = manufacturerFormViewService;
        this.angularDataService = angularDataService;
        this.domain = manufacturerDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.warningMessOkClickAction = null;
        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.newRecord) {
            this.createNewRecord();
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'MANUFACTURER_RECORD_CHANGED', () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, 'CANCEL_MANUFACTURER_CHANGES', () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, 'CREATE_MANUFACTURER_RECORD', () => {
            this.createNewRecord();
        });
        this.subscribeToEventQueueService(this.domain, 'DELETE_MANUFACTURER_RECORD', () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_MANUFACTURER_CHANGES', () => {
            this.saveData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    createNewRecord() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
        this.record = {};
        this.record.businessUnit = this.userData.businessUnit;
        this.changeRecordTo(this.record);
    }

    changeRecordTo(record) {
        setTimeout(() => {
            this.record = lodash.cloneDeep(record);
        }, 0);
    }

    valueChanged() {
        this.recordIsEdited();
    }

    validationCheck() {
        if (!this.record.manufacturer || this.record.manufacturer == '') {
            this.focusId = 'manufacturer';
            this.warningMessage = this.vari[0].PLEASE_ENTER_A_MANUFACTURER_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        if (!this.record.country || this.record.country == '') {
            this.focusId = 'countryCode';
            this.warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_COUNTRY_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params : ManufacturerUpdateRequestDTO = {
            "manufacturer": {
                ...this.record,
                "RStatus": this.domain.newRecord ? 'A' : this.record.RStatus
            },
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit,
        };
        lodash.eq
        this.manufacturerFormViewService.saveOrUpdateRecord(params).subscribe(data => {
            if (data?.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (data?.manufacturer) {
                if (!params.isNew) {
                    let manufacturer = lodash.cloneDeep(data.manufacturer);
                    let index = this.domain.originalGridData.findIndex(row => lodash.isEqual(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = manufacturer;
                    }
                    if (lodash.isEqual(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex] = manufacturer;
                    }
                    this.domain.currentSelectedRecord = manufacturer;
                    this.record = data.manufacturer;
                } else {
                    this.record = data.manufacturer;
                    this.domain.originalGridData.push(this.record);
                    this.domain.currentManufacturerGridResults.push(this.record);
                    this.domain.currentRecordIndex = this.domain.currentManufacturerGridResults.length - 1;
                    this.domain.currentSelectedRecord = this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex];
                }
                setTimeout(()=>{
                    this.clearDomainFlags();
                }, 0);
            }
        });
    }

    openCountryCodeFindForm() {
        this.countryCodeFindFormComponent.showFindForm();
    }

    countryCodeGridClickOK(data) {
        this.record.country = data[0].countryCode;
        this.valueChanged();
    }

    warningModalClickOK() {
        if (this.focusId) {
            $('#' + this.focusId).focus();
            this.focusId = null;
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
}
