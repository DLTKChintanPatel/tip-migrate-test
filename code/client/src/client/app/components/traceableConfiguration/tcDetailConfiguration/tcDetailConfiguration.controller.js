'use strict';
import $log from 'hlog';

class TcDetailConfigurationController {
    constructor($log, $state){
        this.name = 'tcDetailConfiguration';
        this.$log = $log;
        this.$state = $state;

        this.serialNumber = "GE12345";
        this.operation = "ASBLT";
        this.partNumber = "UWA12345-001";
        this.isIncludeNonconformances = true;
        this.excludeNonconformances = false;
        this.gridConfiguration = {};
        this.clickOk = ()=>{
            $log.debug("clickOk");
            $state.go("traceableconfiguration.tcdetail");
        }
    }
}


export default TcDetailConfigurationController;
