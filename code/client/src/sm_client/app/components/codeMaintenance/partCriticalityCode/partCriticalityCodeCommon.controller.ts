import DataService from "../../../common/dataservice/dataService";
import BaseComponentController from "../../baseComponent.controller";

import { UIRouter } from "@uirouter/core";
import PartCriticalityCodeDomain from './partCriticalityCode.domain';

export class PartCriticalityCodeCommonController extends BaseComponentController {
    domain: PartCriticalityCodeDomain;
    
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, partCriticalityCodeDomain: PartCriticalityCodeDomain, rootScope: any) {
        super(name, dataService, uiRouter, partCriticalityCodeDomain, rootScope);
        
        this.domain = partCriticalityCodeDomain;
    }

    dataModified() {
        this.domain.recordEdited = true;
    }
    
    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }
}