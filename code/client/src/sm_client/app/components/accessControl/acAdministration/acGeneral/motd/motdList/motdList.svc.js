// LINT_TAG 8681FDB9E009E33191A2A162CDF94196E120F1A02C3037BEB45A6443AD32D041
'use strict';
import $log from 'hlog';

class motdListService {
    constructor(dataService) {
        $log.info("motdListService");
        this.dataService = dataService;
    }

    getMotdIdentifierList(params) {
        return this.dataService.getgMotdIdentifierList(params).then(result => result.data);
    }

    getMotdListColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'motdIdentifier',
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
        return new motdListService(dataService);
    }
}

motdListService.factory.$inject = [ 'dataService' ];

export default motdListService;