// LINT_TAG 8B56C706E7DD3AE01E6ABCF51FCE30427617F491845928B85A41F0FF62E600FD
'use strict';
import $log from 'hlog';

class ncDispositionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveNcDisposition(request){
        return this.dataService.saveNcDisposition(request).then(result => result.data);
    }

    reassignNc(request){
        return this.dataService.reassignNc(request).then(result => result.data);
    }

    // getNcSerialMaster(request){
    //     return this.dataService.getNcSerialMaster(request).then(result => result.data);
    // }

    getAllocatedBasedOnLetter(request){
        return this.dataService.getAllocatedBasedOnLetterForDisp(request).then(result => result.data);
    }

    saveNcSerialDispPerLetterPerTracebility(request){
        return this.dataService.saveNcSerialDispPerLetterPerTracebility(request).then(result => result.data);
    }

    deleteNcSerialDisp(request){
        return this.dataService.deleteNcSerialDisp(request).then(result => result.data);
    }

    // validatePartNum(request){
    //     return this.dataService.validatePartNum(request).then(result => result.data);
    // }

    // validateSerialAllotment(request){
    //     return this.dataService.validateSerialAllotment(request).then(result => result.data);
    // }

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

    getNcMutipleReceivers(params){
        return this.dataService.getNcMutipleReceivers(params).then(result => result.data);
    }

    checkModifyNclineD(request) {
        return this.dataService.checkModifyNclineD(request).then(result => result.data);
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
            },
            {
                alignment: 'center',
                dataField: 'ncTransactSn',
                caption: '',
                visible: false
            },
             {
                alignment: 'center',
                dataField: 'ncsn',
                caption: '',
                visible: false
            },
             {
                alignment: 'center',
                dataField: 'ncLetter',
                caption: '',
                visible: false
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
            // ,
            // {
            //     alignment: 'center',
            //     dataField: 'ncTransactSn',
            //     caption: '',
            //     visible: false
            // },
            //  {
            //     alignment: 'center',
            //     dataField: 'ncsn',
            //     caption: '',
            //     visible: false
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'ncLetter',
            //     caption: '',
            //     visible: false
            // }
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
            // ,
            // {
            //     alignment: 'center',
            //     dataField: 'ncTransactSn',
            //     caption: '',
            //     visible: false
            // },
            //  {
            //     alignment: 'center',
            //     dataField: 'ncsn',
            //     caption: '',
            //     visible: false
            // },
            //  {
            //     alignment: 'center',
            //     dataField: 'ncLetter',
            //     caption: '',
            //     visible: false
            // }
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

    getStandardText(request){
        return this.dataService.getStandardText(request).then(result => result.data);
    }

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

    static factory(dataService) {
        return new ncDispositionService(dataService);
    }
}

ncDispositionService.factory.$inject = ['dataService'];
export default ncDispositionService;
