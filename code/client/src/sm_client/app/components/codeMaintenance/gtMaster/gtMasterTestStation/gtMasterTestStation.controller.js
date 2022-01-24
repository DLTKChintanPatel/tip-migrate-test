// LINT_TAG 842DFD9F50D86E5B526210FEBE6D681B765DEA0DE57BA120804F89F9107F6061
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';

class GTMasterTestStationController extends GTMasterController {
    constructor(gtMasterTestStationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService) {
        super(gtMasterTestStationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.timeout = $timeout;
        this.$state = $state;
        this.$compile = $compile;
        this.fromState = $stateParams.fromState;
        this.gtMasterTestStationService = gtMasterTestStationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtmasterdomain;
        this.oldRecord = {};
        this.gridDataCopyBeforeInserting = [];
        this.relationDataEdited = false;
        this.tabViewOnly = !this.doesUserHaveEditAccessOnTab("GTtsTestStation232");
        this.gridCanEdit = !this.tabViewOnly;
        this.findFormLoaded = {};
        if (this.domain.isAuthorizedAccess) {
            this.validateUnAuthorizedAccess("GTtsTestStation232");
        }

        this.gridTestStationListContainer = this.enums.GT_MASTER_TEST_LIST_GRID_CONTAINER;
        this.gridTestStationListGenericName = this.enums.GT_MASTER_TEST_LIST_GENERIC_NAME;
        this.testStationAuditTrailGridContainer = this.enums.TEST_STATION_AUDIT_TRAIL_CONTAINER;
        this.testStationAuditTrailGenericName = this.enums.TEST_STATION_AUDIT_TRAIL_GENERIC_NAME;
        this.gridMasterTestListConfigs = this.getMasterTestListGridConfigs(this);

        let self = this;

        self.gtMasterTestStationListGridData = [];
        if (self.domain.currentSelectedRecord) {
            self.getMasterTestStation();
            if (this.domain.gtMaster) {
                this.domain.gtMaster.useAsTstStation = this.domain.currentSelectedRecord.useAsTstStation;
            }
        } else {
            // this.isUseAsTestStation = false;
        }

        if (!this.domain.gtMaster) {
            if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
                this.domain.gtMaster = angular.copy(this.domain.currentSelectedRecord);
            } else if (this.domain.newRecord == true && (!this.domain.gtMaster || !this.domain.gtMaster.isInitilized)) {
                this.domain.gtMaster = {};
            } else if (this.domain.currentSelectedRecord && (this.domain.recordEdited == true || this.domain.newRecord == true)) {
                //Do nothing
            }
        }

        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveGtMasterDataToDb();
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
        });
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
            self.getMasterTestStation();
        } );
        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('RECORD_CHANGED', function () {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
            self.getStockRoomLocationsList();
            self.getMasterTestStation();
        });
        this.getStockRoomLocationsList();
    }

    dataModified() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
            this.relationDataEdited = true;
            super.lockGtMaster(this.domain.currentSelectedRecord.toolNum);
        }
    }

    disSaveCancleBtn() {
        if (!this.relationDataEdited) {
            return true;
        }
    }

    getMasterTestStation() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
            let params = {
                "toolNum":      this.domain.currentSelectedRecord.toolNum,
                "businessUnit": this.userData.businessUnit
            };
            this.getgtMasterTestStation(params)
                .then(data=>{
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessGTTestStation').modal('show');
                    } else {
                        this.domain.testStationData = data.gtTstStationList;
                        this.gtMasterTestStationListGridData = this.domain.testStationData;
                        // if (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 0) {
                        this.useAsTestStation = true;
                        // this.isUseAsTestStation = true;
                        this.relationDataEdited = false;

                        if (!this.domain.viewOnly) {
                            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                            this.checkRecordLockStatus(this.domain.currentSelectedRecord.toolNum).then(data => {
                                if (!this.objectIsEmpty(data)) {
                                    if (data.message) {
                                        this.warningMessage = this.getVariMessage(data.message);
                                        angular.element('#gtMastertestStationWarningModal').modal('show');
                                    } else if (data.isLocked && this.domain.lockedByOther) {
                                        this.domain.viewOnly = true;
                                        this.tabViewOnly = true;
                                        if (data.lockedBy != this.userData.loginId) {
                                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                                            angular.element('#gtMastertestStationWarningModal').modal('show');
                                        }
                                    } else {
                                        if (this.notificationService) {
                                            this.notificationService.subscribe("GT" + this.domain.currentSelectedRecord.toolNum + this.userData.businessUnit, this);
                                        }
                                    }
                                }
                            });
                        }
                        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
                            if (this.notificationService) {
                                this.notificationService.subscribe("GT" + this.domain.currentSelectedRecord.toolNum + this.userData.businessUnit, this);
                            }
                        }
                    }
                });
        }
    }

    // checkBoxToggled() {
    //     if (this.useAsTestStation) {
    //         this.useAsTestStation = false;
    //     } else {
    //         this.useAsTestStation = true;
    //     }
    // }

    getgtMasterTestStation(req) {
        return this.dataService.getgtMasterTestStation(req).then(result=>result.data);
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridTestStationListContainer);
        dataGrid.selectRows(this.currentTestStationSelectedRecord, false);
    }

    addTestStation() {
        if (this.domain.recordEdited) {
            this.warningMessage = this.getVariMessage('PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING');
            angular.element("#gtMastertestStationWarningModal").modal("show");
        } else if (this.domain.gtMaster.useAsTstStation != 'T') {
            this.warningMessage = this.getVariMessage('PLEASE_MARK_THIS_TOOL_TO_BE_USED_AS_TEST_STATION_BEFORE_CONTINUING');
            angular.element("#gtMastertestStationWarningModal").modal("show");
        } else {
            //this.testStationDataEdited = true;
            this.testStationNewRecord = true;
            this.dataModified();
            let params = {
                "isNew":        true,
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterTestStationListGridData.push(params);
            this.currentTestStationSelectedRecord = params;
        }
    }

    deleteTestStationData() {
        if (this.currentTestStationSelectedRecord && this.currentTestStationSelectedRecord.businessUnit) {
            this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            angular.element('#yesNoTestStationWarningModal').modal('show');
        }
    }

    deleteTestStation() {
        let params = {
            "gtTstStationRequestList": [],
            "toolNum":                 this.domain.currentSelectedRecord.toolNum
        };
        let gtTstStationRequest = {
            "gtMasterPk":   this.currentTestStationSelectedRecord.gtMasterPk,
            "toolNum":      this.domain.currentSelectedRecord.toolNum,
            "subToolNum":   this.currentTestStationSelectedRecord.subToolNum,
            "businessUnit": this.currentTestStationSelectedRecord.businessUnit,
            "isDeleted":    true
        };
        params.gtTstStationRequestList.push(gtTstStationRequest);
        this.dataService.saveAndUpdateGtTstStation(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessGTTestStation').modal('show');
            } else {
                if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
                    super.unlockGtMaster(this.domain.currentSelectedRecord.toolNum);
                }
                this.domain.testStationData = data.data.gtTstStationList;
                this.gtMasterTestStationListGridData = this.domain.testStationData ? this.domain.testStationData : [];
                this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[0] ? this.gtMasterTestStationListGridData[0] : {};
                getGridInstance(this.gridTestStationListContainer).refresh();
            }
        });
    }

    modelClickYes() {
        this.deleteTestStation();
    }

    saveTestStation() {
        let data = [];
        let param = {
            "gtMasterPk":     0,
            "subToolNum":     this.currentTestStationSelectedRecord.subToolNum ? this.currentTestStationSelectedRecord.subToolNum.toUpperCase() : null,
            "businessUnit":   this.currentTestStationSelectedRecord.businessUnit,
            "isNew":          this.currentTestStationSelectedRecord.isNew ? this.currentTestStationSelectedRecord.isNew : false,
            "gtTstStationPk": this.currentTestStationSelectedRecord.gtTstStationPk ? this.currentTestStationSelectedRecord.gtTstStationPk : 0,
            "location":       this.currentTestStationSelectedRecord.location
        };
        data.push(param);
        if (!this.multiSelectProgramFindForm) {
            this.saveUpdateTestStation(data);
        }
    }

    saveUpdateTestStation(data) {
        let params = {
            "gtTstStationRequestList": [],
            "toolNum":                 this.domain.currentSelectedRecord.toolNum,
            "singleSelection":         !this.multiSelectProgramFindForm
        };
        var exists;
        for (var i = 0; i < data.length; i++) {
            if (this.multiSelectProgramFindForm) {
                data[i].subToolNum = angular.copy(data[i].toolNum);
                data[i].isNew = true;
            }
            if (!this.isNullOrEmpty(data[i].subToolNum)) {
                exists = false;
                let duplicateCnt = 0;
                for (var j = 0; j < this.gtMasterTestStationListGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectProgramFindForm && data[i].isNew && this.gridDataCopyBeforeInserting[j].subToolNum && (this.gridDataCopyBeforeInserting[j].subToolNum == data[i].subToolNum)) {
                        exists = true;
                        break;
                    } else if (!this.multiSelectProgramFindForm && !data[i].isNew && this.gtMasterTestStationListGridData[j].subToolNum && (this.gtMasterTestStationListGridData[j].subToolNum == data[i].subToolNum)) {
                        duplicateCnt++;
                    } else if (this.multiSelectProgramFindForm && this.gtMasterTestStationListGridData[j].subToolNum == data[i].subToolNum) {
                        exists = true;
                        break;
                    }
                }
                if (duplicateCnt > 1) {
                    exists = true;
                }
                if (!exists) {
                    var gtTstStationRequest = {
                        "gtMasterPk":     data[i].gtMasterPk ? data[i].gtMasterPk : 0,
                        "toolNumDesc":    data[i].toolNumDesc,
                        "stockRoom":      data[i].stockRoom,
                        "locationCode":   data[i].locationCode,
                        "subToolNum":     data[i].subToolNum,
                        "whoModified":    this.userData.loginId,
                        "dateModified":   this.getCurrentDate(),
                        "businessUnit":   data[i].businessUnit,
                        "isNew":          data[i].isNew ? data[i].isNew : false,
                        "location":       data[i].location,
                        "gtTstStationPk": data[i].gtTstStationPk ? data[i].gtTstStationPk : 0
                    };
                    params.gtTstStationRequestList.push(gtTstStationRequest);
                    params.oldRecordKey = this.oldRecord.gtMasterPk ? this.oldRecord.gtMasterPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_SUB_TOOL_NUM_EXIST;
                    let duplicateRecord = data[i];
                    let isMultiSelected = this.multiSelectProgramFindForm;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(res => {
                        if (!isMultiSelected && duplicateRecord.isNew) {
                            this.rowCancelChanges();
                        }
                    });
                    if (data[i].gtMasterPk == 0) {
                        //this.setParamOnError();

                    } else {
                        this.multiSelectProgramFindForm = false;
                    }
                }
            } else {
                exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_SUB_TOOL_NUMBER;
                angular.element('#gtMastertestStationWarningModal').modal('show');
                //this.setParamOnError();
            }
        }
        if (!exists) {
            this.dataService.saveAndUpdateGtTstStation(params).then(result => {
                if (result.data.message) {
                    // if (result.data.message == "ENTER_VALID_PROGRAM_CODE") {
                    //     this.warningMessage = this.vari[0].ENTER_VALID_SUB_TOOL_NUMBER;
                    //     angular.element('#gtMastertestStationWarningModal').modal('show');
                    //     if (this.oldRecord.gtMasterPk != 0) {
                    //         this.loadContractToProgramData();
                    //     }
                    // } else {
                    this.warningMessage = this.vari[0][result.data.message] ? this.vari[0][result.data.message] : result.data.message;
                    angular.element('#gtMastertestStationWarningModal').modal('show');
                    // }
                }
                if (result.data.gtTstStationList && result.data.gtTstStationList.length > 0) {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    if (this.multiSelectProgramFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectProgramFindForm = false;
                    }
                    this.domain.testStationData = result.data.gtTstStationList;
                    this.gtMasterTestStationListGridData = this.domain.testStationData ? this.domain.testStationData : [];
                    this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[0] ? this.gtMasterTestStationListGridData[0] : {};
                    getGridInstance(this.gridTestStationListContainer).refresh();
                    super.unlockGtMaster(this.domain.currentSelectedRecord.toolNum);
                }
            });
        }
    }

    rowCancelChanges() {
        this.masterTestStationRecordIndex = this.gtMasterTestStationListGridData.indexOf(this.currentTestStationSelectedRecord);
        if (this.testStationNewRecord == true) {
            this.gtMasterTestStationListGridData.splice(this.masterTestStationRecordIndex, 1);
            if (this.gtMasterTestStationListGridData.length > 0) {
                if (this.masterTestStationRecordIndex == 0) {
                    this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex];
                } else {
                    this.masterTestStationRecordIndex--;
                    this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex];
                }
                let dataGrid = getGridInstance(this.gridTestStationListContainer);
                dataGrid.selectRows(this.currentTestStationSelectedRecord, false);
            }
        } else {
            this.currentTestStationSelectedRecord = this.currentTestStationSelectedRecordCopy;
            this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex] = this.currentTestStationSelectedRecordCopy;
        }

        //this.testStationDataEdited = false;
        this.relationDataEdited = false;
        this.testStationNewRecord = false;
        super.unlockGtMaster(this.domain.currentSelectedRecord.toolNum);
    }

    getMasterTestListGridConfigs(self) {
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
            let dataGrid = getGridInstance(self.gridTestStationListContainer);
            var keys = e.component.getSelectedRowKeys();
            if (self.gtMasterTestStationListGridData && self.gtMasterTestStationListGridData.length > 0) {
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                    self.currentTestStationSelectedRecord = dataGrid.getKeyByRowIndex(0);
                    self.currentTestStationSelectedRecord = (self.gtMasterTestStationListGridData && self.gtMasterTestStationListGridData.length > 0) ? self.gtMasterTestStationListGridData[0] : {};
                } else {
                    dataGrid.selectRows(self.currentTestStationSelectedRecord, false);
                    e.component.selectRowsByIndexes(self.gtMasterTestStationListGridData.indexOf(self.currentTestStationSelectedRecord));
                    self.masterTestStationRecordIndex = self.gtMasterTestStationListGridData.indexOf(self.currentTestStationSelectedRecord);
                    self.currentTestStationSelectedRecord = self.gtMasterTestStationListGridData[self.gtMasterTestStationListGridData.indexOf(self.currentTestStationSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.masterTestStationRecordIndex = self.gtMasterTestStationListGridData.indexOf(e.selectedRowsData[0]);
            self.currentTestStationSelectedRecord = self.gtMasterTestStationListGridData[self.gtMasterTestStationListGridData.indexOf(e.selectedRowsData[0])];
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (self.relationDataEdited == false) {
                    self.currentTestStationSelectedRecord = e.data;
                    this.masterTestStationRecordIndex = this.gtMasterTestStationListGridData.indexOf(e.data);
                }
                let dataGrid = getGridInstance(self.gridTestStationListContainer);
                dataGrid.selectRows(self.currentTestStationSelectedRecord, false);
                if ((self.currentTestStationSelectedRecord.businessUnit != self.userData.businessUnit)) {
                    self.disableDeleteButton = true;
                } else {
                    self.disableDeleteButton = false;
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || !this.gridCanEdit || this.domain.isGtMasterRecReadOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("subToolNum", "allowEditing", false);
                e.component.columnOption("locationCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("subToolNum", "allowEditing", true);
                e.component.columnOption("locationCode", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.currentTestStationSelectedRecordCopy = angular.copy(e.data);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.gtMasterTestStationListGridData.indexOf(e.data);
            if (self.relationDataEdited == true && e.data != self.currentTestStationSelectedRecord) {
                e.cancel = true;
            } else {
                self.currentTestStationSelectedRecord = e.data;
                let dataGrid = getGridInstance(self.gridTestStationListContainer);
                dataGrid.selectRows(self.currentTestStationSelectedRecord, false);
                self.oldRecord.gtMasterPk = e.data.gtMasterPk;
                self.gridDataCopyBeforeInserting = angular.copy(self.gtMasterTestStationListGridData);
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'subToolNum') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.subToolNum) {
                            container.append(`${options.data.subToolNum} `);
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
                                "value":     options.data.subToolNum,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    if (e.value) {
                                        self.validateSubToolNum(e.value.toUpperCase(), options.rowIndex, cellElement);
                                    }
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
                }

                if (col.dataField === "location") {
                    col.lookup = {
                        "dataSource": function(options) {
                            var dataSourceConfiguration = {
                                "store": self.domain.gtMaster.gtLocations
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   "location",
                        "displayExpr": "location"
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            e.editorOptions.onValueChanged = function(args) {
                self.dataModified();
                if (e.dataField == "location") {
                    e.row.data.location = args.value;
                }
            };
            if (e.dataField == "subToolNum") {
                // e.editorOptions.onValueChanged = function (args) {
                //     $log.info('onValueChanged', args);
                //     e.row.data.subToolNum = args.value;
                //     self.dataModified();
                // };
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridTestStationListContainer, self.gridTestStationListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridTestStationListContainer, self.gridTestStationListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'subToolNum',
                "caption":   lang.SUB_TOOL_NUMBER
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
                "dataField":    'partNumber',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.PART_NUMBER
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
                "dataField":    'whoModified',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.REVISED_BY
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
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.STOCK_ROOM_LOCATION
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
                "caption":      lang.MODEL_NO
            },
            {
                "alignment":    'center',
                "dataField":    'rangeNum',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.RANGE
            }

        ];
        return columns;
    }

    prevRecord() {
        if (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 1 && this.masterTestStationRecordIndex > 0) {
            this.masterTestStationRecordIndex--;
            this.setRecord(this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex]);
        }
    }

    nextRecord() {
        if (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 1 && this.masterTestStationRecordIndex < this.gtMasterTestStationListGridData.length - 1) {
            this.masterTestStationRecordIndex++;
            this.setRecord(this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex]);
        }
    }

    firstRecord() {
        if (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 1) {
            this.masterTestStationRecordIndex = 0;
            this.setRecord(this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex]);
        }
    }

    lastRecord() {
        if (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 1) {
            this.masterTestStationRecordIndex = this.gtMasterTestStationListGridData.length - 1;
            this.setRecord(this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex]);
        }
    }

    setRecord(record) {
        this.currentTestStationSelectedRecord = record;
        this.masterTestStationRecordIndex = this.gtMasterTestStationListGridData.indexOf(this.currentTestStationSelectedRecord);
        this.updateGridRow();
    }

    allowPrev() {
        return (this.gtMasterTestStationListGridData && this.domain.saveDataDisable && this.masterTestStationRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.gtMasterTestStationListGridData && this.domain.saveDataDisable && this.masterTestStationRecordIndex < (this.gtMasterTestStationListGridData.length - 1)) ? true : false;
    }

    openGridAssetNumberFindForm(index) {
        if (this.gridCanEdit) {
            this.multiSelectProgramFindForm = false;
            let datagrid = getGridInstance(this.gridTestStationListContainer);
            this.LocationGridkey = datagrid.getKeyByRowIndex(index);
            // if (this.relationDataEdited && this.LocationGridkey != this.currentTestStationSelectedRecord) {
            //     return;
            // }
            this.gridDataCopyBeforeInserting = angular.copy(this.gtMasterTestStationListGridData);
            this.oldRecord = this.LocationGridkey;
            this.multiSelectProgramFindForm = false;
            let key = datagrid.getKeyByRowIndex(index);
            if (key) {
                datagrid.byKey(key).then(data => {
                    this.findFormLoaded.assetNumberFindForm = true;
                    this.timeout(() => {
                        angular.element('#assetNumberQuery').modal('show');
                        openAssetNumberFindForm(this, false);
                    }, 0);
                });
            }
        }
    }

    openAssetNumberFindForm() {
        if (this.domain.recordEdited) {
            this.warningMessage = this.getVariMessage('PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING');
            angular.element("#gtMastertestStationWarningModal").modal("show");
        } else if (this.domain.gtMaster.useAsTstStation != 'T') {
            this.warningMessage = this.getVariMessage('PLEASE_MARK_THIS_TOOL_TO_BE_USED_AS_TEST_STATION_BEFORE_CONTINUING');
            angular.element("#gtMastertestStationWarningModal").modal("show");
        } else {
            this.multiSelectProgramFindForm = true;
            this.findFormLoaded.assetNumberFindForm = true;
            this.timeout(() => {
                angular.element('#assetNumberQuery').modal('show');
                openAssetNumberFindForm(this, true);
            }, 0);
        }
    }

    assetNumberFindFormGridClickOK(data) {
        angular.element('#assetNumberQuery').modal('hide');
        if (this.multiSelectProgramFindForm) {
            this.saveUpdateTestStation(data);
        } else {
            this.setSubToolNumData(data[0]);
        }
    }

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    showTestStationAuditTrail() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit && this.domain.currentSelectedRecord.toolNum) {
            this.testStationAuditTrailGridConfig = this.getGridConfigForAuditTrail();
            this.testStationAuditTrailData = [];
            let params = {
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                "toolNum":      this.domain.currentSelectedRecord.toolNum
            };

            this.dataService.getTestStationAuditTrail(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#gtMastertestStationWarningModal").modal("show");
                } else {
                    this.testStationAuditTrailData = data.data.testStationAuditTrailList;
                    angular.element("#testStationAuditTrail").modal("show");
                }
            });
        }
    }

    getGridConfigForAuditTrail() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getAuditTrailGridColumns(this.vari[0]);
        gridConfig.height = 350;
        gridConfig.stateStoring = initGridStateStoring(self, self.testStationAuditTrailGridContainer, self.testStationAuditTrailGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.testStationAuditTrailGridContainer, self.testStationAuditTrailGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getAuditTrailGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'subToolNum',
            "caption":   lang.SECURITY_GROUP
        },
        {
            "alignment": 'center',
            "dataField": 'subToolNumDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "caption":   lang.DATE_REVISED,
            "dataType":  'date'
        },
        {
            "alignment": 'center',
            "dataField": 'reasonModified',
            "caption":   lang.RESASON_MODIFIED,
            "dataType":  'date'
        },
        ];
        return columns;
    }

    disableDeleteBtn() {
        return this.domain.recordEdited || this.tabViewOnly || this.domain.isGtMasterRecReadOnly || !this.useAsTestStation || this.relationDataEdited == true;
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
                            angular.element('#warningMessGTTestStation').modal('show');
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

    testStationToggled() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
            this.domain.recordIsEdited();
            super.lockGtMaster(this.domain.currentSelectedRecord.toolNum);
        }
    }

    validateSubToolNum(subToolNum, rowIndex, cellElement) {
        if (!this.assetNumberList || this.assetNumberList.length == 0) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findAssetNumberList(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.assetNumberList = data.data.gtMasterList;
                    this.actualValidateSubToolNum(subToolNum, rowIndex, cellElement);
                }
            });
        } else {
            this.actualValidateSubToolNum(subToolNum, rowIndex, cellElement);
        }
    }

    actualValidateSubToolNum(subToolNum, rowIndex, cellElement) {
        let dataGrid = getGridInstance(this.gridTestStationListContainer);
        let index = this.assetNumberList.findIndex(row => row.toolNum == subToolNum);
        if (index > -1) {
            this.LocationGridkey = dataGrid.getKeyByRowIndex(rowIndex);
            this.setSubToolNumData(this.assetNumberList[index]);
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_VALID_ASSET_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "subToolNum");
            });
        }
    }

    setSubToolNumData(data) {
        this.LocationGridkey.subToolNum = data.toolNum;
        this.LocationGridkey.toolNumDesc = data.toolNumDesc;
        this.LocationGridkey.stockRoom = data.stockRoom;
        this.LocationGridkey.locationCode = data.locationCode;
        this.LocationGridkey.location = data.location;
        this.LocationGridkey.whoModified = this.userData.loginId;
        this.LocationGridkey.dateModified = this.getCurrentDate();
        this.LocationGridkey.businessUnit = data.businessUnit;
        this.LocationGridkey.gtStatusCode = data.gtStatusCode;
        this.LocationGridkey.partNumber = data.partNumber;
        this.LocationGridkey.calDueDate = data.calDueDate;
        this.LocationGridkey.gtype = data.gtype;
        this.dataModified();
    }
}

export default GTMasterTestStationController;
