// LINT_TAG 80B68F3BF213C104F1E2939C3B9867BA7A662CA6046F4127B3012DD5E8667EF2
'use strict';

class dmParentDocumentService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    retriveDMDocuments(params){
        return this.dataService.retriveDMDocuments(params);
    }
    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveNcClosure(request){
        return this.dataService.saveNcClosure(request).then(result => result.data);
    }

    // getNcSerialMaster(request){
    //     return this.dataService.getNcSerialMaster(request).then(result => result.data);
    // }

    reassignNc(request){
        return this.dataService.reassignNc(request).then(result => result.data);
    }

    getAllocatedBasedOnLetterForCls(request){
        return this.dataService.getAllocatedBasedOnLetterForCls(request).then(result => result.data);
    }

    saveNcSerialClsPerLetterPerTracebility(request){
        return this.dataService.saveNcSerialClsPerLetterPerTracebility(request).then(result => result.data);
    }

    deleteNcSerialCls(request){
        return this.dataService.deleteNcSerialCls(request).then(result => result.data);
    }

    // validatePartNum(request){
    //     return this.dataService.validatePartNum(request).then(result => result.data);
    // }

    // validateSerialAllotment(request){
    //     return this.dataService.validateSerialAllotment(request).then(result => result.data);
    // }

    processToNextNcStatus(request){
        return this.dataService.processToNextNcStatus(request).then(result => result.data);
    }

    getNcRecord(request) {
        return this.dataService.getNcRecord(request).then(result => result.data);
    }

    getApprovalData(request){
        return this.dataService.getApprovalData(request).then(result => result.data);
    }

    getSerialAssignGridColumns(lang){
        let columns = [
          {
                alignment: 'center',
                dataField: 'keyword',
                caption: lang.KEYWORD,
                "allowEditing": true,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
            
        ];
        return columns;
    }
    getSavedCustomElementDataForNc ( request ) {
        return this.dataService.getSavedCustomElementDataForNc( request ).then( result => result.data );
    }

    saveCustomElementDataForNc ( request ) {
        return this.dataService.saveCustomElementDataForNc( request ).then( result => result.data );
    }

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }
    static factory ( dataService ) {
        return new dmParentDocumentService( dataService );
    }
}

dmParentDocumentService.factory.$inject = [ 'dataService' ];
export default dmParentDocumentService;
