// LINT_TAG D1940DEC417402D76E68D347D6FDC8857A66E60CA653DCFA14E64D85B31BECAA
'use strict';

class snProcReportTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSnProcReportTypeList(){
        return this.dataService.getSnProcReportTypeList().then(result => result.data);
    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'snRptType',
                caption: lang.REPORT_TYPE
            },
            {
                alignment: 'center',
                dataField: 'snRptTypeOrder',
                caption: lang.DISPLAY_ORDER
            },
            {
                alignment: 'center',
                dataField: 'listNc',
                caption: lang.LIST_NC,
                dataType: "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.listNc == 'T' || data.listNc == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'listLinkedCa',
                caption: lang.LIST_LINKED_CA,
                dataType: "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.listLinkedCa == 'T' || data.listLinkedCa == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'listRiSummary',
                caption: lang.LIST_RI_SUMMARY,
                dataType: "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.listRiSummary == 'T' || data.listRiSummary == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'listIpSummary',
                caption: lang.LIST_IP_SUMMARY,
                dataType: "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.listIpSummary == 'T' || data.listIpSummary == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'listTiSummary',
                caption: lang.LIST_TEST_INPSECTION_SUMMARY,
                dataType: "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.listTiSummary == 'T' || data.listTiSummary == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'showDevHistApproval',
                caption: lang.SHOW_DEVICE_HISTORY_APPROVALS,
                dataType: "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.showDevHistApproval == 'T' || data.showDevHistApproval == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'addPageFooter',
                caption: lang.SHOW_FOOTER,
                dataType: "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.addPageFooter == 'T' || data.addPageFooter == true ) ? true : false;
                    return cellvalue;
                },
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new snProcReportTypeListService( dataService );
    }
}

snProcReportTypeListService.factory.$inject = [ 'dataService' ];
export default snProcReportTypeListService;
