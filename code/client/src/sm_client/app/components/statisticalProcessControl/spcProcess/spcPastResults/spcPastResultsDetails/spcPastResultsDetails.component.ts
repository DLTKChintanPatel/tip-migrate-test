// LINT_TAG 5FE7C10288AEFE5C5B241554F713605032349F8A64E877104D774CFDFD4BE1A9
'use strict';
import { Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, ChangeDetectorRef, signal } from '@angular/core';
import { DxChartModule } from 'devextreme-angular/ui/chart';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DxChartComponent } from 'devextreme-angular';
import lodash from 'lodash';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import { hideModal, showModal } from '../../../../../utils/htmlComponentUtils';
import { firstValueFrom } from '../../../../../utils/observableUtils';
import BaseComponentController from '../../../../baseComponent.controller';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { SpcPastResultsDomain } from '../spcPastResults.domain';
import { SpcPastResultsDetailsService } from './spcPastResultsDetails.service';
import { SpcSubgroupDTO } from 'src/sm_client/app/common/dataservice/dto/spcSubgroupDTO.model';
import { calculateTimeDifferenceInSeconds } from 'src/sm_client/app/utils/dateUtils';
import { NavigationService } from '../../../../../services/navigation.service';

let standaloneController:any = null;

@Component({
    selector: 'spc-past-results-details',
    templateUrl: './spcPastResultsDetails.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        DxChartModule,
        FormsModule
    ],
})
export class SpcPastResultsDetailsComponent extends BaseComponentController implements OnInit, OnDestroy{
    spcPastResultsDetailsService: SpcPastResultsDetailsService;
    domain: SpcPastResultsDomain;

    // Signal properties for reactive data
    xbarData = signal<any[]>([]);
    rangeData = signal<any[]>([]);
    runData = signal<any[]>([]);
    histogramBins = signal<any[]>([]);

    // Signal properties for UI state
    showingXbarSigmaZones = signal<boolean>(false);
    showingRangeSigmaZones = signal<boolean>(false);
    xbarChartIsExpanded = signal<boolean>(false);
    histogramChartIsExpanded = signal<boolean>(false);
    rangeChartIsExpanded = signal<boolean>(false);
    runChartIsExpanded = signal<boolean>(false);

    // Signal properties for display values
    cp = signal<number>(0);
    cpk = signal<number>(0);

    // Signal properties for selected data
    selectedSubgroupData = signal<any>({});
    selectedPointData = signal<any>({});

    // Regular properties (non-reactive, set once during config)
    xbarBar: number;
    rbar: number;
    xucl: number;
    xlcl: number;
    rucl: number;
    rlcl: number;
    specMax: number;
    target: number;
    specMin: number;
    xbarGraphMax: number;
    xbarGraphMin: number;
    rangeGraphMax: number;
    rangeGraphMin: number;
    runGraphMax: number;
    runGraphMin: number;
    histogramYMax: number;
    histogramXMin: number;
    histogramXMax: number;
    subgroupRange: number[];
    runRange: number[];
    subgroupData: any[];
    pointData: any[];
    messageDialogBoxService: MessageDialogBoxService;
    setup: any;
    xbarChart: any;
    xbarChartExpanded: any;
    histogramChart: any;
    histogramChartExpanded: any;
    rangeChart: any;
    rangeChartExpanded: any;
    runChart: any;
    runChartExpanded: any;
    commonSeriesSettingsRunData : any;
    seriesRunData: any[];
    argumentAxisRunData: any;
    valueAxisRunData: any;
    customizePointRunData: any;
    adaptiveLayoutRunData: any;
    legendRunData: any;
    commonSeriesSettingsRangeData: any;
    legendRangeData: any;
    seriesRangeData: any[];
    argumentAxisRangeData: any;
    valueAxisRangeData: any;
    customizePointRangeData: any;
    adaptiveLayoutRangeData : any;
    commonSeriesSettingsHistogramBins: any;
    legendHistogramBins: any;
    seriesHistogramBins: any[];
    argumentAxisHistogramBins: any;
    valueAxisHistogramBins: any;
    customizePointHistogramBins: any;
    adaptiveLayoutHistogramBins: any;
    commonSeriesSettingsXbarData: any;
    legendXbarData: any;
    seriesXbarData: any[];
    argumentAxisXbarData: any;
    valueAxisXbarData: any;
    adaptiveLayoutXbarData: any;
    customizePointXbarData: any;
    adaptiveLayoutXbarDataExtended: any;
    zoomAndPanXbar: any;
    @ViewChild('xbarChart', { static: false }) xbarChartComponent: DxChartComponent;
    @ViewChild('xbarChartExpanded', { static: false }) xbarChartExpandedComponent: DxChartComponent;
    @ViewChild('histogramChart', { static: false }) histogramChartComponent: DxChartComponent;
    @ViewChild('histogramChartExpanded', { static: false }) histogramChartExpandedComponent: DxChartComponent;
    @ViewChild('rangeChart', { static: false }) rangeChartComponent: DxChartComponent;
    @ViewChild('rangeChartExpanded', { static: false }) rangeChartExpandedComponent: DxChartComponent;
    @ViewChild('runChart', { static: false }) runChartComponent: DxChartComponent;
    @ViewChild('runChartExpanded', { static: false }) runChartExpandedComponent: DxChartComponent;
    adaptiveLayoutHistogramBinsExpanded: any;
    adaptiveLayoutRangeDataExpanded: any;
    zoomAndPanRangeChart: any;
    adaptiveLayoutRunDataExpanded: any;
    zoomAndPanRunChart: any;

    constructor(spcPastResultsDetailsService : SpcPastResultsDetailsService, angularDataService: AngularDataService, spcPastResultsDomain: SpcPastResultsDomain, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router, private cdr: ChangeDetectorRef){
        let name;
        if (spcPastResultsDomain.standalone) {
            name = "spcPastResultsDetailsStandalone";
        } else {
            name = "spcPastResultsDetailsNonStandalone";
        }
        super(name, angularDataService, navigationService, spcPastResultsDomain,  tipSharedService, router);
        this.spcPastResultsDetailsService = spcPastResultsDetailsService;
        this.domain = spcPastResultsDomain;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        let self = this;
        this.clearValues();
        this.loadChartData();
        this.getSetup().then(success => {
            if (success) {
                if (!this.domain.standalone) {
                    this.setupCharts();
                }
            } else {
                console.log(`SETUP NOT AVAILABLE`);
            }
        });
        this.subscribeToEventQueueService(this.domain, 'SPC_PAST_RESULTS_RECORD_CHANGED', () => {
            this.clearValues();
            this.loadChartData();
            this.setupCharts();
        });
        if (this.domain.standalone) {
            console.log('STANDALONE');
            standaloneController = this;
        } else {
            console.log('NOT STANDALONE');
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
        this.cdr.markForCheck();
    }

    clearValues() {
        // Clear signal properties
        this.xbarData.set([]);
        this.rangeData.set([]);
        this.runData.set([]);
        this.histogramBins.set([]);
        this.showingXbarSigmaZones.set(false);
        this.showingRangeSigmaZones.set(false);
        this.xbarChartIsExpanded.set(false);
        this.histogramChartIsExpanded.set(false);
        this.rangeChartIsExpanded.set(false);
        this.runChartIsExpanded.set(false);
        this.cp.set(0);
        this.cpk.set(0);
        this.selectedSubgroupData.set({});
        this.selectedPointData.set({});

        // Clear regular properties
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
        this.subgroupRange = [ 0, 0 ];
        this.runRange = [ 0, 0 ];
        this.subgroupData = [];
        this.pointData = [];
    }

    loadChartData() {
        this.subgroupData = [];
        this.pointData = [];
        this.populateSubgroupData();
        this.populatePointData();
    }

    populateSubgroupData(): void {
        // TWJ-9463 filter out subgroups by workcenter
        const record = this.domain.currentSelectedRecord;
        if (!record) return;
        for (const data of this.domain.originalData) {
            const critSnMatches = !record.critSn || data.critSn === record.critSn;
            const workCenterMatches = !record.workCenter || data.workCenter === record.workCenter;
            const dateValid = calculateTimeDifferenceInSeconds(new Date(data.sessionDate), new Date(record.sessionDate)) >= 0;
            if (critSnMatches && workCenterMatches && dateValid) {
                this.subgroupData.push(data);
            }
        }
    }

    populatePointData(): void {
        const record = this.domain.currentSelectedRecord;
        if (!record) return;
        for (const point of this.domain.points) {
            const critSnMatches = !record.critSn || point.critSn === record.critSn;
            const workCenterMatches = !record.workCenter || point.workCenter === record.workCenter;
            const dateValid = calculateTimeDifferenceInSeconds(new Date(point.sessionDate), new Date(record.sessionDate)) >= 0;
            if (critSnMatches && workCenterMatches && dateValid) {
                this.pointData.push(point);
            }
        }
    }

    setupCharts() {
        const xbarDataArray: any[] = [];
        const rangeDataArray: any[] = [];
        for (let i = 0; i < this.subgroupData.length; i++) {
            let subgroup = this.subgroupData[i];
            let xbarViolation = false;
            let rangeViolation = false;
            let extraData = lodash.cloneDeep(subgroup);
            if (this.setup.activateControlRules) {
                xbarViolation = subgroup.xbar1OutsideZoneA === 'T' || subgroup.xbar2Of3SuccInZoneA === 'T' || subgroup.xbar4Of5SuccInZoneB === 'T' || subgroup.xbar8SuccInZoneC === 'T' || subgroup.xbar9SuccInZoneC === 'T' || subgroup.xbar6ConsTrend === 'T' || subgroup.xbar14ConsAlt === 'T' || subgroup.xbar8ConsNotInZoneC === 'T' || subgroup.xbar15ConsInZoneC === 'T';
                rangeViolation = subgroup.range1OutsideZoneA === 'T' || subgroup.range2Of3SuccInZoneA === 'T' || subgroup.range4Of5SuccInZoneB === 'T' || subgroup.range8SuccInZoneC === 'T' || subgroup.range9SuccInZoneC === 'T' || subgroup.range6ConsTrend === 'T' || subgroup.range14ConsAlt === 'T' || subgroup.range8ConsNotInZoneC === 'T' || subgroup.range15ConsInZoneC === 'T';
            }
            extraData.xbarViolation = xbarViolation;
            extraData.rangeViolation = rangeViolation;
            xbarDataArray.push({ "x": i, "y": subgroup.xbar, "extraData": extraData });
            rangeDataArray.push({ "x": i, "y": subgroup.range, "extraData": extraData });
        }
        this.xbarData.set(xbarDataArray);
        this.rangeData.set(rangeDataArray);

        const runDataArray: any[] = [];
        for (let i = 0; i < this.pointData.length; i++) {
            runDataArray.push({ "x": i, "y": this.pointData[i].measure, "extraData": lodash.cloneDeep(this.pointData[i]) });
        }
        this.runData.set(runDataArray);
        if (this.subgroupData.length > 0) {
            let lastSubgroup = this.subgroupData[this.subgroupData.length - 1];
            this.xbarBar = lastSubgroup.xbarBar;
            this.rbar = lastSubgroup.rbar;
            this.xucl = lastSubgroup.xucl;
            this.xlcl = lastSubgroup.xlcl;
            this.rucl = lastSubgroup.rucl;
            this.rlcl = lastSubgroup.rlcl;
            this.cp.set(lastSubgroup.cpClCalc);
            this.cpk.set(lastSubgroup.cpkClCalc);
            this.xbarGraphMax = ((lastSubgroup.xucl - lastSubgroup.xbarBar) * 1.2) + lastSubgroup.xbarBar;
            this.xbarGraphMin = ((lastSubgroup.xlcl - lastSubgroup.xbarBar) * 1.2) + lastSubgroup.xbarBar;
            this.rangeGraphMax = ((lastSubgroup.rucl - lastSubgroup.rbar) * 1.2) + lastSubgroup.rbar;
            this.rangeGraphMin = ((lastSubgroup.rlcl - lastSubgroup.rbar) * 1.2) + lastSubgroup.rbar;
            if (this.subgroupData.length > this.domain.visibleDataPointLimit) {
                this.subgroupRange = [ this.subgroupData.length - this.domain.visibleDataPointLimit, this.subgroupData.length - 1 ];
            } else {
                this.subgroupRange = [ 0, this.subgroupData.length - 1 ];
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
            let centerMaxRun = runMax;
            let centerMinRun = runMin;
            let middleRun = (centerMaxRun + centerMinRun) / 2;
            this.runGraphMax = ((centerMaxRun - middleRun) * 1.2) + middleRun;
            this.runGraphMin = ((centerMinRun - middleRun) * 1.2) + middleRun;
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
            const histogramBinsArray: any[] = [];
            let histogramBinSize = (centerMax - centerMin) / centerBinCount;
            this.histogramXMin = centerMin - (histogramBinSize / 2);
            this.histogramXMax = centerMax + (histogramBinSize / 2);
            histogramBinsArray.push({ "x": this.histogramXMin, "y": 0 });
            for (let i = 0; i < centerBinCount; i++) {
                histogramBinsArray.push({ "x": centerMin + (histogramBinSize * (i + 0.5)), "y": 0 });
            }
            histogramBinsArray.push({ "x": this.histogramXMax, "y": 0 });
            for (let i = 0; i < this.pointData.length; i++) {
                let y = this.pointData[i].measure;
                if (y < centerMin) {
                    histogramBinsArray[0].y++;
                } else if (y > centerMax) {
                    histogramBinsArray[centerBinCount + 1].y++;
                } else {
                    let histogramBinsValue = histogramBinsArray[1 + Math.floor(((y - centerMin) / (centerMax - centerMin)) * centerBinCount)];
                    if (histogramBinsValue != undefined) {
                        histogramBinsValue.y++;
                    }
                }
            }
            this.histogramYMax = 0;
            for (let i = 0; i < centerBinCount + 2; i++) {
                if (histogramBinsArray[i].y > this.histogramYMax) {
                    this.histogramYMax = histogramBinsArray[i].y;
                }
            }
            // let sigma = (centerMax - centerMin) / 6;
            // let sigma2 = Math.pow(sigma, 2);
            let sigma = 1 / 3;
            let sigma2 = Math.pow(sigma, 2);
            let center = (centerMax + centerMin) / 2;
            let maxNormal = 1 / Math.sqrt(2 * Math.PI * sigma2);
            for (let i = 0; i < centerBinCount + 2; i++) {
                histogramBinsArray[i].normalY = Math.pow(Math.E, -1 * (Math.pow((histogramBinsArray[i].x - center) / ((centerMax - centerMin) / 2), 2) / (2 * sigma2))) / Math.sqrt(2 * Math.PI * sigma2) * (this.histogramYMax / maxNormal);
            }
            if (this.pointData.length > this.domain.visibleDataPointLimit) {
                this.runRange = [ this.pointData.length - this.domain.visibleDataPointLimit, this.pointData.length - 1 ];
            } else {
                this.runRange = [ 0, this.pointData.length - 1 ];
            }

            // Convert x to string for discrete bar alignment (removes bar gaps)
            const finalHistogramBins = histogramBinsArray.map(bin => ({
                ...bin,
                "x": parseFloat(bin.x.toFixed(3)).toString()
            }));
            this.histogramBins.set(finalHistogramBins);
        }
        this.configCharts();
        this.cdr.markForCheck();
    }

    getSetup() {
        return new Promise((resolve, reject) => {
            let params = { "businessUnit": this.userData.businessUnit };
            firstValueFrom(this.spcPastResultsDetailsService.getSpcSetup(params)).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    resolve(false);
                } else if (data.spcSetupList.length > 0) {
                    this.setup = data.spcSetupList[0];
                    resolve(true);
                } else {
                    //this.messageDialogBoxService.show(this.vari[0].NO_SPC_SETUP_AVAILABLE, this.enums.MESSAGE_DIALOG_BOX.OK);
                    // resolve(false);
                }
            }).catch(err => reject(err));
        });
    }

    configCharts() {
        this.configXbarChart();
        this.configHistogram();
        this.configRangeChart();
        this.configRunChart();
    }

    configXbarChart() {
        let self = this;
        let xucl = this.xucl;
        let xlcl = this.xlcl;
        let zoneBUpper:any = (this.xbarBar + ((this.xucl - this.xbarBar) * (2 / 3))).toPrecision(5);
        let zoneBLower:any = (this.xbarBar + ((this.xlcl - this.xbarBar) * (2 / 3))).toPrecision(5);
        let zoneCUpper:any = (this.xbarBar + ((this.xucl - this.xbarBar) * (1 / 3))).toPrecision(5);
        let zoneCLower:any = (this.xbarBar + ((this.xlcl - this.xbarBar) * (1 / 3))).toPrecision(5);
        let constantLines:any[] = [];
        if (this.xbarData() && this.xbarData().length > 0) {
            if (!this.showingXbarSigmaZones()) {
                if (this.xbarBar != this.xucl) {
                    constantLines.push({
                        "value":     this.xucl,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#ff0000',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].XUCL} ${this.xucl}`
                        }
                    });
                }
                if (this.xbarBar != this.xlcl) {
                    constantLines.push({
                        "value":     this.xlcl,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#ff0000',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].XLCL} ${this.xlcl}`
                        }
                    });
                }
            } else {
                if (this.xbarBar != this.xucl) {
                    constantLines.push({
                        "value":     this.xucl,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#ff0000',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].ZONE_A} ${this.xucl}`
                        }
                    });
                }
                if (this.xbarBar != this.xlcl) {
                    constantLines.push({
                        "value":     this.xlcl,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#ff0000',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].ZONE_A} ${this.xlcl}`
                        }
                    });
                }
                if (this.xbarBar != zoneBUpper) {
                    constantLines.push({
                        "value":     zoneBUpper,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#0000ff',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].ZONE_B} ${zoneBUpper}`
                        }
                    });
                }
                if (this.xbarBar != zoneBLower) {
                    constantLines.push({
                        "value":     zoneBLower,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#0000ff',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].ZONE_B} ${zoneBLower}`
                        }
                    });
                }
                if (this.xbarBar != zoneCUpper) {
                    constantLines.push({
                        "value":     zoneCUpper,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#0000ff',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].ZONE_C} ${zoneCUpper}`
                        }
                    });
                }
                if (this.xbarBar != zoneCLower) {
                    constantLines.push({
                        "value":     zoneCLower,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#0000ff',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].ZONE_C} ${zoneCLower}`
                        }
                    });
                }
            }
        }
        constantLines.push({
            "value":     this.xbarBar,
            "width":     2,
            "dashStyle": 'solid',
            "color":     '#00ff00',
            "label":     {
                "position":            'outside',
                "horizontalAlignment": 'right',
                "text":                `${this.vari[0].XBARBAR} ${this.xbarBar}`
            }
        });

        this.commonSeriesSettingsXbarData = {
            "argumentField": "x",
            "valueField":    "y",
            "type":          'line',
            "hoverMode":     "allArgumentPoints",
            "selectionMode": "allArgumentPoints",
            "color":         "#00ced1"
        };
        this.legendXbarData = {
            "verticalAlignment":   "bottom",
            "horizontalAlignment": "center",
            "visible":             false
        };
        this.seriesXbarData = [
            {
                "name":       'YAXIS',
                "valueField": 'y',
                "tagField":   'extraData',
                "type":       'line'
            }
        ];
        this.argumentAxisXbarData = {
            "visualRange": [this.subgroupRange[0], this.subgroupRange[1]],
            "visualRangeUpdateMode": "reset",
            "valueMarginsEnabled": false
        };

        const yValues = this.xbarData().map(p => p.y);
        const maxY = Math.max(...yValues);
        const minY = Math.min(...yValues);
        const yRange = maxY - minY;
        const padding = yRange * this.domain.chartYAxisPadding;
        this.valueAxisXbarData = {
            "visualRange": [minY - padding, maxY + padding],
            "valueMarginsEnabled": false,
            "constantLines": constantLines
        };
        this.customizePointXbarData = (point) => {
            return { "color": point.tag.xbarViolation ? '#ff0000' : '#00ced1' };
        };
        this.adaptiveLayoutXbarData = {
            "width":  500,
            "height": 300
        };
        this.zoomAndPanXbar = {
                    "argumentAxis": "both",
                    "valueAxis":    "both"
        };
        this.adaptiveLayoutXbarDataExtended = { "width": 1000, "height": 600 };

        setTimeout(() => {
            this.xbarChartComponent?.instance.render();
            this.xbarChartExpandedComponent?.instance.render();
          }, 10);

    }

    isHistogramBinsEmpty () {
        for (let bin of this.histogramBins()) {
            if (bin > 0) {
                return false;
            }
        }
        return true;
    }

    configHistogram() {
        let histogramConstantLines:any[] = [];
        if (this.histogramBins() && this.histogramBins().length > 0 && !this.isHistogramBinsEmpty()) {
            if (this.specMax !== null && this.specMax !== undefined) {
                let maxLine = {
                    "value":     this.specMax,
                    "width":     2,
                    "dashStyle": 'longDash',
                    "color":     '#ff0000',
                    "label":     {
                        "position":            'outside',
                        "horizontalAlignment": 'right',
                        "text":                `${this.vari[0].SPEC_MAX} ${this.specMax}`
                    }
                };
                histogramConstantLines.push(maxLine);
            }
            if (this.specMin !== null && this.specMin !== undefined) {
                let minLine = {
                    "value":     this.specMin,
                    "width":     2,
                    "dashStyle": 'longDash',
                    "color":     '#ff0000',
                    "label":     {
                        "position":            'outside',
                        "horizontalAlignment": 'right',
                        "text":                `${this.vari[0].SPEC_MIN} ${this.specMin}`
                    }
                };
                histogramConstantLines.push(minLine);
            }
            if (this.target !== null && this.target !== undefined) {
                let targetLine = {
                    "value":     this.target,
                    "width":     2,
                    "dashStyle": 'longDash',
                    "color":     '#00FF00',
                    "label":     {
                        "position":            'outside',
                        "horizontalAlignment": 'right',
                        "text":                `${this.vari[0].TARGET} ${this.target}`
                    }
                };
                histogramConstantLines.push(targetLine);
            }
        }

        this.commonSeriesSettingsHistogramBins = {
            "argumentField": "x",
            "valueField":    "y",
            "type":          'bar',
            "hoverMode":     "allArgumentPoints",
            "selectionMode": "allArgumentPoints",
            "color":         "#00ced1",
            "barPadding":    0,
            "point": {
                "border": {
                "color": "#0395ab",
                "visible": true,
                "width": 1
                }
            }
        };
        this.legendHistogramBins = {
            "verticalAlignment":   "bottom",
            "horizontalAlignment": "center",
            "visible":             false
        };
        this.seriesHistogramBins = [
            {
                "name":       'YAXIS',
                "valueField": 'y',
                "tagField":   'extraData',
                "type":       'bar'
            }
        ];
        this.argumentAxisHistogramBins = {
            "type": "discrete",
            "constantLines": histogramConstantLines
        };
        this.valueAxisHistogramBins = {
            "visualRange": [ 0, this.histogramYMax ]
        };

        this.adaptiveLayoutHistogramBins = {
            "width":  500,
            "height": 300
        }
        this.adaptiveLayoutHistogramBinsExpanded = { "width": 1000, "height": 600 };
        setTimeout(() => {
            this.histogramChartComponent?.instance.render();
            this.histogramChartExpandedComponent?.instance.render();
        }, 10);
        // this.customizePointHistogramBins = (point) => {
        //     var color = this.argument < this.specMax || this.argument > this.specMax ? '#bbb8b8' : '#00ced1';

            //     return {
            //         color: color
            //     };
        // };

        // this.histogramChart = {
        //     "dataSource":           this.histogramBins,
        //     "commonSeriesSettings": {
        //         "argumentField": "x",
        //         "hoverMode":     "allArgumentPoints",
        //         "selectionMode": "allArgumentPoints"
        //     },
        //     "title":  this.vari[0].HISTOGRAM_CHART,
        //     "series": [
        //         {
        //             "name":       'YAXIS',
        //             "valueField": 'y',
        //             "type":       'bar',
        //             "color":      "#00ced1"
        //         },
        //         {
        //             "name":       'NORMAL',
        //             "valueField": 'normalY',
        //             "type":       'line',
        //             "color":      '#000000',
        //             "point":      {
        //                 "visible": false
        //             }
        //         }
        //     ],
        //     "valueAxis": {
        //         "visualRange": [ 0, this.histogramYMax ]
        //     },
        //     "argumentAxis": {
        //         "visualRange":   [ this.histogramXMin, this.histogramXMax ],
        //         "constantLines": histogramConstantLines
        //     },
        //     // customizePoint: function () {
        //     //     var color = this.argument < this.specMax || this.argument > this.specMax ? '#bbb8b8' : '#00ced1';

        //     //     return {
        //     //         color: color
        //     //     };
        //     // },
        //     "legend": {
        //         "verticalAlignment":   "bottom",
        //         "horizontalAlignment": "center",
        //         "visible":             false
        //     },
        //     "size": {
        //         "width":  500,
        //         "height": 300
        //     }
        // };
       // this.histogramChartExpanded = lodash.cloneDeep(this.histogramChart);
       // this.histogramChartExpanded.size = { "width": 1000, "height": 600 };
        // $('#histogramChart').dxChart(this.histogramChart);
        // $('#histogramChartExpanded').dxChart(this.histogramChartExpanded);
        // setTimeout(() => {
        //     $('#histogramChart').data('dxChart').getArgumentAxis().visualRange(this.histogramChart.argumentAxis.visualRange);
        //     $('#histogramChartExpanded').data('dxChart').getArgumentAxis().visualRange(this.histogramChartExpanded.argumentAxis.visualRange);
        // }, 0);
    }

    configRangeChart() {
        let self = this;
        let rucl = this.rucl;
        let rlcl = this.rlcl;
        let zoneBUpper:any = (this.rbar + ((this.rucl - this.rbar) * (2 / 3))).toPrecision(5);
        let zoneBLower:any = (this.rbar + ((this.rlcl - this.rbar) * (2 / 3))).toPrecision(5);
        let zoneCUpper:any = (this.rbar + ((this.rucl - this.rbar) * (1 / 3))).toPrecision(5);
        let zoneCLower:any = (this.rbar + ((this.rlcl - this.rbar) * (1 / 3))).toPrecision(5);
        let constantLines:any[] = [];
        if (this.rangeData() && this.rangeData().length > 0) {
            if (!this.showingRangeSigmaZones()) {
                if (this.rbar != this.rucl) {
                    constantLines.push({
                        "value":     this.rucl,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#ff0000',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].RUCL} ${this.rucl}`
                        }
                    });
                }
                if (this.rbar != this.rlcl && this.rlcl > 0) {
                    constantLines.push({
                        "value":     this.rlcl,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#ff0000',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].RLCL} ${this.rlcl}`
                        }
                    });
                }
            } else {
                if (this.rbar != this.rucl) {
                    constantLines.push({
                        "value":     this.rucl,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#ff0000',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].ZONE_A} ${this.rucl}`
                        }
                    });
                }
                if (this.rbar != this.rlcl && this.rlcl > 0) {
                    constantLines.push({
                        "value":     this.rlcl,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#ff0000',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].ZONE_A} ${this.rlcl}`
                        }
                    });
                }
                if (this.rbar != zoneBUpper) {
                    constantLines.push({
                        "value":     zoneBUpper,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#0000ff',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].ZONE_B} ${zoneBUpper}`
                        }
                    });
                }
                if (this.rbar != zoneBLower && zoneBLower > 0) {
                    constantLines.push({
                        "value":     zoneBLower,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#0000ff',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].ZONE_B} ${zoneBLower}`
                        }
                    });
                }
                if (this.rbar != zoneCUpper) {
                    constantLines.push({
                        "value":     zoneCUpper,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#0000ff',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].ZONE_C} ${zoneCUpper}`
                        }
                    });
                }
                if (this.rbar != zoneCLower && zoneCLower > 0) {
                    constantLines.push({
                        "value":     zoneCLower,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#0000ff',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].ZONE_C} ${zoneCLower}`
                        }
                    });
                }
            }
        }
        constantLines.push({
            "value":     this.rbar,
            "width":     2,
            "dashStyle": 'solid',
            "color":     '#00ff00',
            "label":     {
                "position":            'outside',
                "horizontalAlignment": 'right',
                "text":                `${this.vari[0].RBAR} ${this.rbar}`
            }
        });
        this.commonSeriesSettingsRangeData = {
            "argumentField": "x",
            "valueField":    "y",
            "type":          'line',
            "hoverMode":     "allArgumentPoints",
            "selectionMode": "allArgumentPoints",
            "color":         "#00ced1"
        };
        this.legendRangeData = {
            "verticalAlignment":   "bottom",
            "horizontalAlignment": "center",
            "visible":             false
        };
        this.seriesRangeData = [
            {
                "name":       'YAXIS',
                "valueField": 'y',
                "tagField":   'extraData',
                "type":       'line'
            }
        ];
        this.argumentAxisRangeData = {
            "visualRange": [this.subgroupRange[0], this.subgroupRange[1]],
            "visualRangeUpdateMode": "reset",
            "valueMarginsEnabled": false
        };

        const yValues = this.rangeData().map(p => p.y);
        const maxY = Math.max(...yValues);
        const minY = Math.min(...yValues);
        const yRange = maxY - minY;
        const padding = yRange * this.domain.chartYAxisPadding;
        this.valueAxisRangeData = {
            "visualRange": [minY - padding, maxY + padding],
            "valueMarginsEnabled": false,
            "constantLines": constantLines
        };
        this.customizePointRangeData = (point) => {
            return { "color": point.tag.rangeViolation ? '#ff0000' : '#00ced1' };
        };
        this.adaptiveLayoutRangeData = {
            "width":  500,
            "height": 300
        };
        this.zoomAndPanRangeChart = {
                    "argumentAxis": "both",
                    "valueAxis":    "both"
        };

        this.adaptiveLayoutRangeDataExpanded = { "width": 1000, "height": 600 };
        setTimeout(() => {
            this.rangeChartComponent?.instance.render();
            this.rangeChartExpandedComponent?.instance.render();
        }, 10);
        // this.rangeChart = {
        //     "dataSource":           this.rangeData,
        //     "commonSeriesSettings": {
        //         "argumentField": "x",
        //         "valueField":    "y",
        //         "type":          'line',
        //         "hoverMode":     "allArgumentPoints",
        //         "selectionMode": "allArgumentPoints",
        //         "color":         "#00ced1"
        //     },
        //     "title":  this.vari[0].RANGE_CHART,
        //     "series": [
        //         {
        //             "name":       'YAXIS',
        //             "valueField": 'y',
        //             "tagField":   'extraData',
        //             "type":       'line'
        //         }
        //     ],
        //     "argumentAxis": {
        //         "visualRange": this.subgroupRange
        //     },
        //     "valueAxis": {
        //         "visualRange":   [ this.rangeGraphMin, this.rangeGraphMax ],
        //         "constantLines": constantLines
        //     },
        //     "customizePoint": (point) => {
        //         return { "color": point.tag.rangeViolation ? '#ff0000' : '#00ced1' };
        //     },
        //     "onPointClick": (e) => {
        //         self.selectedSubgroupData = lodash.cloneDeep(e.target.tag);
        //         showModal('#rangeSubgroupInfo');
        //     },
        //     "legend": {
        //         "verticalAlignment":   "bottom",
        //         "horizontalAlignment": "center",
        //         "visible":             false
        //     },
        //     "zoomAndPan": {
        //         "argumentAxis": "both",
        //         "valueAxis":    "both"
        //     },
        //     "size": {
        //         "width":  500,
        //         "height": 300
        //     }
        // };
      //  this.rangeChartExpanded = lodash.cloneDeep(this.rangeChart);
       // this.rangeChartExpanded.size = { "width": 1000, "height": 600 };
        // $('#rangeChart').dxChart(this.rangeChart);
        // $('#rangeChartExpanded').dxChart(this.rangeChartExpanded);
        // setTimeout(() => {
        //     $('#rangeChart').data('dxChart').getArgumentAxis().visualRange(this.rangeChart.argumentAxis.visualRange);
        //     $('#rangeChartExpanded').data('dxChart').getArgumentAxis().visualRange(this.rangeChartExpanded.argumentAxis.visualRange);
        // }, 0);
    }

    configRunChart() {
        let self = this;
        let specMax = this.specMax;
        let target = this.target;
        let specMin = this.specMin;

        let runChartConstantLines:any[] = [];
        if (this.runData() && this.runData().length > 0) {
            if (this.specMax !== null && this.specMax !== undefined) {
                let maxLine = {
                    "value":     this.specMax,
                    "width":     2,
                    "dashStyle": 'solid',
                    "color":     '#ff0000',
                    "label":     {
                        "position":            'outside',
                        "horizontalAlignment": 'right',
                        "text":                `${this.vari[0].SPEC_MAX} ${this.specMax}`
                    }
                };
                runChartConstantLines.push(maxLine);
            }
            if (this.specMin !== null && this.specMin !== undefined) {
                let minLine = {
                    "value":     this.specMin,
                    "width":     2,
                    "dashStyle": 'solid',
                    "color":     '#ff0000',
                    "label":     {
                        "position":            'outside',
                        "horizontalAlignment": 'right',
                        "text":                `${this.vari[0].SPEC_MIN} ${this.specMin}`
                    }
                };
                runChartConstantLines.push(minLine);
            }
            if (this.target !== null && this.target !== undefined) {
                let targetLine = {
                    "value":     this.target,
                    "width":     2,
                    "dashStyle": 'solid',
                    "color":     '#00ff00',
                    "label":     {
                        "position":            'outside',
                        "horizontalAlignment": 'right',
                        "text":                `${this.vari[0].TARGET} ${this.target}`
                    }
                };
                runChartConstantLines.push(targetLine);
            }
        };
        this.commonSeriesSettingsRunData = {
            "argumentField": "x",
            "valueField":    "y",
            "type":          'line',
            "hoverMode":     "allArgumentPoints",
            "selectionMode": "allArgumentPoints",
            "color":         "#00ced1"
        };
        this.legendRunData = {
            "verticalAlignment":   "bottom",
            "horizontalAlignment": "center",
            "visible":             false
        };
        this.seriesRunData = [
            {
                "name":       'YAXIS',
                "valueField": 'y',
                "tagField":   'extraData',
                "type":       'line'
            }
        ];

        this.argumentAxisRunData = {
            "visualRange": [this.runRange[0], this.runRange[1]],
            "visualRangeUpdateMode": "reset",
            "valueMarginsEnabled": false
        };

        const yValues = this.runData().map(p => p.y);
        const maxY = Math.max(...yValues);
        const minY = Math.min(...yValues);
        const yRange = maxY - minY;
        const padding = yRange * this.domain.chartYAxisPadding;
        this.valueAxisRunData = {
            "visualRange": [minY - padding, maxY + padding],
            "valueMarginsEnabled": false,
            "constantLines": runChartConstantLines
        };
        this.customizePointRunData = (point) => {
            return { "color": point.value < specMin || point.value > specMax ? '#ff0000' : '#00ced1' };
        };
        this.adaptiveLayoutRunData = {
            "width":  500,
            "height": 300
        };
        this.zoomAndPanRunChart = {
                    "argumentAxis": "both",
                    "valueAxis":    "both"
        };
        this.adaptiveLayoutRunDataExpanded = { "width": 1000, "height": 600 };
        setTimeout(() => {
            this.runChartComponent?.instance.render();
            this.runChartExpandedComponent?.instance.render();
        }, 10);
        // this.runChart = {
        //     "dataSource":           this.runData,
        //     "commonSeriesSettings": {
        //         "argumentField": "x",
        //         "valueField":    "y",
        //         "type":          'line',
        //         "hoverMode":     "allArgumentPoints",
        //         "selectionMode": "allArgumentPoints",
        //         "color":         "#00ced1"
        //     },
        //     "title":  this.vari[0].RUN_CHART,
        //     "series": [
        //         {
        //             "name":       'YAXIS',
        //             "valueField": 'y',
        //             "tagField":   'extraData',
        //             "type":       'line'
        //         }
        //     ],
        //     "argumentAxis": {
        //         "visualRange": this.runRange
        //     },
        //     "valueAxis": {
        //         "visualRange":   [ this.runGraphMin, this.runGraphMax ],
        //         "constantLines": runChartConstantLines
        //     },
        //     "customizePoint": (point) => {
        //         return { "color": point.value < specMin || point.value > specMax ? '#ff0000' : '#00ced1' };
        //     },
        //     "onPointClick": (e) => {

        //         self.selectedPointData = lodash.cloneDeep(e.target.tag);
        //         showModal('#pointInfo');

        //     },
        //     "legend": {
        //         "verticalAlignment":   "bottom",
        //         "horizontalAlignment": "center",
        //         "visible":             false
        //     },
        //     "zoomAndPan": {
        //         "argumentAxis": "both",
        //         "valueAxis":    "both"
        //     },
        //     "size": {
        //         "width":  500,
        //         "height": 300
        //     }
        // };
       // this.runChartExpanded = lodash.cloneDeep(this.runChart);
     //   this.runChartExpanded.size = { "width": 1000, "height": 600 };
        // $('#runChart').dxChart(this.runChart);
        // $('#runChartExpanded').dxChart(this.runChartExpanded);
        // setTimeout(() => {
        //     $('#runChart').data('dxChart').getArgumentAxis().visualRange(this.runChart.argumentAxis.visualRange);
        //     $('#runChartExpanded').data('dxChart').getArgumentAxis().visualRange(this.runChartExpanded.argumentAxis.visualRange);
        // }, 0);
    }

    toggleXbarSigmaZones() {
        this.showingXbarSigmaZones.set(!this.showingXbarSigmaZones());
        this.configXbarChart();
    }

    toggleRangeSigmaZones() {
        this.showingRangeSigmaZones.set(!this.showingRangeSigmaZones());
        this.configRangeChart();
    }

    toggleXbarChartExpand() {
        this.xbarChartIsExpanded.set(!this.xbarChartIsExpanded());
        this.configXbarChart();
    }

    toggleHistogramChartExpand() {
        this.histogramChartIsExpanded.set(!this.histogramChartIsExpanded());
        this.configHistogram();
    }

    toggleRangeChartExpand() {
        this.rangeChartIsExpanded.set(!this.rangeChartIsExpanded());
        this.configRangeChart();
    }

    toggleRunChartExpand() {
        this.runChartIsExpanded.set(!this.runChartIsExpanded());
        this.configRunChart();
    }

    onPointClickRunData(e){
        this.selectedPointData.set(lodash.cloneDeep(e.target.tag));
        showModal('#pointInfo');
    }

    onPointClickRangeData(e){
        this.selectedSubgroupData.set(lodash.cloneDeep(e.target.tag));
        showModal('#rangeSubgroupInfo');
    }

    onPointClickXbarData(e){
        this.selectedSubgroupData.set(lodash.cloneDeep(e.target.tag));
        showModal("#xbarSubgroupInfo");
    }

    navigateToLinkedDocument(spcSubgroupDTO: SpcSubgroupDTO) {
        hideModal("#xbarSubgroupInfo");
        hideModal("#rangeSubgroupInfo");
        hideModal("#pointInfo");
        switch(spcSubgroupDTO.modLinkFrom) {
            case "IP":
                this.navigate(['/app/ipinspect/ipinspectident'], {
                        "ipsn": spcSubgroupDTO.modLinkSn,
                        "stateToReturn": "/app/statisticalprocesscontrol/spcpastresults/spcpastresultsquery",
                        "sessionSn": spcSubgroupDTO.sessionSn
                    }
                 );
                break;
            case "RI":
                this.navigate(['/app/receivinginspection/receivinginspectionidentification'], {
                        "risn": spcSubgroupDTO.modLinkSn,
                        "stateToReturn": "/app/statisticalprocesscontrol/spcpastresults/spcpastresultsquery",
                        "sessionSn": spcSubgroupDTO.sessionSn,
                    }
                 );
                break;
            default:
                console.warn(`no action for modLinkFrom = ${spcSubgroupDTO.modLinkFrom}`)
                return;
        }
    }
}


