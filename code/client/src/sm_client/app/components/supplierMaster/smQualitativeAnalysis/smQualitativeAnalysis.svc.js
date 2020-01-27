// LINT_TAG AED70562A91548EE1669C1BF5E4FD264613E94AC5CFE78177F70B944D5C746E8
'use strict';
import $log from 'hlog';

class smQAService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // saveSmAddress(smIdntificationData) {
    //     return this.dataService.saveSmAddress(smIdntificationData).then(result => result.data);
    // }

    // validatePO(params) {
    //     return this.dataService.validatePO(params).then(result => result.data);
    // }

    getQualitativeAnalysisData(request) {
        return this.dataService.getQualitativeAnalysisData(request).then(result => result.data);
    }

    saveSmQICRanks(request) {
        return this.dataService.saveQualitativeAnalysisData(request).then(result => result.data);
    }

    getSrQicRanksAudit(request) {
        return this.dataService.getSrQicRanksAudit(request).then(result => result.data);
    }

    getListGridColumns(lang, viewonly) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'qicCode',
                "caption":      lang.QIC_CODE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'qicWeight',
                "caption":      lang.QIC_WEIGHT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'rank',
                "caption":      lang.QIC_RANK,
                "dataType":     'number',
                "format":       "#,##0.##",
                "allowEditing": !viewonly
            },
            {
                "alignment":    'center',
                "dataField":    'score',
                "caption":      lang.SCORE,
                "dataType":     'number',
                "format":       "#,##0.##",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "dataType":     'datetime',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "caption":      lang.REVISION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },

        ];
        return columns;
    }

    static factory(dataService) {
        return new smQAService(dataService);
    }
}

smQAService.factory.$inject = [ 'dataService' ];
export default smQAService;
