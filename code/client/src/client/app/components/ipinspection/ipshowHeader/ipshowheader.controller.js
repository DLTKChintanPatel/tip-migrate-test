'use strict';
import $log from 'hlog';
import IpInspectionController from '../ipinspection.controller';
const REST = new WeakMap();

class IpshowheaderController extends IpInspectionController {
    constructor(dataService, $state, $stateParams, $q, ipInspection, $scope){
        super('ipshowheader', dataService, $state, $stateParams, $q, ipInspection, false, $scope);

        REST.set(this, dataService);
        this.isSerialized = super.getUser().getIsSerialized();

        super.activate();
        this.vari = REST.get(this).returnLanguage();
        // console.log(this.vari[0]);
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
