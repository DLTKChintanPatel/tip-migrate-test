import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { Router } from '@angular/router';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { IpCommodityToCommonRelationDomain } from "./commodityToCommonRelation.domain";
import { firstValueFrom } from "../../utils/observableUtils";
import { CommodityToCommonRelationService } from "./commodityToCommonRelation.service";
import { IpCommodityToCommonCritRequestDTO } from "src/sm_client/app/common/dataservice/dto/ipCommodityToCommonCritRequestDTO.model";

export class IpCommodityToCommonRelationController extends BaseComponentController {

    domain: IpCommodityToCommonRelationDomain;
    ipCommodityToCommonRelationService: CommodityToCommonRelationService;

    constructor(name: string,ipCommodityToCommonRelationService: CommodityToCommonRelationService | null, angularDataService: AngularDataService, navigationService: NavigationService, domain: IpCommodityToCommonRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, domain, tipSharedService, router);
        this.ipCommodityToCommonRelationService = ipCommodityToCommonRelationService;
    }

    loadIpCommodityCommonCriteriaList() {
        this.loadIpCommodityCommonCriteriaListFromDb().then(success => {
            if(success) {
                this.domain.dispatchEvent("COMMODITY_RECORD_CHANGED");
            }
        })
    }

    loadIpCommodityCommonCriteriaListFromDb () {
        if ( this.domain.currentSelectedRecord ) {
            let params: IpCommodityToCommonCritRequestDTO = {
                "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.queryData.usingChildren
            };
            return firstValueFrom(this.ipCommodityToCommonRelationService.getIpCommodityToCommonCriteriaList( params )).then( data =>{
                if ( data.message ) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                    return false;
                } else {
                    this.domain.commodityToCriteriaData = [];
                    if ( data.ipCommodityToCommonCriteriaList ) {
                        this.domain.commodityToCriteriaData = data.ipCommodityToCommonCriteriaList;
                    }
                    return true;
                }
            } );
        }
    }
}