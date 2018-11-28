// LINT_TAG 3836867B56053E3EA9BDB06D48DD5875A8F2A65F1E52FA6214CED3E7DCC3F538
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
