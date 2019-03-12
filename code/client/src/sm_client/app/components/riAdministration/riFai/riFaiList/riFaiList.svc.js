// LINT_TAG 4EA78100222BD4179387F73B418B3370FBEAC78A08B8C3C002F54DC62444084E
'use strict';
import $log from 'hlog';

class riFaiListService {
    constructor ( dataService ) {
        $log.info( "riFaiListService" );
        this.dataService = dataService;
    }

    getFaiListColumns ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": "center",
                "dataField": 'vnumber',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": "center",
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": "center",
                "dataField": 'manufacturer',
                "caption":   lang.MANUFACTURER
            },
            {
                "alignment": "center",
                "dataField": 'firstDate',
                "caption":   lang.DATE_FAI,
                "dataType":  "date"
            },
            {
                "alignment": "center",
                "dataField": 'forceFiOnNextR',
                "caption":   lang.REACTIVATE_FAI
            },
            {
                "alignment": "center",
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": "center",
                "dataField": 'reviewedBy',
                "caption":   lang.REVISED_BY,
            },
            {
                "alignment": "center",
                "dataField": 'reviewDate',
                "caption":   lang.DATE_REVISED,
                "dataType":  "date"
            },
            {
                "alignment": "center",
                "dataField": 'partType',
                "caption":   lang.PART_TYPE
            },
            {
                "alignment": "center",
                "dataField": 'faiType',
                "caption":   lang.FAI_TYPE
            },
            {
                "alignment": "center",
                "dataField": 'reason',
                "caption":   lang.PARTIAL_REASON
            },
            {
                "alignment": "center",
                "dataField": 'reviewedBy',
                "caption":   lang.REVIEWED_BY
            },
            {
                "alignment": "center",
                "dataField": 'reviewDate',
                "caption":   lang.DATE_REVIEW,
                "dataType":  "date"
            },
            {
                "alignment": "center",
                "dataField": 'faiOrgCode',
                "caption":   lang.SUPPLIER_CODE
            },
            {
                "alignment": "center",
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'ipsn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'faiComplete',
                "caption":   lang.FIRST_ARTICLE_INSPECTION_COMPLETE
            },
            {
                "alignment": "center",
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": "center",
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  "date"
            },
            {
                "alignment": "center",
                "dataField": 'completedBy',
                "caption":   lang.COMPLETED_BY,
            },
            {
                "alignment": "center",
                "dataField": 'dateCompleted',
                "caption":   lang.DATE_COMPLETED,
                "dataType": "date"
            },
            {
                "alignment": "center",
                "dataField": 'hardCopy',
                "caption":   lang.HARD_COPY_PRINTOUT_ON_FILE,
            }
        ];
    }

    static factory ( dataService ) {
        return new riFaiListService( dataService );
    }
}

riFaiListService.factory.$inject = [ 'dataService' ];
export default riFaiListService;
