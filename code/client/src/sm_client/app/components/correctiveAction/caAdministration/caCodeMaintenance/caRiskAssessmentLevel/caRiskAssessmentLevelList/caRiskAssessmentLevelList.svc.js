// LINT_TAG 780DFB6E9D3D0352B9635B1A31A9905C3A6BD9B9232FF75677BDF137A5A9CE73
'use strict';

class caRiskAssessmentLevelListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'riskAssessmentLevel',
                "caption":   lang.RISK_ASSESSMENT_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'riskAssessmentDescription',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang.DISPLAY_ORDER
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

    static factory ( dataService ) {
        return new caRiskAssessmentLevelListService( dataService );
    }
}

caRiskAssessmentLevelListService.factory.$inject = [ 'dataService' ];
export default caRiskAssessmentLevelListService;
