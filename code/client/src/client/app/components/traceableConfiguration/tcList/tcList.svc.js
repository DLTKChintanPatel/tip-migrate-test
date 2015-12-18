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
			  "businessUnit": "DEM",
			  "orderNum": "123456",
			  "serials": [
			    "GE1234",
			    "GE1235",
			    "GE1236",
			    "GE1237"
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