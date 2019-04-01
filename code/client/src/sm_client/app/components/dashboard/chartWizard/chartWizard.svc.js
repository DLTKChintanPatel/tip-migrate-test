// LINT_TAG 7243D8A916FDA368286655E42EA852CDCB4393981E55403433FF991B5341CD89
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
                dataField: "rStatus",
                width: 35,
                allowFiltering: false,
                allowSorting: true,
                caption: lang.STATUS,
                visible: false,
                sortOrder: 'desc'
            },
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
                    if (options && options.data && options.data.rStatus === 'A') {
                        $('<i class="fa fa-trash action-icon"></i>').appendTo(container);
                    } else {
                        $('<div class="deactivated-dataset"></div>').appendTo(container);
                    }
                },
                caption: lang.DELETE
            },
            {
                alignment: 'left',
                dataField: 'chartName',
                caption: lang.CHART_NAME,
                allowSorting: true,
                sortOrder: 'asc'
            },
           {
            alignment: 'left',
            dataField: 'queryName',
            caption: lang.DATASET_NAME,
            allowSorting: true
            },
           {
               alignment: 'left',
               dataField: 'chartType',
               allowFiltering: false,
               allowSorting: false,
               caption: lang.CHART_TYPE
           },
           {
               alignment: 'left',
               dataField: 'lastModified',
               allowFiltering: false,
               allowSorting: false,
               dataType : 'date',
               caption: lang.DATE_MODIFIED
           },
           {
               alignment: 'left',
               dataField: 'whoModified',
               allowFiltering: false,
               allowSorting: false,
               caption: lang.WHO_MODIFIED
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
