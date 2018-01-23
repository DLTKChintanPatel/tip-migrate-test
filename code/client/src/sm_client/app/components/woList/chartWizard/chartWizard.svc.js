'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class ChartWizardService {

    constructor(dataService) {
        this.dataservice = dataService;
    }

    getChartWizardGridColumns(lang){
        let columns = [
            {
                dataField: "actionEdit",
                width: 35,
                allowFiltering: false,
                allowSorting: false,
                cellTemplate: function (container, options) {
                    $('<i class="fa fa-pencil action-icon"></i>').appendTo(container);
                },
                caption: lang.EDIT
            },
            {
                dataField: "actionDeactivate",
                width: 50,
                allowFiltering: false,
                allowSorting: false,
                cellTemplate: function (container, options) {
                    if (options && options.data && options.data.rStatus === 'Y') {
                        $('<i class="fa fa-trash action-icon"></i>').appendTo(container);
                    } else {
                        $('<div class="deactivated-dataset"></div>').appendTo(container);
                    }
                },
                caption: lang.DELETE
            },
           {            
               alignment: 'left',
               dataField: 'description',
               caption: lang.CHART_NAME
           },
           {            
               alignment: 'left',
               dataField: 'scheduleValue',
               allowFiltering: true,
               caption: lang.DATASET_NAME
           }, 
           {
               alignment: 'left',
               dataField: 'lastModified',
               allowFiltering: false,
               caption: lang.CHART_TYPE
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
        return new ChartWizardService(dataService);
    }
}

ChartWizardService.factory.$inject = ['dataService'];
export default ChartWizardService;
