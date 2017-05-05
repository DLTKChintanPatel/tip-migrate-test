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
                    dataField: '',
                    caption: 'Criteria Code'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Description'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Pass or Fail'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'CA Required'
                }, {                    
                    alignment: 'center',
                    dataField: '',
                    caption: 'Criteria Status'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'CA Number'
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

			
