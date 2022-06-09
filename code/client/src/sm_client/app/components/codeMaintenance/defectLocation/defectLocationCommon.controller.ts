
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {DefectLocationDomain} from './defectLocation.domain';
import BaseComponentController from '../../baseComponent.controller';


export class DefectLocationCommonController extends BaseComponentController {
    domain: DefectLocationDomain;

    constructor(name: string, dataService: DataService, uiRouter : UIRouter, defectLocationDomain: DefectLocationDomain, rootScope: any) {
        super(name, dataService, uiRouter, defectLocationDomain, rootScope);

        this.domain = defectLocationDomain;
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent("RECORD_CHANGED");
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.defectlocation.defectlocationlist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.defectlocation.defectlocationquery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.defectlocation.defectlocationformview');
    }
}
