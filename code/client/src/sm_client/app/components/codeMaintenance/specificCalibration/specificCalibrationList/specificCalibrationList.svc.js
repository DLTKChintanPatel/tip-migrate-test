'use strict';
import $log from 'hlog';

<<<<<<< HEAD
class CommodityToCommonListService
=======
class SpecificCalibrationListService
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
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
<<<<<<< HEAD
        return new CommodityToCommonListService(dataService);
    }
}

CommodityToCommonListService.factory.$inject = ['dataService'];
export default CommodityToCommonListService;
=======
        return new SpecificCalibrationListService(dataService);
    }
}

SpecificCalibrationListService.factory.$inject = ['dataService'];
export default SpecificCalibrationListService;
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
