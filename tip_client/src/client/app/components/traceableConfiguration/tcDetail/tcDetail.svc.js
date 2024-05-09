'use strict';
import $log from '../../../../hiram-logger.js';

class TcDetailService
{
  constructor (dataService) {
      this.dataService = dataService;
  }
  
 applyChangesToTcConfiguration(qryParms, sync) {
        $log.info('applyChangesToTcConfiguration()', qryParms);
        if (sync) {
            this.dataService.applyChangesToTcConfiguration(qryParms, sync);
            return;
        } else {
            return this.dataService.applyChangesToTcConfiguration(qryParms, sync).then(result => result.data);
        }
 }

 getTcMemo(qryParms) {
        $log.info('getTcMemo()', qryParms);
        return this.dataService.getMemo(qryParms).then(result => result.data);
 }
    
  getDrillUpDetails (queryData) {      
        $log.info('getDrillUpDetails()', queryData);
        return this.dataService.getDrillUpDetails(queryData).then(result => result.data);
  }

  getTcSetup (queryData) {
        $log.info('getTcSetup()', queryData);
   return this.dataService.getTcSetup(queryData).then(result => result.data);
  }
  
   getTcDetail (data) {
      let queryData = this.dataService.getUser().getUserData();
      queryData.ulLotCode = data.ulLotCode;
      queryData.isSerialised = data.isSerialized;
      queryData.serialNumber = data.ulSerialNumber;
      queryData.partNumber = data.ulPartNumber;
      queryData.workOrder = data.orderNum;
      queryData.traceBySerialNumber = 'F';
      queryData.stepOrder = data.stepOrder;
      $log.info('getTcDetail()', queryData);
      
      return this.dataService.getTcDetail(queryData).then(result => result.data);
  }

  getTcDropdownListsByRow(qryParms){
       let newQry = {};
        newQry.componentBomConfigID = qryParms.llComponentBomConfigId;
        newQry.partNumber = qryParms.llPartNumber;
        newQry.workOrder = qryParms.workOrder;
        newQry.businessUnit = qryParms.businesUnit;
        $log.info('getTcDropdownListsByRow:newQry', newQry);

        return this.dataService.getTcDetailDropdowns(newQry).then(result => result.data);      
  }

  getViewConfiguation(qryParms){
      $log.info('getViewConfiguation()', qryParms);
      return this.dataService.getViewConfiguation(qryParms).then(result => result.data);            
  }

  checkTcLlDups(qryParms){
      $log.info('checkTcLlDups()', qryParms);
        return this.dataService.checkTcLlDups(qryParms).then(result => result.data);            
  }

  checkLowerLevelRowInputs(qryParms){
      $log.info('checkLowerLevelRowInputs()', qryParms);
        return this.dataService.checkLowerLevelRowInputs(qryParms).then(result => result.data);            
  }

  checkLowerLevelLotHeatData(qryParms){
      $log.info('checkLowerLevelLotHeatData()', qryParms);
        return this.dataService.checkLowerLevelLotHeatData(qryParms).then(result => result.data);            
  }
  
  validateLowerLevel(qryParms){
      $log.info('validateLowerLevel()', qryParms)
      return this.dataService.validateLowerLevel(qryParms).then(result => result.data);
  }

  getTcNewDataRowObjDefaults(data){
      
      $log.info('getTcNewDataRowObjDefaults()', data);
  /*  "llsn": 1461,
      "ulRev": 1.004,
*/
      let rtn = {};
      rtn.llUlsn = data.ulsn;
      rtn.businessUnit = data.businessUnit;
      rtn.stepOrder = 0;
      rtn.llSerialNumber = '';
      rtn.lotCode = '';
      rtn.heatCode = '';
      rtn.totalQuantity = 1*data.ulQuantity;
      rtn.llQuantity = 1;
      rtn.llPartNumber = '';
      rtn.llPartDesc = null;
      rtn.llRefDesignator = null;
      rtn.llDesignRevision = null;
      rtn.whoModified = this.dataService.getUser().getLoginId();
      rtn.llCustMtsn = 0;
      rtn.attachmentGrp = 0;
      rtn.traceBySerialNumber = 'F';
      rtn.traceByLotCode = 'F';
      rtn.traceByHeatCode = 'F';  
      rtn.llComponentBomConfigId = 0;
      rtn.llcustText = "";
      rtn.isTextRevised = false;
      rtn.isInserted = true;
      rtn.isDeleted = false;
      rtn.isModified = false;
      
      return rtn;
  }

