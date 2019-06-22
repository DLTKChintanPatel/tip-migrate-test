// LINT_TAG DDCDC929B734D3F3A074FAAC6B5858BE206177DD53671120F439B363A8CBCAC1
'use strict';

class caRiskAssessmentLevelListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {            
                alignment: 'center',
                dataField: 'riskAssessmentLevel',
                caption: lang.RISK_ASSESSMENT_LEVEL
            },
            {            
                alignment: 'center',
                dataField: 'riskAssessmentDescription',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'displayOrder',
                caption: lang.DISPLAY_ORDER
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
            
        ]
        return columns;
    }
    
    static factory ( dataService ) {
        return new caRiskAssessmentLevelListService( dataService );
    }
}

caRiskAssessmentLevelListService.factory.$inject = [ 'dataService' ];
export default caRiskAssessmentLevelListService;
