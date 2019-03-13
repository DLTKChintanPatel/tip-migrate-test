// LINT_TAG D122F10B0BA76E25EAEECE20586F0D50B54F6F2B7464208EBE838304842DB1F8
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
