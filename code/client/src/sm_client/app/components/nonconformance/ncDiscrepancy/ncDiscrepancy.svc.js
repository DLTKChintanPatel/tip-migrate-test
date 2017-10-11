'use strict';
import $log from 'hlog';

class ncDiscrepancyService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    reassignNc(request){
        return this.dataService.reassignNc(request).then(result => result.data);
    }

    getNcSerialMaster(request){
        return this.dataService.getNcSerialMaster(request).then(result => result.data);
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

    getAssignGridColumns(lang){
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

    static factory(dataService) {
        return new ncDiscrepancyService(dataService);
    }
}

ncDiscrepancyService.factory.$inject = ['dataService'];
export default ncDiscrepancyService;
