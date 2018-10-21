// LINT_TAG DE9195AB4D29B26BB4E0D7B88C52CAC5D6BD08F31407DD6F8496C86C7BCDF291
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
                caption: lang.PERSONNEL_ID
            },
            {
                alignment: 'center',
                dataField: 'showPartCost',
                caption: lang.SHOW_PART_COST,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.showPartCost == 'T' || data.showPartCost == true)? true: false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'printPartCost',
                caption: lang.PRINT_PART_COST,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.printPartCost == 'T' || data.printPartCost == true)? true: false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'rstatus',
                caption: lang.STATUS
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

    massUpdateAcIdBum(params) {
        return this.dataService.massUpdateAcIdBum(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new loginIdListService( dataService );
    }
}

loginIdListService.factory.$inject = [ 'dataService' ];
export default loginIdListService;
