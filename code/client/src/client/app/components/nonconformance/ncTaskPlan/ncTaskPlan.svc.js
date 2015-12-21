'use strict'
import $log from 'hlog';

const HTTP = new WeakMap();
const REST = new WeakMap();

class NCTaskPlanService
{
	constructor($http, restService){
		HTTP.set(this, $http);
		REST.set(this, restService);
	}
	getMemoText(mtsn){
		let url = REST.get(this).getUrl() + '/memo';
		return HTTP.get(this).put(url,
		{
    		businessUnit: "DEM",
    		mtsn:mtsn,
    		masterBusinessUnit: "MBU",
			moduleType: 'NC',
			rStatus: 'A'
			
		}
		).then(result => {return result.data;});
	}
	getNonconformanceTask(){
		let url = REST.get(this).getUrl() + '/loadNonconformanceTask';
		return HTTP.get(this).put(url,
		{
    		businessUnit: "DEM",
    		ncsn:12225,
    		masterBusinessUnit: "MBU"
		}
		).then(result => result.data);
	}
	
	static dataFactory ($http,restService) {
    $log.info( 'datafactory');
    return new NCTaskPlanService($http, restService);
  }
}
NCTaskPlanService.dataFactory.$inject = ['$http', 'restService'];

angular.module('NCTaskPlanService', [])
		.factory('NCTaskPlanService', NCTaskPlanService.dataFactory);
		
export default NCTaskPlanService;