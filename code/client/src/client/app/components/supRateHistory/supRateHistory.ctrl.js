'use strict';
import $log from 'hlog';
const INIT = new WeakMap();
const SERVICE = new WeakMap();
const TIMEOUT = new WeakMap();

class SupRateHistoryController {
  constructor (supRateHistoryService, $timeout, dataSvc) {
    $log.debug('SupRateHistoryController constructor');
    this.title = 'Sup Rate History';
    SERVICE.set(this, dataSvc);
    TIMEOUT.set(this, $timeout);
    INIT.set(this, () => {
      console.log("calling svc");
      SERVICE.get(this).getTasks()
        .then(tasks => {
          console.log("tasks", tasks);
          this.gridConfig = this.getGridConfig();
          this.gridConfig.dataSource = tasks;
        });
    });
    INIT.get(this)();
  }

  getGridConfig(){
    console.log("getting grid config");
    return {
            //dataSource: tasks
          //   columns: [
    			// { dataField: 'author', width: 125 },
          //       { dataField: 'title', allowGrouping: false },
    			// { dataField: 'year', width: 60, sortIndex: 0, sortOrder: 'asc', allowGrouping: false },
    			// { dataField: 'genre', visible: false },
    			// { dataField: 'price', width: 60, format: 'currency', precision: 2, visible: false, allowGrouping: false },
    			// { dataField: 'length', width: 65, allowGrouping: false },
    			// { dataField: 'format', width: 90 }
          //   ],
            columnChooser: { enabled: true },
            allowColumnReordering: true,
            sorting: { mode: 'multiple' },
            groupPanel: { visible: true, emptyPanelText: 'Drag a column header here to group grid records' },
            pager: { visible: true },
            paging: { pageSize: 7 },
            editing: {
                editEnabled: true,
                editMode: 'row',
                insertEnabled: true,
                removeEnabled: true
            },
            filterRow: { visible: true },
            searchPanel: { visible: true },
            selection: { mode: 'none' }
        };
  }
}



SupRateHistoryController.$inject = ['SupRateHistoryService', '$timeout', 'dataSvc'];
export { SupRateHistoryController };
