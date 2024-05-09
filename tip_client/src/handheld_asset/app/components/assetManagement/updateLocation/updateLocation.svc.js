'use strict';
import $log from 'src/client/hiram-logger.js';

class UpdateLocationService
{
  constructor (dataService) {
      this.dataService = dataService;
  }
  
   getUpdateLocationColumns() {
        return [
                {
                    alignment: "center",
                    caption:'Tool Number',
                    cssClass: 'readonly',
                    dataField:'toolNum',
                    allowEditing: false,
                },
                {
                    alignment: "center",
                    caption:"Description",
                    cssClass: 'readonly',
                    dataField: 'toolNumDesc',
                    allowEditing: false,
                },
                {
                    alignment: "center",
                    caption:'Calibration Due Date',
                    cssClass: 'readonly',
                    dataField:'calDueDate',
                    //dataType: 'string',
                    allowEditing: false
                },
                {   
                    alignment: "center",
                    caption:'Location',
                    cssClass: 'readonly',
                    dataField:'locationCode',
                    allowEditing: false
                },
                {
                    alignment: "center",
                    caption:'Status',
                    cssClass: 'readonly',
                    dataField:'gtStatusCode',
                    allowEditing: false
                },
                {
                    alignment: "center",
                    caption:'Requesting Employee',
                    cssClass: 'readonly',
                    dataField:'requestingEmployee',
                    allowEditing: false
                }
            ];
    }

    getAsset(qryParms) {
        return this.dataService.getAsset(qryParms).then(result => result.data);
    }
    
    getLocationCodes(qryParms) {
        return this.dataService.getLocationCodes(qryParms).then(result => result.data);
    }
    
    handHeldUpdateLocations(qryParms) {
        return this.dataService.handHeldUpdateLocations(qryParms).then(result => result.data);
    }

    static factory (dataService) {
        return new UpdateLocationService(dataService);
    }
}

UpdateLocationService.factory.$inject = ['dataService'];
export default UpdateLocationService;
