// LINT_TAG 13FB3D51F2A8585DCDAB3980174249195977BC42744660F4DAFB5B389E685A62
'use strict';
import $log from 'hlog';

class AuditObjectiveCommentsListService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getObjectiveComments ( request ) {
        return this.dataService.findMemoTextListAM( request ).then( result => result.data );
    }

    getAOCListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'shortDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            }, 
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType: 'date',
                caption: lang.DATE_REVISED
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new AuditObjectiveCommentsListService(dataService);
    }
}

AuditObjectiveCommentsListService.factory.$inject = ['dataService'];

export default AuditObjectiveCommentsListService;
