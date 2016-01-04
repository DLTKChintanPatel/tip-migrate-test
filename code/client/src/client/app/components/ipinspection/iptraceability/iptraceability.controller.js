'use strict';
import $log from 'hlog';
import IpInspectionController from '../ipinspection.controller';

class IptraceabilityController extends IpInspectionController {
        constructor(dataService, $state,$stateParams, $q, ipInspection) {
            super('iptraceabilitycontroller', dataService, $state, $stateParams,$q, ipInspection, false);

                this.currentPage = 0;
                this.pageSize = 50;

                this.serialList = this.ipInspection.serialList;
        }// end of constructor


        numberOfPages() {
                $log.info('number of pages called');
                return Math.ceil(this.serialList.length / this.pageSize);
        }

        onclickShowHeader(selecteditems) {
            $log.info('Show Header Onclick');
            this.$state.go('app.ipinspection.ipshowheader',{data:this.$stateParams.data});
        }

        onclickIpInsp(selecteditems) {
            $log.info('Ip Inspection Onclick');
            this.$state.go('app.ipinspection.ipinspectiondetail',{data:this.$stateParams.data});
        }
}


export default IptraceabilityController;
