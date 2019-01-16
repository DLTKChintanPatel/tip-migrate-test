// LINT_TAG 57ADE2136B64299692CAB19CA191A29DC67D0AC61B9B951088C0E950CC342621
'use strict';

class CaTypeRelApprovalGroupService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeApprGroupRelList(params) {
        return this.dataService.getCaTypeApprGroupRelList(params).then(result => result.data);
    }

    updateSaveCaApprGroupRelRecord(params) {
        return this.dataService.updateSaveCaApprGroupRelRecord(params).then(result => result.data);
    }

    deleteCaTypeApprGroupRelRecord(params) {
        return this.dataService.deleteCaTypeApprGroupRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let self = this;
        let columns = [
            {
                alignment: 'center',
                dataField: 'groupId',
                caption: lang.APPROVAL_GROUP
            },
            {
                alignment: 'center',
                dataField: 'asmntOrder',
                caption: lang.ASSIGNMENT_ORDER,
                dataType: 'number',
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'groupDesc',
                caption: lang.DESCRIPTION,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'locateCode',
                caption: lang.LOCATION_CODE,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                allowEditing: false,
                cssClass:     'readonly',
                calculateCellValue: function (data) {
                    return (data.dateModified ? self.dateToFrmtDate(data.dateModified) : '');
                }
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
            }
        ]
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

    static factory(dataService) {
        return new CaTypeRelApprovalGroupService(dataService);
    }
}

CaTypeRelApprovalGroupService.factory.$inject = ['dataService'];
export default CaTypeRelApprovalGroupService;