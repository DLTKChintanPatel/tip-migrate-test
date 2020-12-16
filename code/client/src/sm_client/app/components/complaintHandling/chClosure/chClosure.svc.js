// LINT_TAG 2FADDD587990ABB1186FFA1B369124ED4F186C713E39C72A4F00E68216C55710
'use strict';
import $log from 'hlog';

class chClosureService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveChClosure(request) {
        return this.dataService.saveChClosure(request).then(result => result.data);
    }

    // getChSerialMaster(request){
    //     return this.dataService.getChSerialMaster(request).then(result => result.data);
    // }

    reassignCh(request) {
        return this.dataService.reassignCh(request).then(result => result.data);
    }

    getAllocatedBasedOnLetterForCls(request) {
        return this.dataService.getAllocatedBasedOnLetterForCls(request).then(result => result.data);
    }

    saveChSerialClsPerLetterPerTracebility(request) {
        return this.dataService.saveChSerialClsPerLetterPerTracebility(request).then(result => result.data);
    }

    deleteChSerialCls(request) {
        return this.dataService.deleteChSerialCls(request).then(result => result.data);
    }

    // validatePartNum(request){
    //     return this.dataService.validatePartNum(request).then(result => result.data);
    // }

    // validateSerialAllotment(request){
    //     return this.dataService.validateSerialAllotment(request).then(result => result.data);
    // }

    processToNextChStatus(request) {
        return this.dataService.processToNextChStatus(request).then(result => result.data);
    }

    getChRecord(request) {
        return this.dataService.getChRecord(request).then(result => result.data);
    }

    getApprovalData(request) {
        return this.dataService.getApprovalData(request).then(result => result.data);
    }

    getSerialAssignGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "dataType":  'number',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "dataType":  'string',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "dataType":  'string',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "dataType":  'string',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'chTransactSn',
                "dataType":  'number',
                "caption":   '',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'chsn',
                "dataType":  'number',
                "caption":   '',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'chLetter',
                "dataType":  'string',
                "caption":   '',
                "visible":   false
            }
        ];
        return columns;
    }

    getTraceGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "dataType":  'number',
                "caption":   lang.QUANTITY,
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "dataType":  'string',
                "caption":   lang.SERIAL_NUMBER,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   lang.LOT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "dataType":  'string',
                "caption":   lang.HEAT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "dataType":  'string',
                "caption":   lang.DATE_CODE,
                "width":     110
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

    getAssignGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "dataType":  'number',
                "caption":   lang.QUANTITY,
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "dataType":  'string',
                "caption":   lang.SERIAL_NUMBER,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   lang.LOT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "dataType":  'string',
                "caption":   lang.HEAT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "dataType":  'string',
                "caption":   lang.DATE_CODE,
                "width":     110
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
                "alignment": 'center',
                "dataField": 'shortDesc',
                "dataType":  'string',
                "caption":   lang.SHORT_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            },

        ];
        return columns;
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
                "dataField": 'firstName',
                "dataType":  'string',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "dataType":  'string',
                "caption":   lang.LAST_NAME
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

    getStandardClosureData(request) {
        return this.dataService.getStandardClosureData(request).then(result => result.data);
    }

    getChLetterList(request) {
        return this.dataService.getChLetterList(request).then(result => result.data);
    }

    getLetterListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'chLetter',
                "dataType":  'string',
                "caption":   lang.LETTER,
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "dataType":  'number',
                "caption":   lang.QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'complaintCode',
                "dataType":  'string',
                "caption":   lang.COMPLAINT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'complaintCodeDescription',
                "dataType":  'string',
                "caption":   lang.DESCRIPTION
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

chClosureService.factory.$inject = [ 'dataService' ];
export default chClosureService;
