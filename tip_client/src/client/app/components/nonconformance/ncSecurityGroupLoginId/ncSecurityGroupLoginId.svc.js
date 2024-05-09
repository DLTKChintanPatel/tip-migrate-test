'use strict'
import $log from 'src/client/hiram-logger.js';

const HTTP = new WeakMap();
const REST = new WeakMap();

class NCSecurityGroupLoginIdService
{
	constructor($http, restService){
		HTTP.set(this, $http);
		REST.set(this, restService);
	}
    
	saveExistingNonConformance(data){
		let url = REST.get(this).getUrl() + '/Nonconformances/Update';
		return HTTP.get(this).put(url, data).then(result => result.data);
	}

    unlock(data){
		let url = REST.get(this).getUrl() + '/Nonconformances/Unlock';
		return HTTP.get(this).put(url,data).then(result => result.data);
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