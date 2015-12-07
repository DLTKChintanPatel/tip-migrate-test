'use strict';
import $log from 'hlog';

const HTTP = new WeakMap();
const APIURL = new WeakMap();

class IpDetailService
{ 
  constructor ($http, baseUrl) {
    HTTP.set(this, $http);
    APIURL.set(this, baseUrl);
  }

  getIpInspectionDetails (qryParms) {
    let url = APIURL.get(this) + '/IPInspection';
    $log.info('getIpInspectionDetails(), accessing url: ' + url);
    return HTTP.get(this).put(url,
    {
      "businessUnit": "DEM",
      "masterBusinessUnit": "MBU",
      "orderNum": "BOB100",
      "operation": "0300",
      "stepOrder": qryParms.steporder,
      "subStepOrder": qryParms.substeporder,
      "serials": qryParms.serialnumber, 
      "ipType": "DEFAULT",
      "lotQty": 1,
      "location": null,
      "factory": null,
      "workCenter": null,
      "drawingRev": null,
      "releaseNum": null,
      "warehouse": null,
      "programCode": null,
      "processCodes": ["CLEAN","EXTERNAL"],
      "partGroup": null,
      "commRefNum": "4GL",
      "restrictCustomer": "N/A",
      "restrictSupplier": "222",
      "restrictSupplierSite": null,
      "loginId": "vps",
      "lastName": "Systems",
      "firstName": "Portal",
      "securityGroupMap": {
          "80": {
              "acSecurityGroupPk": 80,
              "securityGroup": "SUPPLIER",
              "securityDesc": null,
              "businessUnit": "DEM",
              "itarAllowFindPartForm": "T",
              "itarAllowFindProcessForm": "T",
              "allowDashboardConfig": "F",
              "allowProprietaryAttachments": "F",
              "allowDenyCaType": "F",
              "allowDenyChType": "F",
              "allowDenyDmType": "F",
              "allowDenyNcType": "F",
              "allowDenyAmType": "F",
              "allowDenySprType": "F",
              "allowEnterpriseIdChange": "F",
              "allowToReprintSerialnum": "F",
              "enablePartControl": "F",
              "allowPartHoldRelease": "F",
              "allowCombAccessToTooltypes": "F",
              "allowWoCloseVerification": "T",
              "allowAmUseCriteriaStatus": "F",
              "allowGtUseCriteriaStatus": "F",
              "allowIpUseCriteriaStatus": "F",
              "allowRiUseCriteriaStatus": "F",
              "allowViewArchive": "T",
              "allowQueryLbuCodeMaint": "F",
              "allowModifyAltOperation": "T",
              "limitUserToCurrOp": "T",
              "rstatus": "A"
          }
      }

      }).then(result => result.data);
  }

  static dataFactory ($http) {
    $log.info( 'datafactory');
    return new IpDetailService($http, 'http://localhost:8080/TipQAWeb');
  }
}

IpDetailService.dataFactory.$inject = ['$http'];

angular.module('IpDetailService', [])
      .factory('IpDetailService', IpDetailService.dataFactory);

export default IpDetailService;
