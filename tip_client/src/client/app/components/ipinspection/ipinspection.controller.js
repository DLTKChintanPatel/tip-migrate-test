'use strict';
import $log from 'src/client/hiram-logger.js';
import ComponentController from '../components.controller';

class IpInspectionController extends ComponentController{

    constructor(name, dataService, $state, $stateParams, $q, ipInspection, doSync, $scope) {
        super(name, dataService, $state, $q, $scope);
        $('#ipInspection').addClass('active');
        $('#woList,#nonconformance,#tc,#woStatus').removeClass('active');
        this.ipInspection = ipInspection;
        this.$stateParams = $stateParams;
        $log.info("IpInspection Constructor for[",name,"]");
        if(doSync) {
            this.ipInspection.addIpData(dataService.getUser().getUserData());
        }
    }
}

export default IpInspectionController;
