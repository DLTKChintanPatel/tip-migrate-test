import DataService from '../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { DesignAuthorityDomain } from './designAuthority.domain';
import BaseComponentController from '../../baseComponent.controller';
 
 
export class DesignAuthorityCommonController extends BaseComponentController {
    domain: DesignAuthorityDomain;

    constructor(name: string, dataService: DataService, uiRouter : UIRouter, designAuthorityDomain: DesignAuthorityDomain, rootScope: any) {
        super(name, dataService, uiRouter, designAuthorityDomain, rootScope);

        this.domain = designAuthorityDomain;
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.designauthority.designauthoritylist');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.designauthority.designauthorityformview');
    }
}
