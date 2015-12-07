'use strict';
import $log from 'hlog';

class TcDeviceApprovalController {
    constructor($log, $state){
        // 31170: TC Device Approval screen – HTML

        this.name = 'tcdeviceapproval';
        this.$log = $log;
        this.$state = $state;
        this.exceptionTxt = '';
    }

    onclickOK(){
        $log.info('onclickOK Onclick');
        this.$state.go("app.traceableconfiguration.tcdetail");
    }

    onclickExceptions(){
        $log.info('onclickExceptions Onclick');
        this.exceptionTxt = '*** DEVICE HISTORY EXCEPTIONS WERE FOUND - CANNOT APPROVE ***';
    }

    onclickApproval(){
        $log.info('onclickApproval Onclick');
        this.exceptionTxt = '*** No Exceptions Found. Device Approved ***';
    }

    onclickClear(){
        $log.info('onclickClear Onclick');
        this.exceptionTxt = '';
    }
}

export default TcDeviceApprovalController;
