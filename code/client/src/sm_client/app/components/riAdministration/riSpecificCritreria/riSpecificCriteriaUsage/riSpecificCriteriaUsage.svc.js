// LINT_TAG EC5B3BE2B1B42CD75665703AAC54576BF1E62F8AC0D9DF53BEDC216FFE1486C4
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
                caption: lang.DATE_RECEIVED
            }, 
            {
                alignment: 'center',
                dataField: 'dateInsp',
                caption: lang.DATE_INSPECTION_STARTED
            },
                        {
                alignment: 'center',
                dataField: 'dateCompleted',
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