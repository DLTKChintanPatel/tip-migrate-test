// LINT_TAG BBD535980895AFBFF95DF8941330BE26119CDC1CC9B66989F45298F03B96F0EC
'use strict';

class rskIdentificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveRskIdentification ( rskIdentificationData ) {
        return this.dataService.saveRskIdentification( rskIdentificationData ).then( result => result.data );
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

    getRskFactoryCodes ( params ) {
        return this.dataService.getRskFactoryCodes( params ).then( result => result.data );
    }

    getRskData ( data ) {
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
        return this.dataService.getRskRecord( request ).then( result => result.data );
    }

    getRskLinkedDocumentList ( params ) {
        return this.dataService.getRskLinkedDocumentList( params ).then( result => result.data );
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

    getRskLinkedDocumentGridColumns (lang) {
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

    getRskTypeListGridColumns ( lang ) {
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

    getRskTypeList () {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
        };
        return this.dataService.getRskTypeList( request ).then( result => result.data );
    }

    getAssociatedPartNumbersColumns(lang, self) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'caAssociatedParts.partNumber',
                "caption":      lang.PART_NUMBER,
                "allowEditing": self.caRecord && self.caRecord.caStatus == 'NEW' && self.domain.userHasEditAccess
            },
            {
                "alignment":    'center',
                "dataField":    'partDescription',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'partRevision',
                "caption":      lang.PART_REVISION,
                "allowEditing": false
            }
        ];
        return columns;
    }

    getRskAssociatedPartNumbersList(params) {
        return this.dataService.getRskAssociatedPartNumbersList(params).then(result => result.data);
    }

    saveRskAssociatedPartNumber(params) {
        return this.dataService.saveRskAssociatedPartNumber(params).then(result => result.data);
    }

    deleteCaAssociatedPartNumber(params) {
        return this.dataService.deleteCaAssociatedPartNumber(params).then(result => result.data);
    }

    getPartNumberList(params) {
        return this.dataService.getPartNumberList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new rskIdentificationService( dataService );
    }
}

rskIdentificationService.factory.$inject = [ 'dataService' ];
export default rskIdentificationService;
