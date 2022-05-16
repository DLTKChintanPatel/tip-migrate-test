// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
'use strict';
// var template = require('./countryCodeFormView.html');
import { Component, OnInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { dataServiceProvider, 
    messageDialogBoxServiceProvider
} from '../../../../common/ajs-upgraded-providers';
import {
    countryCodeServiceProvider,
    countryCodeDomainProvider
} from '../ajs-country-code-upgraded-provider';
import {UIRouter} from '@uirouter/angular';
import { CountryCodeFormViewService } from './countryCodeFormView.svc';
import CountryCodeDomain from '../countryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import template from './countryCodeFormView.html'
import {MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import lodash from 'lodash';

@Component({
	selector: 'countrycodeformview',
	template: template,
    providers:  [ 
        dataServiceProvider,
        messageDialogBoxServiceProvider,
        countryCodeServiceProvider,
        CountryCodeFormViewService,
		countryCodeDomainProvider
    ]
  })

export class CountryCodeFormView implements OnInit {
    countryCodeFormViewService: CountryCodeFormViewService;
    dataService: DataService;
    vari: any[];
    domain: CountryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	newCountryCodeRecord: any;
	record: any;

	constructor(countryCodeFormViewService: CountryCodeFormViewService, dataService: DataService, 
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter) {

        // this.scope = $scope;
        // this.location = $location;
        // this.$state = $state;
        this.countryCodeFormViewService = countryCodeFormViewService;
        // this.parentScope = $scope.$parent.$parent.vm;
        // this.timeout = $timeout;
        let self = this;
        this.domain = countryCodeDomain;
        this.dataService = dataService;

        this.newCountryCodeRecord = {};
        //     "whoModified": this.userData.loginId
        // };

        if (this.domain.newRecord) {
            this.changeRecordTo(this.newCountryCodeRecord);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
		this.vari = this.dataService.languageObject;
        // $scope.$on( 'LANGUAGE_READY', function () {
        //     self.vari = self.dataService.returnLanguage();
        // } );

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
        
    }
	
    changeRecordTo(record) {
        // this.timeout(() => {
            this.record = lodash.cloneDeep(record);
        // }, 0);
    }

    valueChanged() {
		// TODO: parent method
        // this.recordIsEdited();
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
				// TODO: use when component finished
                // countryCodeRecord.dateModifiedValue = self.dateToFrmtDateDetailed(countryCodeRecord.dateModified);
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
				// TODO: parent method
                // this.clearDomainFlags();
            }
        });
    }

    // checkGoingToStateToSaveModifiedData () {
    //     let goingToState = super.getGoingToState();
    //     if (goingToState == "app.codemaintenance.countrycode.countrycodeformview") {
    //         return false;
    //     }
    //     return true;
    // }

    // cleanup ( eventType, event? ) {
    //     $log.info( "cleanup eventType =" + eventType );
    //     var doLogout = true;
    //     switch ( eventType ) {
    //         case "stateChange":
    //             super.cleanup();
    //             $log.info( "goingtostate=", super.getGoingToState() );
    //             if (this.domain.recordEdited && this.checkGoingToStateToSaveModifiedData() && event) {
    //                 event.preventDefault();
    //                 let warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //             }
    //             doLogout = false;

    //             break;
    //         case "tip:download":
    //             doLogout = false;
    //             break;
    //         case "unloadHandler":
    //             super.cleanup("unloadHandler");
    //             break;
    //         case "tip:logout":
    //             $log.info( "unloadHandler" );
    //             doLogout = false;
    //             break;
    //     }
    //     return doLogout;
    // }
}