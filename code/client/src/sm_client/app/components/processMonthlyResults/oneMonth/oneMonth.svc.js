'use strict';
import $log from 'hlog';

class OneMonthService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

 
  static factory (dataService) {
    return new OneMonthService(dataService);
  }
}

OneMonthService.factory.$inject = ['dataService'];
export default OneMonthService;

			
