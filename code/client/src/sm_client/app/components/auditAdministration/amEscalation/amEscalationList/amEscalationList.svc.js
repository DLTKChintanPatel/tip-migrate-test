// LINT_TAG 2CA56B3628AF70E3C4471A25A82FFAD9E3A62CFC2782DBC05A0AFC29814F4F39
'use strict';
import $log from 'hlog';

class AmEscalationListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAmEscalations(params) {
        return this.dataService.getAmEscalationList(params).then(result => result.data);
    }

    getAmEscGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'auditStatus',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'amsn',
                caption: lang.SEQUENCE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'auditType',
                caption: lang.AUDIT_TYPE
            },
            {
                alignment: 'center',
                dataField: 'nextEscDate',
                dataType: 'date',
                caption: lang.DATE_NEXT_ESCALATION_DUE
            },
            {
                alignment: 'center',
                dataField: 'lastEscLoginid',
                caption: lang.LAST_ESCALATION_ID
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new AmEscalationListService(dataService);
    }
}

AmEscalationListService.factory.$inject = ['dataService'];

export default AmEscalationListService;
