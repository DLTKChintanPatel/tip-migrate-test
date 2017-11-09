'use strict';
import $log from 'hlog';

class ncCreateFormService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    
    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getNcRecord(request) {
        return this.dataService.getNcRecord(request).then(result => result.data);
    }

    createNcFromCreateNcForm(request){
        return this.dataService.createNcFromCreateNcForm(request).then(result => result.data);
    }

    static factory(dataService) {
        return new ncCreateFormService(dataService);
    }
}

ncCreateFormService.factory.$inject = ['dataService'];
export default ncCreateFormService;
