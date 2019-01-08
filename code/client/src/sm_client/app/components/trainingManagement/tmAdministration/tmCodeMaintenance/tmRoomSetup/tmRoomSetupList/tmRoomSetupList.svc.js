// LINT_TAG A4B9C543D870EBB7AF3AAB68E0957B4B1DAC9F0F30E9464550D397F2E96EC370
'use strict';

class tmRoomSetupListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmRoomSetupListService( dataService );
    }
}

tmRoomSetupListService.factory.$inject = [ 'dataService' ];
export default tmRoomSetupListService;