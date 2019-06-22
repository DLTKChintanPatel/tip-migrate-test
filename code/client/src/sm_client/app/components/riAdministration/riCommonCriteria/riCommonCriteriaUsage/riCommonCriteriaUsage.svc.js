// LINT_TAG D393205EC1EB651868D4D7E2D119CB677E6EE8446F24059C737A62AE0134E54A
'use strict';

class riCommonCriteriaUsageService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiCommonCriteriaUsageList(request){
        return this.dataService.getRiCommonCriteriaUsageList(request).then(result => result.data);
    }

    getCommodityCritUsageListGridColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'critCode',
                caption: lang.CRITERIA_CODE
            },
            {            
                alignment: 'center',
                dataField: 'appliesToCertified',
                caption: lang.CERTIFIED
            },
            {
                alignment: 'center',
                dataField: 'critBusinessUnit',
                caption: lang.BUSINESS_UNIT
            }, 
            {    
                alignment: 'center',
                dataField: 'commodityCode',
                caption: lang.COMMODITY_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'description',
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
                caption: lang.ORIGINATING_BUSINESS_UNIT
            }, 
            {
                alignment: 'center',
                dataField: 'warehouse',
                caption: lang.WAREHOUSE
            }
        ];

        return columns
    }

    getPartGroupCritUsageListGridColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'critCode',
                caption: lang.CRITERIA_CODE
            },
            {            
                alignment: 'center',
                dataField: 'appliesToCertified',
                caption: lang.CERTIFIED
            },
            {
                alignment: 'center',
                dataField: 'critBusinessUnit',
                caption: lang.BUSINESS_UNIT
            }, 
            {    
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang.PART_GROUP
            }, 
            {
                alignment: 'center',
                dataField: 'description',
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
                caption: lang.ORIGINATING_BUSINESS_UNIT
            }, 
            {
                alignment: 'center',
                dataField: 'warehouse',
                caption: lang.WAREHOUSE
            }
        ];

        return columns
    }

    getClauseCodeCritUsageListGridColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'critCode',
                caption: lang.CRITERIA_CODE
            },
            {            
                alignment: 'center',
                dataField: 'appliesToCertified',
                caption: lang.CERTIFIED
            },
            {
                alignment: 'center',
                dataField: 'critBusinessUnit',
                caption: lang.BUSINESS_UNIT
            }, 
            {    
                alignment: 'center',
                dataField: 'clauseId',
                caption: lang.CLAUSE_ID
            }, 
            {
                alignment: 'center',
                dataField: 'description',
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
                caption: lang.ORIGINATING_BUSINESS_UNIT
            }, 
            {
                alignment: 'center',
                dataField: 'warehouse',
                caption: lang.WAREHOUSE
            }
        ];

        return columns
    }

    static factory ( dataService ) {
        return new riCommonCriteriaUsageService( dataService );
    }
}

riCommonCriteriaUsageService.factory.$inject = [ 'dataService' ];
export default riCommonCriteriaUsageService;
