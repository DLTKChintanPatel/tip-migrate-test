// LINT_TAG D25B6ED36D5F5952A8901EF3A7DED0CF9738C285D728D3C696E81F13C9887A9C
'use strict';
import $log from 'hlog';
import SpcPastResultsController from '../spcPastResults.controller'

let standaloneController = null;

class SpcPastResultsDetailsController extends SpcPastResultsController {
    constructor(spcPastResultsDetailsService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $location, $timeout, spcPastResultsService, messageDialogBoxService, spcPastResultsDomainStandalone) {
        //if(spcPastResultsDomainStandalone) {
        //    spcPastResultsDomain = spcPastResultsDomainStandalone;
        //}
        super("spcPastResultsDetails", spcPastResultsService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.spcPastResultsDetailsService = spcPastResultsDetailsService;
        this.parentScope = $scope.$parent.$parent;
        this.stateName = $state.current.name;
        let self = this;
        this.xbarData = [];
        this.rangeData = [];
        this.runData = [];
        this.xbarBar = 0;
        this.rbar = 0;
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
        this.histogramYMax = 0;
        this.histogramXMin = 0;
        this.histogramXMax = 0;
        this.histogramBins = [];
        this.subgroupRange = [0, 0];
        this.runRange = [0, 0];
        this.subgroupData = [];
        this.pointData = [];
        this.showingXbarSigmaZones = false;
        this.showingRangeSigmaZones = false;
        this.xbarChartExpanded = false;
        this.histogramChartExpanded = false;
        this.rangeChartExpanded = false;
        this.runChartExpanded = false;
        this.selectedSubgroupData = null;
        this.selectedPointData = null;
        for(let i = 0; i < this.domain.originalData.length; i++) {
            if(this.domain.originalData[i].critSn === this.domain.currentSelectedRecord.critSn) {
                this.subgroupData.push(this.domain.originalData[i]);
            }
        }
        for(let i = 0; i < this.domain.points.length; i++) {
            if(this.domain.points[i].critSn === this.domain.currentSelectedRecord.critSn) {
                this.pointData.push(this.domain.points[i]);
            }
        }
        this.getSetup().then(success => {
            if(success) {
                if(!this.domain.standalone) {
                    this.setupCharts();
                }
            } else {
                console.log(`SETUP NOT AVAILABLE`);
            }
        });
        $scope.$on('SPC_PAST_RESULTS_RECORD_CHANGED', () => { this.setupCharts(); })
        if(this.domain.standalone) {
            console.log('STANDALONE');
            standaloneController = this;
        } else {
            console.log('NOT STANDALONE');
        }
    }

    setupCharts() {
        this.xbarData = [];
        this.rangeData = [];
        for (let i = 0; i < this.subgroupData.length; i++) {
            let subgroup = this.subgroupData[i];
            let xbarViolation = false;
            let rangeViolation = false;
            let extraData = angular.copy(subgroup);
            if(this.setup.activateControlRules) {
                xbarViolation = subgroup.xbar1OutsideZoneA || subgroup.xbar2Of3SuccInZoneA || subgroup.xbar4Of5SuccInZoneB || subgroup.xbar8SuccInZoneC || subgroup.xbar6ConsTrend || subgroup.xbar14ConsAlt || subgroup.xbar8ConsNotInZoneC || subgroup.xbar15ConsInZoneC;
                rangeViolation = subgroup.range1OutsideZoneA || subgroup.range2Of3SuccInZoneA || subgroup.range4Of5SuccInZoneB || subgroup.range8SuccInZoneC || subgroup.range6ConsTrend || subgroup.range14ConsAlt || subgroup.range8ConsNotInZoneC || subgroup.range15ConsInZoneC;
            }
            extraData.xbarViolation = xbarViolation;
            extraData.rangeViolation = rangeViolation;
            this.xbarData.push({ x: i, y: subgroup.xbar, extraData: extraData });
            this.rangeData.push({ x: i, y: subgroup.range, extraData: extraData });
        }
        this.runData = [];
        for (let i = 0; i < this.pointData.length; i++) {
            this.runData.push({ x: i, y: this.pointData[i].measure, extraData: angular.copy(this.pointData[i]) });
        }
        let subgroupCount = this.setup.defaultSubgroups;
        if (!subgroupCount) {
            subgroupCount = 25;
        }
        if (this.subgroupData.length > 0) {
            let lastSubgroup = this.subgroupData[this.subgroupData.length - 1];
            this.xbarBar = lastSubgroup.xbarBar;
            this.rbar = lastSubgroup.rbar;
            this.xucl = lastSubgroup.xucl;
            this.xlcl = lastSubgroup.xlcl;
            this.rucl = lastSubgroup.rucl;
            this.rlcl = lastSubgroup.rlcl;
            this.xbarGraphMax = ((lastSubgroup.xucl - lastSubgroup.xbarBar) * 1.2) + lastSubgroup.xbarBar;
            this.xbarGraphMin = ((lastSubgroup.xlcl - lastSubgroup.xbarBar) * 1.2) + lastSubgroup.xbarBar;
            this.rangeGraphMax = ((lastSubgroup.rucl - lastSubgroup.rbar) * 1.2) + lastSubgroup.rbar;
            this.rangeGraphMin = ((lastSubgroup.rlcl - lastSubgroup.rbar) * 1.2) + lastSubgroup.rbar;
            if (this.subgroupData.length > subgroupCount) {
                this.subgroupRange = [this.subgroupData.length - subgroupCount, this.subgroupData.length - 1];
            } else {
                this.subgroupRange = [0, this.subgroupData.length - 1];
            }
        }
        if (this.pointData.length > 0) {
            let lastPoint = this.pointData[this.pointData.length - 1];
            this.specMax = lastPoint.specMax;
            this.target = lastPoint.target;
            this.specMin = lastPoint.specMin;
            let runMax = this.pointData[0].measure;
            for (let point of this.pointData) {
                if (point.measure > runMax) {
                    runMax = point.measure;
                }
            }
            let runMin = this.pointData[0].measure;
            for (let point of this.pointData) {
                if (point.measure < runMin) {
                    runMin = point.measure;
                }
            }
            let middle = lastPoint.target;
            if (middle === null || middle === undefined) {
                middle = (runMax + runMin) / 2;
            }
            let centerMax;
            let centerMin;
            if (lastPoint.specMax !== null && lastPoint.specMax !== undefined) {
                centerMax = lastPoint.specMax;
            } else {
                centerMax = runMax;
            }
            if (lastPoint.specMin !== null && lastPoint.specMin !== undefined) {
                centerMin = lastPoint.specMin;
            } else {
                centerMin = runMin;
            }
            this.runGraphMax = ((centerMax - middle) * 1.2) + middle;
            this.runGraphMin = ((centerMin - middle) * 1.2) + middle;
            let centerCount = 0;
            for (let i = 0; i < this.pointData.length; i++) {
                let y = this.pointData[i].measure;
                if (centerMin <= y && y <= centerMax) {
                    centerCount++;
                }
            }
            let centerBinCount = centerCount > 9 ? 9 : centerCount;
            if (centerBinCount % 2 == 0) {
                centerBinCount++;
            }
            this.histogramBins = [];
            let histogramBinSize = (centerMax - centerMin) / centerBinCount;
            this.histogramXMin = centerMin - (histogramBinSize / 2);
            this.histogramXMax = centerMax + (histogramBinSize / 2);
            this.histogramBins.push({ x: this.histogramXMin - (histogramBinSize / 2), y: 0 });
            for (let i = 0; i < centerBinCount; i++) {
                this.histogramBins.push({ x: centerMin + (histogramBinSize * (i + 0.5)), y: 0 });
            }
            this.histogramBins.push({ x: this.histogramXMax + (histogramBinSize / 2), y: 0 });
            for (let i = 0; i < this.pointData.length; i++) {
                let y = this.pointData[i].measure;
                if (y < centerMin) {
                    this.histogramBins[0].y++;
                } else if (y > centerMax) {
                    this.histogramBins[centerBinCount + 1].y++;
                } else {
                    this.histogramBins[1 + Math.floor(((y - centerMin) / (centerMax - centerMin)) * centerBinCount)].y++;
                }
            }
            this.histogramYMax = 0;
            for (let i = 0; i < centerBinCount + 2; i++) {
                if (this.histogramBins[i].y > this.histogramYMax) {
                    this.histogramYMax = this.histogramBins[i].y;
                }
            }
            // let sigma = (centerMax - centerMin) / 6;
            // let sigma2 = Math.pow(sigma, 2);
            let sigma = 1 / 3;
            let sigma2 = Math.pow(sigma, 2);
            let center = (centerMax + centerMin) / 2;
            let maxNormal = 1 / Math.sqrt(2 * Math.PI * sigma2);
            for (let i = 0; i < centerBinCount + 2; i++) {
                this.histogramBins[i].normalY = Math.pow(Math.E, -1 * (Math.pow((this.histogramBins[i].x - center) / ((centerMax - centerMin) / 2), 2) / (2 * sigma2))) / Math.sqrt(2 * Math.PI * sigma2) * (this.histogramYMax / maxNormal);
            }
            if (this.pointData.length > subgroupCount) {
                this.runRange = [this.pointData.length - subgroupCount, this.pointData.length - 1];
            } else {
                this.runRange = [0, this.pointData.length - 1];
            }
        }
        this.configCharts();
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

    loadData(params) {
        $log.info('loadData');
        return new Promise((resolve) => {
            this.spcPastResultsDetailsService.listSpcSubgroups(params).then(data => {
                $log.info('spcPastResultList: ', data);
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    resolve(false);
                } else {
                    this.spcPastResultsDetailsService.listSpcPoints(params).then(pointsData => {
                        if (pointsData.message) {
                            let warningMessage = this.vari[0][pointsData.message] ? this.vari[0][pointsData.message] : pointsData.message;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            resolve(false);
                        } else {
                            this.domain.gridData = data.spcSubgroupList;
                            this.domain.originalData = angular.copy(data.spcSubgroupList);
                            this.domain.currentRecordIndex = 0;
                            this.domain.currentSelectedRecord = {};
                            this.domain.points = pointsData.spcPointList;
                            this.domain.createMapSource();
                            resolve(true);
                        }
                    });
                }
            });
        });
    }

    configCharts() {
        this.configXbarChart();
        this.configHistogram();
        this.configRangeChart();
        this.configRunChart();
    }

    configXbarChart() {
        let xucl = this.xucl;
        let xlcl = this.xlcl;
        let zoneBUpper = this.xbarBar + ((this.xucl - this.xbarBar) * (2 / 3));
        let zoneBLower = this.xbarBar + ((this.xlcl - this.xbarBar) * (2 / 3));
        let zoneCUpper = this.xbarBar + ((this.xucl - this.xbarBar) * (1 / 3));
        let zoneCLower = this.xbarBar + ((this.xlcl - this.xbarBar) * (1 / 3));
        let constantLines;
        if(!this.showingXbarSigmaZones) {
            constantLines = [
                {
                    value: this.xucl,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#ff0000',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].XUCL} ${this.xucl}`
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
                        text: `${this.vari[0].XLCL} ${this.xlcl}`
                    }
                },
                {
                    value: this.xbarBar,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#00ff00',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].XBARBAR} ${this.xbarBar}`
                    }
                }
            ];
        } else {
            constantLines = [
                {
                    value: this.xucl,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#ff0000',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].ZONE_A} ${this.xucl}`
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
                        text: `${this.vari[0].ZONE_A} ${this.xlcl}`
                    }
                },
                {
                    value: zoneBUpper,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#0000ff',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].ZONE_B} ${zoneBUpper}`
                    }
                },
                {
                    value: zoneBLower,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#0000ff',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].ZONE_B} ${zoneBLower}`
                    }
                },
                {
                    value: zoneCUpper,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#0000ff',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].ZONE_C} ${zoneCUpper}`
                    }
                },
                {
                    value: zoneCLower,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#0000ff',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].ZONE_C} ${zoneCLower}`
                    }
                },
                {
                    value: this.xbarBar,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#00ff00',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].XBARBAR} ${this.xbarBar}`
                    }
                }
            ]
        }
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
            title: this.vari[0].XBAR_CHART,
            series: [
                {
                    name: 'YAXIS',
                    valueField: 'y',
                    tagField: 'extraData',
                    type: 'line'
                }
            ],
            argumentAxis: {
                visualRange: this.subgroupRange
            },
            valueAxis: {
                visualRange: [this.xbarGraphMin, this.xbarGraphMax],
                constantLines: constantLines
            },
            customizePoint: (point) => {
                return { color: point.tag.xbarViolation ? '#ff0000' : '#00ced1' };
            },
            onPointClick: (point) => {
                this.selectedSubgroupData = angular.copy(point.tag);
                angular.element('#xbarSubgroupInfo').modal('show');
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
        $('#xbarChartExpanded').dxChart(this.xbarChart);
    }

    configHistogram() {
        let histogramConstantLines = [];
        if(this.specMax !== null && this.specMax !== undefined) {
            let maxLine = {
                value: this.specMax,
                width: 2,
                dashStyle: 'longDash',
                color: '#ff0000',
                label: {
                    position: 'outside',
                    horizontalAlignment: 'right',
                    text: `${this.vari[0].SPEC_MAX} ${this.specMax}`
                }
            };
            histogramConstantLines.push(maxLine);
        }
        if(this.specMin !== null && this.specMin !== undefined) {
            let minLine = {
                value: this.specMin,
                width: 2,
                dashStyle: 'longDash',
                color: '#ff0000',
                label: {
                    position: 'outside',
                    horizontalAlignment: 'right',
                    text: `${this.vari[0].SPEC_MIN} ${this.specMin}`
                }
            };
            histogramConstantLines.push(minLine);
        }
        if(this.target !== null && this.target !== undefined) {
            let targetLine = {
                value: this.target,
                width: 2,
                dashStyle: 'longDash',
                color: '#00FF00',
                label: {
                    position: 'outside',
                    horizontalAlignment: 'right',
                    text: `${this.vari[0].TARGET} ${this.target}`
                }
            };
            histogramConstantLines.push(targetLine);
        }

        this.histogramChart = {
            dataSource: this.histogramBins,
            commonSeriesSettings: {
                argumentField: "x",
                hoverMode: "allArgumentPoints",
                selectionMode: "allArgumentPoints"
            },
            title: this.vari[0].HISTOGRAM_CHART,
            series: [
                {
                    name: 'YAXIS',
                    valueField: 'y',
                    type: 'bar',
                    color: "#00ced1"
                },
                {
                    name: 'NORMAL',
                    valueField: 'normalY',
                    type: 'line',
                    color: '#000000',
                    point: {
                        visible: false
                    }
                }
            ],
            valueAxis: {
                visualRange: [0, this.histogramYMax]
            },
            argumentAxis: {
                visualRange: [this.histogramXMin, this.histogramXMax],
                constantLines: histogramConstantLines
            },
            // customizePoint: function () {
            //     var color = this.argument < this.specMax || this.argument > this.specMax ? '#bbb8b8' : '#00ced1';
        
            //     return {
            //         color: color
            //     };
            // },
            legend: {
                verticalAlignment: "bottom",
                horizontalAlignment: "center",
                visible: false
            },
        }
        $('#histogramChart').dxChart(this.histogramChart);
        $('#histogramChartExpanded').dxChart(this.histogramChart);
    }

    configRangeChart() {
        let rucl = this.rucl;
        let rlcl = this.rlcl;
        let zoneBUpper = this.rbar + ((this.rucl - this.rbar) * (2 / 3));
        let zoneBLower = this.rbar + ((this.rlcl - this.rbar) * (2 / 3));
        let zoneCUpper = this.rbar + ((this.rucl - this.rbar) * (1 / 3));
        let zoneCLower = this.rbar + ((this.rlcl - this.rbar) * (1 / 3));
        let constantLines;
        if(!this.showingRangeSigmaZones) {
            constantLines = [
                {
                    value: this.rucl,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#ff0000',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].RUCL} ${this.rucl}`
                    }
                },
                {
                    value: this.rbar,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#00ff00',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].RBAR} ${this.rbar}`
                    }
                }
            ];
            if(this.rlcl > 0) {
                constantLines.push({
                    value: this.rlcl,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#ff0000',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].RLCL} ${this.rlcl}`
                    }
                });
            }
        } else {
            constantLines = [
                {
                    value: this.rucl,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#ff0000',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].ZONE_A} ${this.rucl}`
                    }
                },
                {
                    value: zoneBUpper,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#0000ff',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].ZONE_B} ${zoneBUpper}`
                    }
                },
                {
                    value: zoneCUpper,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#0000ff',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].ZONE_C} ${zoneCUpper}`
                    }
                },
                {
                    value: this.rbar,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#00ff00',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].RBAR} ${this.rbar}`
                    }
                }
            ];
            if(this.rlcl > 0) {
                constantLines.push({
                    value: this.rlcl,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#ff0000',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].ZONE_A} ${this.rlcl}`
                    }
                });
            }
            if(zoneBLower > 0) {
                constantLines.push({
                    value: zoneBLower,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#0000ff',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].ZONE_B} ${zoneBLower}`
                    }
                });
            }
            if(zoneCLower > 0) {
                constantLines.push({
                    value: zoneCLower,
                    width: 2,
                    dashStyle: 'solid',
                    color: '#0000ff',
                    label: {
                        position: 'outside',
                        horizontalAlignment: 'right',
                        text: `${this.vari[0].ZONE_C} ${zoneCLower}`
                    }
                });
            }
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
            title: this.vari[0].RANGE_CHART,
            series: [
                {
                    name: 'YAXIS',
                    valueField: 'y',
                    tagField: 'extraData',
                    type: 'line'
                }
            ],
            argumentAxis: {
                visualRange: this.subgroupRange
            },
            valueAxis: {
                visualRange: [this.rangeGraphMin, this.rangeGraphMax],
                constantLines: constantLines
            },
            customizePoint: (point) => {
                return { color: point.tag.rangeViolation ? '#ff0000' : '#00ced1' };
            },
            onPointClick: (point) => {
                this.selectedSubgroupData = angular.copy(point.tag);
                angular.element('#rangeSubgroupInfo').modal('show');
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
        $('#rangeChart').dxChart(this.rangeChart);
        $('#rangeChartExpanded').dxChart(this.rangeChart);
    }

    configRunChart() {
        let specMax = this.specMax;
        let target = this.target;
        let specMin = this.specMin;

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
                    text: `${this.vari[0].SPEC_MAX} ${this.specMax}`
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
                    text: `${this.vari[0].SPEC_MIN} ${this.specMin}`
                }
            };
            runChartConstantLines.push(minLine);
        }
        if(this.target !== null && this.target !== undefined) {
            let targetLine = {
                value: this.target,
                width: 2,
                dashStyle: 'solid',
                color: '#00ff00',
                label: {
                    position: 'outside',
                    horizontalAlignment: 'right',
                    text: `${this.vari[0].TARGET} ${this.target}`
                }
            };
            runChartConstantLines.push(targetLine);
        }

        this.runChart = {
            dataSource: this.runData,
            commonSeriesSettings: {
                argumentField: "x",
                valueField: "y",
                type: 'line',
                hoverMode: "allArgumentPoints",
                selectionMode: "allArgumentPoints",
                color: "#00ced1"
            },
            title: this.vari[0].RUN_CHART,
            series: [
                {
                    name: 'YAXIS',
                    valueField: 'y',
                    tagField: 'extraData',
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
            customizePoint: (point) => {
                return { color: point.value < specMin || point.value > specMax ? '#ff0000' : '#00ced1' };
            },
            onPointClick: (point) => {
                this.selectedPointData = angular.copy(point.tag);
                angular.element('#pointInfo').modal('show');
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
        $('#runChart').dxChart(this.runChart);
        $('#runChartExpanded').dxChart(this.runChart);
    }

    toggleXbarSigmaZones() {
        this.showingXbarSigmaZones = !this.showingXbarSigmaZones;
        this.configXbarChart();
    }

    toggleRangeSigmaZones() {
        this.showingRangeSigmaZones = !this.showingRangeSigmaZones;
        this.configRangeChart();
    }

    toggleXbarChartExpand() {
        this.xbarChartExpanded = !this.xbarChartExpanded;
    }

    toggleHistogramChartExpand() {
        this.histogramChartExpanded = !this.histogramChartExpanded;
    }

    toggleRangeChartExpand() {
        this.rangeChartExpanded = !this.rangeChartExpanded;
    }

    toggleRunChartExpand() {
        this.runChartExpanded = !this.runChartExpanded;
    }
}

export function openStandaloneSpcPastResultsDetails(params) {
    if(standaloneController) {
        standaloneController.loadData(params).then((success) => {
            if(success) {
                angular.element('#standaloneSpcPartResultsDetails').modal('show');
                standaloneController.setupCharts();
            }
        });
    }
}

export default SpcPastResultsDetailsController;