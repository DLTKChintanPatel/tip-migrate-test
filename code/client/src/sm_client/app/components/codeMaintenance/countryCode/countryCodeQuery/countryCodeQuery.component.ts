// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
// import { Logger } from "tslog";
import CountryCodeController from '../countryCode.controller'

import { Component, OnInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { dataServiceProvider, 
    messageDialogBoxServiceProvider,
    countryCodeServiceProvider,
    getDomainService,
} from '../../../../common/ajs-upgraded-providers';
import {UIRouter} from '@uirouter/angular';
import { CountryCodeQueryService } from './countryCodeQuery.svc';
import CountryCodeService from '../countryCode.svc'
import CountryCodeDomain from '../countryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import template from './countryCodeQuery.html'
import {MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';

@Component({
	selector: 'countrycodequery',
	template: template,
    providers:  [ 
        dataServiceProvider,
        messageDialogBoxServiceProvider,
        countryCodeServiceProvider,
        CountryCodeQueryService,
        getDomainService('countryCodeDomain', CountryCodeDomain), 
    ]
  })

export class CountryCodeQuery implements OnInit {
    countryCodeQueryService: CountryCodeQueryService;
    dataService: DataService;
    vari: any[];
    domain: CountryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    ngOnInit(): void {
        
    }

    constructor(countryCodeQueryService: CountryCodeQueryService, dataService: DataService, 
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter) {
        // super("countryCodeQuery", countryCodeQueryService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        // this.scope = $scope;
        // this.location = $location;
        // this.$state = $state;
        // this.parentScope = $scope.$parent.$parent.vm;
        this.countryCodeQueryService = countryCodeQueryService;
        this.dataService = dataService;
        this.domain = countryCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        let self = this;
        // log = new Logger();

        self.vari = self.dataService.languageObject;
        // $scope.$on( 'LANGUAGE_READY', function () {
        // } );
    } 

    clearQuery(){

        // log.info( 'clearQuery' );
        this.domain.queryData = {
            active: true,
            countryName: null,
            countryCode: null
        };
    }

    queryData(){
        // log.info( 'queryData' );
        let params = {
            countryCode: this.domain.queryData.countryCode,
            countryName: this.domain.queryData.countryName,
            rstatus: this.domain.queryData.active == true ? "A" : "I"
        };
        this.countryCodeQueryService.getCountryCodeList( params )
            .then( data => {
                // log.info( 'countryCodeList: ', data );
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData;
                    if(data.countryCodeList != null) {
                        modifiedData = data.countryCodeList.map(row => {
                            row.dateModifiedValue = this.dateToFrmtDateDetailed(row.dateModified);
                            return row;
                        });
                    }
                    
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.uiRouter.stateService.go("app.codemaintenance.countrycode.countrycodelist");
                    // this.$state.go('app.codemaintenance.countrycode.countrycodelist');
                }
            } );
    }

    //This should go to component.controller when created for Angular.
    //Convert date object into detailed date string (mm/dd/yyy hh:mm:ss am/pm)
    dateToFrmtDateDetailed(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let hoursInNumber = parseInt(hours);
            let amOrPm = hoursInNumber >= 12 ? ' pm' : ' am';
            if (hoursInNumber > 12) {
                hoursInNumber = hoursInNumber - 12;
            }

            let frmtDate = (month + '/' + day + '/' + year + " " + hoursInNumber.toString() + ":" + minutes + ":" + seconds + amOrPm);
            if (frmtDate.includes("NaN")) {
                return null;
            } else {
                return frmtDate;
            }
        } else {
            return null;
        }
    }
}
