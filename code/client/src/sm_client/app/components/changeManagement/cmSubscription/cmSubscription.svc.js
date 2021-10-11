// LINT_TAG 27E4B4D480736782AA460C01D59AA29373518C33301DDEBE5D1273A15E0E9C47
'use strict';

class CmSubscriptionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCmSubscriptionGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'subscriptionIdent',
                "caption":   lang.SUBSCRIPTION_IDENTIFIER
            },
            {
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang.FIRST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang.LAST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptNum',
                "caption":      lang.DEPARTMENT_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptName',
                "caption":      lang.DEPARTMENT_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phone',
                "caption":      lang.PHONE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phoneExtension',
                "caption":      lang.PHONE_EXTENSION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'email',
                "caption":      lang.EMAIL,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'personnelTitle',
                "caption":      lang.TITLE_OCCUPATION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getSubscriptionIdentifierList(params) {
        return this.dataService.getSubscriptionIdentsForCodeMaintenance(params).then(result => result.data);
    }

    getCmSubscriptionList ( params ) {
        return this.dataService.getCmSubscriptionList( params ).then( result => result.data );
    }

    updateSaveCmSubscriptionRelation ( params ) {
        return this.dataService.updateSaveCmSubscriptionRelation( params ).then( result => result.data );
    }

    deleteCmSubscriptionRelation ( params ) {
        return this.dataService.deleteCmSubscriptionRelation( params ).then( result => result.data );
    }

    getLoginIdList(params) {
        return this.dataService.getLoginIdList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CmSubscriptionService( dataService );
    }
}

CmSubscriptionService.factory.$inject = [ 'dataService' ];
export default CmSubscriptionService;
