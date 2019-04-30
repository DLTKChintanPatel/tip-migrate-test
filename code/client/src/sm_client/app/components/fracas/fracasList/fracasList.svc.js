// LINT_TAG B7DFF7C2E8915FDEB2DB57958B0B0666D06FB2DCEFB65CEA9E85F6966E2DDD8F
'use strict';
import $log from 'hlog';

class fracasListService {
    constructor(dataService) {
        $log.info("fracasListService");
        this.dataService = dataService;
    }

    getFracasIdentifierList(params) {
        return dataService.getgFracasIdentifierList(params).then(result => result.data);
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

fracasListService.factory.$inject = ['dataService'];

export default fracasListService;