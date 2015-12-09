'use strict';
import $log from 'hlog';

class NonconformanceController {
    constructor($state
        // , dataService
        ) {
        //debugger;
        this.$state = $state;

        this.name = 'nonconformance';

        $log.info(this.name, $state.current);
        if($state.current.name === "app.nonconformance"){
            $state.go("app.nonconformance.nclist");
        }
    }
}

NonconformanceController.$inject = ['$state'
//    , 'DataService'
];
export default NonconformanceController;
