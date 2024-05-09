'use strict';
import $log from 'src/client/hiram-logger.js';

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
