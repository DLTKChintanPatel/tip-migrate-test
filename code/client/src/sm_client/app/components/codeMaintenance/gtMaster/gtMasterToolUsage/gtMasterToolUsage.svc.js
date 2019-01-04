// LINT_TAG 7F086424A743B53FF4D783A8CB05AFA12D7F665EB4E6C66FA50C49D34097484B
'use strict';
class gtMasterToolUsageService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    static factory ( dataService ) {
        return new gtMasterToolUsageService( dataService );
    }
}
gtMasterToolUsageService.factory.$inject = [ 'dataService' ];
export default gtMasterToolUsageService;