// LINT_TAG 4D763CC1F38BFE43E705A668F94AB02E4C75E8090BA62F872E034F541D48FE3
'use strict';

class StandardTextFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new StandardTextFormViewService( dataService );
    }
}

StandardTextFormViewService.factory.$inject = [ 'dataService' ];
export default StandardTextFormViewService;
