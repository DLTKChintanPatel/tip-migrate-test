'use strict';
import { Component, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CostWorkTypeQueryService } from './costWorkTypeQuery.service';
import {CostWorkTypeDomain} from '../costWorkType.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
	selector: 'cost-work-type-query',
	templateUrl: './costWorkTypeQuery.html',
    standalone: true,
    imports: [
        FormsModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent
    ]
})
export class CostWorkTypeQuery extends BaseComponentController {
    costWorkTypeQueryService: CostWorkTypeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CostWorkTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(costWorkTypeQueryService: CostWorkTypeQueryService, angularDataService: AngularDataService, 
        costWorkTypeDomain: CostWorkTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("costWorkTypeQuery", angularDataService, navigationService, costWorkTypeDomain, tipSharedService, router);
        
        this.costWorkTypeQueryService = costWorkTypeQueryService;
        this.angularDataService = angularDataService;
        this.domain = costWorkTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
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
            "costWorkType": this.domain.queryData,
            "rStatus":      this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.costWorkTypeQueryService.getCostWorkTypeList(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'actionList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.costWorkTypeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }
}
