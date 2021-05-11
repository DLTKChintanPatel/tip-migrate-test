// LINT_TAG 988ED388A20CE3B56A174E82BA54B5A8E915CE5CDCB1579A37914915EFA9CAFC
'use strict';
import $log from 'hlog';
import DataSegmentExportController from '../dataSegmentExport.controller';
import GridController, { getGridInstance, initGridStateStoring, getToolBarConfig } from './../../grid/grid.controller';

class DataSegmentExportListController extends DataSegmentExportController {
    constructor ( dataSegmentExportListService, dataService, $state, dataSegmentExportDomain, $q, $scope, $timeout, messageDialogBoxService) {
        super( 'dataSegmentExportList', dataService, dataSegmentExportDomain, dataSegmentExportListService, $state, $q, $scope, $timeout );
        this.dataSegmentExportListService = dataSegmentExportListService;
        this.messageDialogBoxService = messageDialogBoxService;
        let self = this;
        this.domain.clear();
        this.dataSegmentExportGridListContainer = this.enums.DATA_SGEMENT_EXPORT_GRID_CONTAINER;
        this.dataSegmentExportListGridGenericName = this.enums.DATA_SEGMENT_EXPORT_GRID_GENERIC_NAME;
        this.dataSegmentExportListGridConfig = this.getListGridConfigs(this);
        
        this.queryArg = {
            "queryType":           'SFE_DS_EXP',
            "accessName":          '',
            "useDefault":          true,
            "loadFunction":        this.queryData,
            "autoLoad":            false,
            "ctx":                 this,
            "disableQuickFind":    true
        };

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        } );
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.dataSegmentExportGridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dataSegmentExportListService.getListGridColumns( this.vari[0] );
        gridConfig.scrolling = {
            "mode": 'standard'
        };

        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info('onContentReady', e);
            superContentReady(e);
            if (self.domain.dataSegmentExportListGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && angular.equals(self.domain.currentSelectedRecord, {})) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                }
                self.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                self.domain.dataSegmentExportListGridDataResult = e.component.getVisibleRows().map(row => row.data);
                self.domain.currentRecordIndex = self.domain.dataSegmentExportListGridDataResult.indexOf(self.domain.currentSelectedRecord);
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.dataSegmentExportGridListContainer, self.dataSegmentExportListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.dataSegmentExportGridListContainer, self.dataSegmentExportListGridGenericName, self.gridConfigList, self.vari[0]);
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };

        return gridConfig;
    }

    queryData(params) {
        if (!params) {
            params = {};
        }

        params.businessUnit = this.userData.businessUnit;
        $log.info('queryData: ', params);
        this.dataSegmentExportListService.getDataSegmentExportListing(params).then(data => {
            $log.info('getDataSegmentExportListing: ', data);
            if ( data.message ) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.dataSegmentExportListGridData = data.dataSegmentListing;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.startingIdentifier = 1;
                this.deriveDataSegmentSpecificFieldsFromSegmentListing(this.domain.dataSegmentExportListGridData);
            }
        } );
    }

    deriveDataSegmentSpecificFieldsFromSegmentListing(segmentListing) {
        if(segmentListing && segmentListing.length > 0) {
            for (let segmentRecord of segmentListing) {
                if (this.isNullOrUndefined(segmentRecord.identifier)) {
                    segmentRecord.identifier = this.startingIdentifier;
                    this.startingIdentifier += 1;
                    if(segmentRecord.elementType == 'input' || segmentRecord.elementType == 'checkbox' || segmentRecord.elementType == 'dropdown' 
                        || segmentRecord.elementType == 'radiogroup' || segmentRecord.elementType == 'textarea' || segmentRecord.elementType == 'attachmentbarWithTextarea') {
                        this.populateSegmentSpecificField('Txt', segmentRecord, segmentRecord.textVal);
                    } else if(segmentRecord.elementType == 'number') {
                        this.populateSegmentSpecificField('Num', segmentRecord, segmentRecord.numberVal);
                    } else if(segmentRecord.elementType == 'date' || segmentRecord.elementType == 'datetime' || segmentRecord.elementType == 'datetimewithstamp') {
                        this.populateSegmentSpecificField('Date', segmentRecord, this.frmtDateToDate(segmentRecord.dateVal));
                    } else if(segmentRecord.elementType == 'recordAsset') {
                        this.populateRecordAssetSpecificFields(segmentRecord);
                    } else if(segmentRecord.elementType == 'customDataCalculation') {
                        this.handleCustomDataCalcSegmentType(segmentRecord);
                    } else if(segmentRecord.elementType == 'timeLapseEvent') {
                        this.handleTimeLapseSegmentType(segmentRecord);
                    } else if(segmentRecord.elementType == 'spcDataEntry') {
                        this.handleSpcDataSegmentType(segmentRecord);
                    }
                }
            }
        }
    }

    replicateSegementRowForCustomSegments(gridRows, segmentRecord) {
        let populateMethod = null;
        if(segmentRecord.elementType == "customDataCalculation") {
            populateMethod = this.populateCustomDataCalcSpecificFields;
        } else if(segmentRecord.elementType == "timeLapseEvent") {
            populateMethod = this.populateTimeLapseSpecificFields;
        } else if(segmentRecord.elementType == "spcDataEntry") {
            populateMethod = this.populateSpcSpecificFields;
        }

        for(let i = 0; i < gridRows.length; i++) {
            let row = gridRows[i];
            if(i > 0) {
                //repeating the various data elements in the list if a Data segment contains more than one row
                let repeatedRow = angular.copy(segmentRecord);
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
    handleSpcDataSegmentType(segmentRecord) {
        let fields = JSON.parse(segmentRecord.spcDataEntryText);
        let gridRows = fields.spcDataEntryList || [];
        this.replicateSegementRowForCustomSegments(gridRows, segmentRecord);
    }

    populateSpcSpecificFields(segmentRecord, row) {
        segmentRecord.spcVariable = row.variable;
    }


    //Time-Lapse
    handleTimeLapseSegmentType(segmentRecord) {
        let gridRows = JSON.parse(segmentRecord.attributes);
        let endTime = this.frmtDateToDate(segmentRecord.dateVal);
        let completionTime = this.frmtDateToDate(segmentRecord.timeLapseDateTimeRowCompletionDate);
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
    handleCustomDataCalcSegmentType(segmentRecord) {
        if(segmentRecord.customDataCalcGrid) {
            let customGrid = JSON.parse(segmentRecord.customDataCalcGrid).customGrid;
            if(customGrid && customGrid.length > 0) {
                this.replicateSegementRowForCustomSegments(customGrid, segmentRecord);
            } 
        }
    }

    populateCustomDataCalcSpecificFields(segmentRecord, customRow) {
        segmentRecord.customTolMin = customRow.toleranceMin;
        segmentRecord.customTolMax = customRow.toleranceMax;
        segmentRecord.customTestName = customRow.testName;
        segmentRecord.customRetrievalMethod = customRow.retrievalMethod;
        segmentRecord.customValue = customRow.measure;
        segmentRecord.customValueDesc = customRow.valueDesc;
        segmentRecord.customFormula = customRow.formula;
    }

    
    //Record Asset
    populateRecordAssetSpecificFields(segmentRecord) {
        if(segmentRecord.attributes.includes('assetNumber')) {
            segmentRecord.recordAssetAssetNum = segmentRecord.assetValue;
        } else if(segmentRecord.attributes.includes('assetFamily')) {
            segmentRecord.recordAssetAssetFam = segmentRecord.assetValue;
        }
    }
    
    //Generic segments like textbox, number, date
    populateSegmentSpecificField(extension, segmentRecord, dataValue) {
        let dataField = segmentRecord.elementType + extension;
        dataField = this.convertSpecificDataFieldsToGridField(dataField);
        segmentRecord[dataField] = dataValue;
    }

    convertSpecificDataFieldsToGridField(dataField) {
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

export default DataSegmentExportListController;
