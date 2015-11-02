'use strict';

class SupRateHistoryService {
  constructor($http){
		this.$http = $http;
	}

  static factory($http){
      return new SupRateHistoryService($http);
    }
}

SupRateHistoryService.factory.$inject = ['$http'];

export { SupRateHistoryService }
