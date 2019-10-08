// LINT_TAG 4FB5B7AA75409D496D7ACD4B92DD3FA8A3226EC9D6205254436C040A419270CD
'use strict';
import $log from 'hlog';

class chCauseCorrectiveActionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    // saveChCaCoDiscrepancy(request) {
    //     return this.dataService.saveCauseCorrectiveAction(request).then(result => result.data);
    // }

    reassignCh(request) {
        return this.dataService.reassignCh(request).then(result => result.data);
    }

    saveCaCoForCh(request) {
        return this.dataService.saveCaCoForCh(request).then(result => result.data);
    }

    processToNextChStatus(request) {
        return this.dataService.processToNextChStatus(request).then(result => result.data);
    }

    getChRecord(request) {
        return this.dataService.getChRecord(request).then(result => result.data);
    }

    getApprovalData(request) {
        return this.dataService.getApprovalData(request).then(result => result.data);
    }

    getNextStatusAssignTo(request) {
        return this.dataService.getNextStatusAssignToCh(request).then(result => result.data);
    }

    checkModifyChlineC(request) {
        return this.dataService.checkModifyChlineC(request).then(result => result.data);
    }

    getLoginIdGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "dataType":  'string',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "dataType":  'string',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'string',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType":  'string',
                "caption":   lang.WHO_MODIFIED
            }

        ];
        return columns;
    }

    getSavedCustomElementDataForCh ( request ) {
        return this.dataService.getSavedCustomElementDataForCh( request ).then( result => result.data );
    }

    saveCustomElementDataForCh ( request ) {
        return this.dataService.saveCustomElementDataForCh( request ).then( result => result.data );
    }

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }

    static factory(dataService) {
        return new chCauseCorrectiveActionService(dataService);
    }
}

chCauseCorrectiveActionService.factory.$inject = [ 'dataService' ];
export default chCauseCorrectiveActionService;
