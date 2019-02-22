// LINT_TAG EF72513701075143E6CC08BB6ECAD67C54131011CE0C7E0BF3C36B8C7B641BC3
'use strict';

class massDocReassignmentListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateMassRecReassignment(request){
        return this.dataService.updateMassRecReassignment(request).then(result => result.data);
    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'module',
                caption: lang.MODULE
            },
            {
                alignment: 'center',
                dataField: 'sequence',
                caption: lang.SEQUENCE
            },
            {            
                alignment: 'center',
                dataField: 'assigned',
                caption: lang.ASSIGNED_TO
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {            
                alignment: 'center',
                dataField: 'author',
                caption: lang.AUTHOR
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new massDocReassignmentListService( dataService );
    }
}

massDocReassignmentListService.factory.$inject = [ 'dataService' ];
export default massDocReassignmentListService;
