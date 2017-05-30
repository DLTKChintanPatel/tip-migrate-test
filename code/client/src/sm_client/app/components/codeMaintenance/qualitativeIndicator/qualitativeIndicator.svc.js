'use strict';
import $log from 'hlog';

class QualitativeIndicatorService
{
  constructor (dataService) {
      this.dataService = dataService;
  }


  static factory (dataService) {
    return new QualitativeIndicatorService(dataService);
  }
}

QualitativeIndicatorService.factory.$inject = ['dataService'];
export default QualitativeIndicatorService;

			