   getTcDetailsColumns(isSerialized) {
        return [
                {
                    alignment: "center",
                    caption:'Serial Number',
                    cellTemplate: function (container, options) {
                        //$log.info("SerialNumber", [container, options]);
                        var data = options.data.traceBySerialNumber;
                        $log.info('SerialNumber', options.data);
                        if (data == 'T' ) {
                            container.css('background-color', '#3693F8');
                            //container.addClass('ge-blue-background');  Gets overridden every even row.
                            // container.css('background-color', '#01FFFF');
                        }
                        container[0].innerText = options.displayValue;
                    },
                    dataField:'llSerialNumber'
                },
                {
                    alignment: "center",
                    caption:'Lot Code',
                    cellTemplate: function (container, options) {
                        var data = options.data.traceByLotCode ;
                        if (data == 'T') {
                            container.css('background-color', '#3693F8');
                            //container.addClass('ge-blue-background');  Gets overridden every even row.
                            // container.css('background-color', '#01FFFF');
                        }
                        container[0].innerText = options.displayValue;
                    },
                    dataField:'lotCode'
                },
                {
                    alignment: "center",
                    caption:'Heat Code',
                    cellTemplate: function (container, options) {
                        var data = options.data.traceByHeatCode;
                        if(data == 'T'){
                            container.css('background-color', '#3693F8');
                            //container.addClass('ge-blue-background');  Gets overridden every even row.
                            // container.css('background-color', '#01FFFF');
                        }
                        container[0].innerText = options.displayValue;
                    },
                    dataField:'heatCode'
                },
                {
                    alignment:    'center',
                    caption:      'Step Order',
                    dataField:    'stepOrder',
                    allowEditing: false,
                    visible:      true
                },
                {
                    alignment: "center",
                    caption:'Missing',
                    cssClass: 'readonly',
                    dataField:'missingCol',
                    allowEditing: false,
                    visible: false
                },
                {
                    alignment: "center",
                    caption:"DefaultSort",
                    cssClass: 'readonly',
                    dataField: 'llOrder',//'llComponentBomConfigId',
                    allowEditing: false,
                    visible: false,
                    sortOrder: 'asc'
                },
                {
                    alignment: "center",
                    caption:"Total Quantity",
                    cssClass: 'readonly',
                    dataField: 'totalQuantity',
                    allowEditing: false,
                    visible: !isSerialized
                },
                {
                    alignment: "center",
                    caption:'Quantity',
                    cssClass: 'readonly',
                    dataField:'llQuantity',
                    allowEditing: false
                },
                {   //Overwrote dx-texteditor-input css to force uppercase in editor. 
                    alignment: "center",
                    caption:'Part Number',
                    dataField:'llPartNumber'
                },
                {
                    alignment: "center",
                    caption:'Description',
                    cssClass: 'readonly',
                    dataField:'partDesc',
                    allowEditing: false
                },
                {
                   alignment: "center",
                    caption:'Ref Designator',
                    dataField:'llRefDesignator'
                },
                {
                    name: "llDesignRevision",
                    alignment: "center",
                    caption:'Design Revision',
                    dataField:'llDesignRevision'
                },
                {
                    name: "llPartRevision",
                    alignment: "center",
                    caption:'Build Revision',
                    dataField:'llPartRevision'
                },
                {
                    alignment: "center",
                    caption:'Allow Revision Difference',
                    dataField:'allowRevDiffBoolean',
                    dataType: 'boolean'
                }
            ];
    }
    
    getCheckDeviceApproval(qryParms) {
        $log.info('getCheckDeviceApproval()', qryParms);
        return this.dataService.getCheckDeviceApproval(qryParms).then(result => result.data);                    
    }

    getapproveDeviceApproval(qryParms) {
        $log.info('getapproveDeviceApproval()', qryParms);
        return this.dataService.getapproveDeviceApproval(qryParms).then(result => result.data);                    
    }
    
    lockRecord(qryParms) {
        qryParms = {
           lockSN: qryParms.lockSN,
           moduleCode: "SN",
           loginId: qryParms.loginId,
           businessUnit: qryParms.businessUnit 
        };
        return this.dataService.lockRecord(qryParms).then(result => result.data);
    }
    unLockRecord(qryParms, sync) {
        qryParms = {
           lockSN: qryParms.lockSN,
           moduleCode: "SN",
           loginId: qryParms.loginId,
           businessUnit: qryParms.businessUnit
        };
        return this.dataService.unLockRecord(qryParms, sync).then(result => result.data);        
    }
    
    static factory (dataService) {
        return new TcDetailService(dataService);
    }
}

TcDetailService.factory.$inject = ['dataService'];
export default TcDetailService;
