// LINT_TAG 320B26E145290B62B0C1F10D52E151AA2D26794091F27DF23B3C185B8B5733B1
'use strict';

class amCommonCriteriaDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getAmCriteriaDropDownInfo(){
        return this.dataService.getAmCriteriaDropDownInfo().then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getAmCommonCriteriaHistory(request) {
        return this.dataService.getAmCommonCriteriaHistory(request).then(result => result.data);
    }

    getListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.COMMON_CRITERIA_CODE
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
        return new amCommonCriteriaDetailService( dataService );
    }
}

amCommonCriteriaDetailService.factory.$inject = [ 'dataService' ];
export default amCommonCriteriaDetailService;
