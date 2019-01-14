// LINT_TAG 1A9BD9BF1AED65FBBFA236C8477F98454A41939BBBE51323C8433A5AB845BB52
'use strict';

class DmAssociatedChildDocumentService {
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
                dataField: 'childDmsn',
                caption: lang.CHILD_DM_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'childDocRev',
                caption: lang.CHILD_DM_REVISION,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'childTitile',
                caption: lang.CHILD_DM_TITLE,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'childDmStaus',
                caption: lang.CHILD_DM_STATUS,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'dmsn',
                caption: lang.PARENT_DM_NUMBER,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'docRev',
                caption: lang.PARENT_DM_REVISION,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'dmStaus',
                caption: lang.PARENT_DM_STATUS,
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
                    return self.dateToFrmtDate(data.dateModified);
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
                dataField: 'fileName',
                caption: lang.DOCUMENT,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.OWNED_BY_PARENT,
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

            let frmtDate = ( month + '/' + day + '/' + year);
            return frmtDate;
        } else {
            return null;
        }
    }

    static factory(dataService) {
        return new DmAssociatedChildDocumentService(dataService);
    }
}

DmAssociatedChildDocumentService.factory.$inject = ['dataService'];
export default DmAssociatedChildDocumentService;