// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TmEscalationQueryService } from './tmEscalationQuery.service';
import {TmEscalationDomain} from '../tmEscalation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
// TODO: Fix hlog import - import $log from "hlog";
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';
import { TipLoginIdFindFormModule } from 'src/sm_client/app/components/tipBasicComponents/tip-login-id-find-form/tip-login-id-find-form.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
	selector: 'tm-escalation-query',
	templateUrl: './tmEscalationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule,
        TipLoginIdFindFormModule,
        TipDateFieldModule
    ]
  })
export class TmEscalationQuery extends BaseComponentController implements OnInit, OnDestroy {
    tmEscalationQueryService: TmEscalationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TmEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    constructor(tmEscalationQueryService: TmEscalationQueryService, angularDataService: AngularDataService, 
        tmEscalationDomain: TmEscalationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("tmEscalationQuery", angularDataService, navigationService, tmEscalationDomain, tipSharedService);
        
        this.tmEscalationQueryService = tmEscalationQueryService;
        this.angularDataService = angularDataService;
        this.domain = tmEscalationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        let params = {
            skillLevel: this.domain.queryData.skillLevel,
            loginid: this.domain.queryData.loginId,
            nextEscDateFrom: this.domain.queryData.nextEscDateFrom,
            nextEscDateTo: this.domain.queryData.nextEscDateTo,
            businessUnit: this.userData.businessUnit
        };
        this.tmEscalationQueryService.getTmEscalationList(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info('tmEscalationList: ', data);
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {

                    let modifiedData;

                    modifiedData = data.escalationList.map(item => {
                        item.nextEscDateObject = dateToFrmtDateYyyyMmDd(item.nextEscDate);
                        return item;
                    });

                    this.domain.setOriginalGridData(modifiedData);
                    this.domain.setCurrentGridResults(modifiedData);
                    this.domain.currentSelectedRecord = {};
                    this.domain.currentRecordIndex = -1;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
       
    }

    loginIdFindFormGridClickOK(rows) {
        this.domain.queryData.loginId = rows[0].loginId;
    }

    openLoginIdFindForm() {
       this.loginIdFindFormComponent.showFindForm();
    }

    dateChanged(dateField) {
        if(this.domain.queryData.nextEscDateFrom && this.domain.queryData.nextEscDateTo && this.domain.queryData.nextEscDateFrom > this.domain.queryData.nextEscDateTo) {
            let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE ? this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE : "FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.domain.queryData[dateField] = null;
            });
        }
    }
}
