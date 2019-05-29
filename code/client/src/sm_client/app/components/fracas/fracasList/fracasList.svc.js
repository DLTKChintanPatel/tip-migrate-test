// LINT_TAG 522F9BE281FA70517A7AFB3CD70F994A44B5744445881A9D13E618E807E420D9
'use strict';
import $log from 'hlog';

class fracasListService {
    constructor(dataService) {
        $log.info("fracasListService");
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
                "caption":   lang.FRACAS_IDENTIFIER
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