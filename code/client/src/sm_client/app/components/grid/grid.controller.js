// LINT_TAG 60A50E168482E008BC14C7AEDDB5721924384D007C3E385573DB66906EFB1B63
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import PivotGridController from '../pivotGrid/pivotGrid.controller';
import { setPivotGridConfigs } from '../pivotGrid/pivotGrid.controller';

function getColumnIndex ( columns, dataIndex ) {
    for ( let i = 0; i < columns.length; i++ ) {
        if ( columns[i].index == dataIndex ) {
            return i;
        }
    }
}

export function getGridInstance ( containerName ) {
    //$log.info( 'getGridInstance: ' + containerName );
    return $( '#' + containerName ).dxDataGrid( 'instance' );
}

export function activatePivotGrid ( thisGrid, lang, findFormLoaded, pivotGridContainer ) {
    let pivotbutton = {
        "location": "after",
        "widget":   "dxButton",
        "options":  {
            "hint":    lang.PIVOT_GRID,
            "icon":    "toolbox",
            "onClick": function ( e ) {
                if (findFormLoaded) {
                    findFormLoaded.pivotGrid = true;
                }
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    angular.element( '#pivotGrid' ).modal( 'show' );
                    //var pivotGridInstance = $( "#" + pivotGridContainer ).dxPivotGrid( "instance" );
                    var chartInstance = $("#pivotgridchartcontainer").dxChart("instance");
                    if (chartInstance) {
                        chartInstance.render();
                    }
                }, 0);
            }
        }
    };
    thisGrid.toolbarOptions.items.unshift( pivotbutton );
}

export function updatePivotGridConfig ( listGridData, pivotGridContainer, pageScope, globalConfigList, pivotGridContainerGeneric, columns ) {
    if (listGridData && pivotGridContainer && pageScope && globalConfigList && pivotGridContainerGeneric ) {
        pivotGridConfig = new PivotGridController().getPivotGridDefaultConfig(pivotGridContainer, pageScope, globalConfigList, pivotGridContainerGeneric);
        var pivotGridDataSource = new DevExpress.data.PivotGridDataSource({
            "store":  listGridData,
            "fields": columns
        });
        pivotGridDataSource._retrieveFields = false;
        pivotGridConfig.gridConfig.dataSource = pivotGridDataSource;
        pivotGridConfig.fieldChooserOptions.dataSource = pivotGridDataSource;
        var fieldchooser = $("#pivotgridfieldchoosercontainer").dxPivotGridFieldChooser("instance");
        if (fieldchooser) {
            fieldchooser.option("dataSource", pivotGridDataSource);
        }
        return pivotGridConfig;
    }
}

export function getQueryConfig ( thisGrid, pageScope, lang ) {
    thisGrid.toolbarOptions.items.unshift({
        "location": "after",
        "widget":   "dxButton",
        "options":  {
            "hint":    lang.QUERY_GRID_CONFIG,
            "icon":    "preferences",
            "onClick": function ( e ) {
                pageScope.$state.go( 'app.suppliermaster.supplierquery' );
            }
        }
    });
}

export function gridOption ( containerName, gridProperty, gridPropertyValue ) {
    getGridInstance( containerName ).option( gridProperty, gridPropertyValue );
}

export function gridSaveEditData ( containerName ) {
    $log.info( 'gridSaveEditData' );
    return getGridInstance( containerName ).saveEditData();
}

export function gridGetRow ( containerName ) {
    return getGridInstance( containerName ).saveEditData();
}

export function gridGetSelectedRowsData ( containerName ) {
    $log.info( 'gridGetSelectedRowsData' );
    return getGridInstance( containerName ).getSelectedRowsData()[0];
}

export function gridGetSelectedRowsDataAll ( containerName ) {
    $log.info( 'gridGetSelectedRowsDataAll :' + getGridInstance( containerName ).getSelectedRowsData() );
    return getGridInstance( containerName ).getSelectedRowsData();
}

export function gridAddRow ( containerName ) {
    $log.info( 'gridAddRow' );
    getGridInstance( containerName ).addRow();
}

export function gridFilter ( containerName, filterCriteria ) {
    $log.info( 'gridFilter' );
    getGridInstance( containerName ).filter( filterCriteria );
}

export function gridClearFilter ( containerName ) {
    $log.info( 'gridClearFilter' );
    getGridInstance( containerName ).clearFilter();
}

export function gridSelectRows ( containerName, keys, preserve ) {
    $log.info( 'gridSelectRows' );
    getGridInstance( containerName ).selectRows( keys, preserve );
}

export function gridSelectRowsNoPreserve ( containerName, keys ) {
    $log.info( 'gridSelectRowsNoPreserve' );
    getGridInstance( containerName ).selectRows( keys );
}

export function gridDeselectRows ( containerName, property, propertyValue ) {
    $log.info( 'gridDeselectRows' );
    getGridInstance( containerName ).deselectRows( property, propertyValue );
}

export function gridGetSelectedRowKeys ( containerName ) {
    $log.info( 'gridGetSelectedRowKeys' );
    return getGridInstance( containerName ).getSelectedRowKeys();
}

export function gridByKey ( containerName, property ) {
    $log.info( 'gridByKey' );
    return getGridInstance( containerName ).byKey( property );
}

export function gridEditCell ( containerName, property, propertyValue ) {
    $log.info( 'gridEditCell' );
    getGridInstance( containerName ).editCell( property, propertyValue );
}
export function gridSelectAll ( containerName ) {
    $log.info( 'gridSelectAll' );
    getGridInstance( containerName ).selectAll();
}
export function gridSelectRowsByIndexes ( containerName, arrayOfIndexes ) {
    $log.info( 'gridSelectRowsByIndexes' );
    getGridInstance( containerName ).selectRowsByIndexes( arrayOfIndexes );
}
export function gridSelectFirstRow ( containerName ) {
    $log.info( 'gridSelectFirstRow' );
    gridSelectRowsByIndexes( containerName, [ 0 ] );
}
export function gridPageIndex ( containerName, pageNo ) {
    $log.info( 'gridPageIndex' );
    getGridInstance( containerName ).pageIndex( pageNo );
}

export function gridScrollToRow ( containerName, rowIndex ) {
    if (rowIndex >= 0) {
        let dataGrid = getGridInstance(containerName);
        let scrollable = dataGrid.getScrollable();
        let selectedRowElements = dataGrid.getCellElement(rowIndex, 0);
        if (selectedRowElements) {
            setTimeout(() => {
                scrollable.scrollToElement(selectedRowElements.parent());
            }, 0);
        }
    }
}

export function gridGetRowIndexByKey ( containerName, currentRow ) {
    $log.info( 'gridGetRowIndexByKey' );
    return getGridInstance( containerName ).getRowIndexByKey( currentRow );
}
export function gridRefresh ( containerName ) {
    $log.info( 'gridRefresh' );
    getGridInstance( containerName ).refresh();
}

export function hideGridHeader ( containerName ) {
    $( '#' + containerName ).find( ".dx-datagrid-header-panel" ).hide();
}

export function gridDeleteRow ( containerName, rowIndex ) {
    getGridInstance( containerName ).deleteRow( rowIndex );
}

export function gridCloseEditCell ( containerName ) {
    $log.info( 'gridCloseEditCell' );
    return getGridInstance( containerName ).closeEditCell();
}

//Row double click
export function gridDoubleClick ( e ) {
    $log.info( 'gridDoubleClick' );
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
        if ( ( ( new Date() ) - component.clickTime ) < 300 ) {
            //Double click code
            $log.info( 'doubleClick', e );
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

//cell double click
export function gridCellDoubleClick ( e ) {
    $log.info( 'gridDoubleClick' );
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
        if ( ( ( new Date() ) - component.clickTime ) < 300 ) {
            //Double click code
            $log.info( 'doubleClick', e );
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

function initDragging ( gridInstance ) {
    $( ".dx-treeview-node-container" ).find( '.dx-treeview-node' ).draggable( {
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

    $( ".dx-treeview-node-container" ).find( '.dx-treeview-node' ).droppable( {
        "hoverClass": 'column-chooser-drop-hover',
        "drop":       function ( event, ui ) {
            let start = new Date().getTime();
            gridInstance.beginUpdate();
            let columnChooserView = gridInstance.getView( "columnChooserView" );
            let visibleColumns = columnChooserView._columnsController._columns;
            let draggingRowKey = getColumnIndex( visibleColumns, ui.draggable.data( "itemId" ) );
            let targetRowKey = getColumnIndex( visibleColumns, $( event.target ).data( "itemId" ) );

            let draggingIndex = null;
            let targetIndex = null;
            let dragginColumn = gridInstance.columnOption( ui.draggable.data( "itemId" ) );
            let targetColumn = gridInstance.columnOption( $( event.target ).data( "itemId" ) );

            draggingIndex = draggingRowKey;
            targetIndex = targetRowKey;
            var draggingDirection = ( targetColumn.visibleIndex < dragginColumn.visibleIndex ) ? 1 : -1;
            var moveTo = angular.copy( visibleColumns[targetColumn.visibleIndex] );
            for ( var dataIndex = 0; dataIndex < visibleColumns.length; dataIndex++ ) {
                if ( ( visibleColumns[dataIndex].visibleIndex > Math.min( targetColumn.visibleIndex, dragginColumn.visibleIndex ) ) && ( visibleColumns[dataIndex].visibleIndex < Math.max( targetColumn.visibleIndex, dragginColumn.visibleIndex ) ) ) {
                    let updatedIndex = visibleColumns[dataIndex].visibleIndex + draggingDirection;
                    visibleColumns[dataIndex].visibleIndex = updatedIndex;
                    // gridInstance.columnOption(visibleColumns[dataIndex].dataField, "visibleIndex", updatedIndex);
                }
            }
            visibleColumns[targetIndex].visibleIndex = visibleColumns[targetIndex].visibleIndex + draggingDirection;
            visibleColumns[draggingIndex].visibleIndex = moveTo.visibleIndex;
            // gridInstance.columnOption(visibleColumns[targetIndex].dataField, "visibleIndex",  visibleColumns[targetIndex].visibleIndex + draggingDirection);
            // gridInstance.columnOption(visibleColumns[draggingIndex].dataField, "visibleIndex",  moveTo.visibleIndex);
            let allOptions = gridInstance.option();
            allOptions.customizeColumns( visibleColumns, true );
            columnChooserView._updateList( true );
            gridInstance.option("columns", visibleColumns);
            end = new Date().getTime();
            time = end - start;
            console.log("D&D Time9: -" + time);
            gridInstance.endUpdate();
            end = new Date().getTime();
            time = end - start;
            console.log("D&D Time10: -" + time);
            gridInstance.refresh();
            end = new Date().getTime();
            time = end - start;
            console.log("D&D Time11: -" + time);

            // gridInstance.repaint();
        }
    } );
}

export  function isGridInGroupMode (dataGrid) {
    var colCount = 0, colNames = [];
    for (i = 0;i < dataGrid.columnCount();i++) {
        if (dataGrid.columnOption(i, "groupIndex") > -1) {
            colCount++;
            colNames.push(dataGrid.columnOption(i, "dataField"));
        }
    }
    return colNames.length > 0;
}

class GridController {
    constructor ( $stateParams, $state, $q, $scope ) {
        this.name = 'grid';
        this.gridDefaultConfig = null;
        //$(".recordNumInfoSelector").hide();
    }

    getGridDefaultConfig () {
        this.gridDefaultConfig = {
            "allowColumnReordering": true,
            "columnResizingMode":    'widget',
            "allowColumnResizing":   true,
            // "columnMinWidth":        100,
            "columnAutoWidth":       true,
            "columnChooser":         {
                "visible":        true,
                "enabled":        true,
                "height":         550,
                "width":          400,
                "mode":           'select',
                "emptyPanelText": 'A place to hide the columns'
            },
            "bindingOptions": {
                "dataSource": 'vm.results'
            },
            "editorOptions": {
                "inputAttr": {
                    'autocomplete': 'off'
                }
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
            "onContentReady":  ( e, showRecordNum ) => {
                console.info( `onContentReady super: ${e.element[0].id}` );
                let gridInstance = e.component;
                let columnChooserView = e.component.getView( "columnChooserView" );
                if ( !columnChooserView._popupContainer ) {
                    columnChooserView._initializePopupContainer();
                    columnChooserView.render();
                    columnChooserView._popupContainer.on( "shown", function ( f ) {
                        console.info( 'colum chooser open event' );
                        // updateColumnChooserData(gridInstance);
                        initDragging( gridInstance );
                    } );
                } else {
                    // updateColumnChooserData(gridInstance);
                    initDragging( gridInstance );
                }
                $(".dx-datagrid-column-chooser-button").click(function() {
                    if (!$(".dx-popup-normal").is(":visible")) {
                        $(".dx-popup-normal").show();
                    }
                });
                const gridContainer = e.element[0].id;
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
                //Change the color of filtered row
                var filteredIcons = e.element.find('.dx-header-row .dx-header-filter:not(.dx-header-filter-empty)');
                let sortOptions = gridInstance.getDataSource() ? gridInstance.getDataSource().sort() : null;
                let filterOptions = e.component.getCombinedFilter();
                $.each(filteredIcons, function(ind, item) {
                    //$(item).closest('td').addClass('.filterApplied');
                    $(item).closest('td').css('background-color', '#FAD6D3');   //Change to same color as filter-row
                    $(item).closest('td').css('color', '#000000');  //tipweb-hex-dark-clr
                });
                var notFilteredIcons = e.element.find('.dx-header-row .dx-header-filter.dx-header-filter-empty');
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

                            // Regex will take invalid XML characters ( Control Characters in range 0x0000-0x001F and 0x007F-0x009F ) and replace them with ""
                            // Change made in response to customer issue where a control character 0x001F made its way into their database. This prevented exported Excel workbooks from opening.
                            gridData[idx][columnList[i]] = gridData[idx][columnList[i]].toString().replace(/[\u0000-\u001F\u007F-\u009F]/g, "");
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
        DevExpress.ui.dxTreeView.defaultOptions( {
            "options": {
                "onInitialized": function ( e ) {
                    e.component.on( "contentReady", function ( args ) {
                        args.element
                            .find( ".dx-scrollable" )
                            .data( "dxScrollable" )
                            .option( "useNative", true );
                    } );
                }
            }
        } );
        DevExpress.ui.dxDateBox.defaultOptions( {
            "options": {
                "useMaskBehavior": true,
                "showClearButton": true,
            }
        } );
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

    closeModal ( modal ) {
        angular.element( '#' + modal ).modal( 'hide' );
    }
}

function updateColumnChooserData ( gridInstance ) {
    let columnChooserView = gridInstance.getView( "columnChooserView" );
    columnChooserView._updateList( true );
}

export function initGridStateStoring ( pageScope, gridContainer, genericConfigName ) {
    let config = {
        "enabled":       true,
        "savingTimeout": 5000,
        "type":          'custom',
        "customLoad":    () => {
            return pageScope.dataService.getGridLayout( pageScope.getUser(), genericConfigName, null );
        },
        "customSave": ( e ) => {
            return pageScope.dataService.setGridLayout( pageScope.getUser(), genericConfigName, null, e );
        }
    };
    return config;
}

export function getToolBarConfig ( thisGrid, pageScope, gridContainer, genericConfigName, globalConfigList, lang, qyeryButton, gridColumns ) {
    var dataGrid = thisGrid.component;
    let configList = globalConfigList[gridContainer] = [];
    /**Uncomment following code for filter builder */
    // let gridColumns = dataGrid._options.columns;
    // let popup = $("#popupContainer").dxPopup({
    //     title: "Filter Builder",
    //     deferRendering: false,
    //     contentTemplate: function($contentElement) {
    //         filterBuilder = $("<div/>").dxFilterBuilder({
    //             fields: gridColumns
    //         }).appendTo($contentElement).dxFilterBuilder("instance");

    //         $contentElement.dxScrollView({ direction: "both" });
    //     },
    //     onShowing: function() {
    //         if(filterBuilder.option("value") != dataGrid.filter())
    //             filterBuilder.option("value", dataGrid.filter());
    //     },
    //     toolbarItems: [
    //         {
    //             toolbar: "bottom",
    //             location: "after",
    //             widget: "dxButton",
    //             options: {
    //                 text: "OK",
    //                 onClick: function(e) {
    //                     var filter = filterBuilder.option("value");

    //                     dataGrid.filter(filter);
    //                     filterButton.option("type", filter ? "success" : "default");
    //                     clearFilterButton.option("disabled", !filter);
    //                     popup.hide();
    //                 }
    //             }
    //         },
    //         {
    //             toolbar: "bottom",
    //             location: "after",
    //             widget: "dxButton",
    //             options: {
    //                 text: "Cancel",
    //                 onClick: function(e) {
    //                     popup.hide();
    //                 }
    //             }
    //         }
    //     ]
    // }).dxPopup("instance");

    var toolbar = [
        {
            "location": "after",
            "widget":   "dxButton",
            "options":  {
                "hint":    lang.CLEAR_FILTERS,
                "icon":    "clearformat",
                "onClick": function ( e ) {
                    dataGrid.clearFilter();
                    pageScope.flashSelectedGridConfig(gridContainer, pageScope);
                }
            }
        },
        {
            "location": "after",
            "widget":   "dxSelectBox",
            "options":  {
                "width":         200,
                "items":         configList,
                "displayExpr":   "text",
                "valueExpr":     "value",
                // value: "config1",
                "onInitialized": function ( e ) {
                    pageScope.onInitializedGridConfigList( gridContainer, genericConfigName, configList, e.component );
                },
                "onValueChanged": function ( e ) {
                    pageScope.onValueChangedGridConfig( gridContainer, dataGrid, e.value );
                }
            }
        }, {
            "location": "after",
            "widget":   "dxButton",
            "options":  {
                "hint":    lang.SAVE_GRID_CONFIG,
                "icon":    "save",
                "onClick": function ( e ) {
                    angular.element( '#' + gridContainer + 'Config' ).modal( 'show' );
                }
            }
        }, {
            "location": "after",
            "widget":   "dxButton",
            "options":  {
                "hint":    lang.DELETE_GRID_CONFIG,
                "icon":    "trash",
                "onClick": function ( e ) {
                    pageScope.onGridConfigDeleteClick( gridContainer, false, pageScope, gridColumns );
                }
            }
        }
        /**Uncomment following code for filter builder */
        // ,  {
        //         location: "before",
        //         widget: "dxButton",
        //         options: {
        //             text: "Filter Builder",
        //             type: "success",
        //             icon: "filter",
        //             onClick: function(e) {
        //                 popup.show();
        //             },
        //             onInitialized: function(e) {
        //                 filterButton = e.component;
        //             }
        //         }
        //     }, {
        //         location: "before",
        //         widget: "dxButton",
        //         options: {
        //             text: "Clear Filter",
        //             onInitialized: function(e) {
        //                 clearFilterButton = e.component;
        //             },
        //             onClick: function(e) {
        //                 dataGrid.clearFilter();
        //                 filterBuilder.option("value", null);
        //                 e.component.option("disabled", true);
        //                 filterButton.option("type", "default");
        //             }
        //         }
        //     }
    ];
    if ( qyeryButton ) {
        toolbar.push({
            "location": "after",
            "widget":   "dxButton",
            "options":  {
                "hint":    lang.QUERY_SUPPLIER_MASTER,
                "icon":    "search",
                "onClick": function ( e ) {
                    pageScope.$state.go( 'app.suppliermaster.supplierquery' );
                }
            }
        });
        for ( var i = 0; i < toolbar.length; i++ ) {
            thisGrid.toolbarOptions.items.unshift( toolbar[i] );
        }
    } else {
        for ( var z = 0; z < toolbar.length; z++ ) {
            thisGrid.toolbarOptions.items.unshift( toolbar[z] );
        }
    }
}

export function focusGridCell(container, rowIndex, dataField) {
    let grid = getGridInstance(container);
    if (grid) {
        grid.focus(grid.getCellElement(rowIndex, dataField));
    }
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

export function scrollToSelectedListRowByPageIndex(dataGrid, rowIndex) {
    if ( rowIndex >= 0 ) {
        let pgSize = dataGrid.pageSize();
        let pageIndex = Math.floor( rowIndex / pgSize );
        if ( pageIndex !== dataGrid.pageIndex() ) {
            dataGrid.pageIndex( pageIndex );
        }
    }
}

export function updateGridColumns(gridContainer, columns, $timeout) {
    let dataGrid = getGridInstance(gridContainer);
    if (dataGrid) {
        dataGrid.beginUpdate();
        dataGrid.option('columns', columns);
        dataGrid.endUpdate();
        if ($timeout) {
            $timeout(() => {
                dataGrid.refresh();
                dataGrid.repaint();
            }, 100);
        } else {
            dataGrid.refresh();
            dataGrid.repaint();
        }
    }
}

export default GridController;
