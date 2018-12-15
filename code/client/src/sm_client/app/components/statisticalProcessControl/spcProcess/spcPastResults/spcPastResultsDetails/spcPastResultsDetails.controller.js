// LINT_TAG 346607D7BF630E64B94154D05E2B825C38F9F86B30699E2584E200B63A27EF1F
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
        this.xbarData = [];
        this.rangeData = [];
        this.runData = [];
        this.xbarBar = 0;
        this.rBar = 0;
        this.xucl = 0;
        this.xlcl = 0;
        this.rucl = 0;
        this.rlcl = 0;
        this.specMax = 0;
        this.target = 0;
        this.specMin = 0;
        this.xbarGraphMax = 0;
        this.xbarGraphMin = 0;
        this.rangeGraphMax = 0;
        this.rangeGraphMin = 0;
        this.runGraphMax = 0;
        this.runGraphMin = 0;
        this.subgroupRange = [0, 0];
        this.runRange = [0, 0];
        this.setupCharts();
    }

    setupCharts() {
        this.getSetup().then(success => {
            if(success) {
                this.xbarData = [];
                for(let i = 0; i < this.domain.originalData.length; i++) {
                    let subgroup = this.domain.originalData[i];
                    this.xbarData.push({x: i, y: subgroup.xbar});
                    this.rangeData.push({x: i, y: subgroup.range});
                }
                for(let i = 0; i < this.domain.points.length; i++) {
                    this.runData.push({x: i, y: this.domain.points[i].measure});
                }
                if(this.domain.originalData.length > 0) {
                    let lastSubgroup = this.domain.originalData[this.domain.originalData.length - 1];
                    this.xbarBar = lastSubgroup.xbarBar;
                    this.rBar = lastSubgroup.rBar;
                    this.xucl = lastSubgroup.xucl;
                    this.xlcl = lastSubgroup.xlcl;
                    this.rucl = lastSubgroup.rucl;
                    this.rlcl = lastSubgroup.rlcl;
                    this.xbarGraphMax = ((lastSubgroup.xucl - lastSubgroup.xbarBar) * 1.2) + lastSubgroup.xbarBar;
                    this.xbarGraphMin = ((lastSubgroup.xlcl - lastSubgroup.xbarBar) * 1.2) + lastSubgroup.xbarBar;
                    this.rangeGraphMax = ((lastSubgroup.rucl - lastSubgroup.rBar) * 1.2) + lastSubgroup.rBar;
                    this.rangeGraphMin = ((lastSubgroup.rlcl - lastSubgroup.rBar) * 1.2) + lastSubgroup.rBar;
                    let subgroupCount = lastSubgroup.numSubgroups;
                    if(!lastSubgroup.numSubgroups && this.setup.defaultSubgroups) {
                        subgroupCount = this.setup.defaultSubgroups;
                    } else {
                        subgroupCount = 25;
                    }
                    if (this.domain.originalData.length > subgroupCount) {
                        this.subgroupRange = [this.domain.originalData.length - subgroupCount, this.domain.originalData.length - 1];
                    } else {
                        this.subgroupRange = [0, this.domain.originalData.length - 1];
                    }
                }
                if(this.domain.points.length > 0) {
                    let lastPoint = this.domain.points[this.domain.points.length - 1];
                    this.specMax = lastPoint.specMax;
                    this.target = lastPoint.target;
                    this.specMin = lastPoint.specMin;
                    let runMax = this.domain.points[0].measure;
                    for(let point of this.domain.points) {
                        if(point.measure > runMax) {
                            runMax = point.measure;
                        }
                    }
                    let runMin = this.domain.points[0].measure;
                    for (let point of this.domain.points) {
                        if (point.measure < runMin) {
                            runMin = point.measure;
                        }
                    }
                    let middle = lastPoint.target;
                    if(middle === null || middle === undefined) {
                        middle = (runMax + runMin) / 2;
                    }
                    if (lastPoint.specMax !== null && lastPoint.specMax !== undefined) {
                        this.runGraphMax = ((lastPoint.specMax - middle) * 1.2) + middle;
                    } else {
                        this.runGraphMax = ((runMax - middle) * 1.2) + middle;
                    }
                    if (lastPoint.specMin !== null && lastPoint.specMin !== undefined) {
                        this.runGraphMin = ((lastPoint.specMin - middle) * 1.2) + middle;
                    } else {
                        this.runGraphMax = ((runMin - middle) * 1.2) + middle;
                    }
                    let subgroupCount = lastPoint.numSubgroups;
                    if(!lastPoint.numSubgroups && this.setup.defaultSubgroups) {
                        subgroupCount = this.setup.defaultSubgroups;
                    } else {
                        subgroupCount = 25;
                    }
                    if (this.domain.points.length > subgroupCount) {
                        this.runRange = [this.domain.points.length - subgroupCount, this.domain.points.length - 1];
                    } else {
                        this.runRange = [0, this.domain.points.length - 1];
                    }
                }
                this.getChartConfig();
            } else {
                console.log("FAILED TO GET SETUP!");
            }
        });
    }

    getSetup() {
        return new Promise((resolve, reject) => {
            let params = { businessUnit: this.userData.businessUnit };
            this.spcPastResultsDetailsService.listSpcSetups(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    resolve(false);
                } else if (data.spcSetupList.length > 0) {
                    this.setup = data.spcSetupList[0];
                    resolve(true);
                } else {
                    this.messageDialogBoxService.show(this.vari[0].NO_SPC_SETUP_AVAILABLE, this.enums.MESSAGE_DIALOG_BOX.OK);
                    resolve(false);
                }
            }).catch(err => reject(err));
        });
    }

    getChartConfig() {
        let xucl = this.xucl;
        let xlcl = this.xlcl;
        let rucl = this.rucl;
        let rlcl = this.rlcl;
        let specMax = this.specMax;
        let target = this.target;
        let specMin = this.specMin;
        this.xbarChart = {
            dataSource: this.xbarData,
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
            argumentAxis: {
                visualRange: this.subgroupRange
            },
            valueAxis: {
                visualRange: [this.xbarGraphMin, this.xbarGraphMax],
                constantLines: [
                    {
                        value: this.xucl,
                        width: 2,
                        dashStyle: 'solid',
                        color: '#ff0000',
                        label: {
                            position: 'outside',
                            horizontalAlignment: 'right',
                            text: `XUCL ${this.xucl}`
                        }
                    },
                    {
                        value: this.xlcl,
                        width: 2,
                        dashStyle: 'solid',
                        color: '#ff0000',
                        label: {
                            position: 'outside',
                            horizontalAlignment: 'right',
                            text: `XLCL ${this.xlcl}`
                        }
                    },
                    {
                        value: this.xbarBar,
                        width: 2,
                        dashStyle: 'solid',
                        color: '#00FF00',
                        label: {
                            position: 'outside',
                            horizontalAlignment: 'right',
                            text: `XBARBAR ${this.xbarBar}`
                        }
                    }
                ]
            },
            customizePoint: function () {
                return { color: this.value < xlcl || this.value > xucl ? '#ff0000' : '#00ced1' };
            },
            legend: {
                verticalAlignment: "bottom",
                horizontalAlignment: "center",
                visible: false
            },
            zoomAndPan: {
                argumentAxis: "both",
                valueAxis: "none"
            }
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
                type: 'bar',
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

        this.rangeChart = {
            dataSource: this.rangeData,
            commonSeriesSettings: {
                argumentField: "x",
                valueField: "y",
                type: 'line',
                hoverMode: "allArgumentPoints",
                selectionMode: "allArgumentPoints",
                color: "#00ced1"
            },
            title: 'Range Chart',
            series: [
                {
                    name: 'YAXIS',
                    valueField: 'y',
                    type: 'line'
                }
            ],
            argumentAxis: {
                visualRange: this.subgroupRange
            },
            valueAxis: {
                visualRange: [this.rangeGraphMin, this.rangeGraphMax],
                constantLines: [
                    {
                        value: this.rucl,
                        width: 2,
                        dashStyle: 'solid',
                        color: '#ff0000',
                        label: {
                            position: 'outside',
                            horizontalAlignment: 'right',
                            text: `RUCL ${this.rucl}`
                        }
                    },
                    {
                        value: this.rlcl,
                        width: 2,
                        dashStyle: 'solid',
                        color: '#ff0000',
                        label: {
                            position: 'outside',
                            horizontalAlignment: 'right',
                            text: `RLCL ${this.rlcl}`
                        }
                    },
                    {
                        value: this.rBar,
                        width: 2,
                        dashStyle: 'solid',
                        color: '#00FF00',
                        label: {
                            position: 'outside',
                            horizontalAlignment: 'right',
                            text: `RBAR ${this.rBar}`
                        }
                    }
                ]
            },
            customizePoint: function () {
                return { color: this.value < rlcl || this.value > rucl ? '#ff0000' : '#00ced1' };
            },
            legend: {
                verticalAlignment: "bottom",
                horizontalAlignment: "center",
                visible: false
            },
            zoomAndPan: {
                argumentAxis: "both",
                valueAxis: "none"
            }
        };

        let runChartConstantLines = [];
        if(this.specMax !== null && this.specMax !== undefined) {
            let maxLine = {
                value: this.specMax,
                width: 2,
                dashStyle: 'solid',
                color: '#ff0000',
                label: {
                    position: 'outside',
                    horizontalAlignment: 'right',
                    text: `SPEC MAX ${this.specMax}`
                }
            };
            runChartConstantLines.push(maxLine);
        }
        if(this.specMin !== null && this.specMin !== undefined) {
            let minLine = {
                value: this.specMin,
                width: 2,
                dashStyle: 'solid',
                color: '#ff0000',
                label: {
                    position: 'outside',
                    horizontalAlignment: 'right',
                    text: `SPEC MIN ${this.specMin}`
                }
            };
            runChartConstantLines.push(minLine);
        }
        if(this.target !== null && this.target !== undefined) {
            let targetLine = {
                value: this.target,
                width: 2,
                dashStyle: 'solid',
                color: '#00FF00',
                label: {
                    position: 'outside',
                    horizontalAlignment: 'right',
                    text: `TARGET ${this.target}`
                }
            };
            runChartConstantLines.push(targetLine);
        }

        this.runChart = {
            dataSource: this.xbarData,
            commonSeriesSettings: {
                argumentField: "x",
                valueField: "y",
                type: 'line',
                hoverMode: "allArgumentPoints",
                selectionMode: "allArgumentPoints",
                color: "#00ced1"
            },
            title: 'Run Chart',
            series: [
                {
                    name: 'YAXIS',
                    valueField: 'y',
                    type: 'line'
                }
            ],
            argumentAxis: {
                visualRange: this.runRange
            },
            valueAxis: {
                visualRange: [this.runGraphMin, this.runGraphMax],
                constantLines: runChartConstantLines
            },
            customizePoint: function () {
                return { color: this.value < xlcl || this.value > xucl ? '#ff0000' : '#00ced1' };
            },
            legend: {
                verticalAlignment: "bottom",
                horizontalAlignment: "center",
                visible: false
            },
            zoomAndPan: {
                argumentAxis: "both",
                valueAxis: "none"
            }
        };

        $('#xbarChart').dxChart(this.xbarChart);
        $('#histogramChart').dxChart(this.histogramChart);
        $('#rangeChart').dxChart(this.rangeChart);
        $('#runChart').dxChart(this.runChart);
    }
}

export default SpcPastResultsDetailsController;