'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class IpInspectionController extends ComponentController{

    constructor(name, dataService, $state, $stateParams, $q, ipInspection, doSync, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.ipInspection = ipInspection;
        this.$stateParams = $stateParams;
        $log.info("IpInspection Constructor for[",name,"]");
        if(doSync) {
            this.ipInspection.addIpData(dataService.getUser().getUserData());
        }
        super.activate();
    }
}

export default IpInspectionController;
