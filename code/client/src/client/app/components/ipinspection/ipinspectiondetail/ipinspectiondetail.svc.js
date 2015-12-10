'use strict';
import $log from 'hlog';

const HTTP = new WeakMap();
const REST = new WeakMap();

class IpDetailService
{ 
  constructor ($http, restService) {
    HTTP.set(this, $http);
    REST.set(this,restService);
  }


  getIpInspectionMemo (qryParms) {
    let url = REST.get(this).getUrl() + '/IPInspection/memotext';
    
       return HTTP.get(this).put(url,
    {
    businessUnit: "DEM",
    masterBusinessUnit: "MBU",
    restrictCustomer: "N/A",
    restrictSupplier: "222",
    restrictSupplierSite: null,
    loginId: "vps",
    lastName: "Systems",
    firstName: "Portal",
    critType: "X",
    critSN: "64",
    critRev: "7",
    critCode: "16967-3",
    memoRequestDTO: {
                    moduleType: "IP",
                    rStatus: "A",
                    mtsn: "28"
    },
     securityGroupMap: {
          80: {
              acSecurityGroupPk: 80,
              securityGroup: "SUPPLIER",
              securityDesc: null,
              businessUnit: "DEM",
              itarAllowFindPartForm: "T",
              itarAllowFindProcessForm: "T",
              allowDashboardConfig: "F",
              allowProprietaryAttachments: "F",
              allowDenyCaType: "F",
              allowDenyChType: "F",
              allowDenyDmType: "F",
              allowDenyNcType: "F",
              allowDenyAmType: "F",
              allowDenySprType: "F",
              allowEnterpriseIdChange: "F",
              allowToReprintSerialnum: "F",
              enablePartControl: "F",
              allowPartHoldRelease: "F",
              allowCombAccessToTooltypes: "F",
              allowWoCloseVerification: "T",
              allowAmUseCriteriaStatus: "F",
              allowGtUseCriteriaStatus: "F",
              allowIpUseCriteriaStatus: "F",
              allowRiUseCriteriaStatus: "F",
              allowViewArchive: "T",
              allowQueryLbuCodeMaint: "F",
              allowModifyAltOperation: "T",
              limitUserToCurrOp: "T",
              rstatus: "A"
          }
      }
    }).then(result => result.data);
  }
  
  getIpInspectionDetails (qryParms) {
    let url = REST.get(this).getUrl() + '/IPInspection';
    $log.info('getIpInspectionDetails(), accessing url: ' + url);
    $log.info('Parms ' + JSON.stringify(qryParms));
    
    let serialArr = [];
    serialArr.push(qryParms.serialNum);
    
    let me =  {
      businessUnit: "DEM",
      masterBusinessUnit: "MBU",
      orderNum: "BOB100",
      operation: "0300",
      stepOrder: qryParms.stepOrder,
      subStepOrder: qryParms.stepOrderSub,
      serials: serialArr, 
      ipType: "DEFAULT",
      lotQty: 1,
      location: null,
      factory: null,
      workCenter: null,
      drawingRev: null,
      releaseNum: null,
      warehouse: null,
      programCode: null,
      processCodes: ["CLEAN","EXTERNAL"],
      partGroup: null,
      commRefNum: "4GL",
      restrictCustomer: "N/A",
      restrictSupplier: "222",
      restrictSupplierSite: null,
      loginId: "vps",
      lastName: "Systems",
      firstName: "Portal",
      securityGroupMap: {
          80: {
              acSecurityGroupPk: 80,
              securityGroup: "SUPPLIER",
              securityDesc: null,
              businessUnit: "DEM",
              itarAllowFindPartForm: "T",
              itarAllowFindProcessForm: "T",
              allowDashboardConfig: "F",
              allowProprietaryAttachments: "F",
              allowDenyCaType: "F",
              allowDenyChType: "F",
              allowDenyDmType: "F",
              allowDenyNcType: "F",
              allowDenyAmType: "F",
              allowDenySprType: "F",
              allowEnterpriseIdChange: "F",
              allowToReprintSerialnum: "F",
              enablePartControl: "F",
              allowPartHoldRelease: "F",
              allowCombAccessToTooltypes: "F",
              allowWoCloseVerification: "T",
              allowAmUseCriteriaStatus: "F",
              allowGtUseCriteriaStatus: "F",
              allowIpUseCriteriaStatus: "F",
              allowRiUseCriteriaStatus: "F",
              allowViewArchive: "T",
              allowQueryLbuCodeMaint: "F",
              allowModifyAltOperation: "T",
              limitUserToCurrOp: "T",
              rstatus: "A"
          }
      }  
      }
       $log.info('Request ' + JSON.stringify(me));

    return HTTP.get(this).put(url,
    {
      businessUnit: "DEM",
      masterBusinessUnit: "MBU",
      orderNum: "BOB100",
      operation: "0300",
      stepOrder: qryParms.stepOrder,
      subStepOrder: qryParms.stepOrderSub,
      serials: serialArr, 
      ipType: "DEFAULT",
      lotQty: 1,
      location: null,
      factory: null,
      workCenter: null,
      drawingRev: null,
      releaseNum: null,
      warehouse: null,
      programCode: null,
      processCodes: ["CLEAN","EXTERNAL"],
      partGroup: null,
      commRefNum: "4GL",
      restrictCustomer: "N/A",
      restrictSupplier: "222",
      restrictSupplierSite: null,
      loginId: "vps",
      lastName: "Systems",
      firstName: "Portal",
      securityGroupMap: {
          80: {
              acSecurityGroupPk: 80,
              securityGroup: "SUPPLIER",
              securityDesc: null,
              businessUnit: "DEM",
              itarAllowFindPartForm: "T",
              itarAllowFindProcessForm: "T",
              allowDashboardConfig: "F",
              allowProprietaryAttachments: "F",
              allowDenyCaType: "F",
              allowDenyChType: "F",
              allowDenyDmType: "F",
              allowDenyNcType: "F",
              allowDenyAmType: "F",
              allowDenySprType: "F",
              allowEnterpriseIdChange: "F",
              allowToReprintSerialnum: "F",
              enablePartControl: "F",
              allowPartHoldRelease: "F",
              allowCombAccessToTooltypes: "F",
              allowWoCloseVerification: "T",
              allowAmUseCriteriaStatus: "F",
              allowGtUseCriteriaStatus: "F",
              allowIpUseCriteriaStatus: "F",
              allowRiUseCriteriaStatus: "F",
              allowViewArchive: "T",
              allowQueryLbuCodeMaint: "F",
              allowModifyAltOperation: "T",
              limitUserToCurrOp: "T",
              rstatus: "A"
          }
      }

      }).then(result => result.data);
  }

  static dataFactory ($http,restService) {
    $log.info( 'datafactory');
    return new IpDetailService($http, restService);
  }
}

IpDetailService.dataFactory.$inject = ['$http', 'restService'];

angular.module('IpDetailService', [])
      .factory('IpDetailService', IpDetailService.dataFactory);

export default IpDetailService;
