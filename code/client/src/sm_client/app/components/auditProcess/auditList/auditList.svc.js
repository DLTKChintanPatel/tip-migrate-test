'use strict';
import $log from 'hlog';

class AuditListService
{
  constructor (dataService) {
      this.dataService = dataService;
  }
  
  getAuditListData(){
      let userData = this.dataService.getUser().getUserData();
      let request = {
          "supplier" : userData.restrictSupplier,
          "businessUnit" : userData.businessUnit
      }
      return this.dataService.getAuditList(request).then(result => result.data);
  }

  getAuditListGridColumns(){
      let columns = [
                {
                    alignment: 'center',
                    dataField: 'auditType',
                    caption: 'Audit Type'
                }, {
                    alignment: 'center',
                    dataField: 'amSn',
                    caption: 'Sequence Number'
                }, {
                    alignment: 'center',
                    dataField: 'scheduledDate',
                    caption: 'Date Audit Due'
                }, {
                    alignment: 'center',
                    dataField: 'dateStarted',
                    caption: 'Date Started'
                }, {                    
                    alignment: 'center',
                    dataField: 'dateCompleted',
                    caption: 'Date Completed'
                }, {
                    alignment: 'center',
                    dataField: 'auditStatus',
                    caption: 'Audit Status'
                }
            ];
          return columns; 
  }
  static factory (dataService) {
    return new AuditListService(dataService);
  }
}

AuditListService.factory.$inject = ['dataService'];
export default AuditListService;

			
