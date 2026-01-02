'use strict';
import * as lodash from 'lodash';
import { DataSegmentExportDTO } from 'src/sm_client/app/common/dataservice/dto/dataSegmentExportDTO.model';
import { Router } from '@angular/router';
import { DataSegmentExportCommonController } from './../DataSegmentExportCommon.controller';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipSharedService } from './../../../sharedTools/tipSharedService.service';
import { DataSegmentExportService } from './../dataSegmentExport.service';
import { DataSegmentExportDomain, DataSegmentExportDTOExtendedType } from './../dataSegmentExport.domain';
import { DataSegmentExportListService } from './dataSegmentExportList.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { QueryBuilderQueryType, QueryParamsType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'data-segment-export-list',
    templateUrl: './dataSegmentExportList.html',
    standalone: true,
    imports: [
        CommonModule,
        QueryBuilderComponent,
        GridComponent
    ]
})

export class DataSegmentExportListComponent extends DataSegmentExportCommonController implements OnInit, OnDestroy, AfterViewInit {
    dataSegmentExportListGridHelper: GridHelper;
    gridListConfig: TipGridConfig<DataSegmentExportDTO>;
    dataSegmentExportGridListContainer: string;
    dataSegmentExportListGridGenericName: string;
    startingIdentifier: number;
    @ViewChild(GridComponent) dataSegmentExportListGrid: GridComponent;

    constructor(private dataSegmentExportListService: DataSegmentExportListService, public domain: DataSegmentExportDomain,
        public tipSharedService: TipSharedService, public dataSegmentExportService: DataSegmentExportService, protected router: Router) {
        super("dataSegmentExportList", domain, tipSharedService, dataSegmentExportService, router);

        this.domain.clear();
        this.dataSegmentExportGridListContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DATA_SGEMENT_EXPORT_GRID_CONTAINER;
        this.dataSegmentExportListGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_EXPORT_GRID_GENERIC_NAME;
        this.domain.queryArg = {
            "queryType":        'SFE_DS_EXP',
            "accessName":       '',
            "useDefault":       true,
            "autoLoad":         !this.domain.dataSegmentExportListGridData?.length,
            "disableQuickFind": true
        };
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.updateGridRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.dataSegmentExportListGridHelper = new GridHelper(this.angularDataService, this.dataSegmentExportGridListContainer, this.dataSegmentExportListGridGenericName, this.dataSegmentExportListGrid.getGridInstance());
        this.gridListConfig = this.getListGridConfigs();
    }

