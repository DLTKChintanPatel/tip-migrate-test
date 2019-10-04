// LINT_TAG 43BD9F43C3BF742B3653184C80480D9F00240C29470EC046B474E79783800CA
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
