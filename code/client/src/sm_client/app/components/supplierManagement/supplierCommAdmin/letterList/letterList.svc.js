'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class LetterListService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new LetterListService(dataService);
    }
}

LetterListService.factory.$inject = ['dataService', 'supplierCommAdmin'];
export default LetterListService;
