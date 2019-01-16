// LINT_TAG CB7AAEFE4E33DFA528196EE595833291496BCCD456167A35F10A23683C172907
'use strict';

class DmAssociatedCustomersService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAssoCustList(params) {
        return this.dataService.getAssoCustList(params).then(result => result.data);
    }

    updateSaveAssoCustRecord(params) {
        return this.dataService.updateSaveAssoCustRecord(params).then(result => result.data);
    }

    deleteAssoCustRecord(params) {
        return this.dataService.deleteAssoCustRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang.CUSTOMER,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'customerName',
                caption: lang.CUSTOMER_NAME,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'siteId',
                caption: lang.SITE_ID,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'institution',
                caption: lang.INSTITUTION,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'state',
                caption: lang.STATE,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'address1',
                caption: lang.ADDRESS_LINE_1,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'address2',
                caption: lang.ADDRESS_LINE_2,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'address3',
                caption: lang.ADDRESS_LINE_3,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'address4',
                caption: lang.ADDRESS_LINE_4,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                allowEditing: false,
                cssClass:     'readonly',
                // calculateCellValue: function (data) {
                //     return self.dateToFrmtDate(data.dateModified);
                // }
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                allowEditing: false,
                cssClass:     'readonly'
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new DmAssociatedCustomersService(dataService);
    }
}

DmAssociatedCustomersService.factory.$inject = ['dataService'];
export default DmAssociatedCustomersService;