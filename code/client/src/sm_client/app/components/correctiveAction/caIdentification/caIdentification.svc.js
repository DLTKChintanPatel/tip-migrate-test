// LINT_TAG 78AB8CDD1CE3F0710FB1C3B159DC11A3EA5D72BC5BD1277DE50FE621459319E5
'use strict';

class caIdentificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveCaIdentification ( caIdntificationData ) {
        return this.dataService.saveCaIdentification( caIdntificationData ).then( result => result.data );
    }

    validatePO ( params ) {
        return this.dataService.validatePO( params ).then( result => result.data );
    }

    validateSupplier ( params ) {
        return this.dataService.getSupplierName( params ).then( result => result.data );
    }

    getLocationCodes ( params ) {
        return this.dataService.getLocationCodeList( params ).then( result => result.data );
    }

    getCaFactoryCodes ( params ) {
        return this.dataService.getCaFactoryCodes( params ).then( result => result.data );
    }

    getCaData ( data ) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplierNumber": userData.restrictSupplier,
            "siteCode":       data.siteCode,
            "businessUnit":   userData.businessUnit,
            "casn":           data.casn,
            "typeRev":        data.typeRev,
            "caType":         data.caType,
            "loginId":        userData.loginId,
            "isCaViewOnly":   data.isCaViewOnly
        };
        return this.dataService.getCaRecord( request ).then( result => result.data );
    }

    getCaLinkedDocumentList ( params ) {
        return this.dataService.getCaLinkedDocumentList( params ).then( result => result.data );
    }

    updateSaveCaLinkedDocument ( params ) {
        return this.dataService.updateSaveCaLinkedDocument( params ).then( result => result.data );
    }

    deleteCaLinkedDocument ( params ) {
        return this.dataService.deleteCaLinkedDocument( params ).then( result => result.data );
    }

    getCaLinkedDocumentGridColumns (lang) {
        return [
            {
                "alignment": 'center',
                "dataField": 'modLinkFrom',
                "caption":   lang.MODULE
            },
            {
                "alignment": 'center',
                "dataField": 'modLinkNum',
                "caption":   lang.DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'ismaster',
                "dataType":  'boolean',
                "caption":   lang.IS_MASTER
            }
        ];
    }

    static factory ( dataService ) {
        return new caIdentificationService( dataService );
    }
}

caIdentificationService.factory.$inject = [ 'dataService' ];
export default caIdentificationService;
