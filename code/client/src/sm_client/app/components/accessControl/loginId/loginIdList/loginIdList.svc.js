// LINT_TAG F923A25C2B7B8E72457ABF1B61263199212819F1570599B39E3509425ABC4A52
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
        if ( dateObj ) {
            let date = new Date( dateObj );
            let str = "" + ( date.getMonth() + 1 );
            let pad = "00";
            let month = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getDate();
            let day = pad.substring( 0, pad.length - str.length ) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring( 0, pad.length - str.length ) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring( 0, pad.length - str.length ) + str;
            let amOrPm = hours >= 12 ? ' pm' : ' am';

            let frmtDate = ( month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }



    static factory ( dataService ) {
        return new loginIdListService( dataService );
    }
}

loginIdListService.factory.$inject = [ 'dataService' ];
export default loginIdListService;
