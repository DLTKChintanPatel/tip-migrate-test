// LINT_TAG D10EFC6B17689BF2B1A0AD91B06B0E973DB5B6AAA2367DB559E3044744E37B33
'use strict';

class SubscriptionIdentifierListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'subscriptionIdent',
                caption: lang.SUBSCRIPTION_IDENTIFIER
            },
            {
                alignment: 'center',
                dataField: 'subscriptionDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'tipDefault',
                caption: lang.TIP_DEFAULT
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },

        ]
        return columns;
    }

    static factory(dataService) {
        return new SubscriptionIdentifierListService(dataService);
    }
}

SubscriptionIdentifierListService.factory.$inject = ['dataService'];
export default SubscriptionIdentifierListService;
