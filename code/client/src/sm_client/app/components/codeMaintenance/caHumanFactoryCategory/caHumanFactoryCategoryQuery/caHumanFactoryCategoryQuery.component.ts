'use strict';
import { Component, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CaHumanFactoryCategoryQueryService } from './caHumanFactoryCategoryQuery.service';
import {CaHumanFactoryCategoryDomain} from '../caHumanFactoryCategory.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CaHumanFactoryCategoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caHumanFactoryCategoryListRequestDTO.model';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
	selector: 'ca-human-factory-category-query',
	templateUrl: './caHumanFactoryCategoryQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        FormsModule,
        CommonModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        TipAttributeDirectivesModule
    ]
})
export class CaHumanFactoryCategoryQuery extends BaseComponentController {
    caHumanFactoryCategoryQueryService: CaHumanFactoryCategoryQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CaHumanFactoryCategoryDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(caHumanFactoryCategoryQueryService: CaHumanFactoryCategoryQueryService, angularDataService: AngularDataService, 
        caHumanFactoryCategoryDomain: CaHumanFactoryCategoryDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("caHumanFactoryCategoryQuery", angularDataService, navigationService, caHumanFactoryCategoryDomain, tipSharedService, router);
        
        this.caHumanFactoryCategoryQueryService = caHumanFactoryCategoryQueryService;
        this.angularDataService = angularDataService;
        this.domain = caHumanFactoryCategoryDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {
        let params: CaHumanFactoryCategoryListRequestDTO = {
            "humanFactorCategory":     this.domain.queryData.humanFactorCategory,
            "humanFactorCategoryDesc": this.domain.queryData.humanFactorCategoryDesc,
            "businessUnit":            this.userData.businessUnit,
            "RStatus":                 this.domain.queryData.active == true ? "A" : "I",
            "queryLbu":                this.domain.queryData.usingChildren
        };

        this.caHumanFactoryCategoryQueryService.getCaHumanFactoryCategoryListByQuery(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.caHumanFactoryCategoryList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
