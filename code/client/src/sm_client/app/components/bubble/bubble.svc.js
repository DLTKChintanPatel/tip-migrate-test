// LINT_TAG 2BA12191D308CFE54DBF2F948FFC46BA2BFC238C34FD7AD10F7FDC9E27CBA0C
'use strict';

class BubbleService {
    constructor(dataService) {
        this.dataservice = dataService;
    }

    static factory(dataService) {
        return new BubbleService(dataService);
    }
}

BubbleService.factory.$inject = [ 'dataService' ];
export default BubbleService;
