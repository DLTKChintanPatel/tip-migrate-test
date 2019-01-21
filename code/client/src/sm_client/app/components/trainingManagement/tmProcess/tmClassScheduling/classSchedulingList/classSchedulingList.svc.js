// LINT_TAG EAC422B1F5363A682AF2335BD57FFC6064FA11F515F8A191DB0A86F6CA111CDB
'use strict';

class classSchedulingListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new classSchedulingListService( dataService );
    }
}

classSchedulingListService.factory.$inject = [ 'dataService' ];
export default classSchedulingListService;
