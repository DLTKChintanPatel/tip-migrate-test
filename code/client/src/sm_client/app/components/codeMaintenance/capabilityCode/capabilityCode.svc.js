'use strict';
import $log from 'hlog';

class CapabilityCodeService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getCapabilityCodeGridColumns() {
        let columns = [
            {
                alignment: 'center',
                dataField: 'auditType',
                caption: 'Capability Code'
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
    return new CapabilityCodeService(dataService);
  }
}

CapabilityCodeService.factory.$inject = ['dataService'];
export default CapabilityCodeService;

			
