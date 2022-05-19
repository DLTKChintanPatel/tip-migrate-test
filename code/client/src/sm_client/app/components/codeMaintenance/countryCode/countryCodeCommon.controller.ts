
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {CountryCodeDomain} from './countryCode.domain';
import BaseComponentController from '../../baseComponent.controller';


export class CountryCodeCommonController extends BaseComponentController {
    domain: CountryCodeDomain;

    constructor(name, dataService: DataService, uiRouter : UIRouter, countryCodeDomain: CountryCodeDomain, rootScope: any) {
        super("name", dataService, uiRouter, countryCodeDomain, rootScope);

        this.domain = countryCodeDomain;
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
}