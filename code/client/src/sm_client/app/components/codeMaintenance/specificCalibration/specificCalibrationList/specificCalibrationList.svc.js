// LINT_TAG 30530B5EE6757E93D30757F191DC6EBE568EE7DFC6A74784CC75A16249B10F1B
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