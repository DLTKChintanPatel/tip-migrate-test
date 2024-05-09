'use strict';
import $log from '../../../../hiram-logger.js';

class TCListService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getTCList(qryParms) {
    return this.dataService.getTcListing(qryParms).then(result => result.data);
  }

  getTcListingColumnDefinitions(isSerialized){
      return [
            {
                alignment: "center",
                dataField: 'ulSerialNumber',
                caption: 'Serial Number',
                visible: isSerialized
            },{
                alignment: "center",
                dataField: 'ulLotCode',
                caption: 'Lot Code',
                visible: !isSerialized
            },{
                alignment: "center",
                dataField: 'ulOperation',
                caption: 'Operation Code'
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
                dataType: 'string'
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

			
