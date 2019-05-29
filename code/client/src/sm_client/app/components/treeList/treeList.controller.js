// LINT_TAG AA7B6E5CBC8764E2FE2B93D6C5EBDC7BCD3392E79286EEB23E519B879132C947
'use strict';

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
                //let gridInstance = e.component;
                let columnChooserView = e.component.getView("columnChooserView");
                if (!columnChooserView._popupContainer) {
                    columnChooserView._initializePopupContainer();
                    columnChooserView.render();
                    columnChooserView._popupContainer.on("shown", function (evt) {
                        console.info('column chooser open event' + evt);
                    });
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

export default TreeListController;
