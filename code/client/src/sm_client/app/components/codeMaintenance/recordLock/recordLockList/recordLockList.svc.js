// LINT_TAG 9431EE6DD87C9B960F85F17281CD483D6E25AACAF1D06D7D4100705995C7CD07
'use strict';

class RecordLockListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let self = this;
        let columns = [
            {
                alignment: 'center',
                dataField: 'lockSn',
                caption: lang.SEQUENCE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'lockValue',
                caption: lang.LOCK_VALUE
            },
            {
                alignment: 'center',
                dataField: 'lockBy',
                caption: lang.LOCKED_BY
            },
            {
                alignment: 'center',
                dataField: 'lockDate',
                caption: lang.DATE_LOCKED,
                calculateCellValue: function (data) {
                    return self.dateToFrmtDate(data.lockDate);
                }
            },
            {
                alignment: 'center',
                dataField: 'moduleCode',
                caption: lang.MODULE
            },
            {
                alignment: 'center',
                dataField: 'recordLocked',
                caption: lang.LOCK_STATUS
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'lockedForOffline',
                caption: lang.LOCKED_FOR_OFFLINE
            },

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
        return new RecordLockListService(dataService);
    }
}

RecordLockListService.factory.$inject = ['dataService'];
export default RecordLockListService;
