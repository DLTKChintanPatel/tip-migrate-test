'use strict';
import $log from 'hlog';

class OfflineAuditService
{
    constructor (dataService) {
      this.dataService = dataService;
    }

  getCriteria(request) {
    return this.dataService.getAuditCriteria(request).then(result => result.data);
  }

  saveCriteriaRow(request) {
    return this.dataService.saveAuditCriteriaRow(request).then(result => result.data);
  }

  saveAuditRecord(request) {
    return this.dataService.saveAuditRecord(request).then(result => result.data);
  }

  getAuditIdentificationData(request) {
    return this.dataService.getAuditIdentificationData(request).then(result => result.data);
  }

  getMemoText(request) {
    return this.dataService.getAmMemoText(request).then(result => result.data);
  }


  static factory (dataService) {
      return new OfflineAuditService(dataService);
  }
}

OfflineAuditService.factory.$inject = ['dataService'];
export default OfflineAuditService;