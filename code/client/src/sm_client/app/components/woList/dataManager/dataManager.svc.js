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
                dataField: "actionEdit",
                width: 70,
                allowFiltering: false,
                allowSorting: false,
                cellTemplate: function (container, options) {
                    $('<i class="fa fa-trash action-icon"></i>').appendTo(container);
                },
                caption: lang.EDIT || 'EDIT'
            },
            {
                dataField: "actionDeactivate",
                width: 70,
                allowFiltering: false,
                allowSorting: false,
                cellTemplate: function (container, options) {
                    $('<i class="fa fa-pencil action-icon"></i>').appendTo(container);
                },
                caption: lang.DELETE || 'DELETE'
            },
           {            
               alignment: 'left',
               dataField: 'description',
               caption: lang.DATASET_NAME
           },
           {            
               alignment: 'left',
               dataField: 'scheduleValue',
               allowFiltering: false,
               caption: lang.UPDATE_FREQUENCY
           }, 
           {
               alignment: 'left',
               dataField: 'lastModified',
               allowFiltering: false,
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
