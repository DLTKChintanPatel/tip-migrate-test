'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class AuditModuleController extends ComponentController{

    constructor(name, dataService, $state, $stateParams, $q, doSync, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.$stateParams = $stateParams;
        $log.info("AuditModule Constructor for[",name,"]");
        // if(doSync) {
        //     this.ipInspection.addIpData(dataService.getUser().getUserData());
        // }
    }
}

export default AuditModuleController;
