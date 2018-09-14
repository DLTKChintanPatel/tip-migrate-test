// LINT_TAG 7E440520CAE46EB580382C3852C2C5F06646A0E48F343DBDFE5BC965DB4FB258
'use strict';

class loginIdListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
        let self = this;
        let columns = [
            {
                alignment: 'center',
                dataField: 'selected',
                caption: ''
            },
            {
                alignment: 'center',
                dataField: 'loginId',
                caption: lang.LOGIN_ID
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'firstName',
                caption: lang.FIRST_NAME
            },
            {
                alignment: 'center',
                dataField: 'lastName',
                caption: lang.LAST_NAME
            },
            {
                alignment: 'center',
                dataField: 'defaultBusinessUnit',
                caption: lang.DEFAULT_BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'deptNumber',
                caption: lang.DEPARTMENT_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'supervisor',
                caption: lang.SUPERVISOR
            },
            {
                alignment: 'center',
                dataField: 'inspectionStamp',
                caption: lang.INSPECTION_STAMP
            },
            {
                alignment: 'center',
                dataField: 'restrictAccessToCustomer',
                caption: lang.RESTRICT_ACCESS_TO_CUSTOMER
            },
            {
                alignment: 'center',
                dataField: 'customerName',
                caption: lang.CUSTOMER_NAME
            },
            {
                alignment: 'center',
                dataField: 'dateLastLoggedIn',
                caption: lang.DATE_LAST_LOGGED_IN,
                calculateCellValue: function (data) {
                    return self.dateToFrmtDate(data.dateLastLoggedIn);
                }
            },
            {
                alignment: 'center',
                dataField: 'failedLoginCount',
                caption: lang.FAILED_LOGIN_COUNT
            },
            {
                alignment: 'center',
                dataField: 'forceChangeNextLogin',
                caption: lang.FORCE_CHANGE_NEXT_LOGIN
            },
            {
                alignment: 'center',
                dataField: 'partBuyer',
                caption: lang.PART_BUYER
            },
            {
                alignment: 'center',
                dataField: 'partPlanner',
                caption: lang.PART_PLANNER
            }
        ];
        return columns;
    }

    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        var str = "" + (date.getMonth() + 1);
        var pad = "00";
        var month = pad.substring(0, pad.length - str.length) + str;
        str = "" + date.getDate();
        var day = pad.substring(0, pad.length - str.length) + str;
        pad = "0000";
        str = "" + date.getFullYear();
        var year = pad.substring(0, pad.length - str.length) + str;
        let frmtDate = (month + '/' + day + '/' +  year);
        return frmtDate;
    }



    static factory ( dataService ) {
        return new loginIdListService( dataService );
    }
}

loginIdListService.factory.$inject = [ 'dataService' ];
export default loginIdListService;
