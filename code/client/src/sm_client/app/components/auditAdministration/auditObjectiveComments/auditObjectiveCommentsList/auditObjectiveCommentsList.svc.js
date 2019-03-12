// LINT_TAG CF7CFA56A22E8F15ADAFB417BCA3225E0730666AF0E6701795329F2D55F003FA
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
