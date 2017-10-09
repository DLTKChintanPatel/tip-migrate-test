'use strict';
import $log from 'hlog';

class TwelveMonthService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

 
  static factory (dataService) {
    return new TwelveMonthService(dataService);
  }
}

TwelveMonthService.factory.$inject = ['dataService'];
export default TwelveMonthService;

			
