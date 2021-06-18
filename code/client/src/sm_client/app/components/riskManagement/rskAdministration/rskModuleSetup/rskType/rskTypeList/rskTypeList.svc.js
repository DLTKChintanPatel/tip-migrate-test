// LINT_TAG 10346CD9DD3E4B9AC4C4095A5C586D26E05441E95D0B8DE5540699C5F2376524
'use strict';

class RskTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypeCurrentList(params) {
        return this.dataService.getRskTypeCurrentList(params).then(result => result.data);
    }

    getRskTypeListCurrentGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'type',
            "caption":   lang.RSK_TYPE
        },
        {
            "alignment": 'center',
            "dataField": 'typeDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'typeOrder',
            "caption":   lang.DISPLAY_ORDER
        },
        {
            "alignment": 'center',
            "dataField": 'typeRev',
            "caption":   lang.REVISION
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'revDateText',
            "dataType":  'string',
            "caption":   lang.DATE_REVISED
        },
        {
            "alignment": 'center',
            "dataField": 'wcaAssignmnt',
            "caption":   lang.WCA_ASSIGNMENT
        },
        {
            "alignment": 'center',
            "dataField": 'flwAssignmnt',
            "caption":   lang.FOLLOW_UP_ASSIGNMENT
        },
        {
            "alignment": 'center',
            "dataField": 'waitClsAssignmnt',
            "caption":   lang.WAITING_CLOSURE_ASSIGNMENT
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        }
        ];
        return columns;
    }

    getAdditionalGridColumnsForHistory(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'rskTypeExt.discrepancyDesc',
                "caption":   lang.DISCREPANCY_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'rskTypeExt.followUpDesc',
                "caption":   lang.FOLLOW_UP_COMMENTS_HYPHENATED
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new RskTypeListService(dataService);
    }
}

RskTypeListService.factory.$inject = [ 'dataService' ];
export default RskTypeListService;