'use strict';
import $log from 'hlog';

class QualitativeIndicatorService
{
  constructor (dataService) {
      this.dataService = dataService;
  }


  getQualitativeIndicatorGridColumns() {
        let columns = [
            {
              alignment: 'center',
              dataField: 'auditType',
              caption: 'Qualitative Code'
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
    return new QualitativeIndicatorService(dataService);
  }
}

QualitativeIndicatorService.factory.$inject = ['dataService'];
export default QualitativeIndicatorService;

			
