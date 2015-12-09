'use strict';
import $log from 'hlog';

class NcListService {

    constructor($q, dataService) {
        this.$q = $q;
        this.dataservice = dataService;
        this.name = 'ncListService';

        this.activate();
    }
    getData() {
        return this.dataservice.getNonconformanceList()
            .then(function(data) {
                var message = data.message;
                var nonconformanceList = data.nonconformanceList;

                return nonconformanceList;
            });
    }
    activate() {
        $log.info("NcListService::activate");
    }
    static factory($q, dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcListService($q, dataService);
    }
}

NcListService.factory.$inject = ['$q','DataService'];
export default NcListService;
