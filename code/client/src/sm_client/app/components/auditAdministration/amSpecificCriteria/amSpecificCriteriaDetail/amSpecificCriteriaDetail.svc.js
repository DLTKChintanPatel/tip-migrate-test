// LINT_TAG FA822211DF33D6451122691BE3F8972FCC62D245B32E7474C432DDF8E44A4C96
'use strict';

class amSpecificCriteriaDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getDescriptionListsData(){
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
