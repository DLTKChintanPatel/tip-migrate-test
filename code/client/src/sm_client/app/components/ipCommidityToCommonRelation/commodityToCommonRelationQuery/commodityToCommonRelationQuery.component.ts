// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { IpCommodityToCommonRelationDomain } from '../commodityToCommonRelation.domain';
import { CommodityToCommonRelationQueryService } from './commodityToCommonRelationQuery.service';
// TODO: Fix hlog import - import $log from "hlog";
import { IpCommodityToCommonRelationController } from '../ipCommodityToCommonRelationController';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';
import { CommodityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'commodity-to-common-relation-query',
	templateUrl: './commodityToCommonRelationQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    FormsModule,
    CommonModule,
        TipCodeMaintenanceQueryButtonRowComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    GenericCodeMaintenanceQueryComponent,
    CommodityFindFormComponent
  ],
    
  })
export class CommodityToCommonQuery extends IpCommodityToCommonRelationController implements OnInit, OnDestroy {
    commodityToCommonQueryService: CommodityToCommonRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: IpCommodityToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    commodityCodeMRUValues: string[];

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    commodityFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    @ViewChild(CommodityFindFormComponent) set commodityFindFormInit(element: CommodityFindFormComponent) {
        this.commodityFindForm.componentSetter(element);
    }

    constructor(commodityToCommonRelationQueryService: CommodityToCommonRelationQueryService, angularDataService: AngularDataService, 
        commodityToCommonRelationDomain: IpCommodityToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("commodityToCommonQuery", null, angularDataService, navigationService, commodityToCommonRelationDomain, tipSharedService);
        
        this.commodityToCommonQueryService = commodityToCommonRelationQueryService;
        this.angularDataService = angularDataService;
        this.domain = commodityToCommonRelationDomain;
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
        if (this.domain.queryData.commodityCode) {
            this.angularDataService.addMRUEntry('commodityCodeMRU', this.domain.queryData.commodityCode);
        }
        let params = {
            "commodityCode":          this.domain.queryData.commodityCode ? this.domain.queryData.commodityCode.toUpperCase() : "",
            "description":            this.domain.queryData.description,
            "businessUnit":           this.userData.businessUnit,
            "parentBusinessUnit":     this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "queryLbu":               this.domain.queryData.usingChildren
        };
        this.commodityToCommonQueryService.getCommodityList(params).subscribe(data =>{
            // TODO: Fix hlog usage - $log.info( "performQuery", data );
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
            } else {
                if (data.commodityCodeList) {
                    this.domain.originalGridData = data.commodityCodeList;
                } else {
                    this.domain.originalGridData = [];
                }
                this.domain.newQueryExecuted = true;
                this.domain.currentSelectedRecord = {};
                this.domain.currentRecordIndex = 0;
                this.navigationService.goToState("app.ipcommoditytocommonrelation.commoditytocommonlist");
            }
        });
    }

    insertCommodityCode() {
        this.commodityFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        })
    }

    commodityCodeFindFormGridClickOK(selectedRows: GCommCode) {
        this.domain.queryData.commodityCode = selectedRows[0].commRefNum;
    }

}
