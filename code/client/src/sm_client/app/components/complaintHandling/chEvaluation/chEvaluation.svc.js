// LINT_TAG 6F15BD076E6B4DDC777E04FC6315C0249605EF41A83EF380494CC451ABC5A8CA
'use strict';
import $log from 'hlog';

class chEvaluationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    verifyCorrectiveAction(request) {
        return this.dataService.verifyCorrectiveAction(request).then(result => result.data);
    }

    insertCaLinkedDocument(request) {
        return this.dataService.insertCaLinkedDocument(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getChLetterList(request) {
        return this.dataService.getChLetterList(request).then(result => result.data);
    }

    getNextStatusAssignTo(request){
        return this.dataService.getNextStatusAssignToCh(request).then(result => result.data);
    }

    getApprovalData(request){
        return this.dataService.getApprovalData(request).then(result => result.data);
    }

    // loadComplaintCodeBasedOnChTypeForCh(request){
    //     return this.dataService.loadComplaintCodeBasedOnChTypeForCh(request).then(result => result.data);
    // }

    // loadProductGroupBasedOnChTypeForCh(request){
    //     return this.dataService.loadProductGroupBasedOnChTypeForCh(request).then(result => result.data);
    // }

    // loadProductSubGroupBasedOnChTypeForCh(request){
    //     return this.dataService.loadProductSubGroupBasedOnChTypeForCh(request).then(result => result.data);
    // }

    reassignCh(request){
        return this.dataService.reassignCh(request).then(result => result.data);
    }

    getChSerialMaster(request){
        return this.dataService.getChSerialMaster(request).then(result => result.data);
    }

    getAllocatedBasedOnLetterForProduct(request){
        return this.dataService.getAllocatedBasedOnLetterForProduct(request).then(result => result.data);
    }

    getAllocatedBasedOnLetterForEvaluation(request){
        return this.dataService.getAllocatedBasedOnLetterForEvaluation(request).then(result => result.data);
    }

    saveChSerialProductPerLetterPerTracebility(request){
        return this.dataService.saveChSerialProductPerLetterPerTracebility(request).then(result => result.data);
    }

    deleteChSerialProduct(request){
        return this.dataService.deleteChSerialProduct(request).then(result => result.data);
    }

    saveChEvaluation(request) {
        return this.dataService.saveChEvaluation(request).then(result => result.data);
    }

    getDefectCodesBasedOnProcCodeForCh(request){
         return this.dataService.getDefectCodesBasedOnProcCodeForCh(request).then(result => result.data);
    }


    validatePartNum(request){
        return this.dataService.validatePartNum(request).then(result => result.data);
    }

    validateSerialAllotment(request){
        return this.dataService.validateSerialAllotment(request).then(result => result.data);
    }

    processToNextChStatus(request){
        return this.dataService.processToNextChStatus(request).then(result => result.data);
    }

    getChRecord(request) {
        return this.dataService.getChRecord(request).then(result => result.data);
    }

    checkModifyChline(request) {
        return this.dataService.checkModifyChline(request).then(result => result.data);
    }

    getItemMasterList ( params ) {
        return this.dataService.getItemMasterList( params ).then( result => result.data );
    }

    getWorkOrder ( params ) {
        return this.dataService.getWorkOrder( params ).then( result => result.data );
    }

    getSerialAssignGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'sn',
                caption: lang.SERIAL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'ncsn',
                caption: lang.NCSN
            },
            {
                alignment: 'center',
                dataField: 'ncStatus',
                caption: lang.NC_STATUS
            }
        ];
        return columns;
    }

    getTraceGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'sn',
                caption: lang.SERIAL_NUMBER,
                width: 110
            }
        ];
        return columns;
    }

    getLetterListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'chLetter',
                caption: lang.LETTER,
            },
            {
                alignment: 'center',
                dataField: 'quantity',
                caption: lang.QUANTITY,
            },
            {
                alignment: 'center',
                dataField: 'complaintCode',
                caption: lang.COMPLAINT_CODE,
            },
            {
                alignment: 'center',
                dataField: 'complaintCodeDescription',
                caption: lang.DESCRIPTION
            }
        ];
        return columns;
    }

    getAssignGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'sn',
                caption: lang.SERIAL_NUMBER,
                width: 110
            }
        ];
        return columns;
    }

     getStandardDispoGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'factoryCode',
                caption: lang.STANDARD_TEXT_CODE
            },
            {
                alignment: 'center',
                dataField: 'shortDesc',
                caption: lang.STANDARD_TEXT_CODE
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'standardDispMtsn',
                visible: false
            },
            {
                alignment: 'center',
                dataField: 'attachmentGrp',
                visible: false
            },
            {
                alignment: 'center',
                dataField: 'standardDispMtsn',
                visible: false
            }

        ];
        return columns;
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
    // getStandardText(request){
    //     return this.dataService.getStandardText(request).then(result => result.data);
    // }

    // getStandardTextGridColumns(lang) {
    //     let columns = [
    //         {
    //             alignment: 'center',
    //             dataField: 'messagenum',
    //             caption: lang.STANDARD_TEXT_CODE
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'businessUnit',
    //             caption: lang.BUSINESS_UNIT
    //         }
    //     ];
    //     return columns;
    // }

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
        return new chEvaluationService(dataService);
    }
}

chEvaluationService.factory.$inject = ['dataService'];
export default chEvaluationService;
