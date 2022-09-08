// LINT_TAG 8265FB857D1CBCCE2EE4F32AB1986816DBC00141DA4F19207CEC1FE5AB683092
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import GridController, { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import lodash from 'lodash';
var parentScope = {};
var thisScope;

class AssetUsageEntryController extends ComponentController {
    constructor($stateParams, $state, $q, $scope, dataService, $timeout, $compile, messageDialogBoxService) {
        super( 'AssetUsageEntryController', dataService, $state, $q, $scope );
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.$compile = $compile;
        this.messageDialogBoxService = messageDialogBoxService;
        this.name = 'assetUsageEntry';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        thisScope = this;
        this.toolNumEntry = {};
        this.selectedCriteriaList = [];
        this.selectedAssetRecordedIndex = -1;
        this.allAssetsRecordedData = [];
        this.assetRecordedGridData = [];
        this.newAssetRecordedData = [];
        this.deletedAssetRecordedData = [];
        this.inspectionCriteriaGridContainer = this.enums.INSPECTION_CRITERIA_LIST_GRID_CONTAINER;
        this.inspectionCriteriaGenericName = this.enums.INSPECTION_CRITERIA_LIST_GENERIC_NAME;
        this.assetsListingGridContainer = this.enums.ASSETS_LISTING_LIST_GRID_CONTAINER;
        this.assetsListingGenericName = this.enums.ASSETS_LISTING_LIST_GENERIC_NAME;
        this.assetsRecordedGridContainer = this.enums.ASSETS_RECORDED_LIST_GRID_CONTAINER;
        this.assetsRecordedGenericName = this.enums.ASSETS_RECORDED_LIST_GENERIC_NAME;
        this.assetsRecordedHistoryGridContainer = this.enums.ASSETS_RECORDED_HISTORY_LIST_GRID_CONTAINER;
        this.assetsRecordedHistoryGenericName = this.enums.ASSETS_RECORDED_HISTORY_LIST_GENERIC_NAME;
        this.setup();
    }

    setup() {
        $('#assetUsageEntry').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#assetUsageEntry').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#assetUsageEntry').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#assetUsageEntry').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    recordAssetsClick() {
        this.inspectionCriteriaListData.forEach(critRecord => {
            let assets = this.allAssetsRecordedData.filter(asset => asset.critCode == critRecord.critCode && asset.critSn === critRecord.critSn && asset.critType === critRecord.critType);
            critRecord.assetsRecorded = assets.length;
        });
        this.getRecordAssetsGridSettings();
        this.setAssetRecordedAndListingData();
    }

    getAllRequiredAssets() {
        let params = {
            "critSnList":   this.inspectionCriteriaListData.map(crit => crit.critSn),
            "critCodeList": this.inspectionCriteriaListData.map(crit => crit.critCode),
            "critRevList":  this.inspectionCriteriaListData.map(crit => crit.critRev),
            "businessUnit": this.inspectionCriteriaListData && this.inspectionCriteriaListData.length > 0 ? this.inspectionCriteriaListData[0].businessUnit : '',
        };
        this.dataService.getRiMultiCriteriaReqToolList(params).then(res => {
            if (res.data.message) {
                this.showWarningMessage(res.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.requiredAssetListingAllData = res.data.riCritRequiredToolsList ? res.data.riCritRequiredToolsList : [];
            }
        });
    }

    setAssetRecordedAndListingData() {
        this.assetRecordedGridData = [];
        this.selectedCriteriaList.forEach(critRecord => {
            let critAssetRecorded = this.allAssetsRecordedData.filter(row => {
                return (row.critCode === critRecord.critCode) && (row.critSn === critRecord.critSn) && (row.critType === critRecord.critType);
            });
            this.assetRecordedGridData.push(...critAssetRecorded);
            this.assetRecordedGridData.forEach(row => {
                let critRecord = this.inspectionCriteriaListData.find(crit => crit.critCode == row.critCode && crit.critSn == row.critSn && crit.critType == row.critType);
                row.critDesc = critRecord ? critRecord.critDesc : "";
            });
        });
        this.selectedIndexInAssetRecorded();
        this.getRequiredToolsGridList();
        getGridInstance(this.assetsRecordedGridContainer).refresh();
        getGridInstance(this.assetsListingGridContainer).refresh();
    }

    getRequiredToolsGridList() {
        this.requiredAssetListingData = [];
        this.selectedCriteriaList.forEach(crit => {
            this.requiredAssetListingData = this.requiredAssetListingAllData.filter(item => item.critSn == crit.critSn &&
                item.critCode == crit.critCode && item.critRev == crit.critRev && item.businessUnit == crit.businessUnit);
        });
        this.reqToolSatisfied();
    }

    getRecordAssetsGridSettings() {
        this.selectedCriteriaList = [ this.currentSelectedInspectionCriteria ];
        getGridInstance(this.inspectionCriteriaGridContainer).selectRows(this.selectedCriteriaList);
        this.assetRecordedGridConfiguration = this.getAssetRecordedGridConfig(this.vari[0]);
        this.assetListingGridConfiguration = this.getAssetsListingGridConfig(this);
        this.assetsRecordedGridConfiguration = this.getInspectionCriteriaGridConfig(this.vari[0]);

        // 4/15/2016 #31946 - auto focus does not work in modal windows, so we need to set
        //focus on the window is shown instead of using auto focus in the html
        $('#assetUsageEntry').on('shown.bs.modal', function () {
            $('#txtToolNumber').focus();
        });
        // 4/15/2016 #31946 - if we are in the tool number text box, we want to tab (keyCode 9) and enter (keyCode 13)
        //keys to process the tool number entered in the text box
        $(document).delegate('#txtToolNumber', 'keydown', (e) => {
            var keyCode = e.keyCode || e.which;
            if (keyCode == 9 || keyCode == 13) {
                e.preventDefault(); //stops the tab key from moving to the next field
                this.clickApply();
            }
        });
    }

    reqToolSatisfied() {
        this.requiredAssetListingData.forEach(item => {
            item.req_satisfied = false;
        });
        if (this.assetRecordedGridData.length > 0 && this.requiredAssetListingData.length > 0) {
            this.compareToolNumAndAssetNum();
        }
    }

    compareToolNumAndAssetNum() {
        for (let item of this.assetRecordedGridData) {
            let flag = false;
            for (let item2 of this.requiredAssetListingData) {
                if (item.toolNum == item2.assetName && item2.assetType === 'N' && item2.req_satisfied == false) {
                    item2.req_satisfied = true;
                    flag = true;
                    break;
                }
            }
            if (!flag) {
                this.compareToolFamilyAndAssetFamily(item);
            }
        }
    }

    compareToolFamilyAndAssetFamily(element) {
        for (let item of this.requiredAssetListingData) {
            if (element.toolFamily != null && element.toolFamily == item.assetName && item.assetType === 'F' && item.req_satisfied == false) {
                item.req_satisfied = true;
                break;
            }
        }
    }

    clickDefaultAll() {
        this.validateAndSaveToolNumberEntry(true);
        this.reqToolSatisfied();
    }

    clickApply() { //Validate entered Tool Number and save.
        if (this.isNullOrEmpty(this.toolNumEntry.toolNum) || this.selectedCriteriaList.length == 0) {
            this.messageDialogBoxService(this.vari[0].VALID_ASSET_NUMBER_AND_SELECTED_INSPECTION_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.toolNumEntry.toolNum = lodash.toUpper(this.toolNumEntry.toolNum);
            this.validateAndSaveToolNumberEntry();
            this.reqToolSatisfied();
        }
    }

    validateAndSaveToolNumberEntry(defaultAll) {
        //Check for duplicate entry for this criteria.
        this.toolNumEntry.toolBeingValidated = true;
        this.validateToolNumber(this.toolNumEntry.toolNum).then(validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            $('#txtToolNumber').focus();
            this.focusId = "txtToolNumber";
            if (!validation.validated) {
                this.toolNumEntry.toolBeingValidated = false;
                this.warningMessage = this.getVariMessage(validation.message).replace('%1%', this.vari[0].TOOL_NUMBER + " " + this.toolNumEntry.toolNum);
                if (validation.askToContinue) {
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(clickedButton => {
                        if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.saveToolNumEntered(defaultAll);
                        }
                        this.doFocus();
                    });
                } else {
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                this.saveToolNumEntered(defaultAll);
            }
        });
    }

    validateToolNumber(toolNum) {
        var deferred = this.$q.defer();
        let validation = {};
        let duplicateFound = false;
        this.selectedCriteriaList.forEach(criteriaRow => {
            const dupExits = this.assetRecordedGridData.some(row => {
                return (row.toolNum === toolNum) && (row.critCode === criteriaRow.critCode) && (row.critSn === criteriaRow.critSn) && (row.critType === criteriaRow.critType);
            });

            if (dupExits) {
                validation.validated = false;
                validation.message = "ERROR: The Asset Number, " + toolNum + ", has already been entered for this criteria " + criteriaRow.critCode + ".";
                validation.askToContinue = false;
                validation.toolNumDesc = "";
                duplicateFound = true;
                deferred.resolve(validation);
            }
        });
        if (!duplicateFound) {
            this.doToolValidation(toolNum).then(result => {
                deferred.resolve(result);
            });
        }
        return deferred.promise;
    }

    doToolValidation(toolNum) {
        //call server to validate tool and skill.
        return this.dataService.validateToolNumber(toolNum, this.gageValidate).then(result => {
            return {
                "validated":     result.data.validated,
                "message":       result.data.message,
                "askToContinue": result.data.askToContinue,
                "toolNumDesc":   result.data.toolNumDesc
            };
        });
    }

    saveToolNumEntered(defaultAll) {
        this.saveToolNumUsage(defaultAll);
        getGridInstance(this.assetsRecordedGridContainer).refresh();
        getGridInstance(this.inspectionCriteriaGridContainer).refresh();
        this.toolNumEntry.toolBeingValidated = false;
        $('#txtToolNumber').focus();
        this.toolNumEntry.toolNum = ""; //clear tool entered so the user can scan another tool.
        this.toolNumEntry.toolNumDesc = "";
    }

    saveToolNumUsage(defaultAll) {
        //add tool to grid.
        let criteriaRecords = defaultAll ? this.inspectionCriteriaListData : this.selectedCriteriaList;
        criteriaRecords.forEach(crit => {
            let resultToolUsageDTO = {
                "usageSn":        0,
                "toolNum":        this.toolNumEntry.toolNum,
                "critCode":       crit.critCode,
                "critType":       crit.critType,
                "critSn":         crit.critSn,
                "loginid":        this.userData.loginId,
                "businessUnit":   this.inspectionBusinessUnit,
                "reasonModified": 'I',
                "revision":       1,
            };
            resultToolUsageDTO[this.inspectionSnKey] = this.inspectionSnValue;
            this.newAssetRecordedData.push(resultToolUsageDTO);
            this.assetRecordedGridData.push(resultToolUsageDTO);
            this.allAssetsRecordedData.push(resultToolUsageDTO);
            this.inspectionCriteriaListData.forEach(critRecord => {
                if (crit.critCode == critRecord.critCode && crit.critSn === critRecord.critSn && crit.critType === critRecord.critType && crit.critRev === critRecord.critRev) {
                    critRecord.assetsRecorded++;
                }
            });
        });
    }

    saveToolNumUsageToDB() {
        //Save to database
        if (this.newAssetRecordedData.length > 0) {
            this.saveDataForModulesInBD().then(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.newAssetRecordedData = [];
                }
            });
        }
    }

    saveDataForModulesInBD() {
        let params = {};
        if (this.module == "RI") {
            params.riResultToolUsageList = this.newAssetRecordedData;
            return this.dataService.saveToolUsageList(params).then(data => data.data);
        } else if (this.module == "IP") {
            params.ipResultToolUsageList = this.newAssetRecordedData;
            return this.dataService.ipSaveToolList(params).then(data => data.data);
        } else if (this.module == "GT") {
            params.gtResultToolUsageList = this.newAssetRecordedData;
            return this.dataService.gtSaveToolList(params).then(data => data.data);
        }
    }

    deleteRecord() {
        let rows = getGridInstance(this.assetsRecordedGridContainer).getSelectedRowsData();
        let assetRow = rows[0];
        if (assetRow) {
            this.messageDialogBoxService.show(this.vari[0].DELETE_REC_YES_NO, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(clickedButton => {
                if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteToolUsage(assetRow);
                    this.reqToolSatisfied();
                    this.inspectionCriteriaListData.forEach(critRecord => {
                        if (assetRow.critCode == critRecord.critCode && assetRow.critSn === critRecord.critSn && assetRow.critType === critRecord.critType) {
                            critRecord.assetsRecorded--;
                        }
                    });
                    getGridInstance(this.assetsRecordedGridContainer).refresh();
                    getGridInstance(this.inspectionCriteriaGridContainer).refresh();
                }
            });
        }
    }

    deleteToolUsage(assetRow) {
        let index = -1;
        for (let i = 0;
            (i < this.assetRecordedGridData.length) && (index == -1); i++) {
            if (this.assetRecordedGridData[i].toolNum === assetRow.toolNum) {
                index = i;
            }
        }
        if (index > -1) {
            this.assetRecordedGridData.splice(index, 1); //Delete tool from local array.
        }
        index = -1;
        for (let i = 0;
            (i < this.allAssetsRecordedData.length) && (index == -1); i++) {
            if (this.allAssetsRecordedData[i].toolNum === assetRow.toolNum) {
                index = i;
            }
        }
        if (index > -1) {
            this.deletedAssetRecordedData.push(assetRow);
            this.allAssetsRecordedData.splice(index, 1); //Delete tool from tool storage array.
        }
    }

    deleteRecordFromDB() {
        if (this.deletedAssetRecordedData.length > 0) {
            this.deleteDataForModulesInBD().then(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.deletedAssetRecordedData = [];
                }
            });
        }
    }

    deleteDataForModulesInBD() {
        let params = {};
        if (this.module == "RI") {
            params.riToolUsageDTOList = this.deletedAssetRecordedData;
            return this.dataService.deleteMultipleToolUsage(params).then(data => data.data);
        } else if (this.module == "IP") {
            params.ipToolUsageDTOList = this.deletedAssetRecordedData;
            return this.dataService.ipDeleteToolList(params).then(data => data.data);
        } else if (this.module == "GT") {
            params.gtResultToolUsageList = this.deletedAssetRecordedData;
            return this.dataService.gtDeleteToolList(params).then(data => data.data);
        }
    }

    getInspectionCriteriaGridConfig(lang) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getInspectionCriteriaGridColumns(lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.height = 300;
        gridConfig.selection = {
            "mode": 'multiple',
        };
        gridConfig.editorOptions.allowEditing = false;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            if (e.component.getSelectedRowKeys().length == 0) {
                e.component.selectRows(this.selectedCriteriaList);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.selectedCriteriaList = e.selectedRowsData;
            this.setAssetRecordedAndListingData();
        };

        return gridConfig;
    }

    getAssetRecordedGridConfig(lang) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getAssetRecordedGridColumns(lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.editorOptions.allowEditing = false;
        gridConfig.height = 300;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            if (e.component.getSelectedRowKeys().length == 0) {
                e.component.selectRowsByIndexes(0);
                this.selectedAssetRecordedIndex = 0;
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedAssetRecordedIndex = -1;
                this.selectedIndexInAssetRecorded(e.data);
            }
        };
        return gridConfig;
    }

    getAssetsListingGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getAssetListingGridColumns( self.vari[0] );
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.editorOptions.allowEditing = false;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'req_satisfied') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.req_satisfied) {
                            container.append(self.$compile(`<i class="glyphicon glyphicon-ok
                         noMargin pull-right" style="color:green"></i>`)(self.scope));
                        } else {
                            container.append(self.$compile(`<i class=" glyphicon glyphicon-remove
                            noMargin pull-right" style="color:red"></i>`)(self.scope));
                        }
                    };
                }
            });
        };
        gridConfig.height = 300;
        return gridConfig;
    }

    okClicked() {
        this.saveToolNumUsageToDB();
        this.deleteRecordFromDB();
    }

    openAuditTrailModal () {
        angular.element( "#recordAssetAuditTrailWarningModal" ).modal( "show" );
        let params = {
            "businessUnit": this.currentSelectedInspectionCriteria.businessUnit,
        };
        params[this.inspectionSnKey] = this.inspectionSnValue;
        this.auditTrialForModulesInBD( params ).then( data =>{
            if ( data.message ) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.assetsRecordedAuditTrailListGridConfig = this.listAuditTrailGetGridConfig( this );
                this.assetsRecordedAuditTrailListGridData = this.getAuditDataForModule(data);
                let dataGrid = getGridInstance(this.assetsRecordedHistoryGridContainer);
                dataGrid.refresh();
                dataGrid.repaint();
            }
        } );
    }

    auditTrialForModulesInBD(params) {
        if (this.module == "RI") {
            return this.dataService.getRiAssteRecordedHistList(params).then(data => data.data);
        } else if (this.module == "IP") {
            return this.dataService.getIpAssteRecordedHistList(params).then(data => data.data);
        } else if (this.module == "GT") {
            return this.dataService.getGtAssteRecordedHistList(params).then(data => data.data);
        }
    }

    getAuditDataForModule(data) {
        let records = [];
        if (this.module == "RI" && data.riResultToolUsageHistList) {
            records = data.riResultToolUsageHistList;
        } else if (this.module == "IP" && data.ipResultToolUsageHistList) {
            records = data.ipResultToolUsageHistList;
        } else if (this.module == "GT" && data.gtResultToolUsageHistList) {
            records = data.gtResultToolUsageHistList;
        }
        return records;
    }

    listAuditTrailGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getAuditTrailListGridColumns( this.vari[0] );
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.editorOptions.allowEditing = true;
        gridConfig.height = 500;
        gridConfig.stateStoring = initGridStateStoring( self, self.assetsRecordedHistoryGridContainer, self.assetsRecordedHistoryGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.assetsRecordedHistoryGridContainer, self.assetsRecordedHistoryGenericName, self.assetsRecordedAuditTrailListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    disableDefaultBtn() {
        return this.isNullOrEmpty(this.toolNumEntry.toolNum);
    }

    getAuditTrailListGridColumns(lang) {
        let columns = [
            {
                "alignment": "center",
                "dataField": 'risn',
                "caption":   lang.RISN,
                "dataType":  'number',
            },
            {
                "alignment": "center",
                "dataField": 'toolNum',
                "caption":   lang.TOOL_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.CRITERIA_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'critType',
                "caption":   lang.CRITERIA_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'critSn',
                "caption":   lang.CRITERIA_SN,
                "dataType":  'number',
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.RECORDED_BY,
            },
            {
                "alignment": 'center',
                "dataField": 'dateUsed',
                "caption":   lang.DATE_RECORDED,
                "dataType":  'datetime',
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'reasonModified',
                "caption":   lang.REASON_MODIFIED,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];
        return columns;
    }

    getInspectionCriteriaGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.CRITERIA_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'assetsRecorded',
                "caption":   lang.ASSETS_RECORDED,
                "dataType":  'number',
            },
            {
                "alignment":          'center',
                "dataField":          'toolNumbersRequired',
                "caption":            lang.REQUIRE_TOOL_NUMBER_ENTRY,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.toolNumbersRequired == 'T' || data.toolNumbersRequired == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang.MINIMUM_ASSET_COUNT_REQUIRED,
                "dataType":  'number',
            } ];
        return columns;
    }

    getAssetListingGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.ASSET_NUMBER_ASSET_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'req_satisfied',
                "caption":   lang.REQUIRED_SATISFIED,
            } ];
        return columns;
    }

    getAssetRecordedGridColumns(lang) {
        return [ {
            "alignment": "center",
            "dataField": 'toolNum',
            "caption":   lang.TOOL_NUMBER,
        },
        {
            "alignment": "center",
            "dataField": 'toolNumDesc',
            "caption":   lang.ASSET_DESCRIPTION,
        },
        {
            "alignment": 'center',
            "dataField": 'critCode',
            "caption":   lang.CRITERIA_CODE,
        },
        {
            "alignment": 'center',
            "dataField": 'critDesc',
            "caption":   lang.CRITERIA_DESC,
        },
        {
            "alignment": 'center',
            "dataField": 'loginid',
            "caption":   lang.RECORDED_BY,
        },
        {
            "alignment": 'center',
            "dataField": 'dateUsed',
            "caption":   lang.DATE_RECORDED,
            "dataType":  'datetime',
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT,
        } ];
    }

    selectedIndexInAssetRecorded(data) {
        if (this.selectedAssetRecordedIndex == -1) {
            let keys = [];
            if (data) {
                keys.push(data);
            } else {
                let dataGrid = getGridInstance(this.assetsRecordedGridContainer);
                keys = dataGrid.getSelectedRowKeys();
            }
            if (keys.length) {
                for (let i = 0; i < this.assetRecordedGridData.length; i++) {
                    if (this.assetRecordedGridData[i].toolNum === keys[0].toolNum) {
                        this.selectedAssetRecordedIndex = i;
                        break;
                    }
                }
            }
        }
    }

    setRecord(index) {
        let dataGrid = getGridInstance(this.assetsRecordedGridContainer);
        dataGrid.selectRowsByIndexes(index);
        this.selectedAssetRecordedIndex = index;
        dataGrid.refresh();
    }

    allowPrev() {
        return this.assetRecordedGridData && this.assetRecordedGridData.length > 1 && this.selectedAssetRecordedIndex > 0;
    }

    allowNext() {
        return this.assetRecordedGridData && this.assetRecordedGridData.length > 0 && this.selectedAssetRecordedIndex < this.assetRecordedGridData.length - 1;
    }

    allowDelete() {
        return this.assetRecordedGridData && this.assetRecordedGridData.length > 0;
    }

    firstRecord() {
        this.setRecord(0);
    }

    prevRecord() {
        this.setRecord(this.selectedAssetRecordedIndex - 1);
    }

    nextRecord() {
        this.setRecord(this.selectedAssetRecordedIndex + 1);
    }

    lastRecord() {
        this.setRecord(this.assetRecordedGridData.length - 1);
    }

    openAssetNumberFindForm() {
        if (!this.toolNumEntry.toolBeingValidated) {
            this.timeout(() => {
                angular.element('#assetNumberQuery').modal('show');
                openAssetNumberFindForm(this, false, null, null);
            }, 0);
        }
    }

    assetNumberFindFormGridClickOK(dataList, multiple) {
        if (dataList && dataList.length > 0) {
            this.toolNumEntry.toolNum = dataList[0].toolNum;
        }
        angular.element('#assetNumberQuery').modal('hide');
    }

    setAllDataFromParent(inspectionSnValue, inspectionSnKey, inspectionBusinessUnit, inspectionCriteriaListData,
        allAssetsRecordedData, requiredAssetListingAllData, currentSelectedInspectionCriteria, gageValidate) {
        this.inspectionSnValue = inspectionSnValue;
        this.inspectionSnKey = inspectionSnKey;
        this.inspectionBusinessUnit = inspectionBusinessUnit;
        this.inspectionCriteriaListData = inspectionCriteriaListData;
        this.allAssetsRecordedData = allAssetsRecordedData;
        this.requiredAssetListingAllData = requiredAssetListingAllData;
        this.currentSelectedInspectionCriteria = currentSelectedInspectionCriteria;
        this.gageValidate = gageValidate;
    }
}

