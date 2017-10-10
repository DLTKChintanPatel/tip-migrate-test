'use strict';
import $log from 'hlog';

class QualitativeService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

 
  static factory (dataService) {
    return new QualitativeService(dataService);
  }
}

QualitativeService.factory.$inject = ['dataService'];
export default QualitativeService;

			
