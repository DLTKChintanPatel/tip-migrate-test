// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy,ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RiCommodityQueryService } from './riCommodityQuery.service';
import {CommodityToCommonCritDomain} from '../commodityToCommonCrit.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { CommodityFindFormComponent, CommodityFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { ListCommCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/listCommCodeRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'commodity-to-common-crit-query',
	templateUrl: './riCommodityQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    FormsModule,
    CommonModule,
    GenericCodeMaintenanceQueryComponent,
    CommodityFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent
  ]
  })
export class RiCommodityQuery extends BaseComponentController implements OnInit, OnDestroy {
    riCommodityQueryService: RiCommodityQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CommodityToCommonCritDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    
    commodityFindFormComponent = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    commodityCodeMRUValues: string[];
    @ViewChild(CommodityFindFormComponent) set commodityFindFormInit(element: CommodityFindFormComponent) {
        this.commodityFindFormComponent.componentSetter(element);
    }
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(riCommodityQueryService: RiCommodityQueryService, 
        commodityToCommonCritDomain: CommodityToCommonCritDomain, tipSharedService: TipSharedService) {
        super("riCommodityQuery", tipSharedService.angularDataService, tipSharedService.navigationService, commodityToCommonCritDomain, tipSharedService);
        
        this.riCommodityQueryService = riCommodityQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = commodityToCommonCritDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.navigationService = tipSharedService.navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.commodityCodeMRUValues = this.angularDataService.getMRUList("commodityCodeMRU");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        if (this.domain.userData.commodityCode) {
            this.angularDataService.addMRUEntry('commodityCodeMRU', this.domain.userData.commodityCode);
        }
        let params : ListCommCodeRequestDTO = {
            "commDesc":     this.domain.userData.description,
            "commRefNum":   this.domain.userData.commodityCode ? this.domain.userData.commodityCode.toUpperCase() : this.domain.userData.commodityCode,
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.userData.usingChildren
        };
        this.riCommodityQueryService.listCommodityCodes(params)
        .subscribe(data => {
            // TODO: Fix hlog usage - $log.info('tmJobToSkillList: ', data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                // this.domain.originalRelationData = [];
                this.domain.originalGridData = data.commCodeList;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    openCommodityFindForm () {
        this.commodityFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    commodityFindFormGridClickOK ( selectedRow : CommodityFindFormEvent) {
        this.domain.userData.commodityCode = selectedRow[0].commRefNum;
    }

}