export function openAssetUsageEntry(pageScope, module) {
    parentScope = pageScope;
    thisScope.module = module;
    if (thisScope.module == "RI") {
        thisScope.setAllDataFromParent(parentScope.inspectionData.riRecord.risn, 'risn', parentScope.inspectionData.riRecord.businessUnit,
            parentScope.domain.RICriteriaListData, parentScope.riToolUsageData, [],
            parentScope.domain.currentSelectedRICriteria, parentScope.domain.riSetup.gageValidate);
        thisScope.getAllRequiredAssets();
    } else if (thisScope.module == "IP") {
        thisScope.setAllDataFromParent(parentScope.domain.inspectDetails.ipRec.ipsn, 'ipsn', parentScope.domain.inspectDetails.ipRec.businessUnit,
            parentScope.domain.inspectDetails.specificCriteriaDTOList, parentScope.domain.inspectDetails.ipToolUsageData, parentScope.domain.inspectDetails.critRequiredTools,
            parentScope.selectedCriteria, parentScope.domain.inspectDetails.ipTypeObj.gageValidate);
        thisScope.inspectionCriteriaListData.forEach(insp => insp.critSn = insp.critSN);
    } else if (thisScope.module == "GT") {
        thisScope.setAllDataFromParent(parentScope.domain.gtCalRecord.gtsn, 'gtsn', parentScope.domain.gtCalRecord.businessUnit,
            parentScope.domain.toolCriteria, parentScope.domain.gtToolUsageData, parentScope.domain.gtCritRequiredTools,
            parentScope.selectedCriteria, parentScope.domain.gtType.gageValidate);
    } else {
        return;
    }
    angular.element('#assetUsageEntry').modal('show');
    thisScope.recordAssetsClick();
}

export default AssetUsageEntryController;