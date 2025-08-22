// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CaHumanFactoryCategoryQueryService } from './caHumanFactoryCategoryQuery.service';
import {CaHumanFactoryCategoryDomain} from '../caHumanFactoryCategory.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'ca-human-factory-category-query',
	templateUrl: './caHumanFactoryCategoryQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class CaHumanFactoryCategoryQuery extends BaseComponentController implements OnInit, OnDestroy {
    caHumanFactoryCategoryQueryService: CaHumanFactoryCategoryQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CaHumanFactoryCategoryDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(caHumanFactoryCategoryQueryService: CaHumanFactoryCategoryQueryService, angularDataService: AngularDataService, 
        caHumanFactoryCategoryDomain: CaHumanFactoryCategoryDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("caHumanFactoryCategoryQuery", angularDataService, navigationService, caHumanFactoryCategoryDomain, tipSharedService);
        
        this.caHumanFactoryCategoryQueryService = caHumanFactoryCategoryQueryService;
        this.angularDataService = angularDataService;
        this.domain = caHumanFactoryCategoryDomain;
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
            "humanFactorCategory":     this.domain.queryData.humanFactorCategory,
            "humanFactorCategoryDesc": this.domain.queryData.humanFactorCategoryDesc,
            "businessUnit":            this.userData.businessUnit,
            "RStatus":                 this.domain.queryData.active == true ? "A" : "I",
            "queryLbu":                this.domain.queryData.usingChildren
        };
        this.caHumanFactoryCategoryQueryService.getCaHumanFactoryCategoryListByQuery(params).subscribe(data =>{
            // TODO: Fix hlog usage - $log.info("getCaHumanFactoryCategoryListByQuery: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.caHumanFactoryCategoryList;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

}
