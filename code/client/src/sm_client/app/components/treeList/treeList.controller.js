// LINT_TAG 4A2895FE4E197882E2E0FEF0BD6C789C13586131EA4D257BF942CF76AD8D2ECB
'use strict';

function getColumnIndex ( columns, dataIndex ) {
    for ( let i = 0; i < columns.length; i++ ) {
        if ( columns[i].index == dataIndex ) {
            return i;
        }
    }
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

class TreeListController {
    constructor($stateParams, $state, $q, $scope) {
        this.name = 'treeList';
        this.gridDefaultConfig = null;
    }

    getGridDefaultConfig() {
        this.gridDefaultConfig = {
            "allowColumnReordering": true,
            "columnResizingMode":    'widget',
            "allowColumnResizing":   true,
            "columnAutoWidth":       true,
            "keyExpr":               "keyId",
            "parentIdExpr":          "parentId",
            "autoExpandAll":         true,
            "showRowLines":          true,
            "columnChooser":         {
                "visible":        true,
                "enabled":        true,
                "height":         180,
                "width":          400,
                "mode":           'select',
                "emptyPanelText": 'A place to hide the columns'
            },
            "bindingOptions": {
                "dataSource": 'vm.results'
            },
            "export": {
                "enabled":                 true,
                "fileName":                "DataFile",
                "allowExportSelectedData": true
            },
            "grouping": {
                "autoExpandAll": true,
            },
            "groupPanel": {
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
                "mode": "virtual"
            },
            "height":          500,
            "wordWrapEnabled": true,
            "onContentReady":  (e) => {
                console.info('onContentReady super');
                let gridInstance = e.component;
                let columnChooserView = e.component.getView("columnChooserView");
                if (!columnChooserView._popupContainer) {
                    columnChooserView._initializePopupContainer();
                    columnChooserView.render();
                    columnChooserView._popupContainer.on("shown", function (evt) {
                        console.info('column chooser open event' + evt);
                        initDragging( gridInstance );
                    });
                } else {
                    initDragging( gridInstance );
                }
            },
            "customizeColumns": (columns) => {
                columns.sort(function(column1, column2) {
                    return column1.visibleIndex - column2.visibleIndex;
                });
                for (let i = 0; i < columns.length; i++) {
                    columns[i].index = columns[i].visibleIndex;
                }
            }
        };
        DevExpress.ui.dxTreeView.defaultOptions({
            "options": {
                "onInitialized": function(e) {
                    e.component.on("contentReady", function(args) {
                        args.element
                            .find(".dx-scrollable")
                            .data("dxScrollable")
                            .option("useNative", true);
                    });
                }
            }
        });
        return this.gridDefaultConfig;
    }

    closeModal(modal) {
        angular.element('#' + modal).modal('hide');
    }
}

export function treeListDoubleClick ( e ) {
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

export function getTreeListInstance(containerName) {
    return $('#' + containerName).dxTreeList('instance');
}

// export function SelectRows ( element, keys, preserve ) {
//     $log.info( 'gridSelectRows' );
//     getGridInstance( containerName ).selectRows( keys, preserve );
// }

export function initTreeStateStoring ( pageScope, treeListContainer, genericConfigName ) {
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

export function getTreeToolBarConfig ( thisGrid, pageScope, treeListContainer, genericConfigName, globalConfigList, lang, qyeryButton ) {
    var dataGrid = thisGrid.component;
    let configList = globalConfigList[treeListContainer] = [];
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
                    pageScope.onInitializedGridConfigList( treeListContainer, genericConfigName, configList, e.component );
                },
                "onValueChanged": function ( e ) {
                    pageScope.onValueChangedGridConfig( treeListContainer, dataGrid, e.value );
                }
            }
        }, {
            "location": "after",
            "widget":   "dxButton",
            "options":  {
                "hint":    lang.SAVE_GRID_CONFIG,
                "icon":    "save",
                "onClick": function ( e ) {
                    angular.element( '#' + treeListContainer + 'Config' ).modal( 'show' );
                }
            }
        }, {
            "location": "after",
            "widget":   "dxButton",
            "options":  {
                "hint":    lang.DELETE_GRID_CONFIG,
                "icon":    "trash",
                "onClick": function ( e ) {
                    pageScope.onGridConfigDeleteClick( treeListContainer );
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

export default TreeListController;
