'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class DataManagerService {

    constructor(dataService) {
        this.dataservice = dataService;
    }

    getDataManagerGridColumns(lang){
        let columns = [
           {            
               alignment: 'left',
               dataField: 'description',
               caption: lang.DATASET_NAME
           },
           {            
               alignment: 'left',
               dataField: 'scheduleType',
               caption: lang.UPDATE_FREQUENCY
           }, 
           {
               alignment: 'left',
               dataField: 'lastModified',
               caption: lang.DATE_CREATED
           }
       ];
       return columns;
   }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DataManagerService(dataService);
    }
}

DataManagerService.factory.$inject = ['dataService'];
export default DataManagerService;
