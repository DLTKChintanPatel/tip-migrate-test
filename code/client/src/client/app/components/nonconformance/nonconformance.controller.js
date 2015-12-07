'use strict';
import $log from 'hlog';

class NonconformanceController {
    constructor($state, $log){
        this.$state = $state;;
        this.$log = $log;

        this.name = 'nonconformance';

        $log.debug(this.name, $state.current);
        if($state.current.name === "app.nonconformance"){
            $state.go("app.nonconformance.nclist");
        }
    }
}

export default NonconformanceController;
