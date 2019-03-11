// LINT_TAG C63AE929140F175E69E4F235CF8412D186AC9CCB72EC9467A435AC4DDA7EA93B
'use strict';
import $log from 'hlog';

class AuditObjectiveCommentsListService
{
    constructor (dataService) {
        this.dataService = dataService;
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
