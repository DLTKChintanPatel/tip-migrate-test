// LINT_TAG 27D806566DFFCEE788BD4A4DAF9D752635F39CBD39199305C8C15474584A7F4A
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick, gridSaveEditData } from './../../../grid/grid.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';

class GTMasterStandardToolNumberRelationController extends GTMasterController {
    constructor(gtMasterStandardToolNumberRelationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService) {
        super(gtMasterStandardToolNumberRelationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.timeout = $timeout;
        this.$state = $state;
        this.$compile = $compile;
        this.fromState = $stateParams.fromState;
        this.gtMasterStandardToolNumberRelationService = gtMasterStandardToolNumberRelationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtmasterdomain;
        this.findFormLoaded = {};
        this.tabViewOnly = !this.doesUserHaveEditAccessOnTab("GTtsStandardToolNumber232");

        this.gridStandardListContainer = this.enums.GT_MASTER_STANDARD_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_STANDARD_GENERIC_NAME;
        this.gridStandardListConfig = this.getListGridConfigs(this);
        this.gridDataCopyBeforeInserting = [];
        this.gridCanEdit = !this.tabViewOnly;
        this.oldRecord = {};
        if (this.domain.isAuthorizedAccess) {
            this.validateUnAuthorizedAccess("GTtsStandardToolNumber232");
        }

        let self = this;

        self.standardToolNumListGridData = [];
        if (self.domain.currentSelectedRecord) {
            self.getStandardToolNumberData();
        } else {
            self.useAsStandardToolNum = false;
            self.relationDataEdited = false;
        }

        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveGtMasterDataToDb();
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
        });
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
            self.getStandardToolNumberData();
        } );
        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('RECORD_CHANGED', function () {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
            self.getStandardToolNumberData();
        });
    }

    disSaveCancleBtn() {
        if (!this.relationDataEdited) {
            return true;
        }
    }

    dataModified() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
            this.relationDataEdited = true;
            super.lockGtMaster(this.domain.currentSelectedRecord.toolNum);
        }
    }

    getStandardToolNumberData() {
        let params = {
            "toolNum":      this.domain.currentSelectedRecord.toolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.getgtMasterStnToolRelation(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterQuery').modal('show');
                } else {
                    this.domain.GtMasterStnRelationData = data.gtStdUsedResponeList;
                    this.standardToolNumListGridData = this.domain.GtMasterStnRelationData;
                    this.gridDataCopyBeforeInserting = angular.copy(this.standardToolNumListGridData);
                    this.currentRecordIndex = 0;
                    this.stnCurrentSelectedRecord = (this.standardToolNumListGridData && this.standardToolNumListGridData.length > 0) ? this.standardToolNumListGridData[0] : {};
                    this.useAsStandardToolNum = true;
                    this.relationDataEdited = false;
                    if (!this.domain.viewOnly) {
                        //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                        this.checkRecordLockStatus(this.domain.currentSelectedRecord.toolNum).then(data => {
                            if (!this.objectIsEmpty(data)) {
                                if (data.message) {
                                    this.warningMessage = this.getVariMessage(data.message);
                                    angular.element('#gtMasterStandardToolWarningModal').modal('show');
                                } else if (data.isLocked && this.domain.lockedByOther) {
                                    this.domain.viewOnly = true;
                                    this.tabViewOnly = true;
                                    if (data.lockedBy != this.userData.loginId) {
                                        this.warningMessage = this.generateRecordLockInfoMessage(data);
                                        angular.element('#gtMasterStandardToolWarningModal').modal('show');
                                    }
                                } else {
                                    if (this.notificationService) {
                                        this.notificationService.subscribe("GT" + this.domain.currentSelectedRecord.toolNum + this.userData.businessUnit, this);
                                    }
                                }
                            }
                        });
                    }
                    if (this.domain.gtMaster && this.domain.currentSelectedRecord.toolNum) {
                        if (this.notificationService) {
                            this.notificationService.subscribe("GT" + this.domain.currentSelectedRecord.toolNum + this.userData.businessUnit, this);
                        }
                    }
                }
            });
    }

    // checkBoxToggled() {
    //     if (this.useAsStandardToolNum) {
    //         this.useAsStandardToolNum = false;
    //     } else {
    //         this.useAsStandardToolNum = true;
    //     }
    // }

    getgtMasterStnToolRelation(req) {
        return this.dataService.getgtMasterStnToolRelation(req).then(result => result.data);
    }

    // updateGridRow() {
    //     let dataGrid = getGridInstance(this.gridStandardListContainer);
    //     dataGrid.selectRows(this.stnCurrentSelectedRecord, false);
    // }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e, true );
            let dataGrid = getGridInstance(self.gridStandardListContainer);
            var keys = e.component.getSelectedRowKeys();
            if (self.standardToolNumListGridData && self.standardToolNumListGridData.length > 0) {
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                    self.stnCurrentSelectedRecord = dataGrid.getKeyByRowIndex(0);
                    self.stnCurrentSelectedRecord = (self.standardToolNumListGridData && self.standardToolNumListGridData.length > 0) ? self.standardToolNumListGridData[0] : {};
                } else {
                    dataGrid.selectRows(self.stnCurrentSelectedRecord, false);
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
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (self.relationDataEdited == false) {
                    self.stnCurrentSelectedRecord = e.data;
                    this.currentRecordIndex = this.standardToolNumListGridData.indexOf(e.data);
                }
                let dataGrid = getGridInstance(self.gridStandardListContainer);
                dataGrid.selectRows(self.stnCurrentSelectedRecord, false);
                if ((self.stnCurrentSelectedRecord.businessUnit != self.userData.businessUnit)) {
                    self.disableDeleteButton = true;
                } else {
                    self.disableDeleteButton = false;
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || !this.gridCanEdit || this.domain.isGtMasterRecReadOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("stdToolNum", "allowEditing", false);
                //e.component.columnOption("locationCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("stdToolNum", "allowEditing", true);
                //e.component.columnOption("locationCode", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.stnCurrentSelectedRecordCopy = angular.copy(e.data);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.standardToolNumListGridData.indexOf(e.data);
            if ((self.relationDataEdited == true && e.data != self.stnCurrentSelectedRecord) || self.domain.isGtMasterRecReadOnly) {
                e.cancel = true;
            } else {
                self.stnCurrentSelectedRecord = e.data;
                let dataGrid = getGridInstance(self.gridStandardListContainer);
                dataGrid.selectRows(self.stnCurrentSelectedRecord, false);
                self.oldRecord.gtMasterPk = e.data.gtMasterPk;
                // self.gridDataCopyBeforeInserting = angular.copy(self.standardToolNumListGridData);
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'stdToolNum') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.stdToolNum) {
                            container.append(`${options.data.stdToolNum} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.isGtMasterRecReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridAssetNumberFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.stdToolNum,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    self.dataModified();
                                    options.data.isToolNumberUpdated = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.isGtMasterRecReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "vm.openGridAssetNumberFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_SUB_TOOL_NUMBER
                        },
                    ];
                } else if ( col.dataField === 'appliesToCalibration' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                } else if ( col.dataField === 'appliesToPm' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "stdToolNum") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.stdToolNum = args.value;
            //         self.dataModified();
            //         e.row.data.isToolNumberUpdated = true;
            //     };
            // }
            if (e.dataField == "appliesToCalibration") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.appliesToCalibration = args.value;
                    self.dataModified();
                };
            }
            if (e.dataField == "appliesToPm") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.appliesToPm = args.value;
                    self.dataModified();
                };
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
                "alignment": 'center',
                "dataField": 'stdToolNum',
                "caption":   lang.STANDARD_TOOL_NUMBER,
                "cssClass":  "uppercase"
            },
            {
                "alignment":    'center',
                "dataField":    'toolNumDesc',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'gtype',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOOL_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'stockRoom',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.STOCK_ROOM
            },
            {
                "alignment":    'center',
                "dataField":    'location',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment":    'center',
                "dataField":    'toolNum',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.ASSET_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCalibration',
                "caption":   lang.APPLIES_TO_CALIBRATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToPm',
                "caption":   lang.APPLIES_TO_PM
            },
            {
                "alignment":    'center',
                "dataField":    'calDueDate',
                "cssClass":     'readonly',
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang.DATE_NEXT_CALIBRATION_DUE
            },
            {
                "alignment":    'center',
                "dataField":    'gtStatusCode',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOOL_STATUS
            },
            {
                "alignment":    'center',
                "dataField":    'manufacturerSn',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.MANUFACTURER_SERIAL_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'category',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment":    'center',
                "dataField":    'manufacturer',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.MANUFACTURER
            },
            {
                "alignment":    'center',
                "dataField":    'manufacturerSn',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.MANUFACTURER_SERIAL_NO
            },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.PART_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.REVISED_BY
            },
            {
                "alignment":    'center',
                "dataField":    'statusCodeDate',
                "cssClass":     'readonly',
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang.DATE_REVISED
            },
            {
                "alignment":    'center',
                "dataField":    'locationCode',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.LOCATION_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'custodian',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.CUSTODIAN
            },
            {
                "alignment":    'center',
                "dataField":    'owningOrganization',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.CUSTOMER
            },
            {
                "alignment":    'center',
                "dataField":    'owningDepartment',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.OWNING_DEPARTMENT
            },
            {
                "alignment":    'center',
                "dataField":    'owningContract',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.OWINING_CONTRACT
            },
            {
                "alignment":    'center',
                "dataField":    'locationCmnts',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.LOCATION_COMMENTS
            },
            {
                "alignment":    'center',
                "dataField":    'modelNum',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.MODEL_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'rangeNum',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.RANGE
            },
            {
                "alignment":    'center',
                "dataField":    'category',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.CATEGORY
            },
            {
                "alignment":    'center',
                "dataField":    'calUses',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.CALIBRATION_USES
            },
            {
                "alignment":    'center',
                "dataField":    'calIntOrExt',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.INTERNAL_OR_EXTERNAL
            },
            {
                "alignment":    'center',
                "dataField":    'recalcCalStatusDate',
                "cssClass":     'readonly',
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang.DATE_STATUS_REVISED
            },
            {
                "alignment":    'center',
                "dataField":    'fixedAssetNumber',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.FIXED_ASSET_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'calStatus',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.CALIBRATION_STATUS
            },
            {
                "alignment":    'center',
                "dataField":    'useAsTstStation',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.USE_AS_TEST_STATION
            },
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: lang.CALIBRATION_SUPPLIER
            // },
            {
                "alignment":    'center',
                "dataField":    'toolFamily',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOOL_FAMILY
            },
            {
                "alignment":    'center',
                "dataField":    'skillLevel',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.GT_MASTER_SKILL_LEVEL
            },
            {
                "alignment":    'center',
                "dataField":    'lastCalDate',
                "cssClass":     'readonly',
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang.DATE_LAST_CALIBRATED
            },
            {
                "alignment":    'center',
                "dataField":    'partRevision',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.PART_REVISION
            }
        ];
        return columns;
    }

    addStandardToolNum() {
        //this.testStationDataEdited = true;
        this.relationNewRecord = true;
        this.dataModified();
        let params = {
            "isNew":        true,
            "businessUnit": this.userData.businessUnit
        };
        this.standardToolNumListGridData.push(params);
        this.stnCurrentSelectedRecord = params;
    }

    saveStandardToolNum() {
        gridSaveEditData(this.gridStandardListContainer).then(() =>{
            let data = [];
            let param = {
                "gtMasterPk":           0,
                "stdToolNum":           this.stnCurrentSelectedRecord.stdToolNum ? this.stnCurrentSelectedRecord.stdToolNum.toUpperCase() : null,
                "businessUnit":         this.stnCurrentSelectedRecord.businessUnit,
                "isNew":                this.stnCurrentSelectedRecord.isNew ? this.stnCurrentSelectedRecord.isNew : false,
                "appliesToCalibration": this.stnCurrentSelectedRecord.appliesToCalibration,
                "appliesToPm":          this.stnCurrentSelectedRecord.appliesToPm,
                "isToolNumberUpdated":  this.stnCurrentSelectedRecord.isToolNumberUpdated ? true : false
            };
            data.push(param);
            if (!this.multiSelectProgramFindForm) {
                this.saveUpdateStandardToolNum(data);
            }
        });
    }

    saveUpdateStandardToolNum(data) {
        let params = {
            "gtStdUsedRequestList": [],
            "toolNum":              this.domain.currentSelectedRecord.toolNum,
            "businessUnit":         this.userData.businessUnit
        };

        for (var i = 0; i < data.length; i++) {
            if (this.multiSelectProgramFindForm) {
                data[i].stdToolNum = angular.copy(data[i].toolNum);
                data[i].isNew = true;
            }
            if (data[i].stdToolNum || data[i].toolNum) {
                var exists = false;
                for (var j = 0; j < this.standardToolNumListGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectProgramFindForm && data[i].isToolNumberUpdated && this.gridDataCopyBeforeInserting[j] && this.gridDataCopyBeforeInserting[j].stdToolNum && (this.gridDataCopyBeforeInserting[j].stdToolNum == data[i].stdToolNum)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectProgramFindForm && this.standardToolNumListGridData[j].stdToolNum == data[i].stdToolNum) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var gtStandardToolRequest = {
                        "gtMasterPk":           data[i].gtMasterPk ? data[i].gtMasterPk : 0,
                        "toolNumDesc":          data[i].toolNumDesc,
                        "stockRoom":            data[i].stockRoom,
                        "locationCode":         data[i].locationCode,
                        "stdToolNum":           data[i].stdToolNum,
                        "whoModified":          this.userData.loginId,
                        "dateModified":         this.getCurrentDate(),
                        "businessUnit":         data[i].businessUnit,
                        "appliesToCalibration": data[i].appliesToCalibration ? (data[i].appliesToCalibration == "T" ? "T" : "F") : "F",
                        "appliesToPm":          data[i].appliesToPm ? (data[i].appliesToPm == "T" ? "T" : "F") : "F",
                        "isNew":                data[i].isNew ? data[i].isNew : false,
                        "isDeleted":            false
                    };
                    params.gtStdUsedRequestList.push(gtStandardToolRequest);
                    params.oldRecordKey = this.oldRecord.gtMasterPk ? this.oldRecord.gtMasterPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_STANDARD_TOOL_NUM_WARN;
                    angular.element('#gtMasterStandardToolWarningModal').modal('show');
                    // if (data[i].gtMasterPk == 0) {
                    //     //this.setParamOnError();

                    // } else {
                    //     this.multiSelectProgramFindForm = false;
                    // }
                }
            } else {
                // eslint-disable-next-line no-redeclare
                var exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_STANDARD_TOOL_NUMBER;
                angular.element('#gtMasterStandardToolWarningModal').modal('show');
                //this.setParamOnError();
            }
        }
        if (params.gtStdUsedRequestList.length > 0) {
            this.dataService.saveAndUpdareGtStdUsed(params).then(result => {
                if (result.data.message) {
                    this.warningMessage = this.vari[0][result.data.message] ? this.vari[0][result.data.message] : result.data.message;
                    angular.element('#gtMasterStandardToolWarningModal').modal('show');
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    if (this.multiSelectProgramFindForm) {
                        this.multiSelectProgramFindForm = false;
                    }
                    this.domain.GtMasterStnRelationData = result.data.gtStdUsedResponeList;
                    this.standardToolNumListGridData = this.domain.GtMasterStnRelationData ? this.domain.GtMasterStnRelationData : [];
                    this.stnCurrentSelectedRecord = this.standardToolNumListGridData[0] ? this.standardToolNumListGridData[0] : {};
                    getGridInstance(this.gridStandardListContainer).refresh();
                    this.gridDataCopyBeforeInserting = angular.copy(this.standardToolNumListGridData);
                }
            });
        }
    }

    rowCancelChanges() {
        this.currentRecordIndex = this.standardToolNumListGridData.indexOf(this.stnCurrentSelectedRecord);
        if (this.relationNewRecord == true) {
            this.standardToolNumListGridData.splice(this.currentRecordIndex, 1);
            if (this.standardToolNumListGridData.length > 0) {
                if (this.currentRecordIndex == 0) {
                    this.stnCurrentSelectedRecord = this.standardToolNumListGridData[this.currentRecordIndex];
                } else {
                    this.currentRecordIndex--;
                    this.stnCurrentSelectedRecord = this.standardToolNumListGridData[this.currentRecordIndex];
                }
                let dataGrid = getGridInstance(this.gridStandardListContainer);
                dataGrid.selectRows(this.stnCurrentSelectedRecord, false);
            }
        } else {
            this.stnCurrentSelectedRecord = this.stnCurrentSelectedRecordCopy;
            this.standardToolNumListGridData[this.currentRecordIndex] = this.stnCurrentSelectedRecordCopy;
        }

        //this.testStationDataEdited = false;
        this.relationDataEdited = false;
        this.relationNewRecord = false;

        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
            super.unlockGtMaster(this.domain.currentSelectedRecord.toolNum);
        }
    }

    deleteStandardToolNumData() {
        if (this.stnCurrentSelectedRecord && this.stnCurrentSelectedRecord.businessUnit) {
            this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            angular.element('#yesNoStandardToolNumWarningModal').modal('show');
        }
    }

    deleteTestStation() {
        let params = {
            "gtStdUsedRequestList": [],
            "toolNum":              this.domain.currentSelectedRecord.toolNum,
            "businessUnit":         this.userData.businessUnit
        };
        let gtStandardToolRequest = {
            "gtMasterPk":   this.stnCurrentSelectedRecord.gtMasterPk,
            "toolNum":      this.domain.currentSelectedRecord.toolNum,
            "stdToolNum":   this.stnCurrentSelectedRecord.stdToolNum,
            "businessUnit": this.stnCurrentSelectedRecord.businessUnit,
            "isDeleted":    true
        };
        params.gtStdUsedRequestList.push(gtStandardToolRequest);
        this.dataService.saveAndUpdareGtStdUsed(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessGTTestStation').modal('show');
            } else {
                this.domain.GtMasterStnRelationData = data.data.gtStdUsedResponeList;
                this.standardToolNumListGridData = this.domain.GtMasterStnRelationData ? this.domain.GtMasterStnRelationData : [];
                this.stnCurrentSelectedRecord = this.standardToolNumListGridData[0] ? this.standardToolNumListGridData[0] : {};
                getGridInstance(this.gridStandardListContainer).refresh();
            }
        });
    }

    modelClickYes() {
        this.deleteTestStation();
    }

    openGridAssetNumberFindForm(index) {
        if (this.gridCanEdit) {
            this.multiSelectProgramFindForm = false;
            let datagrid = getGridInstance(this.gridStandardListContainer);
            this.LocationGridkey = datagrid.getKeyByRowIndex(index);
            // if (this.relationDataEdited && this.LocationGridkey != this.currentTestStationSelectedRecord) {
            //     return;
            // }
            this.gridDataCopyBeforeInserting = angular.copy(this.standardToolNumListGridData);
            this.oldRecord = this.LocationGridkey;
            this.multiSelectProgramFindForm = false;
            let key = datagrid.getKeyByRowIndex(index);
            if (key) {
                let gtData = {
                    "gtype":     this.userData.gtData.gtype,
                    "stockRoom": this.userData.gtData.stockRoom,
                    "readOnly":  true
                };

                datagrid.byKey(key).then(data => {
                    this.findFormLoaded.assetNumberFindForm = true;
                    this.timeout(() => {
                        angular.element('#assetNumberQuery').modal('show');
                        openAssetNumberFindForm(this, false, gtData, null);
                    }, 0);
                });
            }
        }
    }

    openAssetNumberFindForm() {
        angular.element('#assetNumberQuery').modal('show');
        this.multiSelectProgramFindForm = true;
        let gtData = {
            "gtype":     this.userData.gtData.gtype,
            "stockRoom": this.userData.gtData.stockRoom,
            "readOnly":  true
        };
        this.findFormLoaded.assetNumberFindForm = true;
        this.timeout(() => {
            openAssetNumberFindForm(this, true, gtData, null);
        }, 0);
    }

    assetNumberFindFormGridClickOK(data) {
        angular.element('#assetNumberQuery').modal('hide');
        if (this.multiSelectProgramFindForm) {
            this.saveUpdateStandardToolNum(data);
        } else {
            if (data[0].toolNum) {
                var exists = false;
                for (var j = 0; j < this.standardToolNumListGridData.length; j++) {
                    if (this.standardToolNumListGridData[j].stdToolNum == data[0].toolNum) {
                        exists = true;
                        break;
                    }
                }
                if (exists) {
                    this.warningMessage = this.vari[0].DUPLICATE_STANDARD_TOOL_NUM_EXIST;
                    angular.element('#gtMasterStandardToolWarningModal').modal('show');
                } else {
                    this.LocationGridkey.stdToolNum = data[0].toolNum;
                    this.LocationGridkey.toolNumDesc = data[0].toolNumDesc;
                    this.LocationGridkey.gtype = data[0].gtype;
                    this.LocationGridkey.stockRoom = data[0].stockRoom;
                    this.LocationGridkey.location = data[0].location;
                    this.LocationGridkey.toolNum = data[0].toolNum;
                    this.LocationGridkey.calDueDate = data[0].calDueDate;
                    this.LocationGridkey.gtStatusCode = data[0].gtStatusCode;
                    this.LocationGridkey.manufacturerSn = data[0].manufacturerSn;
                    this.LocationGridkey.partNumber = data[0].partNumber;
                    this.LocationGridkey.whoModified = this.userData.loginId;
                    this.LocationGridkey.locationCode = data[0].locationCode;
                    this.LocationGridkey.locationCmnts = data[0].locationCmnts;
                    this.LocationGridkey.modelNum = data[0].modelNum;
                    this.LocationGridkey.rangeNum = data[0].rangeNum;
                    this.LocationGridkey.category = data[0].category;
                    this.LocationGridkey.totalNumUses = data[0].totalNumUses;
                    this.LocationGridkey.calUses = data[0].calUses;
                    this.LocationGridkey.calIntOrExt = data[0].calIntOrExt;
                    this.LocationGridkey.custodian = data[0].custodian;
                    this.LocationGridkey.owningOrganization = data[0].owningOrganization;
                    this.LocationGridkey.owningDepartment = data[0].owningDepartment;
                    this.LocationGridkey.owningContract = data[0].owningContract;
                    this.LocationGridkey.dateModified = this.getCurrentDate();
                    this.LocationGridkey.businessUnit = data[0].businessUnit;
                    this.LocationGridkey.isToolNumberUpdated = true;
                    this.dataModified();
                }
            }
        }
    }

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (this.domain.currentSelectedRecord) {
            switch (eventType) {
                case "stateChange":
                    if (event) {
                        if (this.relationDataEdited && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
                            this.goingToStateWithoutSaving = super.getGoingToState();
                            event.preventDefault();
                            doLogout = false;
                            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                            angular.element('#gtMasterStandardToolWarningModal').modal('show');
                            break;
                        }
                    }
                    super.cleanup();
                    $log.info("goingtostate=", super.getGoingToState());
                    // this.saveData();
                    this.checkNotGoingToLockedState();
                    doLogout = false;
                    break;
                case "tip:download":
                    doLogout = false;
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    $log.info("unloadHandler");
                    super.cleanup();
                    if (this.domain.gtMaster && this.domain.currentSelectedRecord.toolNum) {
                        this.saveGtMasterDataToDb(true);
                        super.unlockGtMaster(this.domain.currentSelectedRecord.toolNum);
                        this.notificationService.unsubscribe("GT" + this.domain.currentSelectedRecord.toolNum + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    updateStdAssetToolNum() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
            this.domain.recordIsEdited();
            super.lockGtMaster(this.domain.currentSelectedRecord.toolNum);
        }
    }
}

export default GTMasterStandardToolNumberRelationController;
