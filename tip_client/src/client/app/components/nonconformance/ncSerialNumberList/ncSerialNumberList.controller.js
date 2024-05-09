// we only get to this page via the header.
// it will nav back to the header or back to the create or closure

'use strict';
import $log from 'src/client/hiram-logger.js';
import NonConformanceController from '../nonconformance.controller';
import lodash from 'lodash';
const REST = new WeakMap();

class NcSerialNumberListController extends NonConformanceController {
    constructor($state, $stateParams, dataService, $q, ncdomain, $scope) {
        super(name, dataService, $state, $q, $scope);

        REST.set(this, dataService); 
        this.dataService = dataService;
        this.domain = ncdomain;
        this.currentPage = 0;
        this.pageSize = 50;
        super.activate();
        this.serialNumberList = lodash.map($stateParams.serialNumbers, function(serialNumber) {
            return { SerialNumber: serialNumber, Selected: true };
        });

        this.isFromNcClosure = this.$state.previousState.name === 'app.nonconformance.ncclosure';
        this.ncCreateObj = $stateParams.ncCreateObj;
        this.ncStatus = $stateParams.ncStatus.toLowerCase();
        $log.info('NcSerialNumberListController: [serialNumberList, ncStatus]', [this.serialNumberList, this.ncStatus]);
		super.activate();
        this.vari = REST.get(this).returnLanguage();
        var self = this;
        $scope.$parent.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        }); 
        // console.log(this.vari[0]); 
    }
    numberOfPages() {
        $log.info('number of pages called');
        return Math.ceil(this.serialNumberList.length / this.pageSize);
    }
    onclickShowHeader() {
        // todo pull only from domain.
        $log.info('Show Header Onclick');
        if (this.ncStatus === 'wcl' || this.ncStatus === 'cls') {
            this.navigateToHeader(this.domain.nonconformCloseResponseDto, null);
        }
               
        if (this.ncCreateObj) {
            this.navigateToHeader(null, this.ncCreateObj);
        }
    }
    onclickNonconformance() {
        $log.info('nonconformance Onclick');
        if (this.ncStatus === 'wcl' || this.ncStatus === 'cls') {
            this.navigateToClosure(this.domain.nonconformCloseResponseDto, null);
        }
        
        if (this.ncCreateObj) {
            // todo make the nav back to create work
            this.$state.go('app.nonconformance.nccreate', { ncCreateObj: this.ncCreateObj });
        }

        $log.error('should not be here. ncSerialNumberList::onclickShowHeader does not know where to go');
    }
    onclickOk() {
        this.navigateToClosure();
    }
}

export default NcSerialNumberListController;
