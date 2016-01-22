// we only get to this page via the header.
// it will nav back to the header or back to the create or closure

'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';
import lodash from 'lodash';

class NcSerialNumberListController extends NonConformanceController {
    constructor($state, $stateParams, dataService, $q) {
        super(name, dataService, $state, $q);

        this.currentPage = 0;
        this.pageSize = 50;

        this.serialNumberList = lodash.map($stateParams.serialNumbers, function(serialNumber) {
            return { SerialNumber: serialNumber, Selected: true };
        });

        this.ncCreateObj = $stateParams.ncCreateObj;
        this.ncStatus = $stateParams.ncStatus.toLowerCase();
        $log.info('NcSerialNumberListController: [serialNumberList, ncStatus]', [this.serialNumberList, this.ncStatus]);
    }
    numberOfPages() {
        $log.info('number of pages called');
        return Math.ceil(this.serialNumberList.length / this.pageSize);
    }
    onclickShowHeader() {
        $log.info('Show Header Onclick');
        if (this.ncCreateObj) {
            this.navigateToHeader(null, this.ncCreateObj);
        } else {
            this.navigateToList();
        }
    }
    onclickNonconformance() {
        $log.info('nonconformance Onclick');
        if (this.ncCreateObj) {
            this.$state.go('app.nonconformance.nccreate', { ncCreateObj: this.ncCreateObj });
        }
        if (this.ncStatus === 'wcl' || this.ncStatus === 'cls') {
            this.navigateToClosure(null, null);
        }
    }
}

export default NcSerialNumberListController;
