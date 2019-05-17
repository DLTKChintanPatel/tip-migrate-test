// LINT_TAG AC8B1A255C76599C570AA60106B39FED325459D4F8EF7E7E4B8E3375F7DD7490
'use strict';
import $log from 'hlog';

class SpecificCalibrationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCommodityListGridColumns() {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   'Commodity Code'
            },
            {
                "alignment": 'center',
                "dataField": 'commDesc',
                "caption":   'Description'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   'Business Unit'
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new SpecificCalibrationListService(dataService);
    }
}

SpecificCalibrationListService.factory.$inject = [ 'dataService' ];
export default SpecificCalibrationListService;