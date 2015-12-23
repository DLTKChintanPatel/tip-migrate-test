'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class NonConformanceController extends ComponentController{
    constructor(name, dataService, $state, $q, domain) {
        super(name, dataService, $state, $q);
        this.domainNonconformance = domain;
        $log.info("NonConformanceController Constructor for[",name,"]");

        // TODO
        //if(doSync) {
        //    this.ipInspection.addIpData(dataService.getUser().getUserData());
        //}
    }
}

export default NonConformanceController;
