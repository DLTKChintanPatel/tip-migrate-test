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
	getMemoText(data){
		let url = REST.get(this).getUrl() + '/memo';
		return HTTP.get(this).put(url,
		{
    		businessUnit: data.businessUnit,
    		mtsn: data.mtsn,
    		masterBusinessUnit: data.masterBusinessUnit,
			moduleType: data.moduleType,
			rStatus: data.rStatus			
		}
		).then(result => {return result.data;});
	}
	getNonconformanceTask(){
		let url = REST.get(this).getUrl() + '/loadNonconformanceTask';
		return HTTP.get(this).put(url,
			{
			    "businessUnit": "DEM",
			    "masterBusinessUnit": "MBU",
			    "ncsn":12225,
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
	
	setNonconformanceTask(data){
		
		let url = REST.get(this).getUrl() + '/saveNonconformanceTask';
		return HTTP.get(this).put(url,data).then(result => result.data);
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