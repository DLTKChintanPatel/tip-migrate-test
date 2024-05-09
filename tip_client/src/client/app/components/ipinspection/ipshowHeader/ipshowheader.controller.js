'use strict';
import $log from '../../../../hiram-logger.js';
import IpInspectionController from '../ipinspection.controller';

class IpshowheaderController extends IpInspectionController {
    constructor(dataService, $state, $stateParams, $q, ipInspection, $scope){
        super('ipshowheader', dataService, $state, $stateParams, $q, ipInspection, false, $scope);
        this.isSerialized = super.getUser().getIsSerialized();

        super.activate();
	}

    onclickTrace(selecteditems){
        $log.info('Traceability Onclick');
        this.$state.go('app.ipinspection.iptraceability', {data:this.$stateParams.data});
    }

    onclickIpInsp(selecteditems) {
        $log.info('IpInspection Onclick');
        this.$state.go('app.ipinspection.ipinspectiondetail', {data:this.$stateParams.data});
    }
}


export default IpshowheaderController;
