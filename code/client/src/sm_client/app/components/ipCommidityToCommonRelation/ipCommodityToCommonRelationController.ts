import DataService from "../../common/dataservice/dataService";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { IpCommodityToCommonRelationDomain } from "./commodityToCommonRelation.domain";
import {UIRouter} from '@uirouter/angular';


export class IpCommodityToCommonRelationController extends BaseComponentController {

    constructor(name: string, dataService: DataService, uiRouter: UIRouter, domain: IpCommodityToCommonRelationDomain, tipSharedService: TipSharedService   ) {
        super(name, dataService, uiRouter, domain, tipSharedService);
    }
}