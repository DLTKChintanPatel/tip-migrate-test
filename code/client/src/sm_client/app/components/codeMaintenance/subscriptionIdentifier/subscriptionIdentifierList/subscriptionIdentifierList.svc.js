// LINT_TAG C7CB02391C30350A55C519D99D9C0F2940F80A6701B53E1B0EC017546BCDB5D8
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
