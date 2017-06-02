'use strict';
import $log from 'hlog';

class SupplierApprovalService
{
  constructor (dataService) {
      this.dataService = dataService;
  }


  getSurveyApprovalGridColumns() {
        let columns = [
            {
                alignment: 'center',
                dataField: 'auditType',
                caption: 'Survey Approval Class'
            }, 
            {
                alignment: 'center',
                dataField: 'amSn',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'scheduledDate',
                caption: 'Business Unit'
            }
        ];
        return columns;
  }

  static factory (dataService) {
    return new SupplierApprovalService(dataService);
  }
}

SupplierApprovalService.factory.$inject = ['dataService'];
export default SupplierApprovalService;