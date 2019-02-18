// LINT_TAG F93DF22BF7BB8DA943F4DB154E906C606793429622DD73AA7857AF54BB9F754
'use strict';
import $log from 'hlog';

class caDiscrepancyService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveCaDiscrepancy(request) {
        return this.dataService.saveCaDiscrepancy(request).then(result => result.data);
    }

    getStandardText(request){
        return this.dataService.getStandardText(request).then(result => result.data);
    }

    getStandardTextList(request){
        return this.dataService.getStandardTextList(request).then(result => result.data);
    }

    getNextDateInRange(request){
        return this.dataService.getNextDateInRange(request).then(result => result.data);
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
        return new caDiscrepancyService(dataService);
    }
}

caDiscrepancyService.factory.$inject = ['dataService'];
export default caDiscrepancyService;
