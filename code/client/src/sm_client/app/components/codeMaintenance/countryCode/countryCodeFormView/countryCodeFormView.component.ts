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
import {EventQueueService} from '../../../../appEvent/event.queue.service';
import {AppEventType} from '../../../../appEvent/event.type';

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
    eventQueue: EventQueueService;

	constructor(countryCodeFormViewService: CountryCodeFormViewService, dataService: DataService, 
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any,  eventQueue: EventQueueService) {
        super("countryCodeFormView", dataService, uiRouter, countryCodeDomain, rootScope, eventQueue)
        // this.scope = $scope;
        // this.location = $location;
        // this.$state = $state;
        this.countryCodeFormViewService = countryCodeFormViewService;
        // this.parentScope = $scope.$parent.$parent.vm;
        // this.timeout = $timeout;
        this.domain = countryCodeDomain;
        this.dataService = dataService;
        this.eventQueue = eventQueue;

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

        // $scope.$on('COUNTRY_CODE_RECORD_CHANGED', function (event, arg) {
        //     self.changeRecordTo(self.domain.currentSelectedRecord);
        // });

        // $scope.$on('CANCEL_COUNTRY_CODE_CHANGES', function() {
        //     self.changeRecordTo(self.domain.currentSelectedRecord);
        // });

        // $scope.$on('CREATE_COUNTRY_CODE_RECORD', function (event, arg) {
        //     self.changeRecordTo(self.newCountryCodeRecord);
        // } );

        // $scope.$on('DELETE_COUNTRY_CODE_RECORD', function (event, arg) {
        //     self.changeRecordTo(self.domain.currentSelectedRecord);
        // } );

        // $scope.$on('SAVE_COUNTRY_CODE_CHANGES', (event) => {
        //     self.saveData();
        // });
    }

    ngOnInit(): void {
        super.onInit();

        this.eventQueue.on(AppEventType.COUNTRY_CODE_RECORD_CHANGED).subscribe(event => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.eventQueue.on(AppEventType.CREATE_COUNTRY_CODE_RECORD).subscribe(event => {
            this.changeRecordTo(this.newCountryCodeRecord);
        });

        this.eventQueue.on(AppEventType.CANCEL_COUNTRY_CODE_CHANGES).subscribe(event => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });        

        this.eventQueue.on(AppEventType.SAVE_COUNTRY_CODE_CHANGES).subscribe(event => {
            this.saveData();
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

    saveData() {
        if ( this.validationCheck() ) {
            return;
        }
        let params = {
            "gCountryCode": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus
            },
        };

        this.countryCodeFormViewService.saveOrUpdateCountryCode(params).then(data => {
            let self = this;
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (data.gCountryCode) {
                let countryCodeRecord = data.gCountryCode;
                countryCodeRecord.dateModifiedValue = dateToFrmtDateDetailed(countryCodeRecord.dateModified);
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
