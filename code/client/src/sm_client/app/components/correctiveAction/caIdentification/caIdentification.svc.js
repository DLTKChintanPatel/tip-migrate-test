// LINT_TAG AB74422113BA979C18861AB2F8D510B44FB0347231890AD5539F063E107960D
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

    validateCaLinkedDocument ( params ) {
        return this.dataService.validateCaLinkedDocument( params ).then( result => result.data );
    }

    deleteCaLinkedDocument ( params ) {
        return this.dataService.deleteCaLinkedDocument( params ).then( result => result.data );
    }

    getWorkOrder ( params ) {
        return this.dataService.getWorkOrder( params ).then( result => result.data );
    }

    getItemMaster(params) {
        return this.dataService.getItemMaster(params).then(result => result.data);
    }

    getNcRecord(params) {
        return this.dataService.getNcRecord(params).then(result => result.data);
    }

    getCaLinkedDocumentGridColumns (lang) {
        return [
            {
                "alignment": 'center',
                "dataField": 'modLinkFrom',
                "dataType":  'string',
                "caption":   lang.MODULE
            },
            {
                "alignment": 'center',
                "dataField": 'modLinkNum',
                "dataType":  'string',
                "caption":   lang.DOCUMENT,
                "width":     "165px"
            },
            {
                "alignment": 'center',
                "dataField": 'ismaster',
                "dataType":  'boolean',
                "caption":   lang.IS_MASTER
            }
        ];
    }

    getCaTypeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "dataType":  'string',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "dataType":  'string',
                "caption":   lang.CA_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "dataType":  'string',
                "caption":   lang.TYPE_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'caTypeClass',
                "dataType":  'string',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    getCaTypeList () {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
        };
        return this.dataService.getCaTypeList( request ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new caIdentificationService( dataService );
    }
}

caIdentificationService.factory.$inject = [ 'dataService' ];
export default caIdentificationService;
