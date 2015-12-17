'use strict';
import $log from 'hlog';
import IpInspectionController from '../ipinspection.controller';

class IpshowheaderController extends IpInspectionController {
    constructor($stateParams, dataService, $state, $q, ipInspection){
        super('ipshowheader', dataService, $state, $q);

        //TODO move this to the componentcontroller
        this.$stateParams = $stateParams;

        //TODO these should probably be mapped via a service, and the binds can then just bind the service object
        //TODO or maybe an ipInspection object?

        this.ispn = null;
        this.ispnStatus = null;
        this.lotQty = null;
        this.partNumber = null;
        this.partDesc = null;
        this.stepOrder = null;
        this.operationCode = null;
        this.commRefNum = null;
        this.partCriticalityCode = null;
        this.location = null;
        this.warehouse = null;
        this.programCode = null;
        this.workOrder = null;
        this.hostOrderNumber = null;
        this.drawingRev = null;
        this.typeCode = null;
        this.dateInsp = null;
        this.startedBy = null;
        this.factoryCode = null;
        this.reinspect = null;



        this.activate();
	}

    activate(){
        //bind?
        if(angular.isObject(this.$stateParams.data)) {
            let tmpData = this.$stateParams.data;

            $log.info('IpshowheaderController::activate().. stateParms: ',angular.toJson(tmpData));

            this.ispn = tmpData.ispn;
            this.ispnStatus = tmpData.ispnStatus;
            this.lotQty = tmpData.lotQty;
            this.partNumber = tmpData.partNumber;
            this.partDesc = tmpData.partDesc;
            this.stepOrder = tmpData.stepOrder;
            this.operationCode = tmpData.operationCode;
            this.commRefNum = tmpData.commRefNum;
            this.partCriticalityCode = tmpData.partCriticalityCode;
            this.location = tmpData.location;
            this.warehouse = tmpData.warehouse;
            this.programCode = tmpData.programCode;
            this.workOrder = tmpData.orderNum;
            this.hostOrderNumber = tmpData.hostOrderNumber;
            this.drawingRev = tmpData.drawingRev;
            this.typeCode = tmpData.typeCode;
            this.dateInsp = new Date(tmpData.dateInsp);
            this.startedBy = tmpData.startedBy;
            this.factoryCode = tmpData.factoryCode;
            this.reinspect = tmpData.reinspect;
        }
    }

    onclickTrace(selecteditems){
        $log.info('Traceability Onclick');
        this.$state.go('app.ipinspection.iptraceability',{data:this.$stateParams.data});
    }

    onclickIpInsp(selecteditems) {
        $log.info('IpInspection Onclick');
        this.$state.go('app.ipinspection.ipinspectiondetail',{data:this.$stateParams.data});
    }
}


export default IpshowheaderController;
