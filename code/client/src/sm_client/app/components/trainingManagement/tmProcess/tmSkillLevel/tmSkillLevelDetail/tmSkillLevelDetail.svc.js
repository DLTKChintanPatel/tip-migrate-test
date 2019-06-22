// LINT_TAG AC7B89A3B4B26AAD0E600FD34D41D1DB4B0032054D200B27016BD04C083C18B6
'use strict';

class tmSkillLevelDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getTmSkillLevelHistoryList(request){
        return this.dataService.getRiFirstReceiptHistoryList(request).then(result => result.data);
    }

    getSkillLevelHistoryColumnsList(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType: "date",
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'useAsFirstRcpt',
                caption: lang.RECORD_USED_IN_FIRST_RECEIPT
            },
            {
                alignment: 'center',
                dataField: 'firstDate',
                dataType: "date",
                caption: lang.DATE_OF_FIRST_RECEIPT
            },
            {
                alignment: 'center',
                dataField: 'forceFOnNextR',
                caption: lang.MARK_INSPECTION_TYPE_OF_FIRST_RECEIPT_ON_NEXT_RECEIPT
            },
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new tmSkillLevelDetailService( dataService );
    }
}

tmSkillLevelDetailService.factory.$inject = [ 'dataService' ];
export default tmSkillLevelDetailService;
