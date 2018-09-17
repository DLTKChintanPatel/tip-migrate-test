// LINT_TAG BA4FADFF04FD2A8B8CD76605046AA4B96669ACDC3E0C9984FCEA4F62561C3BA5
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
                dataField: 'loginid',
                caption: lang.LOGIN_ID
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'firstname',
                caption: lang.FIRST_NAME
            },
            {
                alignment: 'center',
                dataField: 'lastname',
                caption: lang.LAST_NAME
            },
            {
                alignment: 'center',
                dataField: 'dfltBusinessUnit',
                caption: lang.DEFAULT_BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'departmentNum',
                caption: lang.DEPARTMENT_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'supervisor',
                caption: lang.SUPERVISOR
            },
            {
                alignment: 'center',
                dataField: 'inspStampId',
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
                dataField: 'lastLoggedInDate',
                caption: lang.DATE_LAST_LOGGED_IN,
                calculateCellValue: function (data) {
                    return self.dateToFrmtDate(data.lastLoggedInDate);
                }
            },
            {
                alignment: 'center',
                dataField: 'failedLogins',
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
            },
            {
                alignment: 'center',
                dataField: 'loginidAlias',
                caption: lang.LOGIN_ALIAS
            },
            {
                alignment: 'center',
                dataField: 'personnelId',
                caption: lang.PERSONEL_ID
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
