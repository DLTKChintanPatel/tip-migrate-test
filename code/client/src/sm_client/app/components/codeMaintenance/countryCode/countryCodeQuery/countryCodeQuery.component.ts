// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { dataServiceProvider, 
    messageDialogBoxServiceProvider,
} from '../../../../common/ajs-upgraded-providers';
import {UIRouter} from '@uirouter/angular';
import { CountryCodeQueryService } from './countryCodeQuery.svc';
// import {CountryCodeService} from '../countryCode.svc';
import {CountryCodeDomain} from '../countryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import template from './countryCodeQuery.html'
import {MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import {dateToFrmtDateDetailed} from '../../../../../../sm_client/app/utils/dateUtils'; 
import BaseComponentController from '../../../baseComponent.controller';
import { CountryCodeCommonController } from '../countryCodeCommon.controller';
@Component({
	selector: 'countrycodequery',
	templateUrl: './countryCodeQuery.html',
    providers:  [ 
        dataServiceProvider,
        messageDialogBoxServiceProvider,
        CountryCodeQueryService
    ]
  })
export class CountryCodeQuery extends CountryCodeCommonController implements OnInit, OnDestroy {
    countryCodeQueryService: CountryCodeQueryService;
    dataService: DataService;
    vari: any[];
    domain: CountryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    constructor(countryCodeQueryService: CountryCodeQueryService, dataService: DataService, 
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("countryCodeQuery", dataService, uiRouter, countryCodeDomain, rootScope);
        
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

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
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
                            row.dateModifiedValue = dateToFrmtDateDetailed(row.dateModified);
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
}
