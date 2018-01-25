'use strict';
import $log from 'hlog';

class AuditIdentificationService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

    createOrUpdateAudit(request){
        return this.dataService.createOrUpdateAudit(request).then(result => result.data);
    }

    getAuditIdentificationData(request) {
        return this.dataService.getAuditIdentificationData(request).then(result => result.data);
    }

    saveAmAuditToCommodity(request){
        return this.dataService.saveAmAuditToCommodity(request).then(result => result.data);
    }

    deleteAmAuditToCommodity(request){
        return this.dataService.deleteAmAuditToCommodity(request).then(result => result.data);
    }

    saveAmAuditToPartNumber(request){
        return this.dataService.saveAmAuditToPartNumber(request).then(result => result.data);
    }

    deleteAmAuditToPartNumber(request){
        return this.dataService.deleteAmAuditToPartNumber(request).then(result => result.data);
    }

    savePartGroupList(request){
        return this.dataService.savePartGroupList(request).then(result => result.data);
    }

    deletePartGroupList(request){
        return this.dataService.deletePartGroupList(request).then(result => result.data);
    }

    saveProcessCodeList(request){
        return this.dataService.saveProcessCodeList(request).then(result => result.data);
    }

    deleteProcessCodeList(request){
        return this.dataService.deleteProcessCodeList(request).then(result => result.data);
    }

    getLocationCodeList(request){
        return this.dataService.getLocationCodeList(request).then(result => result.data);
    }

    getFactoryCodeList(request){
        return this.dataService.getFactoryCodeList(request).then(result => result.data);
    }

    getFracasIdentifierList(request){
        return this.dataService.getFracasIdentifierList(request).then(result => result.data);
    }

    getProcessCodeListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'processCode',
                caption: lang.PROCESS_CODE
            }, {
                alignment: 'center',
                dataField: 'description',
                caption: lang.PROCESS_CODE_DESCRIPTION
            }, {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            }, {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED
            }, {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }, {                    
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getCommodityCodeListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption: lang.COMMODITY_CODE 
            }, {
                alignment: 'center',
                dataField: 'description',
                caption: lang.COMMODITY_CODE_DESCRIPTION
            }, {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            }, {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED
            }, {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }, {                    
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getPartGroupListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang.PART_GROUP 
            }, {
                alignment: 'center',
                dataField: 'description',
                caption: lang.PART_GROUP_DESCRIPTION 
            }, {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            }, {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED
            }, {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }, {                    
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getPartNumberListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER 
            }, {
                alignment: 'center',
                dataField: 'description',
                caption: lang.PART_NUMBER_DESCRIPTION 
            }, {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            }, {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED
            }, {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }, {                    
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }
    static factory (dataService) {
        return new AuditIdentificationService(dataService);
    }
}

AuditIdentificationService.factory.$inject = ['dataService'];
export default AuditIdentificationService;
