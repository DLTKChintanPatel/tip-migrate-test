// LINT_TAG 8C3E177BCF61D377E11DFE0A45D64B95695A4A12FCF452FB8FFE1B10A85D1463
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class DataManagerService {
    constructor(dataService) {
        this.dataservice = dataService;
    }

    getDataManagerGridColumns(lang) {
        let columns = [
            {
                "dataField":      "rStatus",
                "width":          35,
                "allowFiltering": false,
                "allowSorting":   true,
                "caption":        lang.STATUS,
                "visible":        false
            },
            {
                "dataField":      "actionEdit",
                "width":          35,
                "allowFiltering": false,
                "allowSorting":   false,
                "cellTemplate":   function (container, options) {
                    $('<i class="fa fa-pencil action-icon"></i>').appendTo(container);
                },
                "caption": lang.EDIT
            },
            {
                "dataField":      "actionDeactivate",
                "width":          50,
                "allowFiltering": false,
                "allowSorting":   false,
                "cellTemplate":   function (container, options) {
                    if (options && options.data && options.data.rStatus === 'A') {
                        $('<i class="fa fa-trash action-icon"></i>').appendTo(container);
                    } else {
                        $('<div class="deactivated-dataset"></div>').appendTo(container);
                    }
                },
                "caption": lang.DELETE
            },
            {
                "alignment":    'left',
                "dataField":    'description',
                "caption":      lang.DATASET_NAME,
                "allowSorting": true,
                "sortOrder":    'asc'
            },
            {
                "alignment":      'left',
                "dataField":      'scheduleValue',
                "allowFiltering": false,
                "caption":        lang.UPDATE_FREQUENCY
            },
            {
                "alignment":      'left',
                "dataField":      'lastModified',
                "allowFiltering": false,
                "caption":        lang.DATE_MODIFIED
            },
            {
                "alignment":      'left',
                "dataField":      'whoModified',
                "allowFiltering": false,
                "caption":        lang.WHO_MODIFIED
            }
        ];
        return columns;
    }

    getAllowedbusinessUnitList(params) {
        this.dataservice.getAllowedbusinessUnitList(params).then(result => result.data);
    }

    testQuery(params) {
        return this.dataservice.testQuery(params);
    }

    testDefinedQuery(params) {
        return this.dataservice.testDefinedQuery(params);
    }

    getColumnListForFreeForm(params) {
        return this.dataservice.getColumnListForFreeForm(params);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DataManagerService(dataService);
    }
}

DataManagerService.factory.$inject = [ 'dataService' ];
export default DataManagerService;
