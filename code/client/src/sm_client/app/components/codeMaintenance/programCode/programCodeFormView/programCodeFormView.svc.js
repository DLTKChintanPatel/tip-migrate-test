// LINT_TAG E1FA1792BE4B3D77B9014791CCB1F3A933BAAB886F3BB8A426A47F1F57B6A86C
'use strict';

class programCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeFormViewService( dataService );
    }
}

programCodeFormViewService.factory.$inject = [ 'dataService' ];
export default programCodeFormViewService;
