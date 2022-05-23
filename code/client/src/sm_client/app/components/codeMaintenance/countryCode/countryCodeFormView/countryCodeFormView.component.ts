// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
// var template = require('./countryCodeFormView.html');
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { dataServiceProvider, 
    messageDialogBoxServiceProvider
} from '../../../../common/ajs-upgraded-providers';
import {UIRouter} from '@uirouter/angular';
import { CountryCodeFormViewService } from './countryCodeFormView.svc';
import {CountryCodeDomain} from '../countryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import lodash from 'lodash';
import {CountryCodeCommonController} from '../countryCodeCommon.controller';
import { dateToFrmtDateDetailed } from '../../../../utils/dateUtils';
import $log from 'hlog';
import {AppEventType} from '../../../../appEvent/event.type';
import { SaveCountryCodeResponseDTO } from '../../../../common/dataservice/dto/saveCountryCodeResponseDTO.model';
import { SaveCountryCodeRequestDTO } from '../../../../common/dataservice/dto/saveCountryCodeRequestDTO.model';

@Component({
	selector: 'countrycodeformview',
	templateUrl: './countryCodeFormView.html',
    providers:  [ 
        dataServiceProvider,
        messageDialogBoxServiceProvider,
        CountryCodeFormViewService
    ]
  })
export class CountryCodeFormView extends CountryCodeCommonController implements OnInit, OnDestroy {
    countryCodeFormViewService: CountryCodeFormViewService;
    dataService: DataService;
    domain: CountryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	newCountryCodeRecord: any;
	record: any;
    vari: any[];
    readOnly: boolean;
    
	constructor(countryCodeFormViewService: CountryCodeFormViewService, dataService: DataService, 
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("countryCodeFormView", dataService, uiRouter, countryCodeDomain, rootScope)

        this.countryCodeFormViewService = countryCodeFormViewService;
        this.domain = countryCodeDomain;
        this.dataService = dataService;

        this.newCountryCodeRecord = {
            "whoModified": this.userData.loginId
        };

        if (this.domain.newRecord) {
            this.changeRecordTo(this.newCountryCodeRecord);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        this.vari = this.dataService.languageObject;

        this.uiRouter = uiRouter;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();

        this.domain.on(AppEventType.COUNTRY_CODE_RECORD_CHANGED).subscribe(() => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.domain.on(AppEventType.CREATE_COUNTRY_CODE_RECORD).subscribe(() => {
            this.changeRecordTo(this.newCountryCodeRecord);
        });

        this.domain.on(AppEventType.CANCEL_COUNTRY_CODE_CHANGES).subscribe(() => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });        

        this.domain.on(AppEventType.SAVE_COUNTRY_CODE_CHANGES).subscribe(() => {
            this.saveButtonClicked();
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
	
    changeRecordTo(record) {
        this.record = record ? lodash.cloneDeep(record) : {};
    }

    valueChanged() {
        this.recordIsEdited();
    }

    validationCheck() {
        if ( !this.record.countryCode ) {
            let warningMessage = this.vari[0].ENTER_COUNTRY_CODE;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveButtonClicked() {
        setTimeout(()=>{
            this.saveData();
        }, 200);
    }

    saveData() {
        if ( this.validationCheck() ) {
            return;
        }
        
        let params : SaveCountryCodeRequestDTO = {
            "gCountryCode": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus
            },
        };

        this.countryCodeFormViewService.saveOrUpdateCountryCode(params).then((data : SaveCountryCodeResponseDTO) => {
            let self = this;
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (data.gCountryCode) {
                let countryCodeRecord = data.gCountryCode;
                countryCodeRecord["dateModifiedValue"] = dateToFrmtDateDetailed(countryCodeRecord.dateModified);
                let index = self.domain.originalGridData.findIndex(item => item.countryCode == countryCodeRecord.countryCode);
                if (index != -1) {
                    self.domain.originalGridData[index] = countryCodeRecord;
                } else {
                    self.domain.originalGridData.push(countryCodeRecord);
                }

                index = self.domain.currentCountryCodeGridResults.findIndex(item => item.countryCode == countryCodeRecord.countryCode);
                if (index != -1) {
                    self.domain.currentCountryCodeGridResults[index] = countryCodeRecord;
                } else {
                    self.domain.currentCountryCodeGridResults.push(countryCodeRecord);
                }
                self.domain.currentSelectedRecord = countryCodeRecord;
                self.changeRecordTo(countryCodeRecord);
                this.clearDomainFlags();
            }
        });
    }


    cleanup ( eventType, transitionInfo? ) {
        $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange":
                super.cleanup()
                $log.info( "goingtostate=", transitionInfo.goingToState);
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
