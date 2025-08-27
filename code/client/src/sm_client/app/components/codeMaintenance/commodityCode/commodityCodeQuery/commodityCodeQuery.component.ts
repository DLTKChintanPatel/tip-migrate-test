// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CommodityCodeQueryService } from './commodityCodeQuery.service';
import {CommodityCodeDomain} from '../commodityCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
// TODO: Fix hlog import - import $log from "hlog";
import { ListCommCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/listCommCodeRequestDTO.model';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';

@Component({
	selector: 'commodity-code-query',
	templateUrl: './commodityCodeQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    LoginIdFindFormModule,
    FormsModule,
    CommonModule,
    GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    LoginIdFindFormComponent
  ]
  })
export class CommodityCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    commodityCodeQueryService: CommodityCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CommodityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    commodityCodeMRUValues: string[];

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    constructor(commodityCodeQueryService: CommodityCodeQueryService, angularDataService: AngularDataService, 
        commodityCodeDomain: CommodityCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("commodityCodeQuery", angularDataService, navigationService, commodityCodeDomain, tipSharedService);
        
        this.commodityCodeQueryService = commodityCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = commodityCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.commodityCodeMRUValues = this.commodityCodeQueryService.getMRUList("commodityCodeMRU");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        if (this.domain.queryData.commRefNum) {
            this.commodityCodeQueryService.addMRUEntry('commodityCodeMRU', this.domain.queryData.commRefNum);
        }
        let params : ListCommCodeRequestDTO = {
            "commRefNum":       this.domain.queryData.commRefNum,
            "commDesc":         this.domain.queryData.commDesc,
            "loginId":          this.domain.queryData.loginId,
            "clauseCode":       this.domain.queryData.clauseCode,
            "opportunityCount": this.domain.queryData.opportunityCount,
            "RStatus":          this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit,
            "queryLbu":         this.domain.queryData.usingChildren
        };
        this.commodityCodeQueryService.listCommodityCodes( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'listCommodityCodes: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.commCodeList;
                    this.domain.currentGridResults = data.commCodeList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);              
                  }
            } )
    }

    openLoginIdForm() {
       this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormGridClickOK(selectedRow: LoginIdFindFormEvent) {
        if (selectedRow && selectedRow[0].loginId) {
            this.domain.queryData.loginId = selectedRow[0].loginId;
        }
    }

}
