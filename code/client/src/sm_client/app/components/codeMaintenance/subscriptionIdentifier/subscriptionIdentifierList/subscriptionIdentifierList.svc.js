// LINT_TAG FF7285F7E0B72699D5BC3218C06DC537860E40E3642B36E336BB0AA51250BDF3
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
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption:   lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataType:  'date',
                caption:   lang.DATE_REVISED,
                dataField: 'dateRevised',
                format:    'MM/dd/yyyy HH:mm:ss',
            }

        ]
        return columns;
    }

    static factory(dataService) {
        return new SubscriptionIdentifierListService(dataService);
    }
}

SubscriptionIdentifierListService.factory.$inject = ['dataService'];
export default SubscriptionIdentifierListService;
