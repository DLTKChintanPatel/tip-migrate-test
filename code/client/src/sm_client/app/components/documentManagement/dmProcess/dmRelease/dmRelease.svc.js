// LINT_TAG 53D6086D9EEA1ACB7945BDCBC4B23FB3938D5B8F48CE9BBFCBCD7D1F12CAB842
'use strict';
import $log from 'hlog';

class dmReleaseService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getAllocatedBasedOnLetter(request){
        return this.dataService.getAllocatedBasedOnLetter(request).then(result => result.data);
    }

    saveNcDiscrepancy(request) {
        return this.dataService.saveNcDiscrepancy(request).then(result => result.data);
    }

    getDefectCodesBasedOnProcCodeForNc(request){
         return this.dataService.getDefectCodesBasedOnProcCodeForNc(request).then(result => result.data);
    }

    getDefectCodeBasedOnDefLocationForNc(request){
        return this.dataService.getDefectCodeBasedOnDefLocationForNc(request).then(result => result.data);
    }

    saveNcSerialCreatePerLetterPerTracebility(request){
        return this.dataService.saveNcSerialCreatePerLetterPerTracebility(request).then(result => result.data);
    }

    deleteNcSerialCreate(request){
        return this.dataService.deleteNcSerialCreate(request).then(result => result.data);
    }

    validatePartNum(request){
        return this.dataService.validatePartNum(request).then(result => result.data);
    }

    validateSerialAllotment(request){
        return this.dataService.validateSerialAllotment(request).then(result => result.data);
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

    checkModifyNcline(request) {
        return this.dataService.checkModifyNcline(request).then(result => result.data);
    }

    getSerialAssignGridColumns(lang){
        let columns = [
          {
                alignment: 'center',
                dataField: 'approvalGroup',
                caption: lang.APPROVAL_GROUP,
                allowEditing: true
            },
            {
                alignment: 'center',
                dataField: 'nextEscDate',
                dataType : 'date',
                caption: lang.DATE_NEXT_EXCALATION_DUE
            },
            {
                alignment: 'center',
                dataField: 'lastEscLoginid',
                caption: lang.LAST_EXCALATION_ID
            },
            {
                alignment: 'center',
                dataField: 'isVerified',
                caption: lang.IS_DOCUMENT_VIEWED
            },
            {
                alignment: 'center',
                dataField: 'docReviewDate',
                dataType : 'date',
                caption: lang.DATE_DOCUMENT_VIEWED
            },
            {
                alignment: 'center',
                dataField: 'Status',
                caption: lang.VIEWING_STATUS
            },
            {
                alignment: 'center',
                dataField: 'revision',
                caption: lang.DOCUMENT_REVISION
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
                dataType : 'date',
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

    getAuditTrailData(params) {
        return this.dataService.getAuditTrailDataForSecurityGroup(params).then(result => result.data);
    }

    static factory(dataService) {
        return new dmReleaseService(dataService);
    }
}

dmReleaseService.factory.$inject = ['dataService'];
export default dmReleaseService;
