'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AmProcessToCommonRelationQueryService } from './amProcessToCommonRelationQuery.service';
import {AmProcessToCommonRelationDomain} from '../amProcessToCommonRelation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS} from '../../../../components/common/enums-angular';
import {GetAmProccessCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/getAmProccessCodeListRequestDTO.model";
import {GenericCodeMaintenanceQueryComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import BaseComponentController from "../../../baseComponent.controller";
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
	selector: 'am-process-to-common-relation-query',
	templateUrl: './amProcessToCommonRelationQuery.html',
    standalone: true,
    imports: [
    FormsModule,
    CommonModule,
    TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent
  ]
  })
export class ProcessToCommonRelationQuery extends BaseComponentController implements OnInit, OnDestroy {
    processToCommonRelationQueryService: AmProcessToCommonRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AmProcessToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(processToCommonRelationQueryService: AmProcessToCommonRelationQueryService, angularDataService: AngularDataService,
                processToCommonRelationDomain: AmProcessToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("processToCommonRelationQuery", angularDataService, navigationService, processToCommonRelationDomain, tipSharedService, router);
        
        this.processToCommonRelationQueryService = processToCommonRelationQueryService;
        this.angularDataService = angularDataService;
        this.domain = processToCommonRelationDomain;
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
        let params : GetAmProccessCodeListRequestDTO = {
            "description":            this.domain.queryData.description,
            "processCode":            this.domain.queryData.processCode,
            "businessUnit":           this.userData.businessUnit,
            "parentBusinessUnit":     this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "usingChildren":          this.domain.queryData.usingChildren
        };

        this.processToCommonRelationQueryService.getProcessListForCommToCommonRel(params)
            .subscribe(data =>{
            if ( data.message ) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.processCodeList;
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = null;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

}
