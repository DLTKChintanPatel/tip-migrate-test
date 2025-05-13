// LINT_TAG 5FE7C10288AEFE5C5B241554F713605032349F8A64E877104D774CFDFD4BE1A9
'use strict';
import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import { DxChartComponent } from 'devextreme-angular';
import $log from 'hlog';
import lodash from 'lodash';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import { hideModal, showModal } from '../../../../../utils/htmlComponentUtils';
import { firstValueFrom } from '../../../../../utils/observableUtils';
import BaseComponentController from '../../../../baseComponent.controller';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import {SpcPastResultsComponent} from '../spcPastResults.component';
import { SpcPastResultsDomain } from '../spcPastResults.domain';
import { SpcPastResultsDetailsService } from './spcPastResultsDetails.service';
import { SpcSubgroupDTO } from 'src/sm_client/app/common/dataservice/dto/spcSubgroupDTO.model';

let standaloneController:any = null;

@Component({
    selector: 'spc-past-results-details',
    templateUrl: './spcPastResultsDetails.html',
})
export class SpcPastResultsDetailsComponent extends BaseComponentController implements OnInit, OnDestroy{
    spcPastResultsDetailsService: SpcPastResultsDetailsService;
    domain: SpcPastResultsDomain;
    xbarData: any[];
    rangeData: any[];
    runData: any[];
    xbarBar: number;
    rbar: number;
    xucl: number;
    xlcl: number;
    rucl: number;
    rlcl: number;
    specMax: number;
    target: number;
    specMin: number;
    cp: number;
    cpk: number;
    xbarGraphMax: number;
    xbarGraphMin: number;
    rangeGraphMax: number;
    rangeGraphMin: number;
    runGraphMax: number;
    runGraphMin: number;
    histogramYMax: number;
    histogramXMin: number;
    histogramXMax: number;
    histogramBins: any[];
    subgroupRange: number[];
    runRange: number[];
    subgroupData: any[];
    pointData: any[];
    showingXbarSigmaZones: boolean;
    showingRangeSigmaZones: boolean;
    xbarChartIsExpanded: boolean;
    histogramChartIsExpanded: boolean;
    rangeChartIsExpanded: boolean;
    runChartIsExpanded: boolean;
    selectedSubgroupData: any;
    selectedPointData: any;
    messageDialogBoxService: MessageDialogBoxService;
    setup: any;
    // Cache for binning calculations to improve performance
    private binWidthCache = new Map<string, number>();
    private histogramBinsCache = new Map<string, any[]>();
    // Adjust cache size based on typical data size (memory optimization)
    private readonly MAX_CACHE_SIZE = 100; // Increased to handle more varied datasets
    // Debug flag - should be set to false in production
    private readonly DEBUG = false;
    // Track cache size in bytes to manage memory usage
    private estimatedCacheSize = 0;
    // Maximum cache size in bytes (approximately 5MB)
    private readonly MAX_CACHE_BYTES = 5 * 1024 * 1024;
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

    constructor(spcPastResultsDetailsService : SpcPastResultsDetailsService, angularDataService: AngularDataService, spcPastResultsDomain: SpcPastResultsDomain, uiRouter: UIRouter, tipSharedService: TipSharedService){
        let name;
        if (spcPastResultsDomain.standalone) {
            name = "spcPastResultsDetailsStandalone";
        } else {
            name = "spcPastResultsDetailsNonStandalone";
        }
        super(name, angularDataService, uiRouter, spcPastResultsDomain,  tipSharedService);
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
    }

    clearValues() {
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
        this.cp = 0;
        this.cpk = 0;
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
        this.subgroupRange = [ 0, 0 ];
        this.runRange = [ 0, 0 ];
        this.subgroupData = [];
        this.pointData = [];
        this.showingXbarSigmaZones = false;
        this.showingRangeSigmaZones = false;
        this.xbarChartIsExpanded = false;
        this.histogramChartIsExpanded = false;
        this.rangeChartIsExpanded = false;
        this.runChartIsExpanded = false;
        this.selectedSubgroupData = {};
        this.selectedPointData = {};
    }

    loadChartData() {
        this.subgroupData = [];
        this.pointData = [];
        this.populateSubgroupData();
        this.populatePointData();
    }

    populateSubgroupData() {
        this.subgroupData = [];
        
        // First verify the source data
        if (this.DEBUG) console.log('Original data length:', this.domain.originalData.length);
        
        // Filter based on current selection
        const filteredData = this.domain.originalData.filter(item => {
            if (!this.domain.currentSelectedRecord) return true;
            
            // Match criteria SN
            if (this.domain.currentSelectedRecord.critSn && 
                item.critSn !== this.domain.currentSelectedRecord.critSn) {
                return false;
            }
            
            // Match work center if specified
            if (this.domain.currentSelectedRecord.workCenter && 
                item.workCenter !== this.domain.currentSelectedRecord.workCenter) {
                return false;
            }
            
            return true;
        });
        
        if (this.DEBUG) console.log('Filtered data length:', filteredData.length);
        
        // Add to subgroup data
        this.subgroupData = [...filteredData];
        
        // Validate range values are within expected limits
        this.subgroupData.forEach(subgroup => {
            // Ensure X-bar values are within a reasonable range
            if (subgroup.xbar > 1000 || subgroup.xbar < -1000) {
                console.warn('Potentially invalid X-bar value:', subgroup.xbar, 'for subgroup:', subgroup);
            }
            
            // Ensure Range values are within a reasonable range
            if (subgroup.range > 1000) {
                console.warn('Potentially invalid Range value:', subgroup.range, 'for subgroup:', subgroup);
            }
        });
    }

