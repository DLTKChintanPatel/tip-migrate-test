// LINT_TAG 4FBC6AD4EEC23738EDA013C87B2BAAFB2BCAA5E37BB611E0CE056BFE62D502D1
'use strict';
import $log from 'hlog';
import ComponentController from './../../../components/components.controller';
import GridController from './../../grid/grid.controller';
import JsBarcode from 'jsbarcode';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick, getAllSortOptions } from './../../grid/grid.controller';

import { openWorkOrderFindForm } from "../../common/workOrderFindForm/workOrderFindForm.controller";
import { openInventoryItemNumberFindForm } from '../../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm.controller';
import { openAssetNumberFindForm } from './../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openMaterialExpirationWarningMessages } from './../../common/materialExpirationWarningMessages/materialExpirationWarningMessages.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import lodash from 'lodash';
class TcmTransactionInController extends ComponentController {
    constructor(tcmTransactionInService, tcmTransactionInDomain, $timeout, messageDialogBoxService,
        dataService, $state, $q, $scope) {
        super('tcmTransactionIn', dataService, $state, $q, $scope);
        this.domain = tcmTransactionInDomain;
        this.scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tcmTransactionInService = tcmTransactionInService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.$timeout = $timeout;
        this.visibleItems = [];
        this.tcmSetup = {};
        this.findFormLoaded = {};
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.storageLocMRUValues = this.dataService.getMRUList("storageLocMRU");
        let self = this;
        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', () => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        this.nextId = 1;
        this.transactionGridData = [];
        this.gridListContainer = this.enums.TCM_TRANSACTION_IN_GRID_CONTAINER;
        this.gridListGenericName = this.enums.TCM_TRANSACTION_IN_GRID_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfig();
        this.screenReadOnly = this.getUserAccessTypeValue('TCMfrmTransactionIn998') == 'V';
        this.getInventoryStatusByStatusType();
        this.getInventoryOutStatusByStatusType();
        //this.getAllocationStatusList();
        this.resetScreen();
        this.initAttachmentBars();
        this.loadGtLocationList();
        this.getTcmSetup();
        this.getLocationCodesDropDownList();
        this.getLocationCodesList();
        this.tempInventoryGridData = [];
        this.materialExpirSupOverrides = [];
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(this);
        this.domain.supplierRestricted = this.domain.supplierRestrictionObj.supplierRestricted;

        $(document).ready(() => {
            $("#supervisorOverride").keyup((event) => {
                let currentlyFocusedId = document.activeElement.id;
                if (event.keyCode == 13) {
                    self.carriageReturnPressed(self, currentlyFocusedId);
                } else if (event.keyCode == 9) {
                    self.tabPressed(self, currentlyFocusedId);
                }
            });
        });
    }

    getLocationCodesList () {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getLocationList(params).then(data => {
            if ( data.data.locationCodesList && data.data.locationCodesList.length > 0 ) {
                this.locationCodesList = data.data.locationCodesList;
            }
        });
    }

    getLocationCodesDropDownList () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   "IM",
        };
        this.dataService.getLocationList(params).then(data => {
            if ( data.data.locationCodesList && data.data.locationCodesList.length > 0 ) {
                this.locationCodeDropDownList = data.data.locationCodesList;
                this.locationCodeDropDownList.unshift("");
            }
        });
    }

    validateLocationCode () {
        return this.$q((resolve, reject) => {
            if (this.currentRecord) {
                if (this.tcmSetup && this.tcmSetup.locateCodeValidate === 'O') {
                    resolve(true);
                    return;
                }

                if (this.tcmSetup && this.tcmSetup.locateCodeValidate === 'N' && !this.currentRecord.locationCode) {
                    resolve(true);
                    return;
                }

                let locationCodeExists = false;
                if (this.locationCodesList && this.locationCodesList.length > 0) {
                    let filteredLocationCode = this.locationCodesList.filter(value => value.locateCode == this.currentRecord.locationCode)[0];
                    if (filteredLocationCode && filteredLocationCode.locateCode) {
                        locationCodeExists = true;
                    }
                }

                if (!locationCodeExists) {
                    if (this.tcmSetup && this.tcmSetup.locateCodeValidate === 'L') {
                        this.messageDialogBoxService.show(this.getVariMessage('INVALID_LOCATION_CODE_WARN'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                resolve(true);
                            } else {
                                this.$timeout(() => {
                                    $('#locationCodeId').focus();
                                    resolve(false);
                                }, 100);
                            }
                        });
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage('INVALID_LOCATION_CODE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.$timeout(() => {
                                $('#locationCodeId').focus();
                                resolve(false);
                            }, 100);
                        });
                    }
                } else {
                    resolve(true);
                }
            } else {
                resolve(false);
            }
        });
    }

    getTcmSetup() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getTcmImSetup(params).then(data => {
            this.tcmSetup = data.data.imSetup || {};
        });
    }

    initAttachmentBars() {
        this.resultsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "isNotLegacy":         true
        };

        this.setupAttachBars(this.resultsAttachSettings);
    }

    getUserAccessTypeValue(key) {
        return this.userData.menuAccessMap[key] ? this.userData.menuAccessMap[key].accessType : "N";
    }

    /*getAllocationStatusList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rStatus":      "A"
        };
        this.tcmTransactionInService.getAllocationStatusList(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.allocationStatusList = data.allocationStatusRecords ? data.allocationStatusRecords.map(row => {
                    return row.allocStatus;
                }).sort() : [];
            }
        });
    }*/

    getInventoryStatusByStatusType() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "statusType":   this.enums.INVENTORY_STATUS_TYPES.IN
        };
        this.tcmTransactionInService.getInventoryStatusByStatusType(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.inventoryStatusList = data.inventoryStatusList ? data.inventoryStatusList.map(row => {
                    if (row.defaultForNew === 'T') {
                        this.currentRecord.inventoryStatus = row.title;
                    }
                    return row.title;
                }).sort() : [];
            }
        });
    }

    getInventoryOutStatusByStatusType() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "statusType":   this.enums.INVENTORY_STATUS_TYPES.OUT
        };
        this.tcmTransactionInService.getInventoryStatusByStatusType(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.inventoryOutStatusListData = data.inventoryStatusList ? data.inventoryStatusList.sort() : [];
                this.inventoryOutStatusList = data.inventoryStatusList ? data.inventoryStatusList.map(row => {
                    if (row.defaultForNew === 'T' && this.currentRecord && !this.currentRecord.transactIn ) {
                        this.currentRecord.inventoryStatus = row.title;
                    }
                    return row.title;
                }).sort() : [];
            }
        });
    }

    //@Grid Methods
    setFocus(id) {
        this.$timeout(() => {
            $('#' + id).focus();
        }, 300);
    }

    resetScreen() {
        this.transactionGridData = [];

        if (!this.currentRecord) {
            this.currentRecord = {};
            this.currentRecord.transactionType = 'Inventory';
        }
        this.currentRecord = {
            ...this.currentRecord,
            "inventoryItemNumber": '',
            "inventoryStatus":     '',
            "toolNum":             '',
            "workOrder":           '',
            //"allocationStatus":    '',
            "storageType":         '',
            "partNumber":          ''
        };
        this.setFocusToMainField();
        this.currentSelectedRecord = {};
        this.pnList = [];
    }

    activate() {
        this.firstLoad = true;
        if (!this.transactionGridData) {
            this.transactionGridData = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.transactionGridData.slice(),
            "paginate": false
        });
        this.visibleItems = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
        this.gridListConfig = this.getListGridConfig();
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.currentSelectedRecord, false ).then(() => {
            setTimeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.currentRecordIndex);
            }, 300);
        });
    }

    setRecordAfterSortOrFilterChanged() {
        this.currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        if (this.currentRecordIndex == -1) {
            if (this.visibleItems.length > 0) {
                this.currentRecordIndex = 0;
                this.currentSelectedRecord = this.visibleItems[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    clearGridSelection() {
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = {};
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    getListGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getGridColumns();
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.height = 550;
        gridConfig.columnFixing = {
            "enabled": true,
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.screenReadOnly,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
            if (self.transactionGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && (self.currentSelectedRecord == null || angular.equals(self.currentSelectedRecord, {}))) {
                        self.currentSelectedRecord = self.visibleItems[0];
                    }
                    self.currentRecordIndex = self.visibleItems.indexOf(self.currentSelectedRecord);
                    if (self.currentRecordIndex >= 0) {
                        self.updateGridRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.visibleItems = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.visibleItems = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.currentSelectedRecord = e.selectedRowsData[0];
                self.currentRecordIndex = self.visibleItems.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.currentSelectedRecord = e.data;
                self.currentRecordIndex = self.visibleItems.indexOf(e.data);
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onEditingStart = (e) => {
            if (e.column && e.column.dataField == 'transactionIn' && this.currentRecord.transactionType != 'Inventory') {
                e.cancel = true;
            }
        };
        return gridConfig;
    }

    getGridColumns() {
        let lang = this.vari[0];
        let columns = [
            {
                "alignment":     'center',
                "dataField":     'transactionIn',
                "dataType":      'boolean',
                "caption":       lang.TRANSACTION_IN,
                "allowEditing":  true,
                "fixed":         true,
                "fixedPosition": 'left'
            },
            {
                "alignment":    'center',
                "dataField":    'parentWorkOrder',
                "allowEditing": false,
                "caption":      lang.WORK_ORDER,
                "visible":      false
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "allowEditing": false,
                "caption":      lang.CHILD_WORK_ORDER,
                "visible":      false
            },
            {
                "alignment":    'center',
                "dataField":    'allocationStatus',
                "allowEditing": false,
                "caption":      lang.ALLOCATION_STATUS,
                "visible":      false
            },
            {
                "alignment":    'center',
                "dataField":    'inventoryItemNumber',
                "allowEditing": false,
                "caption":      lang.INVENTORY_ITEM_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'inventoryStatus',
                "allowEditing": false,
                "caption":      lang.INVENTORY_STATUS
            },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "allowEditing": false,
                "caption":      lang.PART_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "caption":      lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'lotCode',
                "allowEditing": false,
                "caption":      lang.LOT_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'container',
                "allowEditing": false,
                "caption":      lang.CONTAINER
            },
            {
                "alignment":    'center',
                "dataField":    'shelfLifeExpirationDate',
                "caption":      lang.SHELF_EXPIRATION_DATE,
                "allowEditing": false,
                "format":       'MM/dd/yyyy hh:mm',
                "dataType":     'date'
            },
            {
                "alignment":    'center',
                "dataField":    'remainingRoomMinutes',
                "allowEditing": false,
                "caption":      lang.REMAINING_ROOM_MINUTES
            },
            {
                "alignment":    'center',
                "dataField":    'preReleaseNumber',
                "allowEditing": false,
                "caption":      lang.PRE_RELEASE_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'shelfLifeWipExpirationDate',
                "dataType":     'date',
                "allowEditing": false,
                "caption":      lang.SHELF_LIFE_WIP_EXPIRATION_DATE
            },
            {
                "alignment":    'center',
                "dataField":    'stockRoomLocation',
                "allowEditing": false,
                "caption":      lang.STOCK_ROOM_LOCATION
            },
        ];
        return columns;
    }

    //@API Calls

    warningOverdueFreezerOrCoolerCalibrations() {
        if (this.currentRecord && this.isNullOrEmpty(this.currentRecord.toolNum)) {
            return new Promise((resolve, reject) => {
                resolve(true);
            });
        }

        let params = {
            "toolNum":      this.currentRecord.toolNum,
            "businessUnit": this.userData.businessUnit
        };
        return this.tcmTransactionInService.warningOverdueFreezerOrCoolerCalibrations(params).then(data => {
            if (data.message === "THE_ASSET_NUMBER_ENTERED_IS_OVERDUE_FOR_CALIBRATION_AND_OR_PREVENTIVE_MAINTENANCE") {
                let warningMessage = this.vari[0].THE_ASSET_NUMBER_ENTERED_IS_OVERDUE_FOR_CALIBRATION_AND_OR_PREVENTIVE_MAINTENANCE;
                return this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        return true;
                    } else {
                        this.setFocus('assetNumberFld');
                        return false;
                    }
                });
            } else if (data.message) {
                return this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        return false;
                    }
                });
            } else if (data.valid === true) {
                return true;
            }
        });
    }

    submitTransactions(validateAssetNumber = true) {
        if (!this.validateTransactionStatus()) {
            return;
        }
        this.validateLocationCode().then(cont => {
            if (cont) {
                if (this.currentRecord.inventoryStatus) {
                    this.warningOverdueFreezerOrCoolerCalibrations().then(res => {
                        if (res === true) {
                            this.validateStockRoomLocation().then(res => {
                                if (res === true) {
                                    let params = {
                                        "inventoryList":             this.transactionGridData,
                                        "inventoryStatus":           this.currentRecord.inventoryStatus,
                                        "allocationStatus":          this.currentRecord.allocationStatus,
                                        "toolNum":                   this.currentRecord.toolNum,
                                        "businessUnit":              this.userData.businessUnit,
                                        "transactionType":           this.currentRecord.transactionType,
                                        "storageType":               this.currentRecord.storageType,
                                        "materialExpirSupOverrides": this.materialExpirSupOverrides,
                                        "loginId":                   this.userData.loginId,
                                        "validateAssetNumber":       validateAssetNumber,
                                        "stockRoomLocation":         this.currentRecord.stockRoomLocation,
                                        "transactionOutDTO":         this.prepareTransactionOutDTO()
                                    };
                                    this.tcmTransactionInService.saveTcmTransactionInRecord(params).then(data => {
                                        if (data.message) {
                                            if (data.message == "ASSET_NUMBER_WARN") {
                                                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                                        this.submitTransactions(false);
                                                    } else {
                                                        this.$timeout(() => {
                                                            $('#assetNumberFld').focus();
                                                        }, 100);
                                                    }
                                                });
                                                return;
                                            } else if (data.message == "ASSET_NUMBER_INVALID" || data.message == "TOOL_NUM_REQUIRED" || data.message == "ASSET_NUMBER_INVALID_AND_NOT_EMPTY") {
                                                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                                    this.$timeout(() => {
                                                        $('#assetNumberFld').focus();
                                                    }, 100);
                                                });
                                                return;
                                            } else {
                                                this.showWarningMessage(data.message);
                                            }
                                        } else {
                                            if (this.tcmSetup.autoGenLabel == 'T') {
                                                if (data.transactionPkList || data.transactionOutSnList) {
                                                    this.printSheet(data.transactionPkList, data.transactionOutSnList, this.currentRecord.transactionType);
                                                }
                                            }
                                            this.resetScreen();
                                            if (this.userData.samlUser === true) {
                                                console.log("Reset localstorage");
                                                window.localStorage.removeItem('inventoryOverrideTransactionInItemNumbers');
                                                window.localStorage.removeItem('inventoryItemNumberTransactionIn');
                                                window.localStorage.removeItem('whoApproved');
                                            }
                                        }
                                    });
                                }
                            });
                        }
                    });
                }
            }
        });
    }

    validateTransactionStatus() {
        if (this.allowInStatus() && this.isNullOrEmptyZeroAsNotNull(this.currentRecord.inventoryStatus)) {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_INVENTORY_STATUS"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        if (this.allowOutStatus() && this.isNullOrEmptyZeroAsNotNull(this.currentRecord.inventoryOutStatus)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_SELECT_AN_INVENTORY_OUT_STATUS"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    validateStockRoomLocation() {
        if (this.currentRecord && this.currentRecord.toolNum) {
            return new Promise((resolve) => {
                resolve(true);
            });
        }
        let params = {
            "toolNum":           this.currentRecord.toolNum,
            "businessUnit":      this.userData.businessUnit,
            'stockRoomLocation': this.currentRecord.stockRoomLocation
        };
        return this.dataService.validateStockRoomLocation(params)
            .then(data => {
                if (data.data.message === "PLEASE_ENTER_A_VALID_STOCK_ROOM_LOCATION" || data.data.message === "LOCATION_RELATION_INVALID") {
                    let warningMessage = this.vari[0][data.data.message];
                    warningMessage = warningMessage.replace("(%1%)", this.currentRecord.toolNum);
                    return  this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        angular.element('#stockRoomLocation').focus();
                        return false;
                    });
                } else if (data.data.message === "STOCK_ROOM_LOCATION_LOOKUP_WARN") {
                    let warningMessage = this.vari[0][data.data.message];
                    return this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then( response => {
                        if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                            return true;
                        } else {
                            angular.element('#stockRoomLocation').focus();
                            return false;
                        }
                    });
                }
                return true;
            });
    }

    cancelTransactions() {
        this.resetScreen();
        if (this.userData.samlUser === true) {
            console.log("Reset localstorage");
            window.localStorage.removeItem('inventoryOverrideTransactionInItemNumbers');
            window.localStorage.removeItem('inventoryItemNumberTransactionIn');
            window.localStorage.removeItem('whoApproved');
        }
    }

    keydown(event, fieldName) {
        if (this.currentRecord[fieldName]) {
            if (event.keyCode == 13 || event.keyCode == 9) {
                if (this.currentRecord.transactionType == 'Inventory' && fieldName == 'inventoryItemNumber') {
                    this.barCodeHandleMethod();
                    this.$timeout(() => {
                        this.reloadForInventoryItemNumber();
                    }, 0);
                } else if (this.currentRecord.transactionType == 'WorkOrder' && fieldName == 'workOrder') {
                    if (this.currentRecord.workOrder) {
                        this.dataService.addMRUEntry('workOrderMRU', this.currentRecord.workOrder);
                    }
                    this.reloadForWorkOrder();
                }
                if (this.currentRecord.toolNum) {
                    this.dataService.addMRUEntry('storageLocMRU', this.record.toolNum);
                }
            }
        }
    }

    barCodeHandleMethod() {
        let barCodeString = this.currentRecord.inventoryItemNumber;
        if (barCodeString && barCodeString.startsWith('PN:')) {
            let keyValuePair = this.parseValueFromBarcodeString(barCodeString);
            if (keyValuePair['INV']) {
                this.currentRecord.inventoryItemNumber = keyValuePair['INV'];
            }
        }
    }

    canSubmit() {
        return this.screenReadOnly == false && this.transactionGridData && this.transactionGridData.length &&
            this.currentRecord.inventoryStatus ;
    }

    openInventoryItemNumberFindForm() {
        this.findFormLoaded.tipInventoryItemNumberFindForm = true;
        this.$timeout(() => {
            openInventoryItemNumberFindForm(this);
        }, 0);
    }

    selectInventoryItemNumberFind(data) {
        this.currentRecord.inventoryItemNumber = data.inventoryItemNumber;
        this.getPnListByInventoryNumber(this.currentRecord.inventoryItemNumber);
    }

    clearInventoryItemNumber() {
        this.currentRecord.inventoryItemNumber = '';
        this.currentRecord.partNumber = '';
    }

    showWarningMessage(msg, errorValue) {
        if (errorValue) {
            msg = this.getVariMessage(msg).split('%1%').join(errorValue);
        }
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    setFocusToMainField() {
        if (this.currentRecord.transactionType == 'Inventory') {
            this.setFocus('tcm-itemnumber');
        } else {
            this.setFocus('tcm-workorder');
        }
    }

    reloadForInventoryItemNumber() {
        this.getPnListByInventoryNumber(this.currentRecord.inventoryItemNumber).then(data =>{
            if (this.currentRecord.partNumber) {
                let params = {
                    "inventoryItemNumber": this.currentRecord.inventoryItemNumber,
                    "businessUnit":        this.userData.businessUnit,
                    "transactionType":     this.currentRecord.transactionType,
                    "partNumber":          this.currentRecord.partNumber
                };
                this.fetchTransactionList(params);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_PART_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK).then( () =>{
                    this.setFocus('partNumberFld');
                });
            }
        });
    }

    reloadForWorkOrder() {
        let params = {
            "workOrder":       this.currentRecord.workOrder,
            "businessUnit":    this.userData.businessUnit,
            "transactionType": this.currentRecord.transactionType
        };
        this.fetchTransactionList(params);
    }

    fetchTransactionList(params) {
        return this.tcmTransactionInService.getInventoryRecordForTransactionIn(params)
            .then(data => {
                if (data.message && !data.takeConfirmation) {
                    this.showWarningMessage(data.message, data.errorValue).then( () => {
                        this.setFocusToMainField();
                        if (data.message == "THE_INVENTORY_STATUS_IS_SET_FOR_LAB_WORK_ONLY_AND_YOU_DO_NOT_HAVE_PERMISSION_TO_TRANSACT") {
                            this.currentRecord.inventoryItemNumber = "";
                        }
                    });
                } else if (data.message && data.takeConfirmation) {
                    if (data.message === "ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_WIP_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW") {
                        this.tempInventoryGridData = data.inventoryList;
                        let expireWarning = this.vari[0].ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_WIP_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW;
                        this.findFormLoaded.tipMaterialExpirationWarningMessages = true;
                        console.log("expireWarningr" + expireWarning);
                        if (this.userData.samlUser != true) {
                            this.$timeout(() => {
                                openMaterialExpirationWarningMessages(this, expireWarning, data.inventoryList);
                            }, 0);
                        } else {
                            this.openMaterialExpirationWarningMessageForSAMLUser(expireWarning, data.inventoryList);
                        }
                    } else if (data.message === "ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_DAYS_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW") {
                        this.tempInventoryGridData = data.inventoryList;
                        let expireWarning = this.vari[0].ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_DAYS_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW;
                        this.findFormLoaded.tipMaterialExpirationWarningMessages = true;
                        if (this.userData.samlUser != true) {
                            this.$timeout(() => {
                                openMaterialExpirationWarningMessages(this, expireWarning, data.inventoryList);
                            }, 0);
                        } else {
                            this.openMaterialExpirationWarningMessageForSAMLUser(expireWarning, data.inventoryList);
                        }
                    } else if (data.message === "THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_EXPIRATION_DATE_IS_NEAR_EXPIRATION_WARN") {
                        let warningMessage = this.vari[0].THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_EXPIRATION_DATE_IS_NEAR_EXPIRATION_WARN;

                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.appendGridData(data.inventoryList);
                            } else {
                                this.setFocusToMainField();
                            }
                        });
                    } else if (data.message === "THE_REMAINING_COOLER_MINUTE_IS_LESS_THAN_THE_COOLER_LIFE_WARNING_MINUTES_WARN") {
                        let warningMessage = this.vari[0].THE_REMAINING_COOLER_MINUTE_IS_LESS_THAN_THE_COOLER_LIFE_WARNING_MINUTES_WARN;
                        warningMessage = warningMessage.replace("%1%", '(' + data.remainingCoolerMinutes + ')');
                        warningMessage = warningMessage.replace("%2%", '(' + data.coolerLifeWarningMinutes + ')');

                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            this.appendGridData(data.inventoryList);
                        });
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.appendGridData(data.inventoryList);
                            } else {
                                this.setFocusToMainField();
                            }
                        });
                    }
                } else {
                    this.appendGridData(data.inventoryList);
                }
            });
    }

    openMaterialExpirationWarningMessageForSAMLUser(expireWarning, inventoryList) {
        let storedOverrideInventoryNumber = JSON.parse(window.localStorage.getItem('inventoryOverrideTransactionInItemNumbers'));
        let override = false;
        let overrideComments = null;
        let inventoruItemNumberFromOverride;
        if (storedOverrideInventoryNumber && storedOverrideInventoryNumber.length > 0 && this.tempInventoryGridData &&
            this.tempInventoryGridData.length > 0) {
            for (let i = 0; i < storedOverrideInventoryNumber.length; i++) {
                if (storedOverrideInventoryNumber[i].inventoryItemNumber == this.tempInventoryGridData[0].inventoryItemNumber) {
                    override = true;
                    console.log("override:  " + override);
                    overrideComments = storedOverrideInventoryNumber[i].overrideComments;
                    inventoruItemNumberFromOverride = storedOverrideInventoryNumber[i].inventoryItemNumber;
                    this.resultsAttachSettings.attachmentGrp = storedOverrideInventoryNumber[i].attachmentGrp;
                    break;
                }
            }
        }

        if (override == true && window.localStorage.getItem('overriddenFor') == this.userData.loginId && this.tempInventoryGridData &&
            this.tempInventoryGridData.length > 0 && this.tempInventoryGridData[0].inventoryItemNumber == inventoruItemNumberFromOverride &&
            overrideComments) {
            saveAttachmentBars([ this.resultsAttachSettings ]).then(() => {
                let params = {
                    "modLinkFrom":           "TCM_INVENTORY",
                    "overrideAttachmentGrp": this.resultsAttachSettings.attachmentGrp,
                    "whoApproved":           window.localStorage.getItem("whoApproved") ? window.localStorage.getItem("whoApproved") : this.userData.supervisor,
                    "overriddenFor":         this.userData.loginId,
                    "businessUnit":          this.userData.businessUnit,
                    "comments":              overrideComments,
                    "inventoryItemNumber":   this.tempInventoryGridData[0].inventoryItemNumber
                };
                let flag = true;
                for (let i in this.materialExpirSupOverrides) {
                    let item = this.materialExpirSupOverrides[i];
                    if (item.inventoryItemNumber === params.inventoryItemNumber) {
                        this.materialExpirSupOverrides[i] = params;
                        flag = false;
                    }
                }
                if (flag) {
                    this.materialExpirSupOverrides.push(params);
                }
                this.appendGridData(this.tempInventoryGridData);
                this.tempInventoryGridData = [];
                this.drawRedBorder = false;
                this.materialExpirSupOverrideFlag = false;
            });
        } else {
            this.clearLocalStorage();
            this.$timeout(() => {
                openMaterialExpirationWarningMessages(this, expireWarning, inventoryList);
            }, 0);
        }
    }

    appendGridData(data) {
        if (this.currentRecord.transactionType == 'Inventory') {
            this.currentRecord.inventoryItemNumber = '';
            this.currentRecord.partNumber = "";
            this.pnList = [];
            data.forEach(row => {
                row.id = this.nextId++;
                let findIndex = this.transactionGridData.findIndex(transaction => transaction.inventoryItemNumber == row.inventoryItemNumber && transaction.partNumber == row.partNumber);
                if (findIndex == -1) {
                    row.transactionIn = true;
                    this.transactionGridData.push(row);
                }
            });
            this.setFocus('tcm-itemnumber');
        } else if (this.currentRecord.transactionType == 'WorkOrder') {
            this.currentRecord.workOrder = '';
            let clonedTransactionGridData = angular.copy(this.transactionGridData);
            data.forEach(row => {
                row.id = this.nextId++;
                let findIndex = clonedTransactionGridData.findIndex(transaction =>
                    transaction.inventoryItemNumber == row.inventoryItemNumber &&
                    transaction.workOrder == row.workOrder);
                if (findIndex == -1) {
                    row.transactionIn = true;
                    this.transactionGridData.push(row);
                }
            });
            this.setFocus('tcm-workorder');
        }
        this.activate();
    }

    deleteRecord() {
        this.transactionGridData = this.transactionGridData.filter(row => row != this.currentSelectedRecord);
        this.currentSelectedRecord = {};
    }

    inventoryStatusChanged() {

    }

    inventoryOutStatusDisabled () {
        let disabledInventoryOutStatus = (lodash.get(this.currentRecord, "transactionType", "") != "Inventory")
                    || !this.allowOutStatus();
        if (disabledInventoryOutStatus) {
            this.currentRecord.inventoryOutStatus = "";
        }
        return disabledInventoryOutStatus;
    }

    transectionInchecked () {
        return this.currentSelectedRecord && this.currentSelectedRecord.transactionIn;
    }

    allowOutStatus() {
        return this.transactionGridData && this.transactionGridData.length && this.transactionGridData.some((transData)=>{
            return (transData.transactionIn == false);
        });
    }

    allowInStatus() {
        return this.transactionGridData && this.transactionGridData.length && this.transactionGridData.some((transData)=>{
            return (transData.transactionIn == true);
        });
    }

    valueChanged(event, fieldName) {
        if (fieldName == 'transactionType') {
            if (this.currentRecord.transactionType == 'Inventory') {
                this.currentRecord.workOrder = '';
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.columnOption('workOrder', 'visible', false);
                dataGrid.columnOption('parentWorkOrder', 'visible', false);
                dataGrid.columnOption('allocationStatus', 'visible', false);
                this.setFocus('tcm-itemnumber');
            } else {
                this.currentRecord.inventoryItemNumber = '';
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.columnOption('workOrder', 'visible', true);
                dataGrid.columnOption('parentWorkOrder', 'visible', true);
                dataGrid.columnOption('allocationStatus', 'visible', true);
                this.setFocus('tcm-workorder');
            }
        }
    }

    openWorkOrderFindForm() {
        this.findFormLoaded.tipWorkOrderFindForm = true;
        this.$timeout(() => {
            openWorkOrderFindForm(this);
        }, 0);
    }

    selectWorkOrderFind(data) {
        this.currentRecord.workOrder = data.workOrder;
        angular.element('#WorkOrderFind').modal('hide');
    }

    clearWorkOrder() {
        this.currentRecord.workOrder = '';
    }

    /**allocationStatusChanged() {

    }*/

    ///
    prevRecord() {
        if (this.visibleItems && this.visibleItems.length > 1 && this.currentRecordIndex > 0) {
            this.currentRecordIndex--;
            this.setRecord(this.visibleItems[this.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.visibleItems && this.visibleItems.length > 1 && this.currentRecordIndex < this.visibleItems.length - 1) {
            this.currentRecordIndex++;
            this.setRecord(this.visibleItems[this.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.visibleItems && this.visibleItems.length > 1) {
            this.currentRecordIndex = 0;
            this.setRecord(this.visibleItems[this.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.visibleItems && this.visibleItems.length > 1) {
            this.currentRecordIndex = this.visibleItems.length - 1;
            this.setRecord(this.visibleItems[this.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.currentSelectedRecord = record;
        this.currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        this.updateGridRow();
    }

    canDelete() {
        return !this.objectIsEmpty(this.currentSelectedRecord);
    }

    allowNext() {
        return !this.recordEdited && this.visibleItems.length && this.currentRecordIndex != -1 && this.currentRecordIndex != this.visibleItems.length - 1;
    }

    allowPrev() {
        return !this.recordEdited && this.visibleItems.length && this.currentRecordIndex != -1 && this.currentRecordIndex;
    }

    splitItem() {
        this.splitQuantity = 0;
        angular.element('#splitModal').modal('show');
    }

    splitItemOk() {
        if (this.splitQuantity > 0) {
            let params = {
                "inventory":    this.currentSelectedRecord,
                "splitNumber":  this.splitQuantity,
                "businessUnit": this.userData.businessUnit
            };
            this.tcmTransactionInService.splitInventoryItemTransactionIn(params).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.deleteRecord();
                    this.appendGridData(data.inventoryList);
                    angular.element('#splitModal').modal('hide');
                }
            });
        }
    }

    canSplit() {
        return this.screenReadOnly == false && this.currentRecord.transactionType == 'Inventory' && !this.objectIsEmpty(this.currentSelectedRecord) && this.transactionGridData.length;
    }

    printSheet(transactionPkList, transactionSnListOut, transactionType) {
        let transactionIdList = transactionPkList ? transactionPkList.map(id => id.toString()) : null;
        let transactionOutSnList = transactionSnListOut ? transactionSnListOut.map(sn => sn.toString()) : null;
        let params = {
            "businessUnit":         this.userData.businessUnit,
            "transactionIdList":    transactionIdList,
            "transactionOutSnList": transactionOutSnList,
            "rStatus":              null,
            "transactionType":      transactionType
        };
        return downloadFileFromServer('PUT', 'label/printMaterialLabel', params);
    }

    openAssetNumberFindForm() {
        this.findFormLoaded.tipAssetNumberFindForm = true;
        this.$timeout(() => {
            angular.element('#assetNumberQuery').modal('show');

            let gtData = {
                "gtype":     this.tcmSetup.gtype,
                "stockRoom": this.tcmSetup.stockRoom,
                "readOnly":  false
            };
            openAssetNumberFindForm(this, false, gtData, null);
        }, 0);
    }

    assetNumberFindFormGridClickOK(rows) {
        if (rows.length > 0) {
            this.currentRecord.toolNum = rows[0].toolNum;
            this.currentRecord.storageType = rows[0].storageType;
            this.currentRecord.stockRoomLocation = null;
            this.filterStockRoomLocationDropDownList(rows[0]);
        }
        angular.element( '#assetNumberQuery' ).modal( 'hide' );
    }

    readFromBarcode(barCodeString) {
        let inventoryItemNumberInput = document.getElementById('tcm-itemnumber');
        if (inventoryItemNumberInput === document.activeElement && barCodeString.startsWith("PN:")) {
            var codeEntries = barCodeString.split(';');
            inventoryItemNumberInput.value = null;
            var isCarriageReturn = barCodeString.slice(-1) === '\n';
            var i = 0;
            for (i = 0; i < codeEntries.length; i++) {
                if (codeEntries[i].startsWith('INV:') || codeEntries[i].startsWith(' INV:')) {
                    codeEntries[i] = codeEntries[i].trim();
                    inventoryItemNumberInput.value = codeEntries[i].substring(4);
                    if (isCarriageReturn) {
                        this.setFocus('tcm-itemnumber');
                    }
                }
            }
        }
    }

    cancelClickedFromWarnModal() {
        this.tempInventoryGridData = [];
        this.materialExpirSupOverrideFlag = false;
        this.setFocus('tcm-itemnumber');
    }

    openMaterialExpirSupervisorOverrideModal() {
        this.errorMessageShow = false;
        this.supervisorLoginId = this.userData.supervisor;
        this.supervisorPassword = "";
        this.overrideComments = "";
        this.supervisorAuthenticateSuccess = false;
        this.resultsAttachSettings.attachmentGrp = 0;
        this.drawRedBorder = false;
        this.materialExpirSupOverrideFlag = true;
        if (this.userData.samlUser != true) {
            angular.element("#supervisorOverride").modal("show");
            $("#loginIdInput").trigger("focus");
            if (!this.isNullOrEmptyString(this.supervisorLoginId)) {
                $("#loginIdInput").select();
            }
        } else if (this.userData.samlUser === true) {
            // SAML USER
            window.localStorage.setItem('modLinkFrom', 'TCM_TRANSACTION');
            window.localStorage.setItem('supervisorLoginId', this.userData.supervisor);
            window.localStorage.setItem('overriddenFor', this.userData.loginId);
            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
            window.localStorage.setItem('validateSuperviseOverride', false);
            window.localStorage.setItem('moduleName', 'TCM_TRANSACTION_IN_SUPERVISOR_OVERRIDE');
            if (this.tempInventoryGridData.length > 0) {
                window.localStorage.setItem('inventoryItemNumberTransactionIn', this.tempInventoryGridData[0].inventoryItemNumber);
            }
            window.open("../saml/login", '_blank');
            $('#newuserDetectMessage').modal('show');
        }
    }

    validateSupervisor() {
        if (this.supervisorLoginId && this.supervisorPassword) {
            let params = {
                "loginId":  this.supervisorLoginId,
                "password": this.supervisorPassword
            };
            this.dataService.supervisorAuthenticate(params).then(data => {
                if (data.data.message == "INVALID_LOGIN_PASS") {
                    this.authenticateWarningMessage = this.vari[0].INVALID_LOGINID_PASSWORD;
                    this.errorMessageShow = true;
                } else if (data.data.message == "CONTACT_SYSTEM_ADMIN") {
                    this.authenticateWarningMessage = this.vari[0].CONTACT_SYSTEM_ADMIN;
                    this.errorMessageShow = true;
                } else if (data.data.message == "USER_NOT_AUTH_TO_SKILL_LEVEL_OVERRIDE") {
                    this.authenticateWarningMessage = this.vari[0].INVALID_LOGIN_FOR_OVERRIDE;
                    this.errorMessageShow = true;
                } else if (data.data.message) {
                    this.authenticateWarningMessage = data.data.message;
                    this.errorMessageShow = true;
                } else {
                    this.errorMessageShow = false;
                    this.supervisorAuthenticateSuccess = true;
                    this.resultsAttachSettings.isViewOnly = false;
                }
            });
        } else {
            this.authenticateWarningMessage = this.vari[0].INVALID_LOGIN_PASS;
            this.errorMessageShow = true;
            $("#loginIdInput").trigger("focus");
        }
    }

    performOverride() {
        saveAttachmentBars([ this.resultsAttachSettings ]).then(() => {
            if (this.overrideComments && this.materialExpirSupOverrideFlag == true) {
                let params = {
                    "modLinkFrom":           "TCM_INVENTORY",
                    "overrideAttachmentGrp": this.resultsAttachSettings.attachmentGrp,
                    "whoApproved":           this.supervisorLoginId,
                    "overriddenFor":         this.userData.loginId,
                    "businessUnit":          this.userData.businessUnit,
                    "comments":              this.overrideComments,
                    "inventoryItemNumber":   this.tempInventoryGridData[0].inventoryItemNumber
                };
                let flag = true;
                for (let item of this.materialExpirSupOverrides) {
                    if (item.inventoryItemNumber === params.inventoryItemNumber) {
                        item = params;
                        flag = false;
                    }
                }
                if (flag) {
                    this.materialExpirSupOverrides.push(params);
                }
                this.appendGridData(this.tempInventoryGridData);
                this.tempInventoryGridData = [];
                this.drawRedBorder = false;
                this.materialExpirSupOverrideFlag = false;
                angular.element("#supervisorOverride").modal("hide");
            } else {
                this.drawRedBorder = true;
                let warningMessage = this.vari[0].SUPPERVISOR_COMMENT_WARNING;
                this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    cancelOverride () {
        cancelAttachmentBars([ this.resultsAttachSettings ]);
    }

    loadPn() {
        if (this.currentRecord.inventoryItemNumber) {
            this.getPnListByInventoryNumber(this.currentRecord.inventoryItemNumber);
        }
    }

    getPnListByInventoryNumber(inventoryNumber) {
        let params = {
            "inventory":    inventoryNumber,
            "businessUnit": this.userData.businessUnit
        };
        return this.tcmTransactionInService.getPnListByInventoryNumber(params).then(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.pnList = data.pnList || [];
                if (this.pnList.length == 1) {
                    this.currentRecord.partNumber = this.pnList[0];
                } else if (this.pnList.length == 0) {
                    this.currentRecord.partNumber = "";
                }
                this.pnList.sort();
            }
        });
    }

    findStorageLocationOnBlur() {
        this.currentRecord.stockRoomLocation = null;
        if (this.currentRecord && this.currentRecord.toolNum) {
            let params = {
                "toolNum":      this.currentRecord.toolNum,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findAssetNumberList(params).then(data => {
                if (data.data.message) {
                    this.showWarningMessage(data.data.message);
                    return;
                }
                let valid = (data.data.gtMasterList && data.data.gtMasterList.length > 0);
                this.filterStockRoomLocationDropDownList(valid ? data.data.gtMasterList[0] : null);
            });
        } else {
            this.gtLocationList = [];
        }
    }

    loadGtLocationList() {
        if (!this.domain.gtLocationList || this.domain.gtLocationList.length == 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "status":       "A",
            };
            this.dataService.listStockRoomLocation(params)
                .then(data => {
                    data = data.data;
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.domain.gtLocationList = data.gtLocationList;
                        this.domain.gtLocationList.unshift({});
                        this.gtLocationList = angular.copy(data.gtLocationList);
                    }
                });
        }
    }

    filterStockRoomLocationDropDownList(gtMaster) {
        if (gtMaster && gtMaster.useAssetStockLocRel === "T") {
            let params = {
                "businessUnit": gtMaster.businessUnit,
                "toolNum":      gtMaster.toolNum
            };
            this.dataService.getAssetToStockRoomLocationRelList(params)
                .then(data => {
                    data = data.data;
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        let stockRoomLocationRelationList = data.assetToStockRoomLocationList.map(row =>
                            row.location + "#" + row.gtype + "#" + row.stockRoom);
                        this.gtLocationList = this.domain.gtLocationList.filter(row =>
                            stockRoomLocationRelationList.includes(row.location + "#" + row.gtype + "#" + row.stockRoom));
                        if (this.gtLocationList.length === 1) {
                            this.currentRecord.stockRoomLocation = this.gtLocationList[0].location;
                        }
                        this.gtLocationList.unshift({});
                    }
                });
        } else {
            this.gtLocationList = this.domain.gtLocationList.filter(row => row.gtype == gtMaster.gtype && row.stockRoom == gtMaster.stockRoom);
            this.gtLocationList.unshift({});
        }
    }

    clearLocalStorage () {
        window.localStorage.removeItem('inventoryItemNumberTransactionIn');
        window.localStorage.removeItem('overriddenFor');
        window.localStorage.removeItem('whoApproved');
    }

    prepareTransactionOutDTO() {
        let selectedInventoryOutStatus =  this.inventoryOutStatusListData.filter((data)=> data.title == this.currentRecord.inventoryOutStatus)[0];
        let transactionOutRecords = this.transactionGridData.filter(row => !row.transactionIn);
        if (transactionOutRecords && transactionOutRecords.length > 0) {
            return {
                "containerTransacCB": selectedInventoryOutStatus != null ? selectedInventoryOutStatus.dfltOpnCntnrTransVal : null,
                "inventoryList":      this.transactionGridData.filter(row => !row.transactionIn),
                "inventoryStatus":    this.currentRecord.inventoryOutStatus,
                "locationCode":       this.currentRecord.locationCode,
                "businessUnit":       this.userData.businessUnit,
                "loginId":            this.userData.loginId
            };
        } else {
            return null;
        }
    }
}

export default TcmTransactionInController;
