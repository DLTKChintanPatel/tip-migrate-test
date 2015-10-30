'use strict';

class HomeService {
  constructor($http){
		this.$http = $http;
	}

  static factory($http){
      return new HomeService($http);
    }
}

HomeService.factory.$inject = ['$http'];

export { HomeService }
