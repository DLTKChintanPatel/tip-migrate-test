'use strict';
import $log from 'hlog';

class smPartCertificationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSMPartCertificationData(params) {
        return this.dataService.getSMPartCertification(params).then(result => result.data);
    }

    savePartCertification(params) {
        return this.dataService.updatePartCertification(params).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getPartNumberList(request){
        return this.dataService.getPartNumberList(request).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER,
                cellTemplate: function (container, options) {
                    container[0].innerText = options.data.partNumber? options.data.partNumber : "";
                },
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
                alignment: 'center',
                dataField: 'partDescription',
                caption: lang.PART_NUMBER_DESCRIPTION

            },
            {
                alignment: 'center',
                dataField: 'mfgPartNumber',
                caption: lang.MFG_PART_NUMBER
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
                caption: lang.CERT_REV_CODE
            },
            {
                alignment: 'center',
                dataField: 'loginId',
                caption: lang.REVISED_BY
            },
            {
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
