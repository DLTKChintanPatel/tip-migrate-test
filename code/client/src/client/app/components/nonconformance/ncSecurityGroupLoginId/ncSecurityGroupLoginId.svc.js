'use strict'
import $log from 'hlog';

const HTTP = new WeakMap();
const REST = new WeakMap();

class NCSecurityGroupLoginIdService
{
	constructor($http, restService){
		HTTP.set(this, $http);
		REST.set(this, restService);
	}
    
    static dataFactory ($http,restService) {
    $log.info( 'datafactory');
    return new NCSecurityGroupLoginIdService($http, restService);
  }

}
NCSecurityGroupLoginIdService.dataFactory.$inject = ['$http', 'restService'];

angular.module('NCSecurityGroupLoginIdService', [])
		.factory('NCSecurityGroupLoginIdService', NCSecurityGroupLoginIdService.dataFactory);
		
export default NCSecurityGroupLoginIdService;