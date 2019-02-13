// LINT_TAG BFDFA3642DC7154051C68E7B64D3D5130562CD96CA4E8B26B078A1865B68B65B
'use strict';

class CloneDataService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CloneDataService( dataService );
    }
}

CloneDataService.factory.$inject = [ 'dataService' ];
export default CloneDataService;
