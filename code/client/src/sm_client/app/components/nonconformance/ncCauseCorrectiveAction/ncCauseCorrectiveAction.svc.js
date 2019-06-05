// LINT_TAG F2D0681AD7868C5C030BCFBD04B3CC346B01167BEE64BF71BB0F649996075D2D
'use strict';
import $log from 'hlog';

class ncCauseCorrectiveActionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    // saveNcCaCoDiscrepancy(request) {
    //     return this.dataService.saveCauseCorrectiveAction(request).then(result => result.data);
    // }

    reassignNc(request) {
        return this.dataService.reassignNc(request).then(result => result.data);
    }

    saveCaCoForNc(request) {
        return this.dataService.saveCaCoForNc(request).then(result => result.data);
    }

    processToNextNcStatus(request) {
        return this.dataService.processToNextNcStatus(request).then(result => result.data);
    }

    getNcRecord(request) {
        return this.dataService.getNcRecord(request).then(result => result.data);
    }

    getApprovalData(request) {
        return this.dataService.getApprovalData(request).then(result => result.data);
    }

    getNextStatusAssignTo(request) {
        return this.dataService.getNextStatusAssignTo(request).then(result => result.data);
    }

    checkModifyNclineC(request) {
        return this.dataService.checkModifyNclineC(request).then(result => result.data);
    }

    getLoginIdGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.WHO_MODIFIED
            }

        ];
        return columns;
    }

    getSavedCustomElementDataForNc ( request ) {
        return this.dataService.getSavedCustomElementDataForNc( request ).then( result => result.data );
    }

    saveCustomElementDataForNc ( request ) {
        return this.dataService.saveCustomElementDataForNc( request ).then( result => result.data );
    }

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }

    static factory(dataService) {
        return new ncCauseCorrectiveActionService(dataService);
    }
}

ncCauseCorrectiveActionService.factory.$inject = [ 'dataService' ];
export default ncCauseCorrectiveActionService;
