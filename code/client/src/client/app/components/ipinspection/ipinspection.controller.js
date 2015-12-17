'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class IpInspectionController extends ComponentController{

    constructor(name, dataService, $state, $stateParams, $q, ipInspection){
        super(name, dataService, $state, $q);
        this.ipInspection = ipInspection;
        this.$stateParams = $stateParams;
        $log.info("IpInspection Constructor for[",name,"]");
    }
}

export default IpInspectionController;
