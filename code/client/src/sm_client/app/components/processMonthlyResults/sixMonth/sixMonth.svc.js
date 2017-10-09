'use strict';
import $log from 'hlog';

class SixMonthService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

 
  static factory (dataService) {
    return new SixMonthService(dataService);
  }
}

SixMonthService.factory.$inject = ['dataService'];
export default SixMonthService;

			
