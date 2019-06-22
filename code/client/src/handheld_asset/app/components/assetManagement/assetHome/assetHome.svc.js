'use strict';
import $log from 'hlog';

class AssetHomeService
{
  constructor (dataService) {
      this.dataService = dataService;
  }
  
    static factory (dataService) {
        return new AssetHomeService(dataService);
    }
}

AssetHomeService.factory.$inject = ['dataService'];
export default AssetHomeService;
