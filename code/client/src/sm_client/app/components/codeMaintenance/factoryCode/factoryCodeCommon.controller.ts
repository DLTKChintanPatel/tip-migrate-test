import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

import {FactoryCodeDomain} from './factoryCode.domain';
import BaseComponentController from "../../baseComponent.controller";

export class FactoryCodeCommonController extends BaseComponentController {
    domain: FactoryCodeDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService,
        factoryCodeDomain: FactoryCodeDomain, tipSharedService: TipSharedService){
            super(name, angularDataService, navigationService, factoryCodeDomain, tipSharedService);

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
        this.navigationService.goToState('app.codemaintenance.factorycode.factorycodelist');
    }

    navToQueryTab() {
        this.navigationService.goToState('app.codemaintenance.factorycode.factorycodequery');
    }

    navToFormViewTab() {
        this.navigationService.goToState('app.codemaintenance.factorycode.factorycodeformview');
    }
}