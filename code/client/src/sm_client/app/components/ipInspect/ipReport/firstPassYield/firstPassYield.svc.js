// LINT_TAG 53494A2BEC82EE657978515D534A60D4F0CC518759419A57525EAAEB0D900858
'use strict';

class FirstPassYieldService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FirstPassYieldService(dataService);
    }
}

FirstPassYieldService.factory.$inject = [ 'dataService' ];
export default FirstPassYieldService;