// LINT_TAG FD56E20662D1EB2F61500C95684AA27EA632EB88ABFC4E3578C045ED323F015B
'use strict';
import $log from 'hlog';

class motdListService {
    constructor(dataService) {
        $log.info("motdListService");
        this.dataService = dataService;
    }

    // getMotdList(params) {
    //     return this.dataService.getMotdList(params).then(result => result.data);
    // }

    getMotdListColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'motdTitle',
                "caption":   lang.MOTD_TITLE
            },
            {
                "alignment": "center",
                "dataField": 'ExpireDate',
                "caption":   lang.MOTD_DATE_EXPIRE
            },
            {
                "alignment": "center",
                "dataField": 'readEveryLogin',
                "caption":   lang.MOTD_READ_EVERY_LOGIN
            },
            {
                "alignment": "center",
                "dataField": 'appliesToAc',
                "caption":   lang.APPLIES_TO_AC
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