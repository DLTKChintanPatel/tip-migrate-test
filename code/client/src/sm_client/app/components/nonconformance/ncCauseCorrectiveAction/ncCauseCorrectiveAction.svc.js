// LINT_TAG 6F8A890054747EFC692F817F2F8291D9CB44726AA18529392D832526633D1311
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

    reassignNc(request){
        return this.dataService.reassignNc(request).then(result => result.data);
    }

    saveCaCoForNc(request){
        return this.dataService.saveCaCoForNc(request).then(result => result.data);
    }

    processToNextNcStatus(request){
        return this.dataService.processToNextNcStatus(request).then(result => result.data);
    }

    getNcRecord(request) {
        return this.dataService.getNcRecord(request).then(result => result.data);
    }

    getApprovalData(request){
        return this.dataService.getApprovalData(request).then(result => result.data);
    }

    getNextStatusAssignTo(request){
        return this.dataService.getNextStatusAssignTo(request).then(result => result.data);
    }

    checkModifyNclineC(request) {
        return this.dataService.checkModifyNclineC(request).then(result => result.data);
    }

    getLoginIdGridColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'approvalGroup',
                caption: lang.APPROVAL_GROUP
            }, 
            {            
                alignment: 'center',
                dataField: 'loginid',
                caption: lang.LOGIN_ID
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }, 
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_MODIFIED
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.WHO_MODIFIED
            }

        ];
        return columns;
    }

    static factory(dataService) {
        return new ncCauseCorrectiveActionService(dataService);
    }
}

ncCauseCorrectiveActionService.factory.$inject = ['dataService'];
export default ncCauseCorrectiveActionService;
