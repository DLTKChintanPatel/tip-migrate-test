// LINT_TAG B1FEFD9EC35FF6238A0E96F950AEC7297C3AC9728CE242B613E1FB7BCC01472F
'use strict';

class AllocationStatusListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'allocStatus',
                "caption":   lang.ALLOCATION_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'revisedAt',
                "caption":   lang.DATE_REVISED,
                "dataType":  'dateTime',
            }
        ];
        return columns;
    }

    getAllocationStatusList(params) {
        return this.dataService.getAllocationStatusList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new AllocationStatusListService(dataService);
    }
}

AllocationStatusListService.factory.$inject = [ 'dataService' ];
export default AllocationStatusListService;
