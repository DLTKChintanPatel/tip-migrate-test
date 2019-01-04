'use strict';
import $log from 'hlog';

class DefaultCalibrationListService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCommodityListGridColumns() {
        let columns = [
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption: 'Commodity Code'
            }, 
            {
                alignment: 'center',
                dataField: 'commDesc',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
            }
        ];
        return columns;
    }
    
    static factory (dataService) {
        return new DefaultCalibrationListService(dataService);
    }
}

DefaultCalibrationListService.factory.$inject = ['dataService'];
export default DefaultCalibrationListService;