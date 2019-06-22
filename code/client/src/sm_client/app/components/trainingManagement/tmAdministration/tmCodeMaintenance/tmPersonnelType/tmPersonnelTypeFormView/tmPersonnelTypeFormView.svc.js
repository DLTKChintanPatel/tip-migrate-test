// LINT_TAG A7A0D505E573286AADED460D65E6F1E5F2005C452A3DE8A00220B36F98A39681
'use strict';

class tmPersonnelTypeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmPersonnelTypeFormViewService( dataService );
    }
}

tmPersonnelTypeFormViewService.factory.$inject = [ 'dataService' ];
export default tmPersonnelTypeFormViewService;
