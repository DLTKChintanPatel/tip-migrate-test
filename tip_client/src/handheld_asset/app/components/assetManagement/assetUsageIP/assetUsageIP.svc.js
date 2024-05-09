'use strict';
import $log from 'src/client/hiram-logger.js';

class AssetUsageIPService
{
  constructor (dataService) {
      this.dataService = dataService;
  }
  
   getAssetUsageIPColumns() {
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
                    caption:'Sequence',
                    cssClass: 'readonly',
                    dataField:'ipsn',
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
                    caption:'Criteria',
                    cssClass: 'readonly',
                    dataField:'critCode',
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

    getWorkOrderOperations(qryParms) {
        return this.dataService.getWorkOrderOperations(qryParms).then(result => result.data);
    }
    
    getAsset(qryParms) {
        return this.dataService.getAsset(qryParms).then(result => result.data);
    }
    
    handHeldUpdateAssetsUsageIP(qryParms) {
        return this.dataService.handHeldUpdateAssetsUsageIP(qryParms).then(result => result.data);
    }

    getHandHeldToolUsageOperationAndIpSn(qryParms) {
        return this.dataService.getHandHeldToolUsageOperationAndIpSn(qryParms).then(result => result.data);
    }
				
    getAssetUsageIpCriteria(qryParms) {
        return this.dataService.getAssetUsageIpCriteria(qryParms).then(result => result.data);
    }	

    handHeldLogOut(qryParms){
        return this.dataService.handHeldLogOut(qryParms).then(result => result.data);
    }

    static factory (dataService) {
        return new AssetUsageIPService(dataService);
    }
}

AssetUsageIPService.factory.$inject = ['dataService'];
export default AssetUsageIPService;
