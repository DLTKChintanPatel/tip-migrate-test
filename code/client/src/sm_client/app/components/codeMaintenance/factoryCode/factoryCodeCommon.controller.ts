import DataService from "../../../common/dataservice/dataService";

import { UIRouter } from "@uirouter/core";
import {FactoryCodeDomain} from './factoryCode.domain';
import BaseComponentController from "../../baseComponent.controller";

export class FactoryCodeCommonController extends BaseComponentController {
    domain: FactoryCodeDomain;
    constructor(name: string, dataService: DataService, uiRouter: UIRouter,
        factoryCodeDomain: FactoryCodeDomain, rootScope: any){
            super(name, dataService, uiRouter, factoryCodeDomain, rootScope);

            this.domain = factoryCodeDomain;
    }
    
    // In PARENT and QUERY components
    convertCheckbox(value) {
        if (value == true) {
            return 'T';
        } else if (value == false) {
            return 'F';
        } else {
            return null;
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('FACTORY_CODE_RECORD_CHANGED');
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.factorycode.factorycodelist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.factorycode.factorycodequery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.factorycode.factorycodeformview');
    }
}