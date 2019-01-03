// LINT_TAG 234F00981A6956309374378E7234F1523800D76DB79F512B90CD92B7AD667DC1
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

    riGetPurchasingDetail(params) {
        return this.dataService.riGetPurchasingDetail(params).then(result => result.data);
    }

    riReverseRiRecord(params) {
        return this.dataService.riReverseRiRecord(params).then(result => result.data);
    }

    getPurchasingDetailsColumns(lang) {
        let columns = [{
                "alignment": 'center',
                "dataField": 'clauseCode',
                "caption": lang.CLAUSE_ID
            },
            {
                "alignment": 'center',
                "dataField": 'clauseDesc',
                "caption": lang.DESCRIPTION
            },
        ];
        return columns;
    }

   getModifyKeyDataColumns(lang, $compile, $scope) {
        return [{
                "alignment": "center",
                "dataField": "beginningSn",
                "caption": lang.SERIAL_NUMBER,
                "allowEditing": true
            }, 
            {
                "alignment": "center",
                "dataField": "dateCode",
                "caption": lang.DATE_CODE,
                "allowEditing": true,
                "customizeText": function (cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment": "center",
                "dataField": "lotCode",
                "caption": lang.LOT_CODE,
                "allowEditing": true,
                "customizeText": function (cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment": "center",
                "dataField": "heatCode",
                "caption": lang.HEAT_CODE,
                "allowEditing": true,
                "customizeText": function (cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment": "center",
                "dataField": "manufacturer",
                "caption": lang.MANUFACTURER,
                "allowEditing": true
            },
            {
                "alignment": "center",
                "dataField": "manufacturerDesc",
                "caption": lang.MANUFACTURER_DESCRIPTION,
                "allowEditing": false
            },
        ];
    }

    static factory ( dataService ) {
        return new ReceivingInspectionService( dataService );
    }
}

ReceivingInspectionService.factory.$inject = [ 'dataService' ];
export default ReceivingInspectionService;
