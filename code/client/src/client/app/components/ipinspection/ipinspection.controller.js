'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class IpInspectionController extends ComponentController{

    constructor(name, dataService, $state, $stateParams, $q, ipInspection, doSync) {
        //debugger;
        super(name, dataService, $state, $q);
        this.ipInspection = ipInspection;
        this.$stateParams = $stateParams;
        $log.info("IpInspection Constructor for[",name,"]");
        //debugger;
        if(doSync) {
            this.ipInspection.addIpData(dataService.getUser().getUserData());
        }
    }
}

export default IpInspectionController;
