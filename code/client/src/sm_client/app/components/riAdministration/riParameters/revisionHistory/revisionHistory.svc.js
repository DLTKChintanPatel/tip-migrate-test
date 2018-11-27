// LINT_TAG 183675F7D01E8C51DD16A22F062D70BD8460FF06DD3839A103B588B00C7FB9EB
'use strict';

class RevisionHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'risetupSn',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'revisionDate',
                caption: lang.DATE_REVISED,
                calculateCellValue: (data) => {
                    let cellValue = (data) ? this.dateToFrmtDateDetailed(data.revisionDate) : '';
                    return cellValue;
                },
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            }
        ];
        return columns;
    }

    dateToFrmtDateDetailed(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let amOrPm = hours >= 12 ? ' pm' : ' am';

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }

    static factory(dataService) {
        return new RevisionHistoryService(dataService);
    }
}

RevisionHistoryService.factory.$inject = ['dataService'];
export default RevisionHistoryService;
