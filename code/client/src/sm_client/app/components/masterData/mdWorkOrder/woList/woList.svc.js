'use strict';

class woListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    
    getListGridColumns(lang){
        let columns = [
           {
               alignment: 'center',
               dataField: 'workOrder',
               caption: lang.WORK_ORDER
           },
           {
               alignment: 'center',
               dataField: 'partNumber',
               caption: lang.PART_NUMBER
           },
           {
               alignment: 'center',
               dataField: 'partRevision',
               caption: lang.PART_REVISION
           },
       ];
       return columns;
   }


    

    static factory ( dataService ) {
        return new woListService( dataService );
    }
}

woListService.factory.$inject = [ 'dataService' ];
export default woListService;
