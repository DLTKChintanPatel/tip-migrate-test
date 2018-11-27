// LINT_TAG F50613818C55A62BBDEDBA796A55594328BA2D608016D955FDA7115FFC93D438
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
