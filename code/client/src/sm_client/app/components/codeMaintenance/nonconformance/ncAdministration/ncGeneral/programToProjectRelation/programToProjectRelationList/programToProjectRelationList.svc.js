// LINT_TAG C07F83F4B56430516A2FA0E3C7E5F8725476A3DF7DE78DCE0D50BB56E6B29DFA
'use strict';
import $log from 'hlog';

class programToProjectRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new programToProjectRelationListService(dataService);
    }
}

programToProjectRelationListService.factory.$inject = ['dataService'];
export default programToProjectRelationListService;