// LINT_TAG BA4FADFF04FD2A8B8CD76605046AA4B96669ACDC3E0C9984FCEA4F62561C3BA5
'use strict';

class securityGroupListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'securityGroup',
                caption: lang.SECURITY_GROUP
            },
            {
                alignment: 'center',
                dataField: 'securityDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'managePublicGridSettings',
                caption: lang.MANAGE_PUBLIC_GRID_SETTINGS
            }, {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED
            },
        ];
        return columns;
    }

    getAllBusinessUnitsGridColumns(lang){
        let columns = [{
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'allowAccess',
                caption: lang.ALLOW_ACCESS
            },
            {
                alignment: 'center',
                dataField: 'securityGroup',
                caption: lang.SECURITY_GROUP
            },
            {
                alignment: 'center',
                dataField: 'securityDesc',
                caption: lang.DESCRIPTION
            }
        ];
        return columns;
    }

    getAuditTrailGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'securityGroup',
                caption: lang.SECURITY_GROUP
            },
            {
                alignment: 'center',
                dataField: 'securityDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'managePublicGridSettings',
                caption: lang.MANAGE_PUBLIC_GRID_SETTINGS
            },
            {
                alignment: 'center',
                dataField: 'recordStatus',
                caption: lang.RECORD_STATUS
            }
        ];
        return columns;
    }

    getAllBusinessUnitsData(params){
        return this.dataService.getAllBusinessUnitsDataForSecurityGroup(params).then(result => result.data);
    }

    getAuditTrailData(params) {
        return this.dataService.getAuditTrailDataForSecurityGroup(params).then(result => result.data);
    }
    
    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        let str = "" + (date.getMonth() + 1);
        let pad = "00";
        let month = pad.substring(0, pad.length - str.length) + str;
        str = "" + date.getDate();
        let day = pad.substring(0, pad.length - str.length) + str;
        pad = "0000";
        str = "" + date.getFullYear();
        let year = pad.substring(0, pad.length - str.length) + str;
        let frmtDate = (month + '/' + day + '/' + year);
        return frmtDate;
    }

    dateToFrmtDateTime(dateObj) {
        return this.dateToFrmtDate(dateObj) + ' ' + this.dateToFrmtTime(dateObj);
    }

    dateToFrmtTime(dateObj) {
        let date = new Date(dateObj);
        let hours = date.getHours();
        let minutes = date.getMinutes();
        let seconds = date.getSeconds();
        let ampm = hours >= 12 ? 'pm' : 'am';
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        minutes = minutes < 10 ? '0' + minutes : minutes;
        seconds = seconds < 10 ? '0' + seconds : seconds;
        let strTime = hours + ':' + minutes + ':' + seconds + ' ' + ampm;
        return strTime;
    }


    static factory ( dataService ) {
        return new securityGroupListService( dataService );
    }
}

securityGroupListService.factory.$inject = [ 'dataService' ];
export default securityGroupListService;
