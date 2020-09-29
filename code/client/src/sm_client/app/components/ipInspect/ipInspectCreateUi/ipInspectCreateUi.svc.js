// LINT_TAG 4C77E8C6A1391A3D2D7E164CBEF62044D132A6308C665CFEEE08B38084B91431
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
