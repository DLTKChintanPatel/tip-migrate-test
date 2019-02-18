// LINT_TAG 2C43E8B367584A5D3903A4F585F04B7C2AC3608966530D639657CB6627652430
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

    getStandardTextList(request){
        return this.dataService.getStandardTextList(request).then(result => result.data);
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
