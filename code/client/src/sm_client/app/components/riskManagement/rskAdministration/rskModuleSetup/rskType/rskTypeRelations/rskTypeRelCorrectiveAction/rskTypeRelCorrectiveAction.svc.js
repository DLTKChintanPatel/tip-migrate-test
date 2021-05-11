// LINT_TAG DB939A35714150323D89BF458B1745463AB2BEC9DD9DADAC61681FD0EC40D404
'use strict';

class RskTypeRelCorrectiveActionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypeCorrectCdRelList(params) {
        return this.dataService.getRskTypeCorrectCdRelList(params).then(result => result.data);
    }

    updateSaveRskTypeCorrectCdRelRecord(params) {
        return this.dataService.updateSaveRskTypeCorrectCdRelRecord(params).then(result => result.data);
    }

    deleteRskTypeCorrectCdRelRecord(params) {
        return this.dataService.deleteRskTypeCorrectCdRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'correctCode',
                caption: lang.CORRECTIVE_ACTION_CODE
            },
            {
                alignment: 'center',
                dataField: 'correctLongDesc',
                caption: lang.DESCRIPTION,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new RskTypeRelCorrectiveActionService(dataService);
    }
}

RskTypeRelCorrectiveActionService.factory.$inject = ['dataService'];
export default RskTypeRelCorrectiveActionService;