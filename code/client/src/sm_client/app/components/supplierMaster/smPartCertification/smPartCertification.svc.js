'use strict';
import $log from 'hlog';

class smPartCertificationService {
    constructor(dataService) {
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
    }

    getSMPartCertificationData(params) {
        return this.dataService.getSMPartCertification(params).then(result => result.data);
    }

    savePartCertification(params, hideLoadPanel) {
        return this.dataService.updatePartCertification(params, hideLoadPanel).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getPartNumberList(request){
        return this.dataService.getPartNumberList(request).then(result => result.data);
    }
    validatePartNumber(request, hideLoadPanel){
        return this.dataService.validatePartAndMfgPart(request, hideLoadPanel).then(result => result.data);
    }

    getSrSetupByName(srCategory, hideLoadPanel){
        let request = {
            loginId: this.userData.srCategory,
            businessUnit: this.userData.businessUnit,
            supplierCategory: srCategory
        }
        return this.dataService.getSrSetupByName(request, hideLoadPanel).then(result => result.data);
    }

    getListGridColumns(lang, srSetup) {
        let self = this;
        let columns = [
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'supplierNumber',
                caption: lang.SUPPLIER
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER,
                // cellTemplate: function (container, options) {
                //     container[0].innerText = options.data.partNumber? options.data.partNumber : "";
                //     $("<div>")
                //     .append($("<button>", { "name": 'find' }))
                //     .appendTo(container);
                // },
				setCellValue: function (rowData, value) {
                    var newValue = value? angular.uppercase(value): "";
                    this.defaultSetCellValue(rowData, newValue);
                }
                // setCellValue: function(rowData, value){
                //     $log.info('setCellValue');
                // }
                // lookup : {
                //     dataSource: function(options){

                //     },
                //     valueExpr: 'statusCode',
                //     displayExpr: 'statusCode'
                // }
            },
            {
                allowEditing: false,
                cssClass: 'readonly',        
                alignment: 'center',
                dataField: 'partDescription',
                caption: lang.PART_NUMBER_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'mfgPartNumber',
                caption: lang.MFG_PART_NUMBER,
                setCellValue: function (rowData, value) {
                    var newValue = value? angular.uppercase(value): "";
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                alignment: 'center',
                dataField: 'certificationFlag',
                caption: lang.CERTIFIED,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.certificationFlag == 'T' || data.certificationFlag == true)? true: false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : "F") ;
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                alignment: 'center',
                dataField: 'pnCertRevCode',
                caption: lang.CERT_REV_CODE,
                setCellValue: function (rowData, value) {
                    var newValue = value? angular.uppercase(value): "";
                    this.defaultSetCellValue(rowData, newValue);
                }
            },{
                alignment: 'center',
                dataField: 'skipLotApproved',
                caption: lang.SKIP_LOT_APPROVED,
                dataType: 'boolean',
                visible: srSetup.useInSkipLot == 'T'? true : false,
                calculateCellValue: function (data) {
                    let cellvalue = (data.skipLotApproved == 'T' || data.skipLotApproved == true)? true: false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : "F") ;
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                allowEditing: false,
                cssClass: 'readonly',        
                alignment: 'center',
                dataField: 'loginId',
                caption: lang.REVISED_BY
            },
            {
                allowEditing: false,
                cssClass: 'readonly',        
                alignment: 'center',
                dataField: 'changeDate',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'hostOrganization',
                caption: lang.HOST_ORGANIZATION
            },
            {
                allowEditing: false,
                cssClass: 'readonly',        
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
   
    getPartListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },
            {            
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: 'partDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption: lang.COMMODITY_CODE
            },
            {
                alignment: 'center',
                dataField: 'partBuyer',
                caption: lang.BUYER
            },
            {
                alignment: 'center',
                dataField: 'routeCodeSn',
                caption: lang.ROUTE_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang.PART_GROUP
            },
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            },
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang.PART_GROUP
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }   
       ];
       return columns;
   }

    static factory(dataService) {
        return new smPartCertificationService(dataService);
    }
}

smPartCertificationService.factory.$inject = ['dataService'];
export default smPartCertificationService;
