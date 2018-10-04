// LINT_TAG 76EE03EE9DC8E47134F8E85CFAB92358551F9B1107E10A5730D1AB89CDBEA2D7
'use strict';

class taskCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new taskCodeFormViewService( dataService );
    }
}

taskCodeFormViewService.factory.$inject = [ 'dataService' ];
export default taskCodeFormViewService;