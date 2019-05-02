// LINT_TAG C89D9E7B8637E21801ADF90B4AD9632400BB0EA2F688D81287C749AB55AEE0F7
'use strict';

class AllocationStatusListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'allocStatus',
                caption: lang.ALLOCATION_STATUS
            },
            {
                alignment: 'center',
                dataField: 'desc',
                caption: lang.DISCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'revisedAt',
                caption: lang.DATE_REVISED,
                dataType: 'dateTime',
            }
        ]
        return columns;
    }

    getAllocationStatusList(params) {
        return this.dataService.getAllocationStatusList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new AllocationStatusListService(dataService);
    }
}

AllocationStatusListService.factory.$inject = ['dataService'];
export default AllocationStatusListService;
