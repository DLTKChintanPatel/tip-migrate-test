import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { IpCommodityToCommonRelationDomain } from "./commodityToCommonRelation.domain";
import {UIRouter} from '@uirouter/angular';
import { firstValueFrom } from "../../utils/observableUtils";
import { CommodityToCommonRelationService } from "./commodityToCommonRelation.service";
import { IpCommodityToCommonCritRequestDTO } from "../../common/dataservice/dto/ipCommodityToCommonCritRequestDTO.model";


export class IpCommodityToCommonRelationController extends BaseComponentController {

    domain: IpCommodityToCommonRelationDomain;
    ipCommodityToCommonRelationService: CommodityToCommonRelationService;
    

    constructor(name: string,ipCommodityToCommonRelationService: CommodityToCommonRelationService | null, angularDataService: AngularDataService, uiRouter: UIRouter, domain: IpCommodityToCommonRelationDomain, tipSharedService: TipSharedService,    ) {
        super(name, angularDataService, uiRouter, domain, tipSharedService);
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