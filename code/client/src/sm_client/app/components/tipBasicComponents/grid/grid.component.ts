import { Component, Input, ViewChild, OnInit, TemplateRef } from '@angular/core';
import lodash from 'lodash';
import { DxDataGridComponent } from 'devextreme-angular';
import { TipGridConfig } from './grid.types';
import { GridHelper } from './gridHelper.util';
import { hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { ShownEvent } from 'devextreme/ui/popup';
import dxDateBox from 'devextreme/ui/date_box';

export type TipGridDxTemplates = {
    templateName: string,
    template: TemplateRef<any>
}

@Component({
  selector: 'tip-grid-angular',
  templateUrl: './grid.html'
})
export class GridComponent implements OnInit{
  @Input() results: DxDataGridComponent["dataSource"];
  @Input() gridConfig: TipGridConfig<any>;
  @Input() gridContainer: string;
  @Input() stateGenericName: string;
  @Input() lang: any;
  @Input() gridHelper?: GridHelper;
  @Input() templates?: TipGridDxTemplates[]
  @ViewChild(DxDataGridComponent) dataGrid: DxDataGridComponent;
  warningMessage: string;
  
  constructor() {
    
  }

  ngOnInit(): void {
    if(!this.gridConfig) {
        this.gridConfig = GridComponent.getGridDefaultConfig<any>('gridContainer')
    }
  }

  static getGridDefaultConfig<T> (gridContainer: string, showRecordNum?: boolean) {
    const config: TipGridConfig<T> = {
        "columns": [],
        "allowColumnReordering": true,
        "columnResizingMode":    'widget',
        "allowColumnResizing":   true,
        "columnAutoWidth":       true,
        "columnChooser":         {
            "enabled":        true,
            "height":         550,
            "width":          400,
            "mode":           'select',
            "emptyPanelText": 'A place to hide the columns'
        },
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
        "onContentReady":  function ( e ) {
            console.info( `onContentReady super: ${gridContainer}` );
            let gridInstance = e.component;
            let columnChooserView = (e.component as any).getView( "columnChooserView" );
            if ( !columnChooserView._popupContainer ) {
                columnChooserView._initializePopupContainer();
                columnChooserView.render();
                columnChooserView._popupContainer.on( "shown", ( f: ShownEvent ) => {
                    console.info( 'colum chooser open event' );
                    // updateColumnChooserData(gridInstance);
                    initDragging( gridInstance, f.component.content() );
                } );
            } else {
                initDragging( gridInstance, columnChooserView._popupContainer.content() );
            }
            // $(".recordNumInfoSelector").hide();
            if (gridContainer != '{{vm.gridcontainer}}') {
                $("#" + gridContainer + "recordNumInfo").hide();
                if (showRecordNum) {
                    if (e.component.totalCount() != null || e.component.totalCount() != undefined) {
                        $("#" + gridContainer + "recordNumInfo").show();
                        $("#" + gridContainer + "recordNum").val(e.component.totalCount());
                    }
                }
            }
            // Change the color of filtered row
            var filteredIcons = $(e.element).find('.dx-header-row .dx-header-filter:not(.dx-header-filter-empty)');
            let sortOptions = gridInstance.getDataSource() ? gridInstance.getDataSource().sort() : null;
            let filterOptions = e.component.getCombinedFilter();
            $.each(filteredIcons, function(ind, item) {
                //$(item).closest('td').addClass('.filterApplied');
                $(item).closest('td').css('background-color', '#FAD6D3');   //Change to same color as filter-row
                $(item).closest('td').css('color', '#000000');  //tipweb-hex-dark-clr
            });
            var notFilteredIcons = $(e.element).find('.dx-header-row .dx-header-filter.dx-header-filter-empty');
            $.each(notFilteredIcons, function(ind, item) {
                //$(item).closest('td').removeClass('.filterApplied');
                if ((filteredIcons && filteredIcons.length > 0) || sortOptions || filterOptions) {
                    $(item).closest('td').css('background-color', '#FAD6D3');   //Change to same color as filter-row
                    $(item).closest('td').css('color', '#000000');  //tipweb-hex-dark-clr
                } else {
                    $(item).closest('td').css('background-color', '#FFFFFF');   //tipweb-normal-clr
                    $(item).closest('td').css('color', '#3178B9');
                }
            });
            gridInstance.beginUpdate();
            let visibleColumns = gridInstance.getVisibleColumns();
            if (visibleColumns && visibleColumns.length > 0) {
                visibleColumns.forEach(column => {
                    if (!column.allowEditing) {
                        gridInstance.columnOption(column.dataField, "cssClass", 'readonly');
                    }
                });
            }
            gridInstance.endUpdate();
        },
        "onCellClick": function (e) {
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
                (columns[i] as any).index = columns[i].visibleIndex;
            }
        },
        "onExporting": function(e) {
            console.info( 'onExporting super' );
            e.component.getDataSource().items()
            let gridData = lodash.get(e, 'component._options.dataSource', []);
            try {
                if (gridData.length <= 0) {
                    gridData = e.component.getDataSource().items();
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
            e.component.option("dataSource", gridData);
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
                                let groupItems = dataGrid.option("summary.groupItems") as any[];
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
    dxDateBox.defaultOptions( {
        "options": {
            "useMaskBehavior": true,
            "showClearButton": true,
        }
    } );
    return config;
  }

  getGridInstance() {
    return this.dataGrid.instance;
  }

  closeModal ( modal:string ) {
      hideModal( '#' + modal );
  }
  
}

function getColumnIndex ( columns, dataIndex ) {
    for ( let i = 0; i < columns.length; i++ ) {
        if ( columns[i].index == dataIndex ) {
            return i;
        }
    }
}

function initDragging ( gridInstance, popupContent ) {
    ($(popupContent).find( ".dx-treeview-node-container" ).find( '.dx-treeview-node' ) as any).draggable( {
        "cursor": "move",
        "helper": 'clone',
        "scroll": true,
        "start":  function ( event, ui ) {
            var $originalRow = $( this ),
                $clonedRow = ui.helper;
            var $originalRowCells = $originalRow.children(),
                $clonedRowCells = $clonedRow.children();
            for ( var i = 0; i < $originalRowCells.length; i++ ) {
                $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
            }
            $clonedRow
                .width( $originalRow.width() )
                .addClass( 'drag-helper' );
        }
    } );

    ($(popupContent).find( ".dx-treeview-node-container" ).find( '.dx-treeview-node' ) as any).droppable( {
        "hoverClass": 'column-chooser-drop-hover',
        "drop":       function ( event, ui ) {
            gridInstance.beginUpdate();
            let columnChooserView = gridInstance.getView( "columnChooserView" );
            let visibleColumns = columnChooserView._columnsController._columns;
            let draggingRowKey = getColumnIndex( visibleColumns, ui.draggable.data( "itemId" ) );
            let targetRowKey = getColumnIndex( visibleColumns, $( event.target ).data( "itemId" ) );

            let draggingIndex = null;
            let targetIndex = null;
            let draggingColumn = gridInstance.columnOption( ui.draggable.data( "itemId" ) );
            let targetColumn = gridInstance.columnOption( $( event.target ).data( "itemId" ) );

            draggingIndex = draggingRowKey;
            targetIndex = targetRowKey;
            var draggingDirection = ( targetColumn.visibleIndex < draggingColumn.visibleIndex ) ? 1 : -1;
            var moveTo = lodash.cloneDeep( visibleColumns[targetColumn.visibleIndex] );
            for ( var dataIndex = 0; dataIndex < visibleColumns.length; dataIndex++ ) {
                if ( ( visibleColumns[dataIndex].visibleIndex > Math.min( targetColumn.visibleIndex, draggingColumn.visibleIndex ) ) && ( visibleColumns[dataIndex].visibleIndex < Math.max( targetColumn.visibleIndex, draggingColumn.visibleIndex ) ) ) {
                    let updatedIndex = visibleColumns[dataIndex].visibleIndex + draggingDirection;
                    visibleColumns[dataIndex].visibleIndex = updatedIndex;
                }
            }
            visibleColumns[targetIndex].visibleIndex = visibleColumns[targetIndex].visibleIndex + draggingDirection;
            visibleColumns[draggingIndex].visibleIndex = moveTo.visibleIndex;
            let allOptions = gridInstance.option();
            allOptions.customizeColumns( visibleColumns, true );
            columnChooserView._updateList( true );
            gridInstance.option("columns", visibleColumns);
            gridInstance.endUpdate();
            gridInstance.refresh();

            // gridInstance.repaint();
        }
    } );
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

export function getAllSortOptions(dataGrid) {
    let sortOptions = [];
    if (dataGrid) {
        const dataSource = dataGrid.getDataSource();
        let groupOptions = dataSource ? dataSource.group() : [];
        let currentSortOptions = dataSource ? dataSource.sort() : [];
        if (groupOptions) {
            sortOptions.push(...groupOptions);
        }
        if (currentSortOptions) {
            sortOptions.push(...currentSortOptions);
        }
    }
    if (sortOptions.length == 0) {
        sortOptions = null;
    }
    return sortOptions;
}
