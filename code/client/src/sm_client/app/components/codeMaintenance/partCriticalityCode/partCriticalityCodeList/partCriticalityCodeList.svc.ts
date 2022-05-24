// LINT_TAG 7E72AB5E87C6D95EB4BBBB2832F2490F868C4B0A95C859B6230E3318F12A5188
'use strict';

class PartCriticalityCodeListService {
    dataService: any;
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang: any) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'partCriticalityCode',
                "caption":   lang.PART_CRITICALITY
            },
            {
                "alignment": 'center',
                "dataField": 'partCriticalityDesc',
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
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new PartCriticalityCodeListService(dataService);
    }
}

PartCriticalityCodeListService.factory.$inject = [ 'dataService' ];
export default PartCriticalityCodeListService;
