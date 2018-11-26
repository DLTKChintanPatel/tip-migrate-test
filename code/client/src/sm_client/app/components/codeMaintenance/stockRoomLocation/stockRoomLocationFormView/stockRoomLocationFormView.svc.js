// LINT_TAG ED119658ABD04961A76349492F5D0FA239EA513F1EC88DF006B91FF0253B32E7
'use strict';

class stockRoomLocationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new stockRoomLocationFormViewService( dataService );
    }
}

stockRoomLocationFormViewService.factory.$inject = [ 'dataService' ];
export default stockRoomLocationFormViewService;
