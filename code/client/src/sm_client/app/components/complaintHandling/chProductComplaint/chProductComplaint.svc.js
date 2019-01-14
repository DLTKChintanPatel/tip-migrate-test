// LINT_TAG 6F00E16DF10217B5F719838992B5663D936FFC751828785A1D71EADCF65818C4
'use strict';
import $log from 'hlog';

class chProductComplaintService {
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

    reassignCh(request){
        return this.dataService.reassignCh(request).then(result => result.data);
    }

    getChSerialMaster(request){
        return this.dataService.getChSerialMaster(request).then(result => result.data);
    }

    getAllocatedBasedOnLetter(request){
        return this.dataService.getAllocatedBasedOnLetter(request).then(result => result.data);
    }

    saveChProductComplaint(request) {
        return this.dataService.saveChProductComplaint(request).then(result => result.data);
    }

    getDefectCodesBasedOnProcCodeForCh(request){
         return this.dataService.getDefectCodesBasedOnProcCodeForCh(request).then(result => result.data);
    }

    getDefectCodeBasedOnDefLocationForCh(request){
        return this.dataService.getDefectCodeBasedOnDefLocationForCh(request).then(result => result.data);
    }

    saveChSerialCreatePerLetterPerTracebility(request){
        return this.dataService.saveChSerialCreatePerLetterPerTracebility(request).then(result => result.data);
    }

    deleteChSerialCreate(request){
        return this.dataService.deleteChSerialCreate(request).then(result => result.data);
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

    getApprovalData(request){
        return this.dataService.getApprovalData(request).then(result => result.data);
    }

    getNextStatusAssignTo(request){
        return this.dataService.getNextStatusAssignTo(request).then(result => result.data);
    }

    checkModifyChline(request) {
        return this.dataService.checkModifyChline(request).then(result => result.data);
    }

    getSerialAssignGridColumns(lang){
        let columns = [
          {
                alignment: 'center',
                dataField: 'quantity',
                caption: lang.QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'serialNumber',
                caption: lang.SERIAL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang.LOT_CODE
            },
            {
                alignment: 'center',
                dataField: 'heatCode',
                caption: lang.HEAT_CODE
            },
            {
                alignment: 'center',
                dataField: 'dateCode',
                caption: lang.DATE_CODE
            }
        ];
        return columns;
    }

    getTraceGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'quantity',
                caption: lang.QUANTITY,
                width: 80
            },
            {
                alignment: 'center',
                dataField: 'serialNumber',
                caption: lang.SERIAL_NUMBER,
                width: 110
            },
            {
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang.LOT_CODE,
                width: 110
            },
            {
                alignment: 'center',
                dataField: 'heatCode',
                caption: lang.HEAT_CODE,
                width: 110
            },
            {
                alignment: 'center',
                dataField: 'dateCode',
                caption: lang.DATE_CODE,
                width: 110
            }

        ];
        return columns;
    }

    getAssignGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'quantity',
                caption: lang.QUANTITY,
                width: 80
            },
            {
                alignment: 'center',
                dataField: 'serialNumber',
                caption: lang.SERIAL_NUMBER,
                width: 110
            },
            {
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang.LOT_CODE,
                width: 110
            },
            {
                alignment: 'center',
                dataField: 'heatCode',
                caption: lang.HEAT_CODE,
                width: 110
            },
            {
                alignment: 'center',
                dataField: 'dateCode',
                caption: lang.DATE_CODE,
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
        return new chProductComplaintService(dataService);
    }
}

chProductComplaintService.factory.$inject = ['dataService'];
export default chProductComplaintService;
