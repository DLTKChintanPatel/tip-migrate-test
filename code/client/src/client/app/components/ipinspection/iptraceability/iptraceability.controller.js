'use strict';
import $log from 'hlog';

import IpInspectionController from '../ipinspection.controller';

class IptraceabilityController extends IpInspectionController {
        constructor(dataService, $state,$stateParams, $q, ipInspection) {
            super('iptraceabilitycontroller', dataService, $state, $stateParams,$q, ipInspection,false);

                this.name = 'iptraceability';
                this.currentPage = 0;
                this.pageSize = 50;

                this.serialNumberList = [];

        }// end of constructor


        numberOfPages() {
                $log.info('number of pages called');
                return Math.ceil(this.serialNumberList.length / this.pageSize);
        }

        onclickShowHeader(selecteditems) {
            $log.info('Show Header Onclick');
            this.$state.go('app.ipinspection.ipshowheader');
        }

        onclickIpInsp(selecteditems) {
            $log.info('Ip Inspection Onclick');
            this.$state.go('app.ipinspection.ipinspectionlist');
        }
}


export default IptraceabilityController;
