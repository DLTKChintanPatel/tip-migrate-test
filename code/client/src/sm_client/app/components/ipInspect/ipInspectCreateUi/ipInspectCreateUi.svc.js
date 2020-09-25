// LINT_TAG BD6ACAF30E2EC6E38E4366540BE39EABFDB3745FEE7C618429CBDD1AC84CD5BE
'use strict';
import $log from 'hlog';

class ipInspectCreateUiService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ipInspectCreateUiService( dataService );
    }
}

ipInspectCreateUiService.factory.$inject = [ 'dataService' ];
export default ipInspectCreateUiService;
