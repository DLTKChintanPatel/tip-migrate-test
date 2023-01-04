'use strict';
import $log from 'hlog';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { FederalSupplyCodeQueryService } from './federalSupplyCodeQuery.service';
import {FederalSupplyCodeDomain} from '../federalSupplyCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

@Component({
	selector: 'federal-supply-code-query',
	templateUrl: './federalSupplyCodeQuery.html'
  })
export class FederalSupplyCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    dataService: DataService;
    vari: any[];
    domain: FederalSupplyCodeDomain;
    uiRouter: UIRouter;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(private federalSupplyCodeQueryService: FederalSupplyCodeQueryService, dataService: DataService, 
        federalSupplyCodeDomain: FederalSupplyCodeDomain, private messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("federalSupplyCodeQuery", dataService, uiRouter, federalSupplyCodeDomain, tipSharedService);
        
        this.dataService = dataService;
        this.domain = federalSupplyCodeDomain;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        $log.info( 'query' );
        let params = {
            "fedSupplyCode":     this.domain.queryData.fedSupplyCode,
            "fedSupplyCodeDesc": this.domain.queryData.fedSupplyCodeDesc,
            "status":            this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":      this.userData.businessUnit,
            "queryLbu":          this.domain.queryData.usingChildren
        };
        this.federalSupplyCodeQueryService.listFederalSupplyCode(params)
            .subscribe( data => {
                $log.info( 'federalSupplyCodeList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gtFedSupplyCodeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }
}
