// LINT_TAG 7BE26FBC64D97EBB4F8A5DEE12CD818FA0F3F59D53EAE15CB75306857286DB14
'use strict';
import $log from 'hlog';

class PivotGridController {
    constructor($stateParams, $state, $q, $scope) {
        this.name = 'pivotGrid';
        this.pivotGridDefaultConfig = null;
        this.pivotgridchartcontainer;
        this.pivotgridcontainer;
        this.types = [ "Bar", "Line", "Area", "Fullstackedline" ];
        this.currentType = this.types[0];

        this.charttypes = {
            "items":          this.types,
            "bindingOptions": {
                "value": "vm.currentType"
            }
        };

        this.closepivotmodel = {
            "icon":    "close",
            "onClick": function ( e ) {
                angular.element( '#pivotGrid' ).modal( 'hide' );
            },
        };
    }

    getPivotGridDefaultConfig(pivotGridContainer, pageScope, globalConfigList, pivotGridContainerGeneric) {
        let configList = globalConfigList[pivotGridContainer] = [];
        this.pivotGridDefaultConfig = {
            "gridConfig": {
                "onContentReady": function(e) {
                    console.log('onContentReady');
                        var chartInstance = $("#pivotgridchartcontainer").dxChart("instance");
                        e.component.bindChart(chartInstance);

                    var baseComponentHeight = $("#pivotGridDiv").height();
                    var rowCount = e.element.find(".dx-pivotgrid-vertical-headers").find("table")[0].rows.length;
                    var heightBasedOnRowCount = (((rowCount == 0) ? (rowCount + 3) : rowCount + 2) * 40);
                    if (heightBasedOnRowCount >= baseComponentHeight) {
                        e.component.option("height", baseComponentHeight);
                    } else {
                        e.component.option("height", 'auto');
                    }
                },
                "allowSortingBySummary": true,
                "allowFiltering":        true,
                "showBorders":           true,
                "showColumnGrandTotals": false,
                "showRowGrandTotals":    false,
                "showRowTotals":         false,
                "showColumnTotals":      false,
                "fieldChooser":          {
                    "enabled": true,
                    "height":  400
                },
                "export": {
                    "enabled": true
                }
            },
            "chartConfig": {
                "commonSeriesSettings": {
                    "type": "bar",
                },
                "tooltip": {
                    "enabled": true,
                },
                "size": {
                    "height": 320
                },
                "adaptiveLayout": {
                    "width": 450
                },
                "legend": {
                    "position":            'inside',
                    "horizontalAlignment": 'left',
                    "border":              { "visible": true }
                },
                "title":  "",
                "export": {
                    "enabled": true
                },
            },
            "fieldChooserOptions": {
                "texts": {
                    "allFields":    "All",
                    "columnFields": "Columns",
                    "dataFields":   "Data",
                    "rowFields":    "Rows",
                    "filterFields": "Filter"
                },
            },
            "deletePivConfig": {
                "icon":    "trash",
                "onClick": function ( e ) {
                    pageScope.onGridConfigDeleteClick( pivotGridContainer, false, pageScope );
                }
            },
            "savePivConfig": {
                "icon":    "save",
                "onClick": function ( e ) {
                    angular.element( '#' + pivotGridContainer + 'Config' ).modal( 'show' );
                }
            },
            "gridLayoutSelectConfig": {
                "width":         200,
                "items":         configList,
                "displayExpr":   "text",
                "valueExpr":     "value",
                // value: "config1",
                "onInitialized": function ( e ) {
                    pageScope.onInitializedGridConfigList( pivotGridContainer, pivotGridContainerGeneric, configList, e.component );
                },
                "onValueChanged": function ( e ) {
                    pageScope.onValueChangedGridConfig( pivotGridContainer, this.vm.pivotgridfieldchooser.dataSource, e.value );
                }
            }

        };

        return this.pivotGridDefaultConfig;
    }

    closeModal ( modal ) {
        angular.element( '#' + modal ).modal( 'hide' );
    }
}

export default PivotGridController;
