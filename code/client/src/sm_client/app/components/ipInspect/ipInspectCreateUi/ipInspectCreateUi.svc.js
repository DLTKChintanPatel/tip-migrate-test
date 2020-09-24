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
