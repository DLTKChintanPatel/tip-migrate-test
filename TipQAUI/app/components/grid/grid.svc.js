'use strict';

class GridService {
  constructor($http){
		this.$http = $http;
	}

  static factory($http){
      return new GridService($http);
    }
}

GridService.factory.$inject = ['$http'];

export { GridService }
