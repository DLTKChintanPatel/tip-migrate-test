// LINT_TAG 2844D8F9BE9E0D44C1DFEB05E3A30E81E534F30ADAF295F9C3C7376D6A95B9FB
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class GTMasterStandardToolNumberRelationController extends GTMasterController {
    constructor(gtMasterStandardToolNumberRelationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice) {
        super(gtMasterStandardToolNumberRelationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterStandardToolNumberRelationService = gtMasterStandardToolNumberRelationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtMasterService = gtmasterservice;
        this.domain = gtmasterdomain;

        this.gridStandardListContainer = this.enums.GT_MASTER_STANDARD_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_STANDARD_GENERIC_NAME;
        this.gridStandardListConfig = this.getListGridConfigs(this);

        let self = this;

        this.standardToolNumListGridData = []
        if (this.domain.currentSelectedRecord) {
            this.getStandardToolNumrelData();
        }
        $scope.$on('RECORD_CHANGED', function () {
            self.updateGridRow();
        });
        $scope.$on('DELETE_DATA', function () {
            self.updateGridRow();
        });

    }

    getStandardToolNumrelData() {

        let params = {
            toolNum: this.domain.currentSelectedRecord.toolNum,
            businessUnit: this.userData.businessUnit
        };
        this.getgtMasterStnToolRelation(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterQuery').modal('show');
                }
                else {
                    this.domain.GtMasterStnRelationData = data.gtStdUsedResponeList;
                    this.standardToolNumListGridData = this.domain.GtMasterStnRelationData;
                    this.currentRecordIndex = 0;
                    this.stnCurrentSelectedRecord = (this.standardToolNumListGridData && this.standardToolNumListGridData.length > 0) ? this.standardToolNumListGridData[0] : {};
                }
            })
    }

    getgtMasterStnToolRelation(req) {
        return this.dataService.getgtMasterStnToolRelation(req).then(result => result.data)
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridStandardListContainer);
        dataGrid.selectRows(this.stnCurrentSelectedRecord, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (self.standardToolNumListGridData.length > 0) {
                if (keys.length == 0 && self.stnCurrentSelectedRecord == null) {
                    e.component.selectRowsByIndexes(0);
                    self.currentRecordIndex = 0;
                    self.stnCurrentSelectedRecord = (self.standardToolNumListGridData && self.standardToolNumListGridData.length > 0) ? self.standardToolNumListGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.standardToolNumListGridData.indexOf(self.stnCurrentSelectedRecord));
                    self.currentRecordIndex = self.standardToolNumListGridData.indexOf(self.stnCurrentSelectedRecord);
                    self.stnCurrentSelectedRecord = self.standardToolNumListGridData[self.standardToolNumListGridData.indexOf(self.stnCurrentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.currentRecordIndex = self.standardToolNumListGridData.indexOf(e.selectedRowsData[0]);
            self.stnCurrentSelectedRecord = self.standardToolNumListGridData[self.standardToolNumListGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                self.navToFormViewTab();
            } else {
                this.stnCurrentSelectedRecord = e.data;
                this.currentRecordIndex = this.standardToolNumListGridData.indexOf(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridStandardListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridStandardListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'stdToolNum',
                caption: lang.STANDARD_TOOL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'toolNumDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'gtype',
                caption: lang.TOOL_TYPE
            },
            {
                alignment: 'center',
                dataField: 'stockRoom',
                caption: lang.STOCK_ROOM
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption: lang.STOCK_ROOM_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'toolNum',
                caption: lang.TOOL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'appliesToCalibration',
                caption: lang.APPLIES_TO_CALIBRATION
            },
            {
                alignment: 'center',
                dataField: 'appliesToPm',
                caption: lang.APPLIES_TO_PM
            },
            {
                alignment: 'center',
                dataField: 'calDueDate',
                caption: lang.DATE_NEXT_CALIBRATION_DUE
            },
            {
                alignment: 'center',
                dataField: 'gtStatusCode',
                caption: lang.TOOL_STATUS
            },
            {
                alignment: 'center',
                dataField: 'manufacturerSn',
                caption: lang.MANUFACTURER_SERIAL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.STOCK_ROOM_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'manufacturer',
                caption: lang.MANUFACTURER
            },
            {
                alignment: 'center',
                dataField: 'manufacturerSn',
                caption: lang.MANUFACTURER_SERIAL_NO
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'statusCodeDate',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'locationCode',
                caption: lang.LOCATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'custodian',
                caption: lang.CUSTODIAN
            },
            {
                alignment: 'center',
                dataField: 'owningOrganization',
                caption: lang.CUSTOMER
            },
            {
                alignment: 'center',
                dataField: 'owningDepartment',
                caption: lang.OWNING_DEPARTMENT
            },
            {
                alignment: 'center',
                dataField: 'owningContract',
                caption: lang.OWINING_CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'locationCmnts',
                caption: lang.LOCATION_COMMENTS
            },
            {
                alignment: 'center',
                dataField: 'modelNum',
                caption: lang.MODEL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'rangeNum',
                caption: lang.RANGE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.CATEGORY
            },
            {
                alignment: 'center',
                dataField: 'calUses',
                caption: lang.CALIBRATION_USES
            },
            {
                alignment: 'center',
                dataField: 'calIntOrExt',
                caption: lang.INTERNAL_OR_EXTERNAL
            },
            {
                alignment: 'center',
                dataField: 'recalcCalStatusDate',
                caption: lang.DATE_STATUS_REVISED
            },
            {
                alignment: 'center',
                dataField: 'fixedAssetNumber',
                caption: lang.FIXED_ASSET_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'calStatus',
                caption: lang.CALIBRATION_STATUS
            },
            {
                alignment: 'center',
                dataField: 'useAsTstStation',
                caption: lang.USE_AS_TEST_STATION
            },
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: lang.CALIBRATION_SUPPLIER
            // },
            {
                alignment: 'center',
                dataField: 'toolFamily',
                caption: lang.TOOL_FAMILY
            },
            {
                alignment: 'center',
                dataField: 'skillLevel',
                caption: lang.GT_MASTER_SKILL_LEVEL
            },
            {
                alignment: 'center',
                dataField: 'lastCalDate',
                caption: lang.DATE_LAST_CALIBRATED
            },
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            }
        ]
        return columns;
    }

    addStandardToolNum() {
        
        //this.testStationDataEdited = true;
        this.testStationNewRecord = true;
        this.relationDataEdited = true;
        let params = {
            isNew: true,
            businessUnit: this.userData.businessUnit
        }
        this.standardToolNumListGridData.push(params);
        this.stnCurrentSelectedRecord = params;
    }

    saveStandardToolNum(){
        let data = [];
        let param = {
            "gtMasterPk": 0,
            "stdToolNum": this.stnCurrentSelectedRecord.stdToolNum ? this.stnCurrentSelectedRecord.stdToolNum.toUpperCase() : null,
            "businessUnit": this.stnCurrentSelectedRecord.businessUnit,
            "isNew": this.stnCurrentSelectedRecord.isNew ? this.stnCurrentSelectedRecord.isNew : false
        };
        data.push(param);
        if (!this.multiSelectProgramFindForm) {
            this.saveUpdateStandardToolNum(data);
        }
    }

    saveUpdateStandardToolNum(data) {
        let params = {
            "gtStdUsedRequestList": [],
            "toolNum": this.domain.currentSelectedRecord.toolNum
        };

        for (var i = 0; i < data.length; i++) {
            if (this.multiSelectProgramFindForm) {
                data[i].stdToolNum = angular.copy(data[i].toolNum);
                data[i].isNew = true;
            }
            if(data[i].stdToolNum){
                var exists = false;
                for (var j = 0; j < this.standardToolNumListGridData.length; j++) {
                    exists = false;
    
                    if (!this.multiSelectProgramFindForm && this.gridDataCopyBeforeInserting[j].stdToolNum && (this.gridDataCopyBeforeInserting[j].stdToolNum == data[i].stdToolNum)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectProgramFindForm && this.standardToolNumListGridData[j].stdToolNum == data[i].stdToolNum) {
                        exists = true;
                        break;
                    }
    
                }
                if (!exists) {
                    var gtTstStationRequest = {
                        "gtMasterPk": data[i].gtMasterPk ? data[i].gtMasterPk : 0,
                        "toolNumDesc": data[i].toolNumDesc,
                        "stockRoom":   data[i].stockRoom,
                        "locationCode": data[i].locationCode,
                        "stdToolNum": data[i].stdToolNum,
                        "whoModified": this.userData.loginId,
                        "dateModified": this.getCurrentDate(),
                        "businessUnit": data[i].businessUnit,
                        "isNew": data[i].isNew ? data[i].isNew : false
                    };
                    params.gtStdUsedRequestList.push(gtTstStationRequest);
                    params.oldRecordKey = this.oldRecord.gtMasterPk ? this.oldRecord.gtMasterPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_STANDARD_TOOL_NUM_EXIST;
                    angular.element('#gtMastertestStationWarningModal').modal('show');
                    if (data[i].gtMasterPk == 0) {
                        //this.setParamOnError();
    
                    } else {
                        this.multiSelectProgramFindForm = false;
                    }              
                }
            }else{
                var exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_STANDARD_TOOL_NUMBER;
                angular.element('#gtMastertestStationWarningModal').modal('show');
                //this.setParamOnError();
            }
        }
        if (!exists) {
            this.dataService.saveAndUpdareGtStdUsed(params).then(result => {
                if (result.data.message) {
                    // if (result.data.message == "ENTER_VALID_PROGRAM_CODE") {
                    //     this.warningMessage = this.vari[0].ENTER_VALID_STANDARD_TOOL_NUMBER;
                    //     angular.element('#gtMastertestStationWarningModal').modal('show');
                    //     if (this.oldRecord.gtMasterPk != 0) {
                    //         this.loadContractToProgramData();
                    //     }
                    // } else {
                        this.warningMessage = result.data.message;
                        angular.element('#gtMastertestStationWarningModal').modal('show');
                    // }

                } else {
                    
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    if (this.multiSelectProgramFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectProgramFindForm = false;
                    }
                    this.domain.testStationData = result.data.gtTstStationList;
                    this.standardToolNumListGridData = this.domain.testStationData ? this.domain.testStationData : [];
                    this.stnCurrentSelectedRecord = this.standardToolNumListGridData[0] ? this.standardToolNumListGridData[0] : {};
                    getGridInstance(this.gridTestStationListContainer).refresh();
                }
            });
        }
    }

    rowCancelChanges() {
        this.currentRecordIndex = this.standardToolNumListGridData.indexOf(this.currentTestStationSelectedRecord);
        if (this.testStationNewRecord == true) {
            this.standardToolNumListGridData.splice(this.currentRecordIndex, 1);
            if (this.standardToolNumListGridData.length > 0) {
                if (this.currentRecordIndex == 0) {
                    this.currentTestStationSelectedRecord = this.standardToolNumListGridData[this.currentRecordIndex];
                } else {
                    this.currentRecordIndex--;
                    this.currentTestStationSelectedRecord = this.standardToolNumListGridData[this.currentRecordIndex];
                }
                let dataGrid = getGridInstance(this.gridTestStationListContainer);
                dataGrid.selectRows(this.currentTestStationSelectedRecord, false);
            }
        } else {
            this.currentTestStationSelectedRecord = this.currentTestStationSelectedRecordCopy;
            this.standardToolNumListGridData[this.currentRecordIndex] = this.currentTestStationSelectedRecordCopy;
        }

        //this.testStationDataEdited = false;
        this.relationDataEdited = false;
        this.testStationNewRecord = false;
    }


}

export default GTMasterStandardToolNumberRelationController;