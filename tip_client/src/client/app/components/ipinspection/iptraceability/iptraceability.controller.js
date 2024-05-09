'use strict';
import $log from '../../../../hiram-logger.js';
import IpInspectionController from '../ipinspection.controller';

class IptraceabilityController extends IpInspectionController {
    constructor(dataService, $state,$stateParams, $q, ipInspection, $scope) {
        super('iptraceabilitycontroller', dataService, $state, $stateParams,$q, ipInspection, false, $scope);

        this.currentPage = 0;
        this.pageSize = 50;

        this.serialList = this.ipInspection.serialList;

        super.activate();
        
    }// end of constructor

    numberOfPages() {
            $log.info('number of pages called');
            return Math.ceil(this.serialList.length / this.pageSize);
    }

    onclickShowHeader(selecteditems) {
        $log.info('Show Header Onclick');
        this.$state.go('app.ipinspection.ipshowheader', {data:this.$stateParams.data});
    }

    onclickIpInsp(selecteditems) {
        $log.info('Ip Inspection Onclick');
        this.$state.go('app.ipinspection.ipinspectiondetail', {data:this.$stateParams.data});
    }
}


export default IptraceabilityController;
