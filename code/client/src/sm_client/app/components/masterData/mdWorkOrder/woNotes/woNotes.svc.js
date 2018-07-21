'use strict';

class woNotesService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    getWorkOrderNotes(request){
        return this.dataService.getWorkOrderNotes(request).then(result => result.data);
    }

    updateWorkOrderNotes(request){
        return this.dataService.updateWorkOrderNotes(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new woNotesService( dataService );
    }
}

woNotesService.factory.$inject = [ 'dataService' ];
export default woNotesService;
