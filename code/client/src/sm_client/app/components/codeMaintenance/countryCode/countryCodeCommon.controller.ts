
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {CountryCodeDomain} from './countryCode.domain';
import BaseComponentController from '../../baseComponent.controller';
import {AppEvent} from '../../../appEvent/app.event.class';
import {AppEventType} from '../../../appEvent/event.type';
import {EventQueueService} from '../../../appEvent/event.queue.service';


export class CountryCodeCommonController extends BaseComponentController {
    domain: CountryCodeDomain;
    eventQueue: EventQueueService;

    constructor(name, dataService: DataService, uiRouter : UIRouter, countryCodeDomain: CountryCodeDomain, rootScope: any, eventQueue: EventQueueService) {
        super(name, dataService, uiRouter, countryCodeDomain, rootScope);

        this.domain = countryCodeDomain;
        this.eventQueue = eventQueue; 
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
        this.dispatchEvent("COUNTRY_CODE_RECORD_CHANGED");
    }

    dispatchEvent(eventType : string) {
        this.eventQueue.dispatch(new AppEvent(AppEventType[eventType], null));
    }
}
