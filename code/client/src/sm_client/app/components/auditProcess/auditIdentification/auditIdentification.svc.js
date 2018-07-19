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

    validateSupplier(params){
        return this.dataService.getSupplierName(params).then(result => result.data);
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

    auditInitiate(request){
        return this.dataService.auditInitiate(request).then(result => result.data);
    }

    static factory (dataService) {
        return new AuditIdentificationService(dataService);
    }
}

AuditIdentificationService.factory.$inject = ['dataService'];
export default AuditIdentificationService;
