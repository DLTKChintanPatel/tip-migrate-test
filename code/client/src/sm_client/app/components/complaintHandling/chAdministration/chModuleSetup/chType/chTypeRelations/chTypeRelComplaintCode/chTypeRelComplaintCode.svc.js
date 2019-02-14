// LINT_TAG 253C65947FCE8019E242DD2329E1C772A478AE2FF246044056D09862BFAF1335
'use strict';

class ChTypeRelComplaintCodeService{
    constructor(dataService){
        this.dataService = dataService;
    }

    getChTypeToComplaintCodeList(params){
        return this.dataService.getChTypeToComplaintCodeList(params).then(result => result.data);
    }

    saveUpdateChTypeToComplaintCode(params){
        return this.dataService.saveUpdateChTypeToComplaintCode(params).then(result => result.data);
    }

    deleteChTypeToComplaintCode(params){
        return this.dataService.deleteChTypeToComplaintCode(params).then(result => result.data);
    }

    getGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'complaintCode',
                caption: lang.COMPLAINT_CODE
            },
            {
                alignment: 'center',
                dataField: 'description',
                caption: lang.DESCRIPTION,
                allowEditing: false,
                cssClass: 'readonly'
            },
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
            }
        ]
        return columns;
    }

    static factory(dataService){
        return new ChTypeRelComplaintCodeService(dataService);
    }
}

ChTypeRelComplaintCodeService.factory.$inject = ['dataService'];
export default ChTypeRelComplaintCodeService;