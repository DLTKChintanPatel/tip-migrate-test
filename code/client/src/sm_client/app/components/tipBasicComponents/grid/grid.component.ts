import { Component, Input, ViewChild, OnInit } from '@angular/core';
import lodash from 'lodash';
import DataSource from 'devextreme/data/data_source';
import { DxDataGridComponent } from 'devextreme-angular';
import { DxiColumnComponent } from 'devextreme-angular/ui/nested/column-dxi';

@Component({
  selector: 'tip-grid-angular',
  templateUrl: './grid.html'
})



export class GridComponent implements OnInit{
  @Input() results: Array<any>;
  @Input() gridConfig: GridConfig;
  @Input() gridContainer: String;
  @Input() stateGenericName: String;
  @Input() lang: any;
  gridDefaultConfig: GridConfig;
  dataSource : DataSource;
  @ViewChild(DxDataGridComponent) dataGrid: DxDataGridComponent;
  
  constructor() {
    
  }

  ngOnInit(): void {
    this.dataSource = new DataSource({
      "store":    this.results,
      "paginate": false
    });
  }

  getGridDefaultConfig () {
    this.gridDefaultConfig = {
        "columns": [],
        "allowColumnReordering": true,
        "columnResizingMode":    'widget',
        "allowColumnResizing":   true,
        "columnAutoWidth":       true,
        // TODO: migrate
        "columnChooser":         {
            "enabled":        true,
            "height":         550,
            "width":          400,
            "mode":           'select',
            "emptyPanelText": 'A place to hide the columns'
        },
        // "bindingOptions": {
        //     "dataSource": 'vm.results'
        // },
        // TODO: migrate
        // "editorOptions": {
        //     "inputAttr": {
        //         'autocomplete': 'off'
        //     }
        // },
        "export": {
            "enabled":                 true,
            "fileName":                "DataFile",
            "allowExportSelectedData": true
        },
        "grouping": {
            "autoExpandAll": true,
            "expandMode":    "rowClick"
        },
        "groupPanel": {
            "visible": true
        },
        "filterRow": {
            "visible": true
        },
        "headerFilter": {
            "visible":     true,
            "allowSearch": true
        },
        "sorting": {
            "mode": 'multiple'
        },
        "rowAlternationEnabled": true,
        "selection":             {
            "mode": 'single'
        },
        "paging": {
            "enabled": false
        },
        "scrolling": {
            "mode":            "virtual",
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        },
        "height":          500,
        "wordWrapEnabled": true,
        "cacheEnabled":    false,
        "onContentReady":  ( e, showRecordNum? ) => {
            console.info( `onContentReady super: ${e.element.id}` );
            let gridInstance = e.component;

            // TODO: migrate
            // let columnChooserView = e.component.getView( "columnChooserView" );
            // if ( !columnChooserView._popupContainer ) {
            //     columnChooserView._initializePopupContainer();
            //     columnChooserView.render();
            //     columnChooserView._popupContainer.on( "shown", function ( f ) {
            //         console.info( 'colum chooser open event' );
            //         // updateColumnChooserData(gridInstance);
            //         // initDragging( gridInstance );
            //     } );
            // } else {
            //     // updateColumnChooserData(gridInstance);
            //     // initDragging( gridInstance );
            // }
            // $(".dx-datagrid-column-chooser-button").click(function() {
            //     if (!$(".dx-popup-normal").is(":visible")) {
            //         $(".dx-popup-normal").show();
            //     }
            // });
            // const gridContainer = e.element[0].id;
            // // $(".recordNumInfoSelector").hide();
            // if (gridContainer != '{{vm.gridcontainer}}') {
            //     $("#" + gridContainer + "recordNumInfo").hide();
            //     if (showRecordNum) {
            //         if (e.component.totalCount() != null || e.component.totalCount() != undefined) {
            //             $("#" + gridContainer + "recordNumInfo").show();
            //             $("#" + gridContainer + "recordNum").val(e.component.totalCount());
            //         }
            //     }
            // }

            //TODO: migrate
            //Change the color of filtered row
            // var filteredIcons = e.element.find('.dx-header-row .dx-header-filter:not(.dx-header-filter-empty)');
            // let sortOptions = gridInstance.getDataSource() ? gridInstance.getDataSource().sort() : null;
            // let filterOptions = e.component.getCombinedFilter();
            // $.each(filteredIcons, function(ind, item) {
            //     //$(item).closest('td').addClass('.filterApplied');
            //     $(item).closest('td').css('background-color', '#FAD6D3');   //Change to same color as filter-row
            //     $(item).closest('td').css('color', '#000000');  //tipweb-hex-dark-clr
            // });
            // var notFilteredIcons = e.element.find('.dx-header-row .dx-header-filter.dx-header-filter-empty');
            // $.each(notFilteredIcons, function(ind, item) {
            //     //$(item).closest('td').removeClass('.filterApplied');
            //     if ((filteredIcons && filteredIcons.length > 0) || sortOptions || filterOptions) {
            //         $(item).closest('td').css('background-color', '#FAD6D3');   //Change to same color as filter-row
            //         $(item).closest('td').css('color', '#000000');  //tipweb-hex-dark-clr
            //     } else {
            //         $(item).closest('td').css('background-color', '#FFFFFF');   //tipweb-normal-clr
            //         $(item).closest('td').css('color', '#3178B9');
            //     }
            // });
            // gridInstance.beginUpdate();
            // let visibleColumns = gridInstance.getVisibleColumns();
            // if (visibleColumns && visibleColumns.length > 0) {
            //     visibleColumns.forEach(column => {
            //         if (!column.allowEditing) {
            //             gridInstance.columnOption(column.dataField, "cssClass", 'readonly');
            //         }
            //     });
            // }
            // gridInstance.endUpdate();
        },
        "onCellClick": (e) => {
            console.info( 'onCellClick super' );
            if (e && e.data && e.rowType == 'data' && e.column && e.column.dataType == 'date') {
                //38326 - Set todays date on cell double click
                if (gridCellDoubleClick(e)) {
                    if (e.row && e.row.isEditing && e.component) {
                        e.component.cellValue(e.rowIndex, e.column.dataField, new Date());
                    }
                }
            }
        },
        "customizeColumns": ( columns ) => {
            columns.sort( function ( column1, column2 ) {
                return column1.visibleIndex - column2.visibleIndex;
            } );
            for ( let i = 0; i < columns.length; i++ ) {
                columns[i].index = columns[i].visibleIndex;
            }
        },
        "onRowScroll": (e) => {
            console.info( 'onRowScroll super' );
            var scrollable = e.component.getView('rowsView')._scrollable;
            var selectedRowElements = e.component.element().find('tr.dx-selection');
            scrollable.scrollToElement(selectedRowElements);
        },
        "onExporting": (e) => {
            console.info( 'onExporting super' );
            let gridData = lodash.get(e, 'component._options.dataSource', []);
            try {
                if (gridData.length <= 0) {
                    gridData = e.component.getDataSource()._items;
                }
            } catch (ex) {
                gridData = [];
            }

            for ( let idx = 0; idx < gridData.length; idx++) {
                let columnList = Object.keys(gridData[idx]);

                for (let i = 0; i < columnList.length; i++) {
                //Removing null character from string data only
                    if (typeof gridData[idx][columnList[i]] === "string") {
                        gridData[idx][columnList[i]] = gridData[idx][columnList[i]].toString().replace('\0', "");
                    }
                }
            }
            e.component._options.dataSource = gridData;
        },
        "onContextMenuPreparing": function(e) {
            let dataGrid = e.component;
            if (e.target == "header" && dataGrid && isGridInGroupMode(dataGrid)) {
                // e.items can be undefined
                if (!e.items) e.items = [];
                if (e.column.dataType == 'number') {
                    const groupContextMenus = [
                        { "text": "Sum", "summaryType": 'sum' },
                        { "text": "Avg", "summaryType": 'avg' },
                        { "text": "Count", "summaryType": 'count' },
                        { "text": "Min", "summaryType": 'min' },
                        { "text": "Max", "summaryType": 'max' },
                    ];
                    groupContextMenus.forEach(groupContextMenu => {
                        e.items.push({
                            "text":        groupContextMenu.text,
                            "onItemClick": function() {
                                let groupItems = dataGrid.option("summary.groupItems");
                                if (!groupItems) {
                                    groupItems = [];
                                }
                                let groupItem = groupItems.find(r => r.column == e.column.dataField);
                                if (!groupItem) {
                                    groupItem = {
                                        "column":        e.column.dataField,
                                        "alignByColumn": true,
                                    };
                                    groupItems.push(groupItem);
                                }
                                groupItem.summaryType = groupContextMenu.summaryType,
                                dataGrid.option("summary.groupItems", groupItems);
                            }
                        });
                    });
                }
            }
        }
    };
    // DevExpress.ui.dxTreeView.defaultOptions( {
    //     "options": {
    //         "onInitialized": function ( e ) {
    //             e.component.on( "contentReady", function ( args ) {
    //                 args.element
    //                     .find( ".dx-scrollable" )
    //                     .data( "dxScrollable" )
    //                     .option( "useNative", true );
    //             } );
    //         }
    //     }
    // } );
    // DevExpress.ui.dxDateBox.defaultOptions( {
    //     "options": {
    //         "useMaskBehavior": true,
    //         "showClearButton": true,
    //     }
    // } );
    // DevExpress.ui.dxDataGrid.registerModule("columnChooserSorting", {
    //     "extenders": {
    //         "controllers": {
    //             "columns": {
    //                 "getChooserColumns": function() {
    //                     var result = this._columns;
    //                     result.sort(function(column1, column2) {
    //                         return column1.visibleIndex - column2.visibleIndex;
    //                     });
    //                     return result;
    //                 }
    //             }
    //         }
    //     }
    // });
    return this.gridDefaultConfig;
  }

  getGridInstance() {
    return this.dataGrid.instance;
  }
  
}


export interface Column {
  caption: string;
  dataField: string;
  alignment?: string;
  dataType?: string;
  calculateCellValue?: DxiColumnComponent['calculateCellValue'];
}

export interface GridConfig {
  columns: Array<Column>;
  allowColumnReordering: boolean; 
  columnResizingMode: string; 
  allowColumnResizing: boolean; 
  columnAutoWidth: boolean; 
  columnChooser: { visible?: boolean; enabled: boolean; height: number; width: number; mode: string; emptyPanelText: string; }; 
  bindingOptions?: { dataSource: string; }; 
  // editorOptions: { inputAttr: { autocomplete: string; }; }; 
  export: { enabled?: boolean; fileName?: string; allowExportSelectedData?: boolean; }; 
  grouping: { autoExpandAll: boolean; expandMode: string; }; 
  groupPanel: { visible: boolean; }; filterRow: { visible: boolean; }; 
  headerFilter: { visible: boolean; allowSearch: boolean; }; 
  sorting: { mode: string; }; 
  rowAlternationEnabled: boolean; 
  selection: { mode: string; }; 
  paging: { enabled: boolean; }; 
  scrolling: { mode?: string; showScrollbar?: string; useNative?: boolean; scrollByContent?: boolean; scrollByThumb?: boolean; }; 
  height: number; wordWrapEnabled: boolean; cacheEnabled: boolean; 
  onContentReady: (e: any, showRecordNum?: any) => void; 
  onCellClick: (e: any) => void; 
  customizeColumns: (columns: any) => void; 
  onRowScroll: (e: any) => void; 
  onExporting: (e: any) => void; 
  onContextMenuPreparing: (e: any) => void; 
  onRowClick?: (e: any) => void; 
}

export function gridDoubleClick ( e ) {
  // $log.info( 'gridDoubleClick' );
  var component = e.component;
  var idx = e.dataIndex;

  if ( !component.clickCount ) {
      component.clickCount = 1;
      component.clickIdx = idx;
  } else if ( component.clickIdx == idx ) {
      component.clickCount = component.clickCount + 1;
  } else {
      component.clickCount = 1;
      component.clickIdx = idx;
  }

  if ( component.clickCount == 1 ) {
      // Capture clicktime on first click
      component.clickTime = new Date();

      /* Set a timer to clear the click info if no second click occurs within the interval...
          should be just longer than your double click interval test */
      setTimeout( function () {
          component.clickTime = 0; component.clickCount = 0;
      }, 350 );
  } else if ( component.clickCount == 2 ) {
      // Check your click interval.
      if ( ( ( new Date().getTime() ) - component.clickTime ) < 300 ) {
          //Double click code
          // $log.info( 'doubleClick', e );
          component.clickCount = 0;
          component.clickTime = 0;
          return true;
      }

      // Reset your click info
      component.clickCount = 0;
      component.clickTime = 0;
  }
  return false;
}

export function gridCellDoubleClick ( e ) {
  // $log.info( 'gridDoubleClick' );
  var component = e.component;
  var idx = e.column.dataField;

  if ( !component.clickCount ) {
      component.clickCount = 1;
      component.clickIdx = idx;
  } else if ( component.clickIdx == idx ) {
      component.clickCount = component.clickCount + 1;
  } else {
      component.clickCount = 1;
      component.clickIdx = idx;
  }

  if ( component.clickCount == 1 ) {
      // Capture clicktime on first click
      component.clickTime = new Date();

      /* Set a timer to clear the click info if no second click occurs within the interval...
          should be just longer than your double click interval test */
      setTimeout( function () {
          component.clickTime = 0; component.clickCount = 0;
      }, 350 );
  } else if ( component.clickCount == 2 ) {
      // Check your click interval.
      if ( ( ( new Date() ).getTime() - component.clickTime ) < 300 ) {
          //Double click code
          // $log.info( 'doubleClick', e );
          component.clickCount = 0;
          component.clickTime = 0;
          return true;
      }

      // Reset your click info
      component.clickCount = 0;
      component.clickTime = 0;
  }
  return false;
}

export function isGridInGroupMode (dataGrid) {
  var colCount = 0, colNames = [];
  for (let i = 0;i < dataGrid.columnCount();i++) {
      if (dataGrid.columnOption(i, "groupIndex") > -1) {
          colCount++;
          colNames.push(dataGrid.columnOption(i, "dataField"));
      }
  }
  return colNames.length > 0;
}

export function getGridInstance ( containerName ) {
    return (<any>$("#" + containerName)).dxDataGrid( 'instance' );
}
