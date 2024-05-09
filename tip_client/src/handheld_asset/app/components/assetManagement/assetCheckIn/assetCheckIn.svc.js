'use strict';
import $log from 'src/client/hiram-logger.js';

class AssetCheckInService
{
  constructor (dataService) {
      this.dataService = dataService;
  }
  
   getAssetCheckInColumns() {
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
                    caption:'Priority',
                    cssClass: 'readonly',
                    dataField:'priority',
                    allowEditing: false
                },
                {   
                    alignment: "center",
                    caption:'Tool Criticality',
                    cssClass: 'readonly',
                    dataField:'toolCriticality',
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
                    caption:'Stock Room Location',
                    cssClass: 'readonly',
                    dataField:'stockRoomLocation',
                    allowEditing: false
                },
                {
                    alignment: "center",
                    caption:'Requesting Employee',
                    cssClass: 'readonly',
                    dataField:'requestingEmployee',
                    allowEditing: false
                },
                {
                    alignment: "center",
                    caption:'CheckIn Comments',
                    cssClass: 'readonly',
                    dataField:'checkInComments',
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
    
    getStockRoomLocations(qryParms) {
        return this.dataService.getStockRoomLocations(qryParms).then(result => result.data);
    }
    
    getGtToolCriticalities(qryParms) {
        return this.dataService.getGtToolCriticalities(qryParms).then(result => result.data);
    }
    
    getGtStatuses(qryParms) {
        return this.dataService.getGtStatuses(qryParms).then(result => result.data);
    }

    getBusinessUnitForCheckIn(qryParms){
        return this.dataService.getBusinessUnitForCheckIn(qryParms).then(result => result.data);
    }
    
    checkIn(qryParms) {
        return this.dataService.checkInAssets(qryParms).then(result => result.data);
    }

    handHeldAssetCheckIn(qryParms) {
        return this.dataService.handHeldAssetCheckIn(qryParms).then(result => result.data);
    }

    handHeldLogOut(qryParms){
        return this.dataService.handHeldLogOut(qryParms).then(result => result.data);
    }

    static factory (dataService) {
        return new AssetCheckInService(dataService);
    }
}

AssetCheckInService.factory.$inject = ['dataService'];
export default AssetCheckInService;