    populatePointData() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.workCenter) {
            for (let i = 0; i < this.domain.points.length; i++) {
                if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.critSn) {
                    if (this.domain.points[i].critSn === this.domain.currentSelectedRecord.critSn &&
                        this.domain.points[i].workCenter === this.domain.currentSelectedRecord.workCenter) {
                        this.pointData.push(this.domain.points[i]);
                    }
                } else {
                    this.pointData.push(this.domain.points[i]);
                }
            }
        } else {
            for (let i = 0; i < this.domain.points.length; i++) {
                if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.critSn) {
                    if (this.domain.points[i].critSn === this.domain.currentSelectedRecord.critSn) {
                        this.pointData.push(this.domain.points[i]);
                    }
                } else {
                    this.pointData.push(this.domain.points[i]);
                }
            }
        }
    }

    validateChartData() {
        // Validate subgroup data
        if (this.subgroupData.length === 0) {
            console.warn('No subgroup data available for charting');
            return false;
        }
        
        // Check for reasonable X-bar values
        const xbarValues = this.subgroupData.map(s => s.xbar).filter(x => x !== null && x !== undefined);
        if (xbarValues.some(x => isNaN(x) || !isFinite(x))) {
            console.error('Invalid X-bar values detected');
            return false;
        }
        
        // Check for reasonable Range values
        const rangeValues = this.subgroupData.map(s => s.range).filter(r => r !== null && r !== undefined);
        if (rangeValues.some(r => isNaN(r) || !isFinite(r) || r < 0)) {
            console.error('Invalid Range values detected');
            return false;
        }
        
        // Check control limits
        if (!isFinite(this.xucl) || !isFinite(this.xlcl) || !isFinite(this.rucl) || !isFinite(this.rlcl)) {
            console.error('Invalid control limits calculated');
            return false;
        }
        
        return true;
    }
    
    setupCharts() {
        this.xbarData = [];
        this.rangeData = [];
        for (let i = 0; i < this.subgroupData.length; i++) {
            let subgroup = this.subgroupData[i];
            
            // Validate subgroup data values before use
            if (subgroup.xbar === null || subgroup.xbar === undefined || !isFinite(subgroup.xbar)) {
                console.warn(`Invalid xbar value for subgroup ${i}, using 0`);
                subgroup.xbar = 0;
            }
            
            if (subgroup.range === null || subgroup.range === undefined || !isFinite(subgroup.range) || subgroup.range < 0) {
                console.warn(`Invalid range value for subgroup ${i}, using 0`);
                subgroup.range = 0;
            }
            
            let xbarViolation = false;
            let rangeViolation = false;
            let extraData = lodash.cloneDeep(subgroup);
            // Setup null check is needed both for existence and property access
            if (this.setup && this.setup.activateControlRules) {
                xbarViolation = subgroup.xbar1OutsideZoneA === 'T' || subgroup.xbar2Of3SuccInZoneA === 'T' || subgroup.xbar4Of5SuccInZoneB === 'T' || subgroup.xbar8SuccInZoneC === 'T' || subgroup.xbar9SuccInZoneC === 'T' || subgroup.xbar6ConsTrend === 'T' || subgroup.xbar14ConsAlt === 'T' || subgroup.xbar8ConsNotInZoneC === 'T' || subgroup.xbar15ConsInZoneC === 'T';
                rangeViolation = subgroup.range1OutsideZoneA === 'T' || subgroup.range2Of3SuccInZoneA === 'T' || subgroup.range4Of5SuccInZoneB === 'T' || subgroup.range8SuccInZoneC === 'T' || subgroup.range9SuccInZoneC === 'T' || subgroup.range6ConsTrend === 'T' || subgroup.range14ConsAlt === 'T' || subgroup.range8ConsNotInZoneC === 'T' || subgroup.range15ConsInZoneC === 'T';
            } else {
                // Default to false if setup or activateControlRules is not available
                xbarViolation = false;
                rangeViolation = false;
            }
            extraData.xbarViolation = xbarViolation;
            extraData.rangeViolation = rangeViolation;
            this.xbarData.push({ "x": i, "y": subgroup.xbar, "extraData": extraData });
            this.rangeData.push({ "x": i, "y": subgroup.range, "extraData": extraData });
        }
        
        this.runData = [];
        for (let i = 0; i < this.pointData.length; i++) {
            // Validate measure data
            const measure = this.pointData[i].measure;
            if (measure === null || measure === undefined || !isFinite(measure)) {
                console.warn(`Invalid measure value for point ${i}, skipping`);
                continue;
            }
            // Use selective copy instead of deep clone for better performance
            this.runData.push({ 
              "x": i, 
              "y": measure, 
              "extraData": {
                // Only copy the specific properties needed
                measure: this.pointData[i].measure,
                critSn: this.pointData[i].critSn,
                workCenter: this.pointData[i].workCenter,
                subgroupnbr: this.pointData[i].subgroupnbr,
                modLinkFrom: this.pointData[i].modLinkFrom,
                modLinkSn: this.pointData[i].modLinkSn,
                sessionSn: this.pointData[i].sessionSn
              } 
            });
        }
        
        let subgroupCount = this.setup && this.setup.defaultSubgroups ? this.setup.defaultSubgroups : 25;
        if (this.subgroupData.length > 0) {
            let lastSubgroup = this.subgroupData[this.subgroupData.length - 1];
            
            // Check if control limits make sense
            if (lastSubgroup.xucl - lastSubgroup.xlcl > 1000) {
                console.warn('Control limits seem too wide:', lastSubgroup.xucl, lastSubgroup.xlcl);
                
                // Apply fallback calculation if original is suspect
                // Use standard 3-sigma rule as fallback
                const xbarValues = this.subgroupData.map(s => s.xbar);
                const xbarMean = xbarValues.reduce((sum, val) => sum + val, 0) / xbarValues.length;
                const xbarStdDev = Math.sqrt(
                  xbarValues.reduce((sum, val) => sum + Math.pow(val - xbarMean, 2), 0) / xbarValues.length
                );
                
                this.xbarBar = xbarMean;
                this.xucl = xbarMean + (3 * xbarStdDev);
                this.xlcl = xbarMean - (3 * xbarStdDev);
            } else {
                // Use calculated values from data
                this.xbarBar = lastSubgroup.xbarBar;
                this.xucl = lastSubgroup.xucl;
                this.xlcl = lastSubgroup.xlcl;
            }
            
            // Similar validation for range limits
            if (lastSubgroup.rucl - lastSubgroup.rlcl > 1000) {
                console.warn('Range limits seem too wide:', lastSubgroup.rucl, lastSubgroup.rlcl);
                
                // Fallback calculation for range using actual subgroup size
                const rangeValues = this.subgroupData.map(s => s.range);
                const rangeMean = rangeValues.reduce((sum, val) => sum + val, 0) / rangeValues.length;
                
                // Determine actual subgroup size from data
                let actualSubgroupSize = 5; // Default fallback
                
                // Try to determine subgroup size from data
                if (this.pointData.length > 0) {
                    // Count unique subgroup numbers to estimate size
                    const subgroupCounts = new Map<string, number>();
                    this.pointData.forEach(point => {
                        const key = `${point.critSn}_${point.subgroupnbr}`;
                        subgroupCounts.set(key, (subgroupCounts.get(key) || 0) + 1);
                    });
                    
                    // Get the average subgroup size if we have data
                    if (subgroupCounts.size > 0) {
                        const sizes = Array.from(subgroupCounts.values());
                        actualSubgroupSize = Math.round(
                            sizes.reduce((sum, size) => sum + size, 0) / sizes.length
                        );
                    }
                }
                
                // Get D3/D4 factors based on actual subgroup size
                const { d4, d3 } = this.getSpcFactors(actualSubgroupSize);
                
                this.rbar = rangeMean;
                this.rucl = rangeMean * d4;
                this.rlcl = rangeMean * d3;
                
                if (this.DEBUG) console.log(`Using dynamic factors for subgroup size ${actualSubgroupSize}: D4=${d4}, D3=${d3}`);
            } else {
                this.rbar = lastSubgroup.rbar;
                this.rucl = lastSubgroup.rucl;
                this.rlcl = lastSubgroup.rlcl;
            }
            
            this.cp = lastSubgroup.cpClCalc;
            this.cpk = lastSubgroup.cpkClCalc;
            
            // Calculate graph bounds for X-bar chart
            this.xbarGraphMax = ((this.xucl - this.xbarBar) * 1.2) + this.xbarBar;
            this.xbarGraphMin = ((this.xlcl - this.xbarBar) * 1.2) + this.xbarBar;
            
            // Calculate graph bounds for Range chart
            this.rangeGraphMax = ((this.rucl - this.rbar) * 1.2) + this.rbar;
            this.rangeGraphMin = Math.max(0, ((this.rlcl - this.rbar) * 1.2) + this.rbar); // Range should never be negative
            
            if (this.subgroupData.length > subgroupCount) {
                this.subgroupRange = [ this.subgroupData.length - subgroupCount, this.subgroupData.length - 1 ];
            } else {
                this.subgroupRange = [ 0, this.subgroupData.length - 1 ];
            }
        }
        if (this.pointData.length > 0) {
            let lastPoint = this.pointData[this.pointData.length - 1];
            this.specMax = lastPoint.specMax;
            this.target = lastPoint.target;
            this.specMin = lastPoint.specMin;
            
            // Calculate run min/max more efficiently
            let runMax = Math.max(...this.pointData.map(point => point.measure));
            let runMin = Math.min(...this.pointData.map(point => point.measure));
            
            let middle = lastPoint.target;
            if (middle === null || middle === undefined) {
                middle = (runMax + runMin) / 2;
            }
            
            // Determine center bounds
            let centerMax = (lastPoint.specMax !== null && lastPoint.specMax !== undefined) ? lastPoint.specMax : runMax;
            let centerMin = (lastPoint.specMin !== null && lastPoint.specMin !== undefined) ? lastPoint.specMin : runMin;
            
            let centerMaxRun = runMax;
            let centerMinRun = runMin;
            let middleRun = (centerMaxRun + centerMinRun) / 2;
            this.runGraphMax = ((centerMaxRun - middleRun) * 1.2) + middleRun;
            this.runGraphMin = ((centerMinRun - middleRun) * 1.2) + middleRun;
            
            // Extract measures for calculations
            const measures = this.pointData.map(point => point.measure)
              .filter(m => m !== null && m !== undefined);
            
            if (measures.length > 0) {
              // Calculate histogram bins with proper binning algorithm
              this.histogramBins = this.calculateHistogramBins(measures);
              
              // Set display ranges
              this.histogramXMin = Math.min(...measures);
              this.histogramXMax = Math.max(...measures);
              this.histogramYMax = Math.max(...this.histogramBins.map(bin => bin.y));
              
              // Add normal distribution overlay if needed
              const sigma = 1 / 3;
              const sigma2 = Math.pow(sigma, 2);
              const center = (centerMax + centerMin) / 2;
              const maxNormal = 1 / Math.sqrt(2 * Math.PI * sigma2);
              
              // Add normal curve to each bin
              for (let i = 0; i < this.histogramBins.length; i++) {
                  // Check for potential division by zero or NaN results
                  if (Math.abs(centerMax - centerMin) > 1e-10) {
                    this.histogramBins[i].normalY = Math.pow(Math.E, -1 * (Math.pow((this.histogramBins[i].x - center) / ((centerMax - centerMin) / 2), 2) / (2 * sigma2))) / Math.sqrt(2 * Math.PI * sigma2) * (this.histogramYMax / maxNormal);
                  } else {
                    this.histogramBins[i].normalY = 0; // fallback value for degenerate case
                  }
              }
            }
            
            this.runRange = [ 0, this.pointData.length - 1 ];
        }
        
        // Validate before configuring charts
        if (!this.validateChartData()) {
            // Show error message to user
            this.messageDialogBoxService.show(
                this.vari && this.vari[0] && this.vari[0].INVALID_CHART_DATA ? 
                this.vari[0].INVALID_CHART_DATA : 
                "Invalid chart data detected. Please check your data.", 
                this.enums.MESSAGE_DIALOG_BOX.OK
            );
            
            // Reset charts to prevent displaying incorrect data
            this.resetCharts();
            return;
        }
        
        this.configCharts();
    }

    getSetup() {
        return new Promise((resolve, reject) => {
            let params = { "businessUnit": this.userData.businessUnit };
            firstValueFrom(this.spcPastResultsDetailsService.getSpcSetup(params)).then(data => {
                if (data.message) {
                    // Consistent approach to localized messages
                    const errorKey = data.message;
                    const localizedMessage = this.vari && this.vari[0] && this.vari[0][errorKey] ? 
                                            this.vari[0][errorKey] : errorKey;
                    this.messageDialogBoxService.show(localizedMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    resolve(false);
                } else if (data.spcSetupList && data.spcSetupList.length > 0) {
                    this.setup = data.spcSetupList[0];
                    resolve(true);
                } else {
                    // Uncommented and fixed the message handling for consistency
                    const noSetupMessage = this.vari && this.vari[0] && this.vari[0].NO_SPC_SETUP_AVAILABLE ? 
                                          this.vari[0].NO_SPC_SETUP_AVAILABLE : 
                                          "No SPC setup available for this business unit.";
                    this.messageDialogBoxService.show(noSetupMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    resolve(false);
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
        // Standardize number formatting to be consistent with other displays
        let zoneBUpper:any = (this.xbarBar + ((this.xucl - this.xbarBar) * (2 / 3))).toFixed(2);
        let zoneBLower:any = (this.xbarBar + ((this.xlcl - this.xbarBar) * (2 / 3))).toFixed(2);
        let zoneCUpper:any = (this.xbarBar + ((this.xucl - this.xbarBar) * (1 / 3))).toFixed(2);
        let zoneCLower:any = (this.xbarBar + ((this.xlcl - this.xbarBar) * (1 / 3))).toFixed(2);
        let constantLines:any[] = [];
        if (this.xbarData && this.xbarData.length > 0) {
            if (!this.showingXbarSigmaZones) {
                if (this.xbarBar != this.xucl) {
                    constantLines.push({
                        "value":     this.xucl,
                        "width":     2,
                        "dashStyle": 'solid',
                        "color":     '#ff0000',
                        "label":     {
                            "position":            'outside',
                            "horizontalAlignment": 'right',
                            "text":                `${this.vari[0].XUCL} ${this.xucl.toFixed(2)}`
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
                            "text":                `${this.vari[0].XLCL} ${this.xlcl.toFixed(2)}`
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
                            "text":                `${this.vari[0].ZONE_A} ${this.xucl.toFixed(2)}`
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
                            "text":                `${this.vari[0].ZONE_A} ${this.xlcl.toFixed(2)}`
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
                "text":                `${this.vari[0].XBARBAR} ${this.xbarBar.toFixed(2)}`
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
            "visualRange": this.subgroupRange
        };
        this.valueAxisXbarData = {
            "visualRange":   [ this.xbarGraphMin, this.xbarGraphMax ],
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
            try {
              if (this.xbarChartComponent && this.xbarChartComponent.instance) {
                this.xbarChartComponent.instance.render();
              }
              if (this.xbarChartExpandedComponent && this.xbarChartExpandedComponent.instance) {
                this.xbarChartExpandedComponent.instance.render();
              }
            } catch (err) {
              console.error('Error rendering X-bar charts:', err);
            }
          }, 10);

    }

    isHistogramBinsEmpty () {
        for (let bin of this.histogramBins) {
            if (bin && bin.y > 0) {
                return false;
            }
        }
        return true;
    }
    
    // Generate cache key based on statistical properties
    private generateCacheKey(measures: number[], critSn: string, workCenter: string): string {
      if (!measures || measures.length === 0) {
        return `empty_${String(critSn)}_${String(workCenter)}`;
      }
      
      // Create a statistical fingerprint of the data
      const n = measures.length;
      
      // Calculate basic statistics for the key
      let min = measures[0];
      let max = measures[0];
      let sum = 0;
      
      for (const val of measures) {
        min = Math.min(min, val);
        max = Math.max(max, val);
        sum += val;
      }
      
      const mean = sum / n;
      
      // Format numbers safely to avoid floating point issues
      // And truncate to reasonable precision to maintain cache hits
      const safeFormat = (num: number): string => {
        if (Math.abs(num) < 1e-10) return '0';
        if (Math.abs(num) > 1e10) return num.toExponential(4);
        return num.toFixed(4);
      };
      
      // Always convert critSn and workCenter to strings to avoid type coercion issues
      const critSnStr = String(critSn || 'none');
      const workCenterStr = String(workCenter || 'none');
      
      // Add a hash value from the first few and last few measurements to improve key uniqueness
      const sampleSize = Math.min(5, measures.length);
      const firstFew = measures.slice(0, sampleSize);
      const lastFew = measures.slice(-sampleSize);
      const sampleHash = firstFew.map(safeFormat).join('') + lastFew.map(safeFormat).join('');
      
      return `${critSnStr}_${workCenterStr}_n${n}_mn${safeFormat(mean)}_rng${safeFormat(max-min)}_h${sampleHash.slice(0, 8)}`;
    }
    
    // Manage cache to prevent memory issues using LRU approach with counter-based recency tracking
    // Use a counter instead of timestamps to avoid potential Date.now() performance issues
    private cacheAccessCounter = 0;
    private cacheAccessOrders = new Map<string, number>();
    
    private cleanupCache(): void {
      // Check cache size in items or estimated bytes
      const shouldCleanup = 
        this.histogramBinsCache.size > this.MAX_CACHE_SIZE || 
        this.binWidthCache.size > this.MAX_CACHE_SIZE ||
        this.estimatedCacheSize > this.MAX_CACHE_BYTES;
        
      if (shouldCleanup) {
        if (this.DEBUG) console.log(`Cache cleanup triggered. Size: ${this.histogramBinsCache.size}, Est. bytes: ${this.estimatedCacheSize}`);
        
        // Get all keys with their access order (counter values)
        const keysByAccessOrder = Array.from(this.cacheAccessOrders.entries())
          // Sort by access order (oldest first = lowest counter value)
          .sort((a, b) => a[1] - b[1])
          // Take the oldest ones up to half the cache size
          .slice(0, Math.floor(this.MAX_CACHE_SIZE / 2));
        
        // Reset estimated cache size as we clean up
        this.estimatedCacheSize = 0;
        
        // Track which keys we're removing
        const keysToRemove = new Set(keysByAccessOrder.map(([key, _]) => key));
        
        // Delete the oldest entries from all caches
        keysToRemove.forEach(key => {
          this.histogramBinsCache.delete(key);
          this.binWidthCache.delete(key);
          this.cacheAccessOrders.delete(key);
        });
        
        // Safety check: clean orphaned entries in all caches
        // Create a master set of valid keys from histogramBinsCache
        const validKeys = new Set(this.histogramBinsCache.keys());
        
        // Clean binWidthCache
        Array.from(this.binWidthCache.keys()).forEach(key => {
          if (!validKeys.has(key)) {
            this.binWidthCache.delete(key);
          } else {
            // Update estimated size for remaining entries
            this.estimatedCacheSize += 8; // Approximate size for binWidth value (number)
          }
        });
        
        // Clean cacheAccessOrders
        Array.from(this.cacheAccessOrders.keys()).forEach(key => {
          if (!validKeys.has(key)) {
            this.cacheAccessOrders.delete(key);
          }
        });
        
        // Update estimated size for remaining histogram bins
        this.histogramBinsCache.forEach((bins, key) => {
          // Each bin has ~5 properties, ~40 bytes per bin plus overhead
          const estimatedBinSize = bins.length * 40 + key.length * 2;
          this.estimatedCacheSize += estimatedBinSize;
        });
        
        if (this.DEBUG) console.log(`Cache cleanup complete. New size: ${this.histogramBinsCache.size}, Est. bytes: ${this.estimatedCacheSize}`);
      }
    }
    
    // Calculate histogram bins with caching for performance
    private calculateHistogramBins(measures: number[]): any[] {
      if (!measures || measures.length === 0) {
        return [];
      }
      
      // Generate cache key for this dataset
      const critSn = this.domain.currentSelectedRecord?.critSn || 'all';
      const workCenter = this.domain.currentSelectedRecord?.workCenter || 'all';
      // Ensure critSn and workCenter are strings
      const critSnString = critSn ? critSn.toString() : 'all';
      const workCenterString = workCenter ? workCenter.toString() : 'all';
      const cacheKey = this.generateCacheKey(measures, critSnString, workCenterString);
      
      // Clean up cache if it's too large
      this.cleanupCache();
      
      // Check cache for existing calculation
      if (this.histogramBinsCache.has(cacheKey)) {
        // Update access order for LRU tracking using counter (more efficient than Date.now())
        this.cacheAccessCounter++;
        this.cacheAccessOrders.set(cacheKey, this.cacheAccessCounter);
        if (this.DEBUG) console.log('Using cached histogram bins for key:', cacheKey);
        return [...this.histogramBinsCache.get(cacheKey)];
      }
      
      // Calculate histogram bins
      const sortedMeasures = [...measures].sort((a, b) => a - b);
      const binWidth = this.calculateBinWidth(sortedMeasures);
      const bins = this.createHistogramBins(sortedMeasures, binWidth);
      
      // Cache result with access order for LRU tracking
      const binsToCache = [...bins];
      this.histogramBinsCache.set(cacheKey, binsToCache);
      
      // Update access counter and order
      this.cacheAccessCounter++;
      this.cacheAccessOrders.set(cacheKey, this.cacheAccessCounter);
      
      // Update estimated cache size
      const estimatedBinSize = binsToCache.length * 40 + cacheKey.length * 2;
      this.estimatedCacheSize += estimatedBinSize;
      
      return bins;
    }
    
    // Calculate appropriate bin width based on dataset size
    private calculateBinWidth(sortedMeasures: number[]): number {
      if (sortedMeasures.length < 100) {
        return this.calculateSimpleBinWidth(sortedMeasures);
      } else {
        return this.calculateFreedmanDiaconisBinWidth(sortedMeasures);
      }
    }
    
    // Freedman-Diaconis Rule implementation
    private calculateFreedmanDiaconisBinWidth(sortedMeasures: number[]): number {
      const n = sortedMeasures.length;
      
      // Safety check
      if (n < 4) {
        return this.calculateSimpleBinWidth(sortedMeasures);
      }
      
      // Calculate quartiles precisely
      const getQuartile = (q: number): number => {
        const pos = (n - 1) * q;
        const base = Math.floor(pos);
        const rest = pos - base;
        
        if (base + 1 < n) {
          return sortedMeasures[base] + rest * (sortedMeasures[base + 1] - sortedMeasures[base]);
        } else {
          return sortedMeasures[base];
        }
      };
      
      const q1 = getQuartile(0.25);
      const q3 = getQuartile(0.75);
      const iqr = q3 - q1;
      
      // Handle degenerate cases
      if (iqr < 1e-10 || !isFinite(iqr)) {
        return this.calculateSimpleBinWidth(sortedMeasures);
      }
      
      // Standard Freedman-Diaconis Rule
      const binWidth = 2 * iqr * Math.pow(n, -1/3);
      
      // Safety check for reasonable bin width
      if (binWidth < 1e-10 || !isFinite(binWidth)) {
        return this.calculateSimpleBinWidth(sortedMeasures);
      }
      
      return binWidth;
    }
    
    // Square-root rule for simple bin width calculation
    private calculateSimpleBinWidth(sortedMeasures: number[]): number {
      const n = sortedMeasures.length;
      
      // Safety check
      if (n < 2) {
        return 1.0; // Default for singleton sets
      }
      
      const min = sortedMeasures[0];
      const max = sortedMeasures[n - 1];
      const range = max - min;
      
      // Handle degenerate case
      if (range < 1e-10 || !isFinite(range)) {
        // Create a reasonable non-zero bin width
        const absValue = Math.max(Math.abs(min), 1.0);
        return absValue * 0.1;
      }
      
      // Use square root rule with minimum bin count
      const binCount = Math.max(3, Math.ceil(Math.sqrt(n)));
      return range / binCount;
    }
    
    // Create histogram bins using calculated width
    private createHistogramBins(measures: number[], binWidth: number): any[] {
      // Enforce minimum bin width
      binWidth = Math.max(binWidth, 1e-10);
      
      const min = Math.min(...measures);
      const max = Math.max(...measures);
      
      // Calculate number of bins, with sanity limits
      let binCount = Math.ceil((max - min) / binWidth);
      binCount = Math.min(Math.max(binCount, 3), 100); // Between 3 and 100 bins
      
      // Recalculate width to ensure even distribution
      const adjustedWidth = (max - min) / binCount;
      
      // Create bin structure
      const bins = [];
      
      // Initialize bins
      for (let i = 0; i < binCount; i++) {
        const binStart = min + (i * adjustedWidth);
        bins.push({
          "x": binStart + (adjustedWidth / 2), // middle of bin for x value
          "y": 0, // initialize count
          "binStart": binStart,
          "binEnd": binStart + adjustedWidth
        });
      }
      
      // Count measures in each bin
      for (const measure of measures) {
        // Handle edge case for max value
        if (measure === max) {
          bins[binCount - 1].y++;
          continue;
        }
        
        // Find appropriate bin
        const binIndex = Math.min(
          Math.floor((measure - min) / adjustedWidth),
          binCount - 1 // ensure we don't exceed array bounds
        );
        
        // Increment bin count
        bins[binIndex].y++;
      }
      
      return bins;
    }

    configHistogram() {
        let histogramConstantLines:any[] = [];
        if (this.histogramBins && this.histogramBins.length > 0 && !this.isHistogramBinsEmpty()) {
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
            "type":          'line',
            "hoverMode":     "allArgumentPoints",
            "selectionMode": "allArgumentPoints",
            "color":         "#00ced1"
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
                "type":       'bar',
                "barPadding": 0       // No gaps between bars
            }
        ];
        this.argumentAxisHistogramBins = {
            "visualRange":   [ this.histogramXMin, this.histogramXMax ],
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
            try {
              if (this.histogramChartComponent && this.histogramChartComponent.instance) {
                this.histogramChartComponent.instance.render();
              }
              if (this.histogramChartExpandedComponent && this.histogramChartExpandedComponent.instance) {
                this.histogramChartExpandedComponent.instance.render();
              }
            } catch (err) {
              console.error('Error rendering histogram charts:', err);
            }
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

    // Helper method to validate and fix Range control limits
    private validateAndFixRangeControlLimits(): void {
      // Validation criteria for Range control limits
      const areRangeLimitsInvalid =
        !isFinite(this.rucl) ||
        !isFinite(this.rlcl) ||
        this.rucl <= 0 ||
        this.rucl - this.rlcl > 1000 ||
        (this.rlcl < 0);

      // If invalid, recalculate using standard SPC formulas
      if (areRangeLimitsInvalid || this.subgroupData.length === 0) {
        console.warn('Invalid Range control limits, recalculating', {
          current: { rucl: this.rucl, rlcl: this.rlcl, rbar: this.rbar }
        });

        // Get valid range values
        const rangeValues = this.rangeData
          .map(d => d.y)
          .filter(r => r !== null && r !== undefined && isFinite(r) && r >= 0);

        if (rangeValues.length === 0) {
          // No valid range values, set defaults
          this.rbar = 0;
          this.rucl = 0;
          this.rlcl = 0;
          return;
        }

        // Calculate average range
        const rangeMean = rangeValues.reduce((sum, val) => sum + val, 0) / rangeValues.length;

        // Determine the actual subgroup size from the data
        let actualSubgroupSize = 5; // Default fallback
        
        // Try to determine subgroup size from data
        if (this.pointData.length > 0) {
            // Count unique subgroup numbers to estimate size
            const subgroupCounts = new Map<string, number>();
            this.pointData.forEach(point => {
                const key = `${point.critSn}_${point.subgroupnbr}`;
                subgroupCounts.set(key, (subgroupCounts.get(key) || 0) + 1);
            });
            
            // Get the average subgroup size if we have data
            if (subgroupCounts.size > 0) {
                const sizes = Array.from(subgroupCounts.values());
                actualSubgroupSize = Math.round(
                    sizes.reduce((sum, size) => sum + size, 0) / sizes.length
                );
            }
        }
        
        // Get SPC factors based on actual subgroup size
        const { d4: factorD4, d3: factorD3 } = this.getSpcFactors(actualSubgroupSize);
        
        if (this.DEBUG) console.log(`Using SPC factors for subgroup size ${actualSubgroupSize}: D4=${factorD4}, D3=${factorD3}`);

        // Apply SPC formulas for R-chart limits
        this.rbar = rangeMean;
        this.rucl = factorD4 * rangeMean;
        this.rlcl = factorD3 * rangeMean;

        // Ensure reasonable display range
        this.rangeGraphMax = this.rucl * 1.2;
        this.rangeGraphMin = 0; // Range is always >= 0

        console.log('Recalculated Range control limits', {
          new: { rucl: this.rucl, rlcl: this.rlcl, rbar: this.rbar },
          subgroupSize: actualSubgroupSize,
          factors: { d4: factorD4, d3: factorD3 }
        });
      }
    }

    // Helper method to create constant lines for Range chart
    private createRangeChartConstantLines(): any[] {
      let constantLines = [];
      
      // Calculate minimum gap between lines to prevent overlapping labels
      // Use 5% of the range as a minimum gap threshold
      const rangeSpan = Math.max(this.rucl - this.rlcl, this.rucl - this.rbar);
      const minLabelGap = rangeSpan * 0.05;
      
      // Track added line positions to avoid overlapping labels
      const addedLinePositions: number[] = [];
      
      // Helper to check if a new line is too close to existing lines
      const isTooCloseToExistingLines = (value: number): boolean => {
        return addedLinePositions.some(existingValue => 
          Math.abs(value - existingValue) < minLabelGap);
      };
      
      // Helper to add a line if spacing allows
      const addLineIfSpaced = (lineConfig: any): void => {
        // Only add if the line value is valid and not too close to existing lines
        if (isFinite(lineConfig.value) && 
            !isTooCloseToExistingLines(lineConfig.value)) {
          constantLines.push(lineConfig);
          addedLinePositions.push(lineConfig.value);
        }
      };

      // Ensure R-bar line is always included (highest priority)
      const rBarLine = {
        "value": this.rbar,
        "width": 2,
        "dashStyle": 'solid',
        "color": '#00ff00',
        "label": {
          "position": 'outside',
          "horizontalAlignment": 'right',
          "text": `${this.vari[0].RBAR} ${this.rbar.toFixed(2)}`
        }
      };
      constantLines.push(rBarLine);
      addedLinePositions.push(this.rbar);

      // Add UCL if valid (second highest priority)
      if (isFinite(this.rucl) && this.rucl > 0) {
        const uclLine = {
          "value": this.rucl,
          "width": 2,
          "dashStyle": 'solid',
          "color": '#ff0000',
          "label": {
            "position": 'outside',
            "horizontalAlignment": 'right',
            "text": `${this.vari[0].RUCL} ${this.rucl.toFixed(2)}`
          }
        };
        constantLines.push(uclLine);
        addedLinePositions.push(this.rucl);
      }

      // Add LCL if valid and greater than zero (third priority)
      if (isFinite(this.rlcl) && this.rlcl > 0) {
        const lclLine = {
          "value": this.rlcl,
          "width": 2,
          "dashStyle": 'solid',
          "color": '#ff0000',
          "label": {
            "position": 'outside',
            "horizontalAlignment": 'right',
            "text": `${this.vari[0].RLCL} ${this.rlcl.toFixed(2)}`
          }
        };
        addLineIfSpaced(lclLine);
      }

      // If we need to show sigma zones
      if (this.showingRangeSigmaZones) {
        // Calculate zone boundaries
        const zoneBUpper = this.rbar + ((this.rucl - this.rbar) * (2/3));
        
        // Zone B Upper Line with spacing check
        const zoneBUpperLine = {
          "value": zoneBUpper,
          "width": 2,
          "dashStyle": 'solid',
          "color": '#0000ff',
          "label": {
            "position": 'outside',
            "horizontalAlignment": 'right',
            "text": `${this.vari[0].ZONE_B} ${zoneBUpper.toFixed(2)}`
          }
        };
        
        // Only add if it's valid and has proper spacing
        if (isFinite(zoneBUpper) && zoneBUpper > 0) {
          addLineIfSpaced(zoneBUpperLine);
        }

        // Zone C Upper Line with spacing check
        const zoneCUpper = this.rbar + ((this.rucl - this.rbar) * (1/3));
        const zoneCUpperLine = {
          "value": zoneCUpper,
          "width": 2,
          "dashStyle": 'solid',
          "color": '#0000ff',
          "label": {
            "position": 'outside',
            "horizontalAlignment": 'right',
            "text": `${this.vari[0].ZONE_C} ${zoneCUpper.toFixed(2)}`
          }
        };
        
        // Only add if it's valid and has proper spacing
        if (isFinite(zoneCUpper) && zoneCUpper > 0) {
          addLineIfSpaced(zoneCUpperLine);
        }

        // For Range charts with LCL > 0, we could add lower zones
        if (this.rlcl > 0) {
          // Zone B Lower Line with spacing check
          const zoneBLower = this.rbar - ((this.rbar - this.rlcl) * (2/3));
          const zoneBLowerLine = {
            "value": zoneBLower,
            "width": 2,
            "dashStyle": 'solid',
            "color": '#0000ff',
            "label": {
              "position": 'outside',
              "horizontalAlignment": 'right',
              "text": `${this.vari[0].ZONE_B} ${zoneBLower.toFixed(2)}`
            }
          };
          
          // Only add if it's valid and has proper spacing
          if (isFinite(zoneBLower) && zoneBLower > 0) {
            addLineIfSpaced(zoneBLowerLine);
          }

          // Zone C Lower Line with spacing check
          const zoneCLower = this.rbar - ((this.rbar - this.rlcl) * (1/3));
          const zoneCLowerLine = {
            "value": zoneCLower,
            "width": 2,
            "dashStyle": 'solid',
            "color": '#0000ff',
            "label": {
              "position": 'outside',
              "horizontalAlignment": 'right',
              "text": `${this.vari[0].ZONE_C} ${zoneCLower.toFixed(2)}`
            }
          };
          
          // Only add if it's valid and has proper spacing
          if (isFinite(zoneCLower) && zoneCLower > 0) {
            addLineIfSpaced(zoneCLowerLine);
          }
        }
      }

      return constantLines;
    }

    configRangeChart() {
        let self = this;

        // Validate range data before proceeding
        if (!this.rangeData || this.rangeData.length === 0) {
            console.warn('No range data available for charting');
            return;
        }

        // Check range values for validity
        const hasInvalidRanges = this.rangeData.some(d =>
            d.y === null || d.y === undefined || !isFinite(d.y) || d.y < 0
        );

        if (hasInvalidRanges) {
            console.warn('Invalid range values detected, applying data correction');
            // Filter out invalid values or replace with zeros
            this.rangeData = this.rangeData.map(d => {
                if (d.y === null || d.y === undefined || !isFinite(d.y) || d.y < 0) {
                    return { ...d, y: 0 };
                }
                return d;
            });
        }

        // Recalculate control limits if necessary
        this.validateAndFixRangeControlLimits();

        // Configure constant lines for chart
        let constantLines = this.createRangeChartConstantLines();
        
        // Range chart configuration
        this.commonSeriesSettingsRangeData = {
            "argumentField": "x",
            "valueField": "y",
            "type": "line",
            "hoverMode": "allArgumentPoints",
            "selectionMode": "allArgumentPoints",
            "color": "#00ced1"
        };

        this.legendRangeData = {
            "verticalAlignment": "bottom",
            "horizontalAlignment": "center",
            "visible": false
        };

        this.seriesRangeData = [{
            "name": 'YAXIS',
            "valueField": 'y',
            "tagField": 'extraData',
            "type": 'line'
        }];

        this.argumentAxisRangeData = {
            "visualRange": this.subgroupRange
        };

        this.valueAxisRangeData = {
            "visualRange": [
                Math.max(0, this.rangeGraphMin), // Range cannot be negative
                this.rangeGraphMax
            ],
            "constantLines": constantLines
        };

        this.customizePointRangeData = (point) => {
            // Make points outside limits red
            const isOutsideLimits = point.value > this.rucl ||
                                   (point.value < this.rlcl && this.rlcl > 0);
            return {
                "color": (point.tag && point.tag.rangeViolation) || isOutsideLimits ?
                          '#ff0000' : '#00ced1'
            };
        };

        this.adaptiveLayoutRangeData = {
            "width": 500,
            "height": 300
        };

        this.zoomAndPanRangeChart = {
            "argumentAxis": "both",
            "valueAxis": "both"
        };

        this.adaptiveLayoutRangeDataExpanded = {
            "width": 1000,
            "height": 600
        };

        // Ensure chart is rendered after configuration
        setTimeout(() => {
            try {
              if (this.rangeChartComponent && this.rangeChartComponent.instance) {
                  this.rangeChartComponent.instance.render();
              }
              if (this.rangeChartExpandedComponent && this.rangeChartExpandedComponent.instance) {
                  this.rangeChartExpandedComponent.instance.render();
              }
            } catch (err) {
              console.error('Error rendering range charts:', err);
            }
        }, 10);
    }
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

    configRunChart() {
        let self = this;
        let specMax = this.specMax;
        let target = this.target;
        let specMin = this.specMin;

        let runChartConstantLines:any[] = [];
        if (this.runData && this.runData.length > 0) {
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
            "visualRange": this.runRange
        };
        this.valueAxisRunData = {
            "visualRange":   [ this.runGraphMin, this.runGraphMax ],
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
            try {
              if (this.runChartComponent && this.runChartComponent.instance) {
                this.runChartComponent.instance.render();
              }
              if (this.runChartExpandedComponent && this.runChartExpandedComponent.instance) {
                this.runChartExpandedComponent.instance.render();
              }
            } catch (err) {
              console.error('Error rendering run charts:', err);
            }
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
        this.showingXbarSigmaZones = !this.showingXbarSigmaZones;
        this.configXbarChart();
    }

    toggleRangeSigmaZones() {
        this.showingRangeSigmaZones = !this.showingRangeSigmaZones;
        this.configRangeChart();
    }

    toggleXbarChartExpand() {
        this.xbarChartIsExpanded = !this.xbarChartIsExpanded;
        this.configXbarChart();
    }

    toggleHistogramChartExpand() {
        this.histogramChartIsExpanded = !this.histogramChartIsExpanded;
        this.configHistogram();
    }

    toggleRangeChartExpand() {
        this.rangeChartIsExpanded = !this.rangeChartIsExpanded;
        this.configRangeChart();
    }

    toggleRunChartExpand() {
        this.runChartIsExpanded = !this.runChartIsExpanded;
        this.configRunChart();
    }

    onPointClickRunData(e){
        this.selectedPointData = lodash.cloneDeep(e.target.tag);
        showModal('#pointInfo');
    }

    onPointClickRangeData(e){
        this.selectedSubgroupData = lodash.cloneDeep(e.target.tag);
        showModal('#rangeSubgroupInfo');
    }

    onPointClickXbarData(e){
        this.selectedSubgroupData = lodash.cloneDeep(e.target.tag);
        showModal("#xbarSubgroupInfo");
    }

    navigateToLinkedDocument(spcSubgroupDTO: SpcSubgroupDTO) {
        hideModal("#xbarSubgroupInfo");
        hideModal("#rangeSubgroupInfo");
        hideModal("#pointInfo");
        switch(spcSubgroupDTO.modLinkFrom) {
            case "IP":
                this.uiRouter.stateService.go(
                    'app.ipinspect.ipinspectident', 
                    { 
                        "ipsn": spcSubgroupDTO.modLinkSn, 
                        "stateToReturn": "app.statisticalprocesscontrol.spcpastresults.spcpastresultsquery",
                        "sessionSn": spcSubgroupDTO.sessionSn,
                    }
                );
                break;
            case "RI":
                this.uiRouter.stateService.go(
                    'app.receivinginspection.receivinginspectionidentification', 
                    { 
                        "risn": spcSubgroupDTO.modLinkSn, 
                        "stateToReturn": "app.statisticalprocesscontrol.spcpastresults.spcpastresultsquery",
                        "sessionSn": spcSubgroupDTO.sessionSn,
                    }
                );
                break;
            default:
                console.warn(`no action for modLinkFrom = ${spcSubgroupDTO.modLinkFrom}`)
                return;
        }
    }
    
    // Reset charts to a clean state when validation fails
    private resetCharts(): void {
        // Clear chart data
        this.xbarData = [];
        this.rangeData = [];
        this.runData = [];
        this.histogramBins = [];
        
        // Set up empty charts
        this.commonSeriesSettingsXbarData = { "argumentField": "x", "valueField": "y" };
        this.commonSeriesSettingsRangeData = { "argumentField": "x", "valueField": "y" };
        this.commonSeriesSettingsHistogramBins = { "argumentField": "x", "valueField": "y" };
        this.commonSeriesSettingsRunData = { "argumentField": "x", "valueField": "y" };
        
        // Ensure charts are not expanded
        this.xbarChartIsExpanded = false;
        this.histogramChartIsExpanded = false;
        this.rangeChartIsExpanded = false;
        this.runChartIsExpanded = false;
        
        // Render empty charts with message if possible
        setTimeout(() => {
            try {
                if (this.xbarChartComponent && this.xbarChartComponent.instance) {
                    this.xbarChartComponent.instance.render();
                }
                if (this.histogramChartComponent && this.histogramChartComponent.instance) {
                    this.histogramChartComponent.instance.render();
                }
                if (this.rangeChartComponent && this.rangeChartComponent.instance) {
                    this.rangeChartComponent.instance.render();
                }
                if (this.runChartComponent && this.runChartComponent.instance) {
                    this.runChartComponent.instance.render();
                }
            } catch (err) {
                console.error('Error rendering empty charts:', err);
            }
        }, 10);
    }       
    
    /**
     * Get Statistical Process Control (SPC) factors for different subgroup sizes
     * 
     * @param subgroupSize - The number of measurements in each subgroup
     * @returns Object containing D3 and D4 factors for Range chart control limits
     */
    private getSpcFactors(subgroupSize: number): {d3: number, d4: number} {
        // Standard SPC factors lookup table
        // These factors are used to calculate control limits for Range charts
        // based on the number of observations in each subgroup
        const factorMap: {[key: number]: {d4: number, d3: number}} = {
            2: {d4: 3.267, d3: 0},    // For subgroup size = 2
            3: {d4: 2.574, d3: 0},    // For subgroup size = 3
            4: {d4: 2.282, d3: 0},    // For subgroup size = 4
            5: {d4: 2.114, d3: 0},    // For subgroup size = 5 (common default)
            6: {d4: 2.004, d3: 0},    // For subgroup size = 6
            7: {d4: 1.924, d3: 0.076},// For subgroup size = 7
            8: {d4: 1.864, d3: 0.136},// For subgroup size = 8
            9: {d4: 1.816, d3: 0.184},// For subgroup size = 9
            10: {d4: 1.777, d3: 0.223},// For subgroup size = 10
            11: {d4: 1.744, d3: 0.256},// For subgroup size = 11
            12: {d4: 1.717, d3: 0.283},// For subgroup size = 12
            15: {d4: 1.652, d3: 0.348},// For subgroup size = 15
            20: {d4: 1.586, d3: 0.414},// For subgroup size = 20
            25: {d4: 1.541, d3: 0.459} // For subgroup size = 25
        };
        
        // Get factors from map with fallback to default values
        let fallbackSize = 5; // Default subgroup size
        
        // If the exact subgroup size isn't in our lookup table,
        // find the closest size that is
        if (!factorMap[subgroupSize]) {
            // Find closest available subgroup size
            const availableSizes = Object.keys(factorMap).map(k => parseInt(k));
            availableSizes.sort((a, b) => Math.abs(a - subgroupSize) - Math.abs(b - subgroupSize));
            fallbackSize = availableSizes[0];
            console.warn(`No exact SPC factors for subgroup size ${subgroupSize}, using closest size ${fallbackSize}`);
        }
        
        // Get factors based on actual or closest available subgroup size
        return factorMap[factorMap[subgroupSize] ? subgroupSize : fallbackSize];
    }
}