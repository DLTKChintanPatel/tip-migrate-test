// LINT_TAG E55E4133B4E19678ABE498B61BF5FDB32758C303A914B5D600D7FB7FE1B91101
'use strict';
import $log from 'hlog';
import ComponentController from './../../../components/components.controller';
import GridController from './../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick, getAllSortOptions } from './../../grid/grid.controller';
import { openWorkOrderFindForm } from "../../common/workOrderFindForm/workOrderFindForm.controller";
import { openInventoryItemNumberFindForm } from '../../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm.controller';
import { openMaterialExpirationWarningMessages } from './../../common/materialExpirationWarningMessages/materialExpirationWarningMessages.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class TcmTransactionOutController extends ComponentController {
    constructor(tcmTransactionOutService, tcmTransactionOutDomain, $timeout, messageDialogBoxService,
        dataService, $state, $q, $scope) {
        super('tcmTransactionOut', dataService, $state, $q, $scope);
        this.domain = tcmTransactionOutDomain;
        this.scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tcmTransactionOutService = tcmTransactionOutService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.$timeout = $timeout;
        this.hideWorkOrderRefresh = true;
        this.islocateMaterialDisabled = true;
        this.showInventoryItemNumber = false;
        this.visibleItems = [];
        this.tcmSetup = {};
        this.findFormLoaded = {};
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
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
        this.screenReadOnly = this.getUserAccessTypeValue('TCMfrmTransactionOut998') == 'V';
        this.transactionGridData = [];
        this.gridListContainer = this.enums.TCM_TRANSACTION_OUT_GRID_CONTAINER;
        this.gridListGenericName = this.enums.TCM_TRANSACTION_OUT_GRID_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfig();
        this.getInventoryStatusByStatusType();
        this.resetScreen();
        this.initAttachmentBars();
        this.getTcmSetup();
        this.tempInventoryGridData = [];
        this.materialExpirSupOverrides = [];

        this.tcmFilteredWorkOrderBomGridContainer = this.enums.TCM_FILTERED_WORK_ORDER_BOM_GRID_CONTAINER;
        this.tcmFilteredWorkOrderBomGridConfig = this.getTcmFilteredWorkOrderBomGridConfig(self);
        this.currentSelectedTcmBomRecord = {};
        this.tcmFilteredWorkOrderBomList = [];

        this.availableMaterialGridContainer = this.enums.AVAILABLE_MATERIAL_GRID_CONTAINER;
        this.availableMaterialGridConfig = this.getAvailableMaterialGridConfig(self);
        this.currentSelectedAvailableMaterialRecord = {};
        this.availableMaterialList = [];
        this.availableMaterialAvailableQty = 0;
        this.getLocationCodesList();
        this.getLocationCodesDropDownList();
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

    getTcmSetup() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getTcmImSetup(params).then(data => {
            this.tcmSetup = data.data.imSetup || {};
        });
    }

    showLocateMaterialModal() {
        let workOrderPromise = Promise.resolve();
        if (this.objectIsEmpty(this.currentRecord) /* || this.isNullOrEmpty(this.currentRecord.inventoryItemNumber */ ) {
            workOrderPromise = Promise.resolve({ "message": 'INVALID_WO' });
        } else {
            workOrderPromise = this.tcmTransactionOutService.getWorkOrder({
                "workOrder":    this.currentRecord.workOrder,
                "businessUnit": this.userData.businessUnit
            });
        }

        return workOrderPromise.then(data => {
            if (data.message) {
                return this.showWarningMessage('INVALID_WO');
            } else {
                let params = {
                //"inventoryItemNumber": null,
                //"lotCode": this.currentRecord.lotCode,
                //"container": this.currentRecord.container,
                //"toolNum": this.currentRecord.toolNum,
                //"inventoryStatus": this.currentRecord.inventoryStatus,
                //"poNumber": this.currentRecord.poNumber,
                //"dateOfInventory": this.currentRecord.dateOfInventory,
                //"workOrder": this.currentRecord.workOrder,
                //"receiverNumber": this.currentRecord.receiverNumber,
                    "businessUnit": this.userData.businessUnit
                };
                return this.dataService.findInventoryItemNumberList(params).then(data => {
                    console.log(data);
                    if (data.data.message) {
                        this.showWarningMessage(data.data.message);
                    } else {
                        if (data.data.inventoryList && data.data.inventoryList.length > 0) {
                            this.getTcmFilteredWorkOrderBomList();
                            angular.element("#tcmFilteredWorkOrderBomModal").modal("show");
                        } else {
                            this.islocateMaterialDisabled = true;
                            this.currentRecord.workOrder = null;
                            this.showWarningMessage('NO_DATA_PROVIDED_FOR_REQUEST');
                        }
                    }
                });
            }
        });
    }

    hideLocateMaterialModal() {
        //this.islocateMaterialDisabled = true;
        this.currentRecord.workOrder = null;
        this.islocateMaterialDisabled = true;
        this.showInventoryItemNumber = false;
        angular.element("#tcmFilteredWorkOrderBomModal").modal("hide");
    }

    showAvailableMaterialModal() {
        this.availableMaterialList = [];
        this.getAvailableMaterialList();
        angular.element("#availableMaterialModal").modal("show");
    }

    hideAvailableMaterialModal() {
        angular.element("#availableMaterialModal").modal("hide");
    }

    getTcmFilteredWorkOrderBomList() {
        let params = {
            "workOrder":    this.currentRecord.workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getTcmFilteredWorkOrderBomList(params).then(data => {
            console.log(data);
            if (data.data.message) {
                this.showWarningMessage(data.data.message);
            } else {
                if (data.data.tcmFilteredWorkOrderBomList) {
                    if (data.data.tcmFilteredWorkOrderBomList.length > 0) {
                        this.currentSelectedTcmBomRecord = {};
                    } else {
                        this.currentSelectedTcmBomRecord = data.data.tcmFilteredWorkOrderBomList[0];
                    }
                    this.tcmFilteredWorkOrderBomList = angular.copy(data.data.tcmFilteredWorkOrderBomList);
                } else {
                    this.tcmFilteredWorkOrderBomList = [];
                }
            }
        });
    }

    getAvailableMaterialList() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "projectId":     this.currentSelectedTcmBomRecord.projectId === 0 ? null : this.currentSelectedTcmBomRecord.projectId,
            'taskId':        this.currentSelectedTcmBomRecord.taskId === 0 ? null : this.currentSelectedTcmBomRecord.taskId,
            'wareHouse':     this.currentSelectedTcmBomRecord.wareHouse,
            'planningGroup': this.currentSelectedTcmBomRecord.planningGroup
        };
        this.dataService.getAvailableMaterialList(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                if (data.data.availableMaterialList) {
                    if (data.data.availableMaterialList.length > 0) {
                        this.currentSelectedAvailableMaterialRecord = data.data.availableMaterialList[0];
                    } else {
                        this.currentSelectedAvailableMaterialRecord = {};
                    }
                    this.availableMaterialAvailableQty = data.data.availableMaterialList.reduce((total, elem) => total + Number(elem.transactionQty), 0);
                    this.availableMaterialList = angular.copy(data.data.availableMaterialList);
                } else {
                    this.availableMaterialAvailableQty = 0;
                    this.availableMaterialList = [];
                }
            }
        });
    }

    getTcmFilteredWorkOrderBomGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.tcmTransactionOutService.getTcmFilteredWorkOrderBomGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 400;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let grid = getGridInstance(this.tcmFilteredWorkOrderBomGridContainer);
            self.tcmFilteredWorkOrderBomList = grid.getDataSource().items();
            if (!self.tcmFilteredWorkOrderBomList) {
                self.tcmFilteredWorkOrderBomList = [];
            }
            if (this.objectIsEmpty(this.currentSelectedTcmBomRecord)) {
                grid.selectRowsByIndexes(0);
                this.currentSelectedTcmBomRecord = self.tcmFilteredWorkOrderBomList[0];
                if (!this.currentSelectedTcmBomRecord) {
                    this.currentSelectedTcmBomRecord = {};
                }
            } else {
                grid.selectRows([ this.currentSelectedTcmBomRecord ]);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            let currentSelectedTcmBomIndex = self.tcmFilteredWorkOrderBomList.indexOf(e.selectedRowsData[0]);
            self.currentSelectedTcmBomRecord = self.tcmFilteredWorkOrderBomList[currentSelectedTcmBomIndex];
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.showAvailableMaterialModal();
                } else {
                    let currentSelectedTcmBomIndex = self.tcmFilteredWorkOrderBomList.indexOf(e.data);
                    self.currentSelectedTcmBomRecord = self.tcmFilteredWorkOrderBomList[currentSelectedTcmBomIndex];
                }
            }
        };

        return gridConfig;
    }

    getAvailableMaterialGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.tcmTransactionOutService.getAvailableMaterialGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 400;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let grid = getGridInstance(this.availableMaterialGridContainer);
            if (this.objectIsEmpty(this.currentSelectedAvailableMaterialRecord)) {
                grid.selectRowsByIndexes(0);
                this.currentSelectedAvailableMaterialRecord = self.availableMaterialList[0];
                if (!this.currentSelectedAvailableMaterialRecord) {
                    this.currentSelectedAvailableMaterialRecord = {};
                }
            } else {
                grid.selectRows([ this.currentSelectedAvailableMaterialRecord ]);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            let currentSelectedAvailableMaterialIndex = self.availableMaterialList.indexOf(e.selectedRowsData[0]);
            self.currentSelectedAvailableMaterialRecord = self.availableMaterialList[currentSelectedAvailableMaterialIndex];
        };

        return gridConfig;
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

    getInventoryStatusByStatusType() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "statusType":   this.enums.INVENTORY_STATUS_TYPES.OUT
        };
        this.tcmTransactionOutService.getInventoryStatusByStatusType(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.inventoryStatusListData = data.inventoryStatusList ? data.inventoryStatusList.sort() : [];
                this.inventoryStatusList = data.inventoryStatusList ? data.inventoryStatusList.map(row => {
                    if (row.defaultForNew === 'T') {
                        this.currentRecord.inventoryStatus = row.title;
                    }
                    return row.title;
                }).sort() : [];
            }
        });
    }

    isValidationRequired () {
        return this.tcmSetup && this.tcmSetup.locateCodeValidate === 'V';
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
                                    $('#locationCode').focus();
                                    resolve(false);
                                }, 100);
                            }
                        });
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage('INVALID_LOCATION_CODE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.$timeout(() => {
                                $('#locationCode').focus();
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

    //@Grid Methods
    setFocus(id) {
        this.$timeout(()=>{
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
            "locationCode":        '',
            "workOrder":           '',
            "partNumber":          ''
        };
        this.setFocusToMainField();
        this.currentSelectedRecord = {};
        this.pnList = [];
    }

    updateFocusedRow(row) {
        if (this.visibleItems.length > 0) {
            this.currentSelectedListRecord = row;
            this.currentListRecordIndex = this.visibleItems.indexOf(row);
            let dataGrid = getGridInstance(this.gridListContainer);
            dataGrid.selectRows(row, false);
            let index = this.currentListRecordIndex;
            //Calculate Button State
            this.disabled = {
                "First":  index == 0,
                "Prev":   index == 0,
                "Next":   index == (this.visibleItems.length - 1),
                "Last":   index == (this.visibleItems.length - 1),
                "Delete": false,
            };
        } else {
            this.disabled = {
                "First":  true,
                "Prev":   true,
                "Next":   true,
                "Last":   true,
                "Delete": true,
            };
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
        gridConfig.height = 550;

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedRecord = e.data;
            }
        };

        //Focus row in the grid, when visiting the tab
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);

            let grid = getGridInstance(this.gridListContainer);
            let visibleItems = grid.getDataSource().items();
            self.visibleItems = visibleItems;
            if (!self.visibleItems) {
                self.visibleItems = [];
            }
            if (this.objectIsEmpty(this.currentSelectedRecord)) {
                grid.selectRowsByIndexes(0);
                this.currentSelectedRecord = this.visibleItems[0];
                if (!this.currentSelectedRecord) {
                    this.currentSelectedRecord = {};
                }
            } else {
                grid.selectRows([ this.currentSelectedRecord ]);
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    getGridColumns() {
        let lang = this.vari[0];
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'parentWorkOrder',
                "caption":   lang.WORK_ORDER,
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.CHILD_WORK_ORDER,
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'allocationStatus',
                "caption":   lang.ALLOCATION_STATUS,
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang.INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryStatus',
                "caption":   lang.INVENTORY_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'container',
                "caption":   lang.CONTAINER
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
                "dataField":    'lifeLimitExpDate',
                "caption":      lang.LIFE_LIMIT_EXPIRATION_DATE,
                "allowEditing": false,
                "dataType":     'date'
            },
            {
                "alignment": 'center',
                "dataField": 'remainingRoomMinutes',
                "caption":   lang.REMAINING_ROOM_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'preReleaseNumber',
                "caption":   lang.PRE_RELEASE_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'shelfLifeWipExpirationDate',
                "dataType":     'date',
                "allowEditing": false,
                "caption":      lang.SHELF_LIFE_WIP_EXPIRATION_DATE
            },
        ];
        return columns;
    }

    //@API Calls

    submitTransactions() {
        this.validateLocationCode().then(cont => {
            if (cont) {
                if (this.currentRecord.inventoryStatus) {
                    let params = {
                        "containerTransacCB":        this.openContainerTransaction ? 'T' : 'F',
                        "inventoryList":             this.transactionGridData,
                        "inventoryStatus":           this.currentRecord.inventoryStatus,
                        "allocationStatus":          this.currentRecord.allocationStatus,
                        "locationCode":              this.currentRecord.locationCode,
                        "businessUnit":              this.userData.businessUnit,
                        "materialExpirSupOverrides": this.materialExpirSupOverrides,
                        "loginId":                   this.userData.loginId,
                        "transactionType":           this.currentRecord.transactionType,
                    };
                    this.tcmTransactionOutService.saveTcmTransactionOutRecord(params).then(data => {
                        if (data.message) {
                            this.showWarningMessage(data.message);
                        } else {
                            if (data.transactionSnList && this.tcmSetup.autoGenLabel == 'T') {
                                this.printSheetList(data.transactionSnList);
                            }
                            this.resetScreen();
                            if (this.userData.samlUser === true) {
                                console.log("Reset localstorage");
                                window.localStorage.removeItem('inventoryOverrideTransactionOutItemNumbers');
                                window.localStorage.removeItem('whoApproved');
                            }
                        }
                    });
                }
            }
        });
    }

    cancelTransactions() {
        this.resetScreen();
        if (this.userData.samlUser === true) {
            console.log("Reset localstorage");
            window.localStorage.removeItem('inventoryOverrideTransactionOutItemNumbers');
            window.localStorage.removeItem('whoApproved');
        }
    }

    keydown(event, fieldName) {
        if (fieldName == 'workOrder') {
            if (this.currentRecord.workOrder == null || this.currentRecord.workOrder.length == 0) {
                this.islocateMaterialDisabled = true;
                this.showInventoryItemNumber = false;
            } else {
                this.islocateMaterialDisabled = false;
                this.showInventoryItemNumber = true;
            }
        }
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
        return this.transactionGridData && this.screenReadOnly == false  && this.transactionGridData.length &&
            this.currentRecord.inventoryStatus;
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
        return this.tcmTransactionOutService.getInventoryRecordForTransactionOut(params)
            .then(data => {
                if (data.message && !data.takeConfirmation) {
                    this.showWarningMessage(this.getVariMessage(data.message), data.errorValue).then(res => {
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
                    } else if (data.message === "THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_EXPIRATION_DATE_HAS_EXPIRED_OR_IS_NEAR_EXPIRATION") {
                        this.tempInventoryGridData = data.inventoryList;
                        let expireWarning = this.vari[0].THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_EXPIRATION_DATE_HAS_EXPIRED_OR_IS_NEAR_EXPIRATION;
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
                    } else if (data.message === "THE_REMAINING_ROOM_MINUTES_IS_LESS_THAN_THE_ROOM_LIFE_WARNING_MINUTES_WARN") {
                        let warningMessage = this.vari[0].THE_REMAINING_ROOM_MINUTES_IS_LESS_THAN_THE_ROOM_LIFE_WARNING_MINUTES_WARN;
                        warningMessage = warningMessage.replace("%1%", '(' + data.remainingRoomMinutes + ')');
                        warningMessage = warningMessage.replace("%2%", '(' + data.roomLifeWarningMinutes + ')');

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
        let storedOverrideInventoryNumber = JSON.parse(window.localStorage.getItem('inventoryOverrideTransactionOutItemNumbers'));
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
                    transaction.inventoryItemNumber == row.inventoryItemNumber
                    && transaction.workOrder == row.workOrder);
                if (findIndex == -1) {
                    this.transactionGridData.push(row);
                }
            });
            this.setFocus('tcm-workorder');
        }
    }

    deleteRecord() {
        this.transactionGridData = this.transactionGridData.filter(row => row != this.currentSelectedRecord);
        this.currentSelectedRecord = {};
    }

    inventoryStatusChanged() {
        this.selectedInventoryStatus =  this.inventoryStatusListData.filter((data)=> data.title == this.currentRecord.inventoryStatus)[0];
        this.openContainerTransaction =  this.selectedInventoryStatus.dfltOpnCntnrTransVal == "T" ? true : false;
    }

    valueChanged(event, fieldName) {
        if (fieldName == 'transactionType') {
            if (this.currentRecord.transactionType == 'Inventory') {
                this.currentRecord.workOrder = '';
                this.hideWorkOrderRefresh = true;
                this.islocateMaterialDisabled = true;
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.columnOption('workOrder', 'visible', false);
                dataGrid.columnOption('parentWorkOrder', 'visible', false);
                dataGrid.columnOption('allocationStatus', 'visible', false);
                this.setFocus('tcm-itemnumber');
            } else {
                this.currentRecord.inventoryItemNumber = '';
                this.hideWorkOrderRefresh = false;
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

    ///
    prevRecord() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        if (this.visibleItems && this.visibleItems.length > 1 && currentRecordIndex > 0) {
            currentRecordIndex--;
            this.setRecord(this.visibleItems[currentRecordIndex]);
        }
    }

    nextRecord() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        if (this.visibleItems && this.visibleItems.length > 1 && currentRecordIndex < this.visibleItems.length - 1) {
            currentRecordIndex++;
            this.setRecord(this.visibleItems[currentRecordIndex]);
        }
    }

    firstRecord() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        if (this.visibleItems && this.visibleItems.length > 1) {
            currentRecordIndex = 0;
            this.setRecord(this.visibleItems[currentRecordIndex]);
        }
    }

    lastRecord() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        if (this.visibleItems && this.visibleItems.length > 1) {
            currentRecordIndex = this.visibleItems.length - 1;
            this.setRecord(this.visibleItems[currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.currentSelectedRecord = record;
    }

    canDelete() {
        return !this.objectIsEmpty(this.currentSelectedRecord);
    }

    allowNext() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        return !this.recordEdited && this.visibleItems.length && currentRecordIndex != -1 && currentRecordIndex != this.visibleItems.length - 1;
    }

    allowPrev() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        return !this.recordEdited && this.visibleItems.length && currentRecordIndex != -1 && currentRecordIndex;
    }

    printSheetList(transactionSnList) {
        let params = {
            "transactionSnList": transactionSnList,
            "businessUnit":      this.userData.businessUnit
        };
        return downloadFileFromServer('PUT', 'label/printBondingMaterialLabel', params);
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
            console.log("Open SSO Login");
            window.localStorage.setItem('modLinkFrom', 'TCM_TRANSACTION');
            window.localStorage.setItem('supervisorLoginId', this.userData.supervisor);
            window.localStorage.setItem('overriddenFor', this.userData.loginId);
            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
            window.localStorage.setItem('validateSuperviseOverride', false);
            window.localStorage.setItem('moduleName', 'TCM_TRANSACTION_OUT_SUPERVISOR_OVERRIDE');
            if (this.tempInventoryGridData.length > 0) {
                window.localStorage.setItem('inventoryItemNumberTransactionOut', this.tempInventoryGridData[0].inventoryItemNumber);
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

    clearLocalStorage () {
        window.localStorage.removeItem('inventoryItemNumberTransactionOut');
        window.localStorage.removeItem('overriddenFor');
        window.localStorage.removeItem('whoApproved');
    }

    getPnListByInventoryNumber(inventoryNumber) {
        let params = {
            "inventory":    inventoryNumber,
            "businessUnit": this.userData.businessUnit
        };
        return this.tcmTransactionOutService.getPnListByInventoryNumber(params).then(data =>{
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
}

export default TcmTransactionOutController;
