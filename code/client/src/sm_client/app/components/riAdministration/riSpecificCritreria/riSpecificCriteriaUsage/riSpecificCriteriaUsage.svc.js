// LINT_TAG 271912D41577894F0503D2CE567786B018DC709592A0B50CC921A5FA5CDEFEE4
'use strict';

class riSpecificCriteriaUsageService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiCriteriaUsageList(request){
        return this.dataService.getRiCriteriaUsageList(request).then(result => result.data);
    }

    getCritUsageListGridColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'critCode',
                caption: lang.SPECIFIC_CRITERIA_CODE
            },
            {            
                alignment: 'center',
                dataField: 'revision',
                caption: lang.CRITERIA_REVISION
            },  
            {
                alignment: 'center',
                dataField: 'risn',
                caption: lang.RISN
            }, 
            {
                alignment: 'center',
                dataField: 'receiverNum',
                caption: lang.RECEIVER_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: 'inspStatus',
                caption: lang.INSPECTION_STATUS
            }, 
            {
                alignment: 'center',
                dataField: 'dateRec',
                dataType : 'date',
                caption: lang.DATE_RECEIVED
            }, 
            {
                alignment: 'center',
                dataField: 'dateInsp',
                dataType : 'date',
                caption: lang.DATE_INSPECTION_STARTED
            },
                        {
                alignment: 'center',
                dataField: 'dateCompleted',
                dataType : 'date',
                caption: lang.DATE_INSPECTION_COMPLETED
            },
            {
                alignment: 'center',
                dataField: 'whoResp',
                caption: lang.INSPECTED_BY
            }, 
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            }, 
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }, 
        ];

        return columns
    }

    static factory ( dataService ) {
        return new riSpecificCriteriaUsageService( dataService );
    }
}

riSpecificCriteriaUsageService.factory.$inject = [ 'dataService' ];
export default riSpecificCriteriaUsageService;