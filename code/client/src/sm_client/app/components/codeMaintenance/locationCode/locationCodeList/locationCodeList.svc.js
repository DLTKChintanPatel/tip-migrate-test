// LINT_TAG 79F174B7C590FCD002862CB78BE7D3AD85D1101A308931633E30AC35BF3DC575
'use strict';

class locationCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeListService( dataService );
    }
}

locationCodeListService.factory.$inject = [ 'dataService' ];
export default locationCodeListService;
