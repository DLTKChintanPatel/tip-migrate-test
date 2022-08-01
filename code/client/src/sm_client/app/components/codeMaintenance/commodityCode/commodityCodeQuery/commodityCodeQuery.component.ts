// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { CommodityCodeQueryService } from './commodityCodeQuery.service';
import {CommodityCodeDomain} from '../commodityCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import $log from 'hlog';
import { ListCommCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/listCommCodeRequestDTO.model';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';


@Component({
	selector: 'commodity-code-query',
	templateUrl: './commodityCodeQuery.html'
  })
export class CommodityCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    commodityCodeQueryService: CommodityCodeQueryService;
    dataService: DataService;
    vari: any[];
    domain: CommodityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    commodityCodeMRUValues: string[];
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;


    constructor(commodityCodeQueryService: CommodityCodeQueryService, dataService: DataService, 
        commodityCodeDomain: CommodityCodeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("commodityCodeQuery", dataService, uiRouter, commodityCodeDomain, tipSharedService);
        
        this.commodityCodeQueryService = commodityCodeQueryService;
        this.dataService = dataService;
        this.domain = commodityCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        $log.info( 'queryData' );
        if (this.domain.queryData.commRefNum) {
            this.dataService.addMRUEntry('commodityCodeMRU', this.domain.queryData.commRefNum);
        }
        let params : ListCommCodeRequestDTO = {
            "commRefNum":       this.domain.queryData.commRefNum ? this.domain.queryData.commRefNum : null,
            "commDesc":         this.domain.queryData.commDesc ? this.domain.queryData.commDesc : null,
            "loginId":          this.domain.queryData.loginId ? this.domain.queryData.loginId : null,
            "clauseCode":       this.domain.queryData.clauseCode ? this.domain.queryData.clauseCode : null,
            "opportunityCount": this.domain.queryData.opportunityCount,
            "RStatus":          this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit,
            "queryLbu":         this.domain.queryData.usingChildren
        };
        this.commodityCodeQueryService.listCommodityCodes( params )
            .subscribe( data => {
                $log.info( 'listCommodityCodes: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.commCodeList;
                    this.domain.currentGridResults = data.commCodeList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);                }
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
