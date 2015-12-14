'use strict';
import $log from 'hlog';

class IpDetailService
{
  constructor (dataService) {
      this.dataService = dataService;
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
      return this.dataService.getIpInspectionDetails(qryParms).then(result => result.data);
  }

    getIpInspectionDetailsColumns(lookups){
        return [
            {
                allowEditing: false,
                caption: 'Criteria Code',
                cssClass: 'readonly',
                dataField: 'critCode',
                width: '70px'
            }, {
                allowEditing: false,
                caption: 'Description',
                cssClass: 'readonly',
                dataField: 'critDesc',
                width: '141px'
            }, {
                caption: 'Serial Number',
                dataField: 'serialNumber',
                lookup: lookups.serialNumber,
                width: '143px'
            }, {
                caption: 'Piece',
                dataField: 'piece',
                width: '57px'
            }, {
                caption: 'Variable Actual',
                dataField: 'measure',
                dataType: 'number',
                format: 'decimal',
                width: '57px',
                cellTemplate: function (container, options) {
                    $log.info("container", container);
                    $log.info("options", options);
                    $log.info("VariableActual", options.data.measure);
                    if (options.data.measure !== null) {
                        container[0].innerText = options.data.measure;
                        container.css('background-color', '#01FFFF');
                    }
                }
            }, {
                caption: 'Pass/Fail',
                dataField: 'attribute',
                lookup: lookups.passfail,
                width: '63px'
            }, {
                allowEditing: false,
                caption: 'Target',
                cssClass: 'readonly',
                dataField: 'target',
                width: '51px'
            }, {
                allowEditing: false,
                caption: 'Sample Qty',
                cssClass: 'readonly',
                dataField: 'sampleSize',
                width: '57px'
            }, {
                caption: 'Pass Qty',
                dataField: 'passQty',
                width: '57px',
                cellTemplate: function (container, options) {
                    $log.info("options", options);
                    if (options.data.passQty > 0) {
                        container[0].innerText = options.data.passQty;
                        container.css('background-color', '#01FF33');
                    }
                }
            }, {
                caption: 'Fail Qty',
                dataField: 'failQty',
                width: '57px',
                cellTemplate: function (container, options) {
                    $log.info("options", options);
                    if (options.data.failQty > 0) {
                        container[0].innerText = options.data.failQty;
                        container.css('background-color', 'red');
                    }
                }
            }, {
                caption: 'Status',
                dataField: 'operationStatus',
                lookup: lookups.statusCodes,
                width: '66px'
            }, {
                caption: 'Defect Code',
                dataField: 'defectCode',
                lookup: lookups.defectCode,
                width: '66px'
            }, {
                allowEditing: false,
                caption: 'Row Order',
                cssClass: 'readonly',
                dataField: 'rowOrder',
                width: '57px'
            }
        ];
    }

  static dataFactory (dataService) {
    $log.info( 'datafactory');
    return new IpDetailService(dataService);
  }
}

IpDetailService.dataFactory.$inject = ['dataService'];

angular.module('IpDetailService', [])
      .factory('IpDetailService', IpDetailService.dataFactory);

export default IpDetailService;
