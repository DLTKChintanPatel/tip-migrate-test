// LINT_TAG 8AEA4A4F54E7917542F06D69A10949303E3C7BF75C04135EEBE4911125BCF064
'use strict';
import $log from 'hlog';

class chClosureService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveChClosure(request){
        return this.dataService.saveChClosure(request).then(result => result.data);
    }

    // getChSerialMaster(request){
    //     return this.dataService.getChSerialMaster(request).then(result => result.data);
    // }

    reassignCh(request){
        return this.dataService.reassignCh(request).then(result => result.data);
    }

    getAllocatedBasedOnLetterForCls(request){
        return this.dataService.getAllocatedBasedOnLetterForCls(request).then(result => result.data);
    }

    saveChSerialClsPerLetterPerTracebility(request){
        return this.dataService.saveChSerialClsPerLetterPerTracebility(request).then(result => result.data);
    }

    deleteChSerialCls(request){
        return this.dataService.deleteChSerialCls(request).then(result => result.data);
    }

    // validatePartNum(request){
    //     return this.dataService.validatePartNum(request).then(result => result.data);
    // }

    // validateSerialAllotment(request){
    //     return this.dataService.validateSerialAllotment(request).then(result => result.data);
    // }

    processToNextChStatus(request){
        return this.dataService.processToNextChStatus(request).then(result => result.data);
    }

    getChRecord(request) {
        return this.dataService.getChRecord(request).then(result => result.data);
    }

    getApprovalData(request){
        return this.dataService.getApprovalData(request).then(result => result.data);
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
                dataField: 'chTransactSn',
                caption: '',
                visible: false
            },
             {
                alignment: 'center',
                dataField: 'chsn',
                caption: '',
                visible: false
            },
             {
                alignment: 'center',
                dataField: 'chLetter',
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
            //     dataField: 'chTransactSn',
            //     caption: '',
            //     visible: false
            // },
            //  {
            //     alignment: 'center',
            //     dataField: 'chsn',
            //     caption: '',
            //     visible: false
            // },
            //  {
            //     alignment: 'center',
            //     dataField: 'chLetter',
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
            //     dataField: 'chTransactSn',
            //     caption: '',
            //     visible: false
            // },
            //  {
            //     alignment: 'center',
            //     dataField: 'chsn',
            //     caption: '',
            //     visible: false
            // },
            //  {
            //     alignment: 'center',
            //     dataField: 'chLetter',
            //     caption: '',
            //     visible: false
            // }
        ];
        return columns;
    }

     getStandardClosureGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'shortDesc',
                caption: lang.SHORT_DESC
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },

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

    getStandardClosureData(request){
        return this.dataService.getStandardClosureData(request).then(result => result.data);
    }

    getChLetterList(request) {
        return this.dataService.getChLetterList(request).then(result => result.data);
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
        return new chClosureService(dataService);
    }
}

chClosureService.factory.$inject = ['dataService'];
export default chClosureService;
