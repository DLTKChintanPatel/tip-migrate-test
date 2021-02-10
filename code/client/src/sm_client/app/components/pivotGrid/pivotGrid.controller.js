'use strict';
import $log from 'hlog';

class PivotGridController {
    constructor($stateParams, $state, $q, $scope) {
        this.name = 'pivotGrid';
        this.pivotGridDefaultConfig = null;
        this.pivotgridchartcontainer;
        this.pivotgridcontainer;
            }

    getPivotGridDefaultConfig() {
        var self = this;
        this.pivotGridDefaultConfig = {
            "gridConfig": {
                "onContentReady": function(e) {
                    console.log('onContentReady');
                        var chartInstance = $("#pivotgridchartcontainer").dxChart("instance");
                        e.component.bindChart(chartInstance);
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
                    }

        };

        return this.pivotGridDefaultConfig;
    }

    showFieldChooser() {
        var pivotGridInstance = $("#pivotgridcontainer").dxPivotGrid("instance");
        pivotGridInstance.getFieldChooserPopup().show();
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
