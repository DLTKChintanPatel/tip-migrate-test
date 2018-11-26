// LINT_TAG A154F889E341543FCA56DC8CF90D89954A4370748AC884297A7F943524444BE4
'use strict';

class stockRoomFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new stockRoomFormViewService( dataService );
    }
}

stockRoomFormViewService.factory.$inject = [ 'dataService' ];
export default stockRoomFormViewService;