    updateGridRow() {
        let dataGrid = this.dataSegmentExportListGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.currentSelectedRecord);
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dataSegmentExportGridListContainer);
        gridConfig.columns = this.dataSegmentExportListService.getListGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };

        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superContentReady(e);
            if (this.domain.dataSegmentExportListGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && lodash.isEqual(this.domain.currentSelectedRecord, {})) {
                    e.component.selectRowsByIndexes([0]);
                    this.domain.currentRecordIndex = 0;
                }
                this.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                this.domain.dataSegmentExportListGridDataResult = e.component.getVisibleRows().map(row => row.data);
                this.domain.currentRecordIndex = this.domain.dataSegmentExportListGridDataResult.indexOf(this.domain.currentSelectedRecord);
            }
        };

        gridConfig.stateStoring = this.dataSegmentExportListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.dataSegmentExportListGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    queryData(queryParams: QueryParamsType) {
        this.queryDataSegmentExportList(queryParams.params);
    }

    queryDataSegmentExportList(params: QueryBuilderQueryType) {
        if (!params) {
            params = {};
        }

        params.businessUnit = this.userData.businessUnit;
        // TODO: Fix hlog usage - $log.info('queryData: ', params);
        this.dataSegmentExportListService.getDataSegmentExportListing(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('getDataSegmentExportListing: ', data);
            if ( data.message ) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.dataSegmentExportListGridData = data.dataSegmentListing;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.startingIdentifier = 1;
                this.deriveDataSegmentSpecificFieldsFromSegmentListing(this.domain.dataSegmentExportListGridData);
            }
        } );
    }

    deriveDataSegmentSpecificFieldsFromSegmentListing(segmentListing: DataSegmentExportDTOExtendedType[]) {
        if (segmentListing && segmentListing.length > 0) {
            for (let segmentRecord of segmentListing) {
                if (isNullOrUndefined(segmentRecord.identifier)) {
                    segmentRecord.identifier = this.startingIdentifier;
                    this.startingIdentifier += 1;
                    if (segmentRecord.elementType == 'input' || segmentRecord.elementType == 'checkbox' || segmentRecord.elementType == 'dropdown'
                        || segmentRecord.elementType == 'radiogroup' || segmentRecord.elementType == 'textarea' || segmentRecord.elementType == 'attachmentbarWithTextarea') {
                        this.populateSegmentSpecificField('Txt', segmentRecord, segmentRecord.textVal);
                    } else if (segmentRecord.elementType == 'number') {
                        this.populateSegmentSpecificField('Num', segmentRecord, segmentRecord.numberVal);
                    } else if (segmentRecord.elementType == 'date' || segmentRecord.elementType == 'datetime' || segmentRecord.elementType == 'datetimewithstamp') {
                        this.populateSegmentSpecificField('Date', segmentRecord, frmtDateToDate(segmentRecord.dateVal));
                    } else if (segmentRecord.elementType == 'recordAsset') {
                        this.populateRecordAssetSpecificFields(segmentRecord);
                    } else if (segmentRecord.elementType == 'customDataCalculation') {
                        this.handleCustomDataCalcSegmentType(segmentRecord);
                    } else if (segmentRecord.elementType == 'timeLapseEvent') {
                        this.handleTimeLapseSegmentType(segmentRecord);
                    } else if (segmentRecord.elementType == 'spcDataEntry') {
                        this.handleSpcDataSegmentType(segmentRecord);
                    }
                }
            }
        }
    }

    replicateSegementRowForCustomSegments(gridRows, segmentRecord: DataSegmentExportDTOExtendedType) {
        let populateMethod = null;
        if (segmentRecord.elementType == "customDataCalculation") {
            populateMethod = this.populateCustomDataCalcSpecificFields;
        } else if (segmentRecord.elementType == "timeLapseEvent") {
            populateMethod = this.populateTimeLapseSpecificFields;
        } else if (segmentRecord.elementType == "spcDataEntry") {
            populateMethod = this.populateSpcSpecificFields;
        }

        for (let i = 0; i < gridRows.length; i++) {
            let row = gridRows[i];
            if (i > 0) {
                //repeating the various data elements in the list if a Data segment contains more than one row
                let repeatedRow = lodash.cloneDeep(segmentRecord);
                repeatedRow.identifier = this.startingIdentifier;
                this.startingIdentifier += 1;
                populateMethod(repeatedRow, row);
                this.domain.dataSegmentExportListGridData.splice(this.domain.dataSegmentExportListGridData.indexOf(segmentRecord)
                    , 0, repeatedRow);
            } else {
                populateMethod(segmentRecord, row);
            }
        }
    }

    //Spc Data Entry
    handleSpcDataSegmentType(segmentRecord: DataSegmentExportDTOExtendedType) {
        let fields = (segmentRecord.spcDataEntryText) ? JSON.parse(segmentRecord.spcDataEntryText) : {};
        let gridRows = fields.spcDataEntryList || [];
        this.replicateSegementRowForCustomSegments(gridRows, segmentRecord);
    }

    populateSpcSpecificFields(segmentRecord: DataSegmentExportDTOExtendedType, row) {
        segmentRecord.spcVariable = row.variable;
    }

    //Time-Lapse
    handleTimeLapseSegmentType(segmentRecord: DataSegmentExportDTOExtendedType) {
        let gridRows = JSON.parse(segmentRecord.attributes);
        let endTime = frmtDateToDate(segmentRecord.dateVal);
        let completionTime = frmtDateToDate(segmentRecord.timeLapseDateTimeRowCompletionDate);
        let duration = this.getTimeLapseDuration(endTime, completionTime);
        segmentRecord.timeLapseDuration = duration;
        this.replicateSegementRowForCustomSegments(gridRows, segmentRecord);
    }

    populateTimeLapseSpecificFields(segmentRecord, timeLapseRow) {
        segmentRecord.timeLapseWarnMinutes = timeLapseRow.warnMinutes;
        segmentRecord.timeLapseMinDuration = timeLapseRow.minDuration;
        segmentRecord.timeLapseMaxDuration = timeLapseRow.maxDuration;
    }

    getTimeLapseDuration (endTime, completionDate) {
        if (endTime != null && completionDate != null) {
            return Math.round((endTime - completionDate) / (1000 * 60));
        }
        return null;
    }

    //Custom Data Calculation
    handleCustomDataCalcSegmentType(segmentRecord: DataSegmentExportDTOExtendedType) {
        if (segmentRecord.customDataCalcGrid) {
            let customGrid = JSON.parse(segmentRecord.customDataCalcGrid).customGrid;
            if (customGrid && customGrid.length > 0) {
                this.replicateSegementRowForCustomSegments(customGrid, segmentRecord);
            }
        }
    }

    populateCustomDataCalcSpecificFields(segmentRecord: DataSegmentExportDTOExtendedType, customRow) {
        segmentRecord.customTolMin = customRow.toleranceMin;
        segmentRecord.customTolMax = customRow.toleranceMax;
        segmentRecord.customTestName = customRow.testName;
        segmentRecord.customRetrievalMethod = customRow.retrievalMethod;
        segmentRecord.customValue = customRow.measure;
        segmentRecord.customValueDesc = customRow.valueDesc;
        segmentRecord.customFormula = customRow.formula;
    }

    //Record Asset
    populateRecordAssetSpecificFields(segmentRecord: DataSegmentExportDTOExtendedType) {
        if (segmentRecord.attributes.includes('assetNumber')) {
            segmentRecord.recordAssetAssetNum = segmentRecord.assetValue;
        } else if (segmentRecord.attributes.includes('assetFamily')) {
            segmentRecord.recordAssetAssetFam = segmentRecord.assetValue;
        }
    }

    //Generic segments like textbox, number, date
    populateSegmentSpecificField(extension: string, segmentRecord: DataSegmentExportDTOExtendedType, dataValue: string | number | Date) {
        let dataField = segmentRecord.elementType + extension;
        dataField = this.convertSpecificDataFieldsToGridField(dataField);
        segmentRecord[dataField] = dataValue;
    }

    convertSpecificDataFieldsToGridField(dataField: string) {
        switch (dataField) {
            case 'datetimeDate':
                dataField = 'datetimewithstampDate';
                break;
            case 'textareaTxt':
                dataField = 'inputTxt';
                break;
            case 'attachmentbarWithTextareaTxt':
                dataField = 'inputTxt';
                break;
        }
        return dataField;
    }
}
