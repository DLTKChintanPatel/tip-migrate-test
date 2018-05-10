'use strict';
import $log from 'hlog';

class ipInspectIdentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIPInspectDTO(params) {
        return this.dataService.getIpInspectionDetails(params).then( data =>  data.data);
    }

    saveIPInspectDTO(params) {
        return this.dataService.updateIpRecord(params).then( data => data.data);
    }

    static factory(dataService) {
        return new ipInspectIdentService(dataService);
    }
}

ipInspectIdentService.factory.$inject = ['dataService'];
export default ipInspectIdentService;
