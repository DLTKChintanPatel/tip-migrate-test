// LINT_TAG FCD26CB87D6AB5F6A69422C04D475CC979740B722262B29B6625B0AD847583D
'use strict';

class ReceivingInspectionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateRiIdentificationRecord(params) {
        return this.dataService.updateRiIdentificationRecord(params).then(result => result.data);
    }

    saveRITransactList(params) {
        return this.dataService.saveRITransactList(params).then(result => result.data);
    }

    getRiCriteriaList(params) {
        return this.dataService.getRiCriteriaList(params).then(result =>  result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    getRiInstructionMemoText(params) {
        return this.dataService.getRiInstructionMemoText(params).then(result => result.data);
    }

    getRIIdent(params) {
        return this.dataService.getRIIdent(params).then(result => result.data);
    }

    riGetRiFirstArticle(params) {
        return this.dataService.riGetRiFirstArticle(params).then(result => result.data);
    }

    riSaveRiFirstArticle(params) {
        return this.dataService.riSaveRiFirstArticle(params).then(result => result.data);
    }

    saveRiResult(params) {
        return this.dataService.saveRiResult(params).then(result => result.data);
    }

    saveRiMaster(params) {
        return this.dataService.saveRiMaster(params).then(result => result.data);
    }

    riGetPurchasingDetail(params) {
        return this.dataService.riGetPurchasingDetail(params).then(result => result.data);
    }

    riReverseRiRecord(params) {
        return this.dataService.riReverseRiRecord(params).then(result => result.data);
    }

    saveOrUpdateSpcSession(request) {
        return this.dataService.saveOrUpdateSpcSession(request).then(result => result.data);
    }

    registerSpcNumResults(request) {
        return this.dataService.registerSpcNumResults(request).then(result => result.data);
    }

    getSpcSetup(request) {
        return this.dataService.getSpcSetup(request).then(result => result.data);
    }

    listSpcCriteria(request) {
        return this.dataService.listSpcCriteria(request).then(result => result.data);
    }

    getAllCustomElements(params) {
        return this.dataService.getAllCustomElements(params).then(result => result.data);
    }

    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation(params).then(result => result.data);
    }

    getSavedCustomElementDataForRi (params) {
        return this.dataService.getSavedCustomElementDataForRi(params).then(result => result.data);
    }

    saveCustomElementDataForRi (params) {
        return this.dataService.saveCustomElementDataForRi(params).then(result => result.data);
    }

    validateInspectionCompleteForInventoryList (params) {
        return this.dataService.validateInspectionCompleteForInventoryList(params).then(result => result.data);
    }

    getRiPwAdmin (params) {
        return this.dataService.getRiPwAdmin(params).then(result => result.data);
    }

    getItemMaster(params) {
        return this.dataService.getItemMaster(params).then(result => result.data);
    }

    getPurchasingDetailsColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'clauseCode',
            "caption":   lang.CLAUSE_ID
        },
        {
            "alignment": 'center',
            "dataField": 'clauseDesc',
            "caption":   lang.DESCRIPTION
        },
        ];
        return columns;
    }

    getModifyKeyDataColumns(lang, $compile, $scope) {
        return [ {
            "alignment":    "center",
            "dataField":    "beginningSn",
            "caption":      lang.SERIAL_NUMBER,
            "allowEditing": true
        },
        {
            "alignment":     "center",
            "dataField":     "dateCode",
            "caption":       lang.DATE_CODE,
            "allowEditing":  true,
            "customizeText": function (cell) {
                return cell.valueText.toUpperCase();
            }
        },
        {
            "alignment":     "center",
            "dataField":     "lotCode",
            "caption":       lang.LOT_CODE,
            "allowEditing":  true,
            "customizeText": function (cell) {
                return cell.valueText.toUpperCase();
            }
        },
        {
            "alignment":     "center",
            "dataField":     "heatCode",
            "caption":       lang.HEAT_CODE,
            "allowEditing":  true,
            "customizeText": function (cell) {
                return cell.valueText.toUpperCase();
            }
        },
        {
            "alignment":    "center",
            "dataField":    "manufacturer",
            "caption":      lang.MANUFACTURER,
            "allowEditing": true
        },
        {
            "alignment":    "center",
            "dataField":    "manufacturerDesc",
            "caption":      lang.MANUFACTURER_DESCRIPTION,
            "allowEditing": false
        },
        ];
    }

    getRiInventoryGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'inventoryItemNumber',
            "caption":   lang.INVENTORY_ITEM_NUMBER
        }, {
            "alignment": 'center',
            "dataField": 'shelfLifeExpirationDate',
            "caption":   lang.SHELF_LIFE_EXPIRATION_DATE
        }, {
            "alignment": 'center',
            "dataField": 'lotCode',
            "caption":   lang.LOT_CODE
        }, {
            "alignment": 'center',
            "dataField": 'receiverNum',
            "caption":   lang.RECEIVER_NUMBER
        }, {
            "alignment": 'center',
            "dataField": 'receiverShelfLife',
            "caption":   lang.SHELF_LIFE_EXPIRATION_DATE
        },
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new ReceivingInspectionService( dataService );
    }
}

ReceivingInspectionService.factory.$inject = [ 'dataService' ];
export default ReceivingInspectionService;
