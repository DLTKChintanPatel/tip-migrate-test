// LINT_TAG 1B43BA57ECAD322B29F80DE4E2565FF39CAF9E8C7DC1F8A35865E58E072EFE0A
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
            loginId: userData.loginId,
            suppliers: userData.suppliers,
            businessUnit: userData.businessUnit,
            securityGroups: userData.securityGroups,
        }
        return this.dataService.getChList(request).then(result => result.data);
    }

    getChData(data) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            loginId: userData.loginId,
            businessUnit: userData.businessUnit,
            chsn: data.chsn,
            chnumber: data.chNumber,
            securityGroups: userData.securityGroups,
            siteCode: userData.restrictSupplierSite,
            supplierNumber: userData.restrictSupplier,
            isChViewOnly: data.isChViewOnly
        }
        return this.dataService.getChRecord(request).then(result => result.data);
    }

    getListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'chnumber',
                caption: lang.CH_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'chsn',
                caption: lang.CHSN
            },
            {
                alignment: 'center',
                dataField: 'chStatus',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'chRev',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'chSummary',
                caption: lang.CH_SUMMARY
            },
            {
                alignment: 'center',
                dataField: 'chInspector',
                caption: lang.AUTHOR,
                // cellTemplate: (container, options) => {
                //     if(options.data.chInspector) {
                //         container.append(`${options.data.chInspector} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownAuthor(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                alignment: 'center',
                dataField: 'authorName',
                caption: lang.AUTHOR_NAME
            },
            {
                alignment: 'center',
                dataField: 'chDateCreated',
                dataType: "date",
                caption: lang.DATE_CREATED
            },
            {
                alignment: 'center',
                dataField: 'chDateAware',
                dataType: "date",
                caption: lang.DATE_AWARE
            },
            {
                alignment: 'center',
                dataField: 'chDateWcl',
                dataType: "date",
                caption: lang.CH_DATE_CLOSED
            },
            {
                alignment: 'center',
                dataField: 'product',
                caption: lang.PRODUCT
            },
            {
                alignment: 'center',
                dataField: 'systemic',
                caption: lang.SYSTEMIC
            },
            {
                alignment: 'center',
                dataField: 'chWhoResp',
                caption: lang.ASSIGNED_TO,
                // cellTemplate: (container, options) => {
                //     if(options.data.chWhoResp) {
                //         container.append(`${options.data.chWhoResp} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownAssignedTo(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                alignment: 'center',
                dataField: 'assignedToName',
                caption: lang.ASSIGNED_TO_NAME
            },
            {
                alignment: 'center',
                dataField: 'chDeptResp',
                caption: lang.DEPARTMENT,
                // cellTemplate: (container, options) => {
                //     if(options.data.chWhoResp) {
                //         container.append(`${options.data.chWhoResp} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownAssignedTo(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                alignment: 'center',
                dataField: 'reportedByName',
                caption: lang.REPORTED_BY_NAME
            },
            {
                alignment: 'center',
                dataField: 'reportedByAddr1',
                caption: lang.REPORTED_BY_ADDRESS_1
            },
            {
                alignment: 'center',
                dataField: 'reportedByAddr2',
                caption: lang.REPORTED_BY_ADDRESS_2
            },
            {
                alignment: 'center',
                dataField: 'reportedByAddr3',
                caption: lang.REPORTED_BY_ADDRESS_3
            },
            {
                alignment: 'center',
                dataField: 'reportedByCity',
                caption: lang.REPORTED_BY_CITY
            },
            {
                alignment: 'center',
                dataField: 'reportedByState',
                caption: lang.REPORTED_BY_STATE
            },
            {
                alignment: 'center',
                dataField: 'reportedByZip',
                caption: lang.REPORTED_BY_ZIP_CODE
            },
            {
                alignment: 'center',
                dataField: 'reportedByOccu',
                caption: lang.REPORTED_BY_TITLE_OCCUPATION
            },
            {
                alignment: 'center',
                dataField: 'reportedByPhone',
                caption: lang.REPORTED_BY_Phone
            },
            {
                alignment: 'center',
                dataField: 'reportedByFax',
                caption: lang.REPORTED_BY_FAX
            },
            {
                alignment: 'center',
                dataField: 'reportedByEmail',
                caption: lang.REPORTED_BY_EMAIL
            },
            {
                alignment: 'center',
                dataField: 'sourceCode',
                caption: lang.SOURCE_CODE
            },
            {
                alignment: 'center',
                dataField: 'fracasIdentifier',
                caption: lang.FRACAS_IDENTIFIER
            },
            {
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang.CUSTOMER_NUM
            },
            {
                alignment: 'center',
                dataField: 'customerName',
                caption: lang.CUSTOMER_NAME
            },
            {
                alignment: 'center',
                dataField: 'customerAddr1',
                caption: lang.CUSTOMER_ADDRESS_1
            },
            {
                alignment: 'center',
                dataField: 'customerAddr2',
                caption: lang.CUSTOMER_ADDRESS_2
            },
            {
                alignment: 'center',
                dataField: 'customerAddr3',
                caption: lang.CUSTOMER_ADDRESS_3
            },
            {
                alignment: 'center',
                dataField: 'customerAddr4',
                caption: lang.CUSTOMER_ADDRESS_4
            },
            {
                alignment: 'center',
                dataField: 'customerCity',
                caption: lang.CUSTOMER_CITY
            },
            {
                alignment: 'center',
                dataField: 'customerState',
                caption: lang.CUSTOMER_STATE
            },
            {
                alignment: 'center',
                dataField: 'customerZip',
                caption: lang.CUSTOMER_ZIP_CODE
            },
            {
                alignment: 'center',
                dataField: 'customerType',
                caption: lang.CUSTOMER_TYPE
            },
            {
                alignment: 'center',
                dataField: 'customerPhone',
                caption: lang.CUSTOMER_PHONE
            },
            {
                alignment: 'center',
                dataField: 'customerFax',
                caption: lang.CUSTOMER_Fax
            },
            {
                alignment: 'center',
                dataField: 'customerCountry',
                caption: lang.CUSTOMER_COUNTRY
            },
            {
                alignment: 'center',
                dataField: 'customerEmail',
                caption: lang.CUSTOMER_EMAIL
            },
            {
                alignment: 'center',
                dataField: 'institution',
                caption: lang.INSTITUTION
            },
            {
                alignment: 'center',
                dataField: 'customerContact',
                caption: lang.CUSTOMER_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'customerHostAddressId',
                caption: lang.CUSTOMER_HOST_ADDRESS_ID
            },
            {
                alignment: 'center',
                dataField: 'chType',
                caption: lang.CH_TYPE
            },
            
            {
                alignment: 'center',
                dataField: 'nextEscDate',
                dataType: "date",
                caption: lang.DATE_NEXT_ESC_DUE
            },
            {
                alignment: 'center',
                dataField: 'lastEscLoginid',
                caption: lang.LAST_ESC_ID
            },
            {
                alignment: 'center',
                dataField: 'chLotQty',
                caption: lang.LOT_QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'chQtyCh',
                caption: lang.COMPLAINT_QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getChTypeListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'typeCode',
                caption: lang.CH_TYPE
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.CH_TYPE_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'typeSrClass',
                caption: lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    static factory(dataService, $compile, $scope) {
        return new chListService(dataService, $compile, $scope);
    }
}

chListService.factory.$inject = ['dataService'];
export default chListService;
