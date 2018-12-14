// LINT_TAG 35D6238F449579EC72C0D269D1DAB3ED126FF1D1C641960267938B1A78D20098
'use strict';
import $log from 'hlog';
import SpcPastResultsController from '../spcPastResults.controller'

class SpcPastResultsDetailsController extends SpcPastResultsController {
    constructor(spcPastResultsDetailsService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $location, $timeout, spcPastResultsService, messageDialogBoxService) {
        super("spcPastResultsDetails", spcPastResultsService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.spcPastResultsDetailsService = spcPastResultsDetailsService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.getChartConfig();
    }

    getChartConfig() {
        this.xBarChart = {
            dataSource: [
                {x:-10, y:4},
                {x:-8, y:9},
                {x:-6, y:-5},
                {x:-4, y:7},
                {x:-2, y:12},
                {x:0, y:3},
                {x:2, y:0},
                {x:4, y:-5},
                {x:6, y:-2}
            ],
            commonSeriesSettings: {
                argumentField: "x",
                valueField: "y",
                type: 'line',
                hoverMode: "allArgumentPoints",
                selectionMode: "allArgumentPoints",
                color: "#00ced1"
            },
            title: 'X Bar Chart',
            series: [
                {
                    name: 'YAXIS',
                    valueField: 'y',
                    type: 'line'
                }
            ],
            valueAxis: {
                min: -20,
                max: 20,
                constantLines: [
                    {
                        value: 17,
                        width: 2,
                        dashStyle: 'solid',
                        color: '#ff0000',
                        label: {
                            position: 'outside',
                            horizontalAlignment: 'right',
                            text: 'UCL' + ' 17'
                        }
                    },
                    {
                        value: -12,
                        width: 2,
                        dashStyle: 'solid',
                        color: '#ff0000',
                        label: {
                            position: 'outside',
                            horizontalAlignment: 'right',
                            text: 'LCL' + ' -12'
                        }
                    },
                    {
                        value: 2.5,
                        width: 2,
                        dashStyle: 'solid',
                        color: '#00FF00',
                        label: {
                            position: 'outside',
                            horizontalAlignment: 'right',
                            text: 'X' + ' 2.5'
                        }
                    }
                ]
            },
            legend: {
                verticalAlignment: "bottom",
                horizontalAlignment: "center",
                visible: false
            },
        };

        this.histogramChart = {
            dataSource: [
                {x:0, y:2},
                {x:1, y:5},
                {x:2, y:7},
                {x:3, y:12},
                {x:4, y:12},
                {x:5, y:10},
                {x:6, y:11},
                {x:7, y:7},
                {x:8, y:3},
                {x:9, y:2},
                {x:10, y:1}
            ],
            commonSeriesSettings: {
                argumentField: "x",
                valueField: "y",
                type: 'line',
                hoverMode: "allArgumentPoints",
                selectionMode: "allArgumentPoints",
                color: "#00ced1"
            },
            title: 'Histogram Chart',
            series: [
                {
                    name: 'YAXIS',
                    valueField: 'y',
                    type: 'bar'
                }
            ],
            valueAxis: {
                min: 0,
                max: 20
            },
            argumentAxis: {
                constantLines: [
                    {
                        value: 2,
                        width: 2,
                        dashStyle: 'longDash',
                        color: '#ff0000',
                        label: {
                            position: 'outside',
                            verticalAlignment: 'top'
                        }
                    },
                    {
                        value: 5,
                        width: 2,
                        dashStyle: 'longDash',
                        color: '#00FF00',
                        label: {
                            position: 'outside',
                            verticalAlignment: 'top'
                        }
                    },
                    {
                        value: 8,
                        width: 2,
                        dashStyle: 'longDash',
                        color: '#ff0000',
                        label: {
                            position: 'outside',
                            verticalAlignment: 'top'
                        }
                    }
                ]
            },
            customizePoint: function () {
                var color = this.argument <= 2 || this.argument>=8 ? '#bbb8b8' : '#00ced1';
        
                return {
                    color: color
                };
            },
            legend: {
                verticalAlignment: "bottom",
                horizontalAlignment: "center",
                visible: false
            },
        }

        this.runChart = {
            dataSource: [
                {x:-10, y:4},
                {x:-8, y:9},
                {x:-6, y:-5},
                {x:-4, y:7},
                {x:-2, y:12},
                {x:0, y:3},
                {x:2, y:0},
                {x:4, y:-5},
                {x:6, y:-2}
            ],
            commonSeriesSettings: {
                argumentField: "x",
                valueField: "y",
                type: 'line',
                hoverMode: "allArgumentPoints",
                selectionMode: "allArgumentPoints",
                color: "#00ced1"
            },
            commonAxisSettings: {
                grid: {
                    visible: true
                }
            },
            title: 'X Bar Chart',
            series: [
                {
                    name: 'YAXIS',
                    valueField: 'y',
                    type: 'line'
                }
            ],
            valueAxis: {
                min: -20,
                max: 20,
                constantLines: [
                    {
                        value: 17,
                        width: 2,
                        dashStyle: 'solid',
                        color: '#ff0000',
                        label: {
                            position: 'outside',
                            horizontalAlignment: 'right',
                            text: 'UCL' + ' 17'
                        }
                    },
                    {
                        value: -12,
                        width: 2,
                        dashStyle: 'solid',
                        color: '#ff0000',
                        label: {
                            position: 'outside',
                            horizontalAlignment: 'right',
                            text: 'LCL' + ' -12'
                        }
                    },
                    {
                        value: 2.5,
                        width: 2,
                        dashStyle: 'solid',
                        color: '#00FF00',
                        label: {
                            position: 'outside',
                            horizontalAlignment: 'right',
                            text: 'X' + ' 2.5'
                        }
                    }
                ]
            },
            legend: {
                verticalAlignment: "bottom",
                horizontalAlignment: "center",
                visible: false
            },
        };
    }
}

export default SpcPastResultsDetailsController;