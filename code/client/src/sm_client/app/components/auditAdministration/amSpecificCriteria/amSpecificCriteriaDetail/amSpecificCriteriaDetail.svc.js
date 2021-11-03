// LINT_TAG BD0BDF6C8F0EB41F6BD7596647B1E71E0A735105EB364B4B96C4EDAD3A5811C6
'use strict';

class amSpecificCriteriaDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getAmCriteriaDropDownInfo() {
        return this.dataService.getAmCriteriaDropDownInfo().then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getAmSpecificCriteriaHistory(request) {
        return this.dataService.getAmSpecificCriteriaHistory(request).then(result => result.data);
    }

    getListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.SPECIFIC_CRITERIA_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'passFailRequired',
                "caption":   lang.PASS_OR_FAIL_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'minScore',
                "caption":   lang.MINIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'maxScore',
                "caption":   lang.MAXIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'weight',
                "caption":   lang.WEIGHT
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new amSpecificCriteriaDetailService( dataService );
    }
}

amSpecificCriteriaDetailService.factory.$inject = [ 'dataService' ];
export default amSpecificCriteriaDetailService;
