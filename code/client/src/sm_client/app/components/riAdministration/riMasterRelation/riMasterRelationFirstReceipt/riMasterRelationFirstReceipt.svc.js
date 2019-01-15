// LINT_TAG 3FEEA1C611EE9F9CE2C2013586F90A1A81C326E4839385A6DDA5C5CB793B2304
'use strict';

class riMasterRelationFirstReceiptService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiFirstReceiptHistoryList(request){
        return this.dataService.getRiFirstReceiptHistoryList(request).then(result => result.data);
    }

    getFirstReceiptHistoryColumnsList(lang){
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
        return new riMasterRelationFirstReceiptService( dataService );
    }
}

riMasterRelationFirstReceiptService.factory.$inject = [ 'dataService' ];
export default riMasterRelationFirstReceiptService;
