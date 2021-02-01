// LINT_TAG 870413830C6FD155F7D10E180BCC87893714C2D5EC5F6A92499943A1534CB49E
'use strict';
import $log from 'hlog';

class PivotGridController {
    constructor($stateParams, $state, $q, $scope) {
        this.name = 'pivotGrid';
        this.pivotGridDefaultConfig = null;
        this.pivotgridchartcontainer;
        this.pivotgridcontainer;
        this.types = [ "bar", "line", "area", "fullstackedline", "pie" ];
        this.currentType = this.types[0];
    }

    getPivotGridDefaultConfig() {
        var self = this;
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
            },
            "chartConfig": {
                "bindingOptions": {
                    "commonSeriesSettings.type": "vm.currentType"
                },
                // "commonSeriesSettings": {
                //     "type": self.currentType,
                // },
                "tooltip": {
                    "enabled": true,
                },
                "legend": {
                    "position":            'inside',
                    "horizontalAlignment": 'left',
                    "border":              { "visible": true }
                },
                "title":  "",
                "series": [
                    {
                        "argumentField": "",
                        "valuefield":    "",
                    }
                ]
            },
            "fieldChooserOptions": {
                "texts": {
                    "allFields":    "All",
                    "columnFields": "Columns",
                    "dataFields":   "Data",
                    "rowFields":    "Rows",
                    "filterFields": "Filter"
                },
            }

        };

        return this.pivotGridDefaultConfig;
    }

    showFieldChooser() {
        var pivotGridInstance = $("#pivotgridcontainer").dxPivotGrid("instance");
        pivotGridInstance.getFieldChooserPopup().show();
    }

    getDefaults() {
        // need to load in saved data
    }
}

export function bindChart(thisGrid, pageScope, pivotConfig) {
    //var pivotGrid = thisGrid.component;
    var test = {
        "aa": {
            "onInitialized": function (e) {
                console.log("here");
            }
        }
    };
}

export default PivotGridController;
