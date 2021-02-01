// LINT_TAG 870413830C6FD155F7D10E180BCC87893714C2D5EC5F6A92499943A1534CB49E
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
                    if (e.component.NAME != 'dxPivotGridFieldChooser') {
                        var chartInstance = $("#pivotgridchartcontainer").dxChart("instance");
                        e.component.bindChart(chartInstance);
                    }
                },
                "allowSortingBySummary": true,
                "allowFiltering":        true,
                "showBorders":           true,
                "showColumnGrandTotals": true,
                "showRowGrandTotals":    true,
                "showRowTotals":         false,
                "showColumnTotals":      false,
                "fieldChooser":          {
                    "enabled": false,
                },
                "export": {
                    "enabled": true
                }
            },
            "chartConfig": {
                "bindingOptions": {
                    "commonSeriesSettings.type": "vm.currentType"
                },
                "tooltip": {
                    "enabled": true,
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
                    self.onGridConfigDeleteClick( pivotGridContainer, false, pageScope );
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
