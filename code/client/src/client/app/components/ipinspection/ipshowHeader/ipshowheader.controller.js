'use strict';
import $log from 'hlog';
import IpInspectionController from '../ipinspection.controller';

class IpshowheaderController extends IpInspectionController {
    constructor(dataService, $state, $stateParams, $q, ipInspection){
        super('ipshowheader', dataService, $state, $stateParams, $q, ipInspection, false);
        this.isSerialized = super.getUser().getIsSerialized();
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
