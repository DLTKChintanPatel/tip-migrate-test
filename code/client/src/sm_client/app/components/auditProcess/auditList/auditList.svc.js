'use strict';
import $log from 'hlog';

class AuditListService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getAuditListGridColumns(){
      let columns = [
                {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Audit Type'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Sequence Number'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Date Audit Due'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Date Started'
                }, {                    
                    alignment: 'center',
                    dataField: '',
                    caption: 'Date Completed'
                }, {
                    alignment: 'center',
                    dataField: '',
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

			
