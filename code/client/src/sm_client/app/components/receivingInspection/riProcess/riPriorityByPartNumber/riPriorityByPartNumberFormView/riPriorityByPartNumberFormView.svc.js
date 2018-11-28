// LINT_TAG DCE5A652FC54582B442154D2688B83BC775218F85994AA788ACF3DC1ADCA2905
'use strict';

class RiPriorityByPartNumberFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRiPriority(params) {
        this.dataService.saveOrUpdateRiPriority(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiPriorityByPartNumberFormViewService( dataService );
    }
}

RiPriorityByPartNumberFormViewService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPartNumberFormViewService;
