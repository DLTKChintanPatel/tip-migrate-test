'use strict';
import $log from 'hlog';

class AuditResultService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getAuditResultGridColumns(){
      let columns = [
                {
                    alignment: 'center',
                    dataField: 'sn',
                    caption: 'Serial Number'
                }, {
                    alignment: 'center',
                    dataField: 'ncnumber',
                    caption: 'NC Number'
                }, {
                    alignment: 'center',
                    dataField: 'ncStatus',
                    caption: 'Status'
                }, {
                    alignment: 'center',
                    dataField: 'ncQtyNc',
                    caption: 'Quantity'
                }, {                    
                    alignment: 'center',
                    dataField: 'stepOrder',
                    caption: 'Operation'
                }, {
                    alignment: 'center',
                    dataField: 'operationCode',
                    caption: 'Operation Code'
                }, {
                    alignment: 'center',
                    dataField: 'subStepOrder',
                    caption: 'Sub Step Order'
                }, {
                    alignment: 'center',
                    dataField: 'ncDateCreat',
                    dataType: 'string',
                    caption: 'Date Started'
                }, {
                    alignment: 'center',
                    dataField: 'ncInspector',
                    caption: 'Started By'
                }, {
                    alignment: 'center',
                    dataField: 'ncDateCls',
                    dataType: 'string',
                    caption: 'Date Completed'
                }, {
                    alignment: 'center',
                    dataField: 'ncWhoResp',
                    caption: 'Assigned To'
                }
            ];
          return columns; 
  }

  static factory (dataService) {
    return new AuditResultService(dataService);
  }
}

AuditResultService.factory.$inject = ['dataService'];
export default AuditResultService;

			
