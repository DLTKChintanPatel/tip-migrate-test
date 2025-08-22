// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { IntervalTypeQueryService } from './intervalTypeQuery.service';
import {IntervalTypeDomain} from '../intervalType.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import $log from 'hlog'
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'interval-type-query',
	templateUrl: './intervalTypeQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class IntervalTypeQuery extends BaseComponentController implements OnInit, OnDestroy {
    intervalTypeQueryService: IntervalTypeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: IntervalTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(intervalTypeQueryService: IntervalTypeQueryService, angularDataService: AngularDataService, 
        intervalTypeDomain: IntervalTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("intervalTypeQuery", angularDataService, navigationService, intervalTypeDomain, tipSharedService);
        
        this.intervalTypeQueryService = intervalTypeQueryService;
        this.angularDataService = angularDataService;
        this.domain = intervalTypeDomain;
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
        // TODO: Fix hlog usage - $log.info( 'query' );
        let params = {
            "intervalType":             this.domain.queryData.intervalType,
            "intervalDesc":             this.domain.queryData.intervalDesc,
            "rstatus":                   this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":             this.userData.businessUnit,
            "alwInterQtyCheckInUpdate": this.domain.queryData.alwInterQtyCheckInUpdate == true ? 'T' : this.domain.queryData.alwInterQtyCheckInUpdate == false ? 'F' : null,
            "alwInterQtyPmUpdate":      this.domain.queryData.alwInterQtyPmUpdate == true ? 'T' : this.domain.queryData.alwInterQtyPmUpdate == false ? 'F' : null,
            "queryLbu":                 this.domain.queryData.usingChildren
        };
        this.intervalTypeQueryService.listIntervalType(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'actionList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gtIntervalList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

}
