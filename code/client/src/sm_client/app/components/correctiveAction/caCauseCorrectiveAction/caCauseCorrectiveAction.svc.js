'use strict';
import $log from 'hlog';

class caCauseCorrectiveActionService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    
    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveCaDiscrepancy(request) {
        return this.dataService.saveCauseCorrectiveAction(request).then(result => result.data);
    }

    getStandardText(request){
        return this.dataService.getStandardText(request).then(result => result.data);
    }

    getStandardTextGridColumns(lang) {
        let columns = [
            {            
                alignment: 'center',
                dataField: 'messagenum',
                caption: lang.STANDARD_TEXT_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new caCauseCorrectiveActionService(dataService);
    }
}

caCauseCorrectiveActionService.factory.$inject = ['dataService'];
export default caCauseCorrectiveActionService;
