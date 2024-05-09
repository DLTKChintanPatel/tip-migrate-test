'use strict';
import $log from 'src/client/hiram-logger.js';
import IpInspectionController from '../ipinspection.controller';
const REST = new WeakMap();

class IptraceabilityController extends IpInspectionController {
    constructor(dataService, $state,$stateParams, $q, ipInspection, $scope) {
        super('iptraceabilitycontroller', dataService, $state, $stateParams,$q, ipInspection, false, $scope);

        REST.set(this, dataService); 
        this.dataService = dataService;
        this.currentPage = 0;
        this.pageSize = 50;

        this.serialList = this.ipInspection.serialList;

        super.activate();
        this.vari = REST.get(this).returnLanguage();
        var self = this;
        $scope.$parent.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        }); 
        // console.log(this.vari[0]); 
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
