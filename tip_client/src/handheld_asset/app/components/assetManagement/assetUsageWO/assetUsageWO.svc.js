'use strict';
import $log from 'src/client/hiram-logger.js';

class AssetUsageWOService
{
  constructor (dataService) {
      this.dataService = dataService;
  }
  
   getAssetUsageWOColumns() {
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
                    caption:'Work Order',
                    cssClass: 'readonly',
                    dataField:'workOrder',
                    //dataType: 'string',
                    allowEditing: false
                },
                {   
                    alignment: "center",
                    caption:'Operation',
                    cssClass: 'readonly',
                    dataField:'operationCode',
                    allowEditing: false
                },
                {   
                    alignment: "center",
                    caption:'Step Order',
                    cssClass: 'readonly',
                    dataField:'stepOrder',
                    allowEditing: false
                },
                {   
                    alignment: "center",
                    caption:'Sub Step',
                    cssClass: 'readonly',
                    dataField:'stepOrderSub',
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
                    caption:'Employee',
                    cssClass: 'readonly',
                    dataField:'loginId',
                    allowEditing: false
                }
            ];
    }

    getOperationColumns() {
        return [
                {   
                    alignment: "center",
                    caption:'Operation',
                    cssClass: 'readonly',
                    dataField:'operationCode',
                    allowEditing: false
                },
                {   
                    alignment: "center",
                    caption:'Step Order',
                    cssClass: 'readonly',
                    dataField:'stepOrder',
                    allowEditing: false
                },
                {   
                    alignment: "center",
                    caption:'Sub Step',
                    cssClass: 'readonly',
                    dataField:'stepOrderSub',
                    allowEditing: false
                }
            ];
    }

    getHandHeldToolUsageOperations(qryParms) {
        return this.dataService.getHandHeldToolUsageOperation(qryParms).then(result => result.data);
    }
    
    getAsset(qryParms) {
        return this.dataService.getAsset(qryParms).then(result => result.data);
    }
    
    updateAssetsUsageWO (qryParms) {
        return this.dataService.handHeldUpdateAssetsUsageWO(qryParms).then(result => result.data);
    }

    handHeldLogOut(qryParms){
        return this.dataService.handHeldLogOut(qryParms).then(result => result.data);
    }

    static factory (dataService) {
        return new AssetUsageWOService(dataService);
    }
}

AssetUsageWOService.factory.$inject = ['dataService'];
export default AssetUsageWOService;
