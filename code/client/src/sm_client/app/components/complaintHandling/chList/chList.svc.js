// LINT_TAG 236BE5B06513E6F5A93DA36824B0631A668A00FA8DF592F1FDA569298CFC1330
'use strict';
import $log from 'hlog';

class chListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // TODO Remove
    getChListData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "loginId":        userData.loginId,
            "suppliers":      userData.suppliers,
            "businessUnit":   userData.businessUnit,
            "securityGroups": userData.securityGroups,
        };
        return this.dataService.getChList(request).then(result => result.data);
    }

    getChData(data) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "loginId":        userData.loginId,
            "businessUnit":   userData.businessUnit,
            "chsn":           data.chsn,
            "chnumber":       data.chNumber,
            "securityGroups": userData.securityGroups,
            "siteCode":       userData.restrictSupplierSite,
            "supplierNumber": userData.restrictSupplier,
            "isChViewOnly":   data.isChViewOnly
        };
        return this.dataService.getChRecord(request).then(result => result.data);
    }

    getListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'chnumber',
                "dataType":  'string',
                "caption":   lang.CH_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'chsn',
                "dataType":  'number',
                "caption":   lang.CHSN
            },
            {
                "alignment": 'center',
                "dataField": 'chStatus',
                "dataType":  'string',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'chRev',
                "dataType":  'string',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'chSummary',
                "dataType":  'string',
                "caption":   lang.CH_SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'chInspector',
                "dataType":  'string',
                "caption":   lang.AUTHOR,
                // cellTemplate: (container, options) => {
                //     if(options.data.chInspector) {
                //         container.append(`${options.data.chInspector} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownAuthor(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'authorName',
                "dataType":  'string',
                "caption":   lang.AUTHOR_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'chDateCreat',
                "dataType":  "date",
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'chDateAware',
                "dataType":  "date",
                "caption":   lang.DATE_AWARE
            },
            {
                "alignment": 'center',
                "dataField": 'processDateWcl',
                "dataType":  "date",
                "caption":   lang.CH_DATE_CLOSED
            },
            {
                "alignment": 'center',
                "dataType":  'string',
                "dataField": 'product',
                "caption":   lang.PRODUCT
            },
            {
                "alignment": 'center',
                "dataType":  'string',
                "dataField": 'systemic',
                "caption":   lang.SYSTEMIC
            },
            {
                "alignment": 'center',
                "dataField": 'chWhoResp',
                "dataType":  'string',
                "caption":   lang.ASSIGNED_TO,
                // cellTemplate: (container, options) => {
                //     if(options.data.chWhoResp) {
                //         container.append(`${options.data.chWhoResp} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownAssignedTo(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'assignedToName',
                "dataType":  'string',
                "caption":   lang.ASSIGNED_TO_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'chDeptResp',
                "dataType":  'string',
                "caption":   lang.DEPARTMENT,
                // cellTemplate: (container, options) => {
                //     if(options.data.chWhoResp) {
                //         container.append(`${options.data.chWhoResp} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownAssignedTo(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'reportedByName',
                "dataType":  'string',
                "caption":   lang.REPORTED_BY_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'reportedByAddr1',
                "dataType":  'string',
                "caption":   lang.REPORTED_BY_ADDRESS_1
            },
            {
                "alignment": 'center',
                "dataField": 'reportedByAddr2',
                "dataType":  'string',
                "caption":   lang.REPORTED_BY_ADDRESS_2
            },
            {
                "alignment": 'center',
                "dataField": 'reportedByAddr3',
                "dataType":  'string',
                "caption":   lang.REPORTED_BY_ADDRESS_3
            },
            {
                "alignment": 'center',
                "dataField": 'reportedByCity',
                "dataType":  'string',
                "caption":   lang.REPORTED_BY_CITY
            },
            {
                "alignment": 'center',
                "dataField": 'reportedByState',
                "dataType":  'string',
                "caption":   lang.REPORTED_BY_STATE
            },
            {
                "alignment": 'center',
                "dataType":  'string',
                "dataField": 'reportedByZip',
                "caption":   lang.REPORTED_BY_ZIP_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'reportedByOccu',
                "dataType":  'string',
                "caption":   lang.REPORTED_BY_TITLE_OCCUPATION
            },
            {
                "alignment": 'center',
                "dataField": 'reportedByPhone',
                "dataType":  'string',
                "caption":   lang.REPORTED_BY_Phone
            },
            {
                "alignment": 'center',
                "dataField": 'reportedByFax',
                "dataType":  'string',
                "caption":   lang.REPORTED_BY_FAX
            },
            {
                "alignment": 'center',
                "dataField": 'reportedByEmail',
                "dataType":  'string',
                "caption":   lang.REPORTED_BY_EMAIL
            },
            {
                "alignment": 'center',
                "dataField": 'sourceCode',
                "dataType":  'string',
                "caption":   lang.SOURCE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'fracasIdentifier',
                "dataType":  'string',
                "caption":   lang.FRACAS_IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'customerAddr1',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_ADDRESS_1
            },
            {
                "alignment": 'center',
                "dataField": 'customerAddr2',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_ADDRESS_2
            },
            {
                "alignment": 'center',
                "dataField": 'customerAddr3',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_ADDRESS_3
            },
            {
                "alignment": 'center',
                "dataField": 'customerAddr4',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_ADDRESS_4
            },
            {
                "alignment": 'center',
                "dataField": 'customerCity',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_CITY
            },
            {
                "alignment": 'center',
                "dataField": 'customerState',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_STATE
            },
            {
                "alignment": 'center',
                "dataField": 'customerZip',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_ZIP_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'customerType',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'customerPhone',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_PHONE
            },
            {
                "alignment": 'center',
                "dataField": 'customerFax',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_Fax
            },
            {
                "alignment": 'center',
                "dataField": 'customerCountry',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_COUNTRY
            },
            {
                "alignment": 'center',
                "dataField": 'customerEmail',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_EMAIL
            },
            {
                "alignment": 'center',
                "dataType":  'string',
                "dataField": 'institution',
                "caption":   lang.INSTITUTION
            },
            {
                "alignment": 'center',
                "dataField": 'customerContact',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'customerHostAddressId',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_HOST_ADDRESS_ID
            },
            {
                "alignment": 'center',
                "dataField": 'chType',
                "dataType":  'string',
                "caption":   lang.CH_TYPE
            },

            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  "date",
                "caption":   lang.DATE_NEXT_ESC_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "dataType":  'string',
                "caption":   lang.LAST_ESC_ID
            },
            {
                "alignment": 'center',
                "dataField": 'chLotQty',
                "dataType":  'number',
                "caption":   lang.LOT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'chQtyCh',
                "dataType":  'number',
                "caption":   lang.COMPLAINT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getChTypeListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "dataType":  'string',
                "caption":   lang.CH_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "dataType":  'string',
                "caption":   lang.CH_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeSrClass',
                "dataType":  'string',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    static factory(dataService, $compile, $scope) {
        return new chListService(dataService, $compile, $scope);
    }
}

chListService.factory.$inject = [ 'dataService' ];
export default chListService;
