import DataService from "../../../common/dataservice/dataService";
import BaseComponentController from "../../baseComponent.controller";

import { UIRouter } from "@uirouter/core";
import PartCriticalityCodeDomain from './partCriticalityCode.domain';

export class PartCriticalityCodeCommonController extends BaseComponentController {

    constructor(name: string, dataService: DataService, uiRouter: UIRouter, partCriticalityCodeDomain: PartCriticalityCodeDomain, rootScope: any) {
        super(name, dataService, uiRouter, partCriticalityCodeDomain, rootScope);
    }
}