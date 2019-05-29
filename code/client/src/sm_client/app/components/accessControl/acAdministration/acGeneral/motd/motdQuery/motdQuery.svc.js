// LINT_TAG 559CCDCB51BC44A4F13BDCC63F98D5664C0B6B6FD1D59F77E859A0F6BFD17FC4
'use strict';
import $log from 'hlog';

class fracasListService {
    constructor(dataService) {
        $log.info("motdListService");
        this.dataService = dataService;
    }

    getFracasIdentifierList(params) {
        return this.dataService.getgFracasIdentifierList(params).then(result => result.data);
    }

    getFracasListColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'fracasIdentifier',
                "caption":   lang.MOTD_IDENTIFIER
            },
            {
                "alignment": "center",
                "dataField": 'description',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": "center",
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
    }

    static factory(dataService) {
        return new fracasListService(dataService);
    }
}

fracasListService.factory.$inject = [ 'dataService' ];

export default fracasListService;