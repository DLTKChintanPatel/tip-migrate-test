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

    getQualitativeAnanlysisData(request){
        return this.dataService.getQualitativeAnanlysisData(request).then(result => result.data);
    }

    saveSmQICRanks(request){
        return this.dataService.saveQualitativeAnanlysisData(request).then(result => result.data);
    }

    getListGridColumns(lang, viewonly){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'qicCode',
                caption: lang.QIC_CODE,
                allowEditing: false,
                cssClass: 'readonly'
            }, 
            {
                alignment: 'center',
                dataField: 'qicWeight',
                caption: lang.QIC_WEIGHT,
                allowEditing: false,
                cssClass: 'readonly'
            }, 
            {
                alignment: 'center',
                dataField: 'rank',
                caption: lang.QIC_RANK,
                dataType: 'number',
                format: "#,##0.##",
                allowEditing: !viewonly
            },
            {
                alignment: 'center',
                dataField: 'score',
                caption: lang.SCORE,
                dataType: 'number',
                format: "#,##0.##",
                allowEditing: false,
                cssClass: 'readonly'
            } 
            
        ];
        return columns;
    }

    static factory(dataService) {
        return new smQAService(dataService);
    }
}

smQAService.factory.$inject = ['dataService'];
export default smQAService;
