// LINT_TAG A3BEF21E161E09EF94B6FFE9346846763E526CA396D70340E3E89969032FE972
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