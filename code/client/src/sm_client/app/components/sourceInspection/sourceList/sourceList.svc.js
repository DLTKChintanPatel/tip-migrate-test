'use strict';
import $log from 'hlog';

class sourceListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSIListData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "suppliers": userData.suppliers,
            "businessUnit": userData.businessUnit,
            "securityGroups": userData.securityGroups
        }
        
        return this.dataService.getSIList(request).then(result => result.data);
    }

    getSiConfigData(params){
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplier": params.supplier,
            "businessUnit": userData.businessUnit,
            "securityGroups": userData.securityGroups
        }
        
        return this.dataService.getSIConfig(request).then(result => result.data);
    }

    getSIRecordData(requestData){
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplier": requestData.supplier,
            "businessUnit": userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "poNumber": requestData.poNumber,
            "poLine": requestData.poLineNumber,
            "releaseNum": requestData.releaseNum,
            "siteCode": requestData.siteCode,
            "reqPoLineNumSi": requestData.reqPoLineNumSi
        }
        
        return this.dataService.getSIRecord(request).then(result => result.data);
    }

    setSICreateData(params){
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplier": params.supplier,
            "businessUnit": userData.businessUnit,
            "siteCode": params.siteCode,
            "whoModified":userData.loginId,
            "inspOrigin":"S",
            "poNumber": params.poNumber,
            "dueDate" : params.dueDate,
            "lineNumber": params.lineNumber,
            "partNumber": params.partNumber,
            "partRevision": params.partRevision,
            "lotQty": params.lotQty,
            "manufacturer":params.manufacturer,
            "isSerialized": params.isSerialized,
            "whoResp": params.whoResp,
            "releaseNum": params.releaseNum
        }
        
        return this.dataService.setSICreate(request).then(result => result.data);
    }

    getSiIdentificationData(params, lockRecord){
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "risn": params.risn,
            "supplier": params.supplier,
            "businessUnit": userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "lotQty": params.lotQty,
            "whoModified":userData.loginId,
            "poNumber": params.poNumber,
            "poLine": params.lineNumber,
            "partNumber": params.partNumber,
            //"partRevision": params.partRevision,
            "manufacturer": params.manufacturer,
            "inspStatus": params.inspStatus,
            "allowRiUseCriteriaStatus": userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus,
            "securityGroups": userData.securityGroups,
            "lockRecord": lockRecord
            //"serials":  ["AK2001","AK2002"] //TODO Need to update
            
        }
        
        return this.dataService.getSiIdentiData(request).then(result => result.data);    
    }

    validateSupplier(params){
        return this.dataService.getSupplierName(params).then(result => result.data);
    }

     getListGridColumns(lang){
         let columns = [
            {            
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },  
            {
                alignment: 'center',
                dataField: 'inspStatus',
                caption: lang.STATUS
            }, 
             {
                alignment: 'center',
                dataField: 'risn',
                caption: lang.RISN
            }, 
            {
                alignment: 'center',
                dataField: 'lineNumber',
                caption: lang.SOURCE_INSPECTION_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang.PO_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.RELEASE_NUM
            },
            {            
                alignment: 'center',
                dataField: 'lineNumber',
                caption: lang.PO_LINE
            },
            {            
                alignment: 'center',
                dataField: 'whoResp',
                caption: lang.ASSIGNED_TO
            },
            {            
                alignment: 'center',
                dataField: 'startedBy',
                caption: lang.STARTED_BY
            },
            {            
                alignment: 'center',
                dataField: 'inspBy',
                caption: lang.INSPECTED_BY
            },
            {            
                alignment: 'center',
                dataField: 'dateInsp',
                caption: lang.DATE_SOURCE_INSERTED
            },
            {            
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: lang.DATE_COMPLETED
            },
             {            
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: lang.DATE_INSP_STARTED
            },
             {            
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: lang.DATE_MRP_NEEDED
            },
            {            
                alignment: 'center',
                dataField: 'lotQty',
                caption: lang.LOT_QUANTITY
            },
            {            
                alignment: 'center',
                dataField: 'qtyOpen',
                caption: lang.QUANTITY_OPEN
            },
            {            
                alignment: 'center',
                dataField: 'qtyAccepted',
                caption: lang.QUANTITY_ACCEPTED
            },
            {            
                alignment: 'center',
                dataField: 'qtyRejected',
                caption: lang.QUANTITY_RTV
            },
            {            
                alignment: 'center',
                dataField: 'qtyMrb',
                caption: lang.QUANTITY_NCR
            },
            {            
                alignment: 'center',
                dataField: 'qtyDestroyed',
                caption: lang.QUANTITY_DESTROYED_IN_TEST
            },
            {            
                alignment: 'center',
                dataField: 'qtyScrap',
                caption: lang.QUANTITY_SCRAPPED
            },
            {            
                alignment: 'center',
                dataField: 'location',
                caption: lang.LOCATION_CODE
            },
            {            
                alignment: 'center',
                dataField: 'warehouse',
                caption: lang.WAREHOUSE
            },
            {            
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            },
            {            
                alignment: 'center',
                dataField: 'commRefNum',
                caption: lang.COMMODITY_CODE
            },
            {            
                alignment: 'center',
                dataField: 'isSerialized',
                caption: lang.SERIALIZED_RECEIPT
            },
            {            
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {            
                alignment: 'center',
                dataField: 'reinspect',
                caption: lang.REINSPECTION
            },
        ];
        return columns;
    }  

      static factory(dataService) {
        return new sourceListService(dataService);
    }
}

sourceListService.factory.$inject = ['dataService'];
export default sourceListService;
