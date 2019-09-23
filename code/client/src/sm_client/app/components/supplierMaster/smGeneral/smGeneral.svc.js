// LINT_TAG 1D7B096F14CED9831330FF607BDCF70D1D635FAD708529926224D6C6C43E1578
'use strict';
import $log from 'hlog';

class smGeneralService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveSmGeneral(smRecord) {
        return this.dataService.saveSmRecord(smRecord).then(result => result.data);
    }

    saveCaRecord(caRecord) {
        return this.dataService.saveCaIdentification(caRecord).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'qicCode',
                "caption":      lang.QIC_CODE,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'qicWeight',
                "caption":      lang.QIC_WEIGHT,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'rank',
                "caption":      lang.QIC_RANK,
                "dataType":     'number',
                "format":       "#,##0.##",
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'score',
                "caption":      lang.SCORE,
                "dataType":     'number',
                "format":       "#,##0.##",
                "allowEditing": false,
            }

        ];
        return columns;
    }

    static factory(dataService) {
        return new smGeneralService(dataService);
    }
}

smGeneralService.factory.$inject = [ 'dataService' ];
export default smGeneralService;
