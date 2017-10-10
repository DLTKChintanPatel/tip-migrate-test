'use strict';
import $log from 'hlog';

class ThreeMonthService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

 
  static factory (dataService) {
    return new ThreeMonthService(dataService);
  }
}

ThreeMonthService.factory.$inject = ['dataService'];
export default ThreeMonthService;

			
