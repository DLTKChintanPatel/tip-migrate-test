// LINT_TAG 79491FA0BD0A6D35CCDFD92CF7962F5BD40EF651229A00D8B0ADCC4CFE81B1ED
'use strict';
import $log from 'hlog';

class AuditObjectiveCommentsListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getObjectiveComments ( request ) {
        return this.dataService.findMemoTextListAM( request ).then( result => result.data );
    }

    getAOCListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'shortDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'string',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new AuditObjectiveCommentsListService(dataService);
    }
}

AuditObjectiveCommentsListService.factory.$inject = [ 'dataService' ];

export default AuditObjectiveCommentsListService;
