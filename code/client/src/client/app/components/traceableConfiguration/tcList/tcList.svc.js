'use strict';
import $log from 'hlog';

class TCListService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getTCList () {
    return this.dataService.getTcListing().then(result => result.data);
  }

  getTcListingColumnDefinitions(){
      return [
            {
                alignment: "center",
                dataField: 'ulSerialNumber',
                caption: 'Serial Number'
            },{
                alignment: "center",
                dataField: 'ulOperation',
                caption: 'Operation'
            },{
                alignment: "center",
                dataField: 'isConfigComplete',
                caption: 'Completed'
            },{
                alignment: "center",
                dataField: 'deviceApproved',
                caption: 'Approved'
            },{
                alignment: "center",
                dataField: 'dateModified',
                caption: 'Date Revised',
                dataType: 'date'
            },{
                alignment: "center",
                dataField: 'whoModified',
                caption: 'Revised By'
            }
      ];
  }

  static factory (dataService) {
    return new TCListService(dataService);
  }
}

TCListService.factory.$inject = ['dataService'];
export default TCListService;

	
	/*getTCList(){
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
	}*/
			
