'use strict'
import $log from 'hlog';

const HTTP = new WeakMap();
const REST = new WeakMap();

class TCListService
{
	constructor($http, restService){
		HTTP.set(this, $http);
		REST.set(this, restService);
	}
	
	getTCList(){
		let url = REST.get(this).getUrl() + '/getTraceableConfigurationList';
		return HTTP.get(this).put(url,
		{
		    "businessUnit": "ORA",
		    "masterBusinessUnit": "MBU",
		    "orderNum": "JMW121815-1",
		    "loginId": "jpc",
		    "serialsList": [
		        "MK90001",
		        "MK90002",
		        "MK90003",
		        "MK90004",
		        "MK90005",
		        "MK90006"
		    ]
		} 
		).then(result => result.data);
	}
	
	static dataFactory ($http,restService) {
    $log.info( 'datafactory');
    return new TCListService($http, restService);
  }
}
TCListService.dataFactory.$inject = ['$http', 'restService'];

angular.module('TCListService', [])
		.factory('TCListService', TCListService.dataFactory);
		
export default TCListService;