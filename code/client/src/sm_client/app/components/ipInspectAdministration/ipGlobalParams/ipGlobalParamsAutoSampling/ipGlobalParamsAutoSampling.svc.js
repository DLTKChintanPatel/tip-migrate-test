// LINT_TAG 3F82ECE3928363456DF783F6636E91B754B6FFF67B9F3EB79968682980290EE1
'use strict';

class ipGlobalParamsAutoSamplingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ipGlobalParamsAutoSamplingService( dataService );
    }
}

ipGlobalParamsAutoSamplingService.factory.$inject = [ 'dataService' ];
export default ipGlobalParamsAutoSamplingService;
