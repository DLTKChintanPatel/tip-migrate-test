'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { FactoryToOperationRelationQueryService } from './factoryToOperationRelationQuery.service';
import {FactoryToOperationRelationDomain} from '../factoryToOperationRelation.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../../../components/common/enums-angular';
import BaseComponentController from '../../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { FactoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryListRequestDTO.model';
import { FactoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'factory-to-operation-relation-query',
	templateUrl: './factoryToOperationRelationQuery.html',
    standalone: true,
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryComponent,
        FactoryFindFormComponent,
        GenericCodeMaintenanceQueryButtonRowComponent
    ]
})
export class FactoryToOperationRelationQuery extends BaseComponentController implements OnInit, OnDestroy {
    factoryToOperationRelationQueryService: FactoryToOperationRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: FactoryToOperationRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindForm: FactoryFindFormComponent;

    constructor(factoryToOperationRelationQueryService: FactoryToOperationRelationQueryService, angularDataService: AngularDataService, 
        factoryToOperationRelationDomain: FactoryToOperationRelationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("factoryToOperationRelationQuery", angularDataService, navigationService, factoryToOperationRelationDomain, tipSharedService, router);
        
        this.factoryToOperationRelationQueryService = factoryToOperationRelationQueryService;
        this.angularDataService = angularDataService;
        this.domain = factoryToOperationRelationDomain;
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
        let params : FactoryListRequestDTO = {
            businessUnit: this.userData.businessUnit,
            factoryCode:  this.domain.queryData.factoryCode ? this.domain.queryData.factoryCode.toUpperCase() : "",
            factoryDesc:  this.domain.queryData.factoryDesc ? this.domain.queryData.factoryDesc : "",
            queryLbu:     this.domain.queryData.usingChildren
        };
        this.factoryToOperationRelationQueryService.getNcFactoryList(params)
            .subscribe(data => {
                if (data?.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data?.factoryList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    openFactoryFindForm() {
        this.factoryFindForm.showFindForm();
    }

    factoryFindFormClickOk(data) {
        this.domain.queryData.factoryCode = data[0].factoryCode;
    }

}
