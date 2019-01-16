// LINT_TAG 8D28E563FB37CC27539ED0E5FFE3573FD9D3EB3B5B03AAAB95D4D3992F59CEFA
'use strict';

class DmAssociatedPartNumbersService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getdmAssocPartNumist(params) {
        return this.dataService.getdmAssocPartNumist(params).then(result => result.data);
    }

    updateSavedmAssocPartNumberRecord(params) {
        return this.dataService.updateSavedmAssocPartNumberRecord(params).then(result => result.data);
    }

    deleteAssociatePartNumRecord(params) {
        return this.dataService.deleteAssociatePartNumRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let self = this;
        let columns = [
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'description',
                caption: lang.DESCRIPTION,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'designAuthority',
                caption: lang.DESIGN_AUTHORITY,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang.PART_GROUP,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'partCriticalityCode',
                caption: lang.PART_CRITICALITY_CODE,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'comodityCode',
                caption: lang.COMMODITY_CODE,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'buyer',
                caption: lang.BUYER,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'planner',
                caption: lang.PLANNER,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                allowEditing: false,
                cssClass:     'readonly',
                // calculateCellValue: function (data) {
                //     return self.dateToFrmtDate(data.dateModified);
                // }
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                allowEditing: false,
                cssClass:     'readonly'
            },
        ]
        return columns;
    }

    static factory(dataService) {
        return new DmAssociatedPartNumbersService(dataService);
    }
}

DmAssociatedPartNumbersService.factory.$inject = ['dataService'];
export default DmAssociatedPartNumbersService;