// LINT_TAG 9D9E925B5AE04E675C3837E3B7B3C8A7848C17D72829551D241CA88E90B93A97
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey, gridDoubleClick, getToolBarConfig,
    initGridStateStoring, getAllSortOptions } from '../grid/grid.controller';
import { openLoginIdFindForm } from '../common/loginIdFindForm/loginIdFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../attachmentBar/attachmentBar';
import LocalizationService from '../../common/localizationService/localizationService';

class SupplierCategoryController extends ComponentController {
    constructor(dataService, supplierCategoryService, suppliercategorydomain, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService) {
        super('supplierCategory', dataService, $state, $q, $scope, suppliercategorydomain);

        this.domain = suppliercategorydomain;
        this.$scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let currentState = lodash.get(this.$state, 'current.name');
        if (!currentState.includes("suppliercategoryuiconfig")) {
            $("#list").css("display", "block");
            $("#listTab").addClass("active").css("height", "40px");
            this.domain.localizationService = this.createLocalizationService(this.dataService, $timeout);
            this.domain.localizationService.initialize(true);
        }
        $log.info('Suppier category Constructor for[', name, ']');
        this.$compile = $compile;
        this.$timeout = $timeout;
        super.activate();
        let self = this;
        this.goingToState = null;
        this.uiConfigTabActive = false;
        this.domain.allAttachmentBarSettings = [];
        /*Based on menu item access set following flag*/
        if (!this.userData.menuAccessMap.SRfrmSrSetup468) {
            this.gridCanEdit = false;
            this.domain.isSrSetupReadOnly = true;
            this.domain.isHeaderDisabled = true;
            this.warningMessage = this.vari[0].NOT_AUTH_ACCESS_SR_SETUP_WARNING_MESSAGE;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.userData.menuAccessMap.SRfrmSrSetup468.accessType == "E") {
            this.gridCanEdit = true;
            this.domain.isSrSetupReadOnly = this.isSrSetupReadOnly();
            this.domain.isHeaderDisabled = false;
        } else if (this.userData.menuAccessMap.SRfrmSrSetup468.accessType == "V") {
            this.gridCanEdit = false;
            this.domain.isSrSetupReadOnly = true;
            this.domain.isHeaderDisabled = true;
        }
        this.supplierCategoryService = supplierCategoryService;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        this.partNumberValidations = [ "L", "V" ];
        this.capabilityValidations = [ "O", "L", "V" ];
        this.supplierTypeValidations = [ "O", "L", "V", "N" ];
        this.commodityCodeValidations = [ "O", "L", "V", "N" ];

        this.ncScaleGridContainer = 'ncScaleGridContainer';
        this.ncScaleGridGenericName = 'ncScaleGridGenericName';
        this.recDeliveryGridContainer = 'recDeliveryGridContainer';
        this.poDeliveryGridContainer = 'poDeliveryGridContainer';
        this.poDeliveryGridGenericName = 'poDeliveryGridGenericName';
        this.historyGridContainer = 'historyGridContainer';
        this.qicWeightsGridContainer = 'qicWeightsGridContainer';
        this.qicWeightsGridGenericName = 'qicWeightsGridGenericName';
        this.historyGridGenericName = 'supplierCategoryHistoryGridGenericName';

        this.categoryListGridContainer = this.enums.SUPPLIER_CATEGORY_LIST_GRID_CONTAINER;
        this.categoryListGridGenericName = this.enums.SUPPLIER_CATEGORY_LIST_GRID_GENERIC_NAME;

        this.ta = {};

        this.recDeliveryGridCanEdit = this.gridCanEdit;
        this.poScaleGridCanEdit = this.gridCanEdit;
        this.historyGridCanEdit = false;
        this.categoryListgridCanEdit = this.gridCanEdit;
        this.qicWeightsGridCanEdit = this.gridCanEdit;
        this.ncScaleGridCanEdit = this.gridCanEdit;

        this.errorWindowDirector = null;

        this.findFormLoaded = {};
        this.loginIdFindFromData = '';
        this.selectedTab = '';
        this.shouldPreventProcessError = false;

        //Check for duplicate fields in column when inserting or editing grid.
        this.checkForDupInNcScale = (options) => {
            var rowOptions = options.validator.element().parent().data('options');
            if (rowOptions.inserted && self.ncScaleData && self.ncScaleData.length > 0) {
                let dupCount = self.ncScaleData.filter((el) => {
                    return el.ncDisposition == options.value;
                });
                if (dupCount.length > 0) {
                    options.rule.message = this.vari[0].DUPLICATE_RECORD_IN_GRID;
                    return false;
                } else {
                    return true;
                }
            } else {
                return true;
            }
        };
        this.checkForDupInRecScale = (options) => {
            var rowOptions = options.validator.element().parent().data('options');
            if (rowOptions.inserted && self.recDeliveryScaleData && self.recDeliveryScaleData.length > 0) {
                let dupCount = self.recDeliveryScaleData.filter((el) => {
                    return el.daysEarlyLate == options.value;
                });
                if (dupCount.length > 0) {
                    options.rule.message = this.vari[0].DUPLICATE_RECORD_IN_GRID;
                    return false;
                } else {
                    return true;
                }
            } else {
                return true;
            }
        };
        this.checkForDupInQicWeights = (options) => {
            var rowOptions = options.validator.element().parent().data('options');
            if (rowOptions.inserted && self.qicWeightsData && self.qicWeightsData.length > 0) {
                let dupCount = self.qicWeightsData.filter((el) => {
                    return el.qicCode == options.value;
                });
                if (dupCount.length > 0) {
                    options.rule.message = this.vari[0].DUPLICATE_RECORD_IN_GRID;
                    return false;
                } else {
                    return true;
                }
            } else {
                return true;
            }
        };
        this.checkForDupInPoScale = (options) => {
            var rowOptions = options.validator.element().parent().data('options');
            if (rowOptions.inserted && self.poDeliveryScaleData && self.poDeliveryScaleData.length > 0) {
                let dupCount = self.poDeliveryScaleData.filter((el) => {
                    return el.daysEarlyLate == options.value;
                });
                if (dupCount.length > 0) {
                    options.rule.message = this.vari[0].DUPLICATE_RECORD_IN_GRID;
                    return false;
                } else {
                    return true;
                }
            } else {
                return true;
            }
        };

        this.srCategorySpecificData = {};
        this.isCategoryUpdating = false;
        this.isCategoryDeleting = false;
        this.setUpdatingFlagsToFalse();
        if (!this.$state.current.name.includes('suppliercategoryuiconfig')) {
            this.loadListGrid();
        }

        this.commentAttachSettings = {
            "isViewOnly":          this.domain.isSrSetupReadOnly,
            "moduleType":          "SR",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    true,
            "canShowProprietary":  true,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.historyAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SR",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setAttachmentBars();
        if (this.vari) {
            this.setLanguageAfterInit();
            //Need to pass this variable to access scope in customizeColumns property
            this.ncScaleGridConfig = this.ncGetGridConfig(this);
            this.categoryListGridConfig = this.listGetGridConfig(this);
            this.recDeliveryScaleGridConfig = this.getReceivingScaleFactorsGridConfig(this);
            this.poDeliveryGridConfig = this.getPoScaleFactorsGridConfig(this);
            this.historyGridConfig = this.getHistoryGridConfig();
            this.qicWeightsGridConfig = this.getQualitativeScaleFactorsGridConfig(this); //Need to pass this variable to access scope in customizeColumns property
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.setLanguageAfterInit();
                self.ncScaleGridConfig = self.ncGetGridConfig(self);
                self.categoryListGridConfig = self.listGetGridConfig(self);
                self.recDeliveryScaleGridConfig = self.getReceivingScaleFactorsGridConfig(self);
                self.poDeliveryGridConfig = self.getPoScaleFactorsGridConfig(self);
                self.historyGridConfig = self.getHistoryGridConfig();
                self.qicWeightsGridConfig = self.getQualitativeScaleFactorsGridConfig(self); //Need to pass this variable to access scope in customizeColumns property
            });
        }

        $scope.$on('tip:logout', (event) => {
            $log.info("SupplierCategoryController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    createLocalizationService(dataService, timeout) {
        this.domain.localizationService = new LocalizationService(dataService, timeout, {
            "labelEditEnabled":     this.isUiLabelEditEnabled(),
            "exceptionOccurred":    (message) => this.showWarningMessage(message),
            "selectingNewLanguage": () => {
                return this.isSelectingNewLanguageAllowed();
            },
            "onNewLangSelected": () => {
                this.$scope.$broadcast(this.enums.UI_CONFIG_LANGUAGE_CHANGED_BROADCAST);
            }
        });
        return this.domain.localizationService;
    }

    isSelectingNewLanguageAllowed() {
        if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

    isUiLabelEditEnabled() {
        return this.userData.isWebAdmin;
    }

    setLanguageAfterInit() {
        this.activeOrCalendarMonths = {
            "A": this.vari[0].ACTIVE,
            "C": this.vari[0].CALENDAR,
        };
        this.certValue = {
            "S": this.vari[0].SUPPLIER_MASTER,
            "P": this.vari[0].PART_NUMBER,
            "B": this.vari[0].BOTH
        };
        this.RateMethod = {
            "Window": this.vari[0].WINDOW,
            "Scale":  this.vari[0].SCALE
        };
        this.PoRateMethods = {
            "":       "",
            "Window": this.vari[0].WINDOW,
            "Scale":  this.vari[0].SCALE
        };
        this.ratingOptions = {
            "O03": this.vari[0].OVERALL_3_MONTH,
            "O06": this.vari[0].OVERALL_6_MONTH,
            "O12": this.vari[0].OVERALL_12_MONTH,
            "Q03": this.vari[0].QUALITY_3_MONTH,
            "Q06": this.vari[0].QUALITY_6_MONTH,
            "Q12": this.vari[0].QUALITY_12_MONTH,
            "D03": this.vari[0].DELIVERY_3_MONTH,
            "D06": this.vari[0].DELIVERY_6_MONTH,
            "D12": this.vari[0].DELIVERY_12_MONTH
        };
        this.SkipLotRatingOptions = {
            "O03": this.vari[0].OVERALL_3_MONTH,
            "O06": this.vari[0].OVERALL_6_MONTH,
            "O12": this.vari[0].OVERALL_12_MONTH,
            "Q03": this.vari[0].QUALITY_3_MONTH,
            "Q06": this.vari[0].QUALITY_6_MONTH,
            "Q12": this.vari[0].QUALITY_12_MONTH,
            "D03": this.vari[0].DELIVERY_3_MONTH,
            "D06": this.vari[0].DELIVERY_6_MONTH,
            "D12": this.vari[0].DELIVERY_12_MONTH
        };

        this.alertUseRateOptions = {
            "O01": this.vari[0].OVERALL_1_MONTH,
            "O03": this.vari[0].OVERALL_3_MONTH,
            "O06": this.vari[0].OVERALL_6_MONTH,
            "O12": this.vari[0].OVERALL_12_MONTH,
            "Q01": this.vari[0].QUALITY_1_MONTH,
            "Q03": this.vari[0].QUALITY_3_MONTH,
            "Q06": this.vari[0].QUALITY_6_MONTH,
            "Q12": this.vari[0].QUALITY_12_MONTH,
            "D01": this.vari[0].DELIVERY_1_MONTH,
            "D03": this.vari[0].DELIVERY_3_MONTH,
            "D06": this.vari[0].DELIVERY_6_MONTH,
            "D12": this.vari[0].DELIVERY_12_MONTH
        };

        this.caStatusRates = {
            "WCA": this.vari[0].WCA,
            "WA":  this.vari[0].WA,
            "WFL": this.vari[0].WFL,
            "WCL": this.vari[0].WCL,
            "CLS": this.vari[0].CLS
        };
    }

    setAttachmentBars() {
        this.setupAttachBars(this.historyAttachSettings);
        this.setupAttachBars(this.commentAttachSettings);
        this.domain.allAttachmentBarSettings = [ this.commentAttachSettings ];
    }

    ncGetGridConfig(scope) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.supplierCategoryService.getDispositionScaleFactorsGridColumns(this.vari[0], scope.checkForDupInNcScale, this.$scope, this.$compile);
        gridConfig['editing'] = {
            "mode": 'row'
        };
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        gridConfig['customizeColumns'] = (columns) => {
            $.each(columns, function (index, col) {
                if (col.dataField === 'ncDisposition') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": scope.ncDispositionCodes
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'disCode',
                        "displayExpr": 'disCode'
                    };
                }
            });
        };
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            e.component.columnOption("ncDisposition", "allowEditing", false);
        };
        gridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            this.isNcScaleUpdating = true;
        };
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.component.columnOption("ncDisposition", "allowEditing", true);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.srCategory = this.srCategory;
        };
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.isNcScaleUpdating = true;
            this.ncScaleData.length == 0 ? this.ncScaleData.push(e.data) : this.ncScaleData;
        };

        gridConfig['stateStoring'] = initGridStateStoring(this, this.ncScaleGridContainer, this.ncScaleGridGenericName);

        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, this, this.ncScaleGridContainer, this.ncScaleGridGenericName, this.gridConfigList, this.vari[0]);
        };
        return gridConfig;
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.supplierCategoryService.getListGridColumns(this.vari[0], this.$scope, this.$compile);
        gridConfig['editing'] = {
            "mode": 'row'
        };
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.paging = {
            "pageSize": 5
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig['onContentReady'] = (e) => {
            $log.info('list onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            if (self.domain.originalCategoryListGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    self.domain.gridSettings.selectedRowKeys = [];
                    e.component.state(self.domain.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.currentSelectedCategoryRecord == null) {
                        self.domain.currentSelectedCategoryRecord = self.domain.categoryListGridData[0];
                    }
                    self.domain.currentRecordIndex = self.domain.categoryListGridData.indexOf(self.domain.currentSelectedCategoryRecord);
                    if (self.domain.currentRecordIndex >= 0) {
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
                    self.domain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.categoryListGridData = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('list onSelectionChanged', e);
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedCategoryRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.categoryListGridData.indexOf(e.selectedRowsData[0]);
            }
            this.historyGridData = [];
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('list onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                var dataGrid = getGridInstance(this.historyGridContainer);
                this.historyGridData = [];
                dataGrid.refresh();
                if (self.domain.categoryListGridData && e.data) {
                    self.domain.currentRecordIndex = self.domain.categoryListGridData.indexOf(e.data);
                    self.domain.currentSelectedCategoryRecord = e.data;
                    if (gridDoubleClick(e)) {
                        self.$timeout(()=> {
                            angular.element('#genTab').trigger('click');
                        }, 300);
                    } else {
                        self.$timeout(()=> {
                            self.getSrCategoryData(e.data);
                        }, 300);
                    }
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.categoryListGridContainer, self.categoryListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.categoryListGridContainer, self.categoryListGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    loadListGrid() {
        let userData = this.dataService.getUser().getUserData();
        let params = {
            "loginId":      userData.loginId,
            "businessUnit": userData.businessUnit
        };
        this.supplierCategoryService.getSupplierCategoryListData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.domain.originalCategoryListGridData = data.srCategoryList;
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedCategoryRecord = null;
                this.domain.gridSettings = {};
                $log.info('RESULTS: ', this.categoryListGridData);
                if (this.domain.originalCategoryListGridData) {
                    this.getSrCategoryData(this.domain.originalCategoryListGridData[0]);
                }
                this.activateListTab();
            });
    }

    getSrCategoryData(categoryInfo) {
        this.domain.isCategoryCreating = false;
        this.isCategoryUpdating = false;
        let params = {
            "loginId":          this.userData.loginId,
            "businessUnit":     categoryInfo.businessUnit,
            "supplierCategory": categoryInfo.srCategory
        };

        return this.supplierCategoryService.getSrCategoryData(params).then(data => {
            $log.info('getSrCategoryData: ', data);
            if (data.message) {
                this.$state.go('error', { "data": data.message });
            } else {
                this.srCategorySpecificData = data;
                $log.info('SrCategory Specific Data : ', this.srCategorySpecificData);
                this.domain.srCategorySpecificData = this.srCategorySpecificData;
                this.domain.setOriginalSrCategorySpecificData(this.domain.srCategorySpecificData);
                this.updateCategoryInfo();
                if (this.domain.shouldUpdateCategoryList) {
                    this.updateCategoryList();
                    this.domain.shouldUpdateCategoryList = false;
                }
            }
        });
    }

    updateCategoryInfo() {
        // generalTab
        this.srCategory = this.srCategorySpecificData.supplierCategory.srCategory;
        this.srCategoryDesc = this.srCategorySpecificData.supplierCategory.srCategoryDesc;
        this.calcActiveOrCal = this.srCategorySpecificData.supplierCategory.calcActiveOrCal;
        this.dormantInactiveMonths = this.srCategorySpecificData.supplierCategory.dormantInactiveMonths;
        this.srCertFromSmPn = this.srCategorySpecificData.supplierCategory.srCertFromSmPn;
        this.srCategoryRevision = this.srCategorySpecificData.supplierCategory.srCategoryRev;
        this.srCategoryRevisionBy = this.srCategorySpecificData.supplierCategory.revisedBy;
        this.srCategoryDateRevised = this.srCategorySpecificData.supplierCategory.revisionDate;
        this.defaultInternalContact1 = this.srCategorySpecificData.supplierCategory.defaultInternalContact1;
        this.defaultInternalContact2 = this.srCategorySpecificData.supplierCategory.defaultInternalContact2;
        this.certCreditAmount = this.srCategorySpecificData.supplierCategory.certCreditAmount;
        this.certCreditPercnt = this.srCategorySpecificData.supplierCategory.certCreditPercnt;
        this.bidcalcUseRate = this.srCategorySpecificData.supplierCategory.bidcalcUseRate;
        this.useInSkipLot = this.srCategorySpecificData.supplierCategory.useInSkipLot;
        this.useInSkipLotOriginal = this.srCategorySpecificData.supplierCategory.useInSkipLot;
        this.setResetCategoryForSkipLot = this.srCategorySpecificData.supplierCategory.setResetCategoryForSkipLot;
        this.setOrResetFlag = this.srCategorySpecificData.supplierCategory.setOrResetFlag;
        this.skipLotRequiredRating = this.srCategorySpecificData.supplierCategory.skipLotRequiredRating;
        this.skipLotUseRating = this.srCategorySpecificData.supplierCategory.skipLotUseRating;
        this.skipFrequency = this.srCategorySpecificData.supplierCategory.skipFrequency;
        this.qualLotsReq = this.srCategorySpecificData.supplierCategory.qualLotsReq;
        this.overrideDays = this.srCategorySpecificData.supplierCategory.overrideDays;
        this.lowRatingDisableSkipLot = this.srCategorySpecificData.supplierCategory.lowRatingDisableSkipLot;
        this.lowRatingResetQualLots = this.srCategorySpecificData.supplierCategory.lowRatingResetQualLots;
        this.carryoverForNoActiv = this.srCategorySpecificData.supplierCategory.carryoverForNoActiv;
        this.valueForNoActiv = this.srCategorySpecificData.supplierCategory.valueForNoActiv;
        this.carryoverForNoRecpt = this.srCategorySpecificData.supplierCategory.carryoverForNoRecpt;
        this.valueForNoRecpt = this.srCategorySpecificData.supplierCategory.valueForNoRecpt;
        this.caStatusRate = this.srCategorySpecificData.supplierCategory.caStatusRate;
        this.useCaCcaCode = this.srCategorySpecificData.supplierCategory.useCaCcaCode;
        this.ncAllowNegative = this.srCategorySpecificData.supplierCategory.ncAllowNegative;

        //History
        this.historyGridData = this.srCategorySpecificData.supplierCategoryHist;

        // caTab
        this.caPoints = this.srCategorySpecificData.supplierCategory.caPoints;
        this.caLatePoints = this.srCategorySpecificData.supplierCategory.caLatePoints;
        this.caLateFlwPnts = this.srCategorySpecificData.supplierCategory.caLateFlwPnts;
        this.includeLateTasks = this.srCategorySpecificData.supplierCategory.includeLateTasks;

        //Receiving
        this.recDeliveryScaleData = this.srCategorySpecificData.deliveryScale;
        this.winOrScaleDel = this.srCategorySpecificData.supplierCategory.winOrScaleDel;
        this.recPurchaseTypes = this.srCategorySpecificData.supplierCategory.recPurchaseTypes;
        this.riWeightPieces = this.srCategorySpecificData.supplierCategory.riWeightPieces;
        this.riWeightLots = this.srCategorySpecificData.supplierCategory.riWeightLots;
        this.riDelivPieces = this.srCategorySpecificData.supplierCategory.riDelivPieces;
        this.riDelivLots = this.srCategorySpecificData.supplierCategory.riDelivLots;
        this.earlyShipDays = this.srCategorySpecificData.supplierCategory.earlyShipDays;
        this.lateShipDays = this.srCategorySpecificData.supplierCategory.lateShipDays;
        this.useRecDateScheduled = this.srCategorySpecificData.supplierCategory.useRecDateScheduled;
        this.useRecDatePromised = this.srCategorySpecificData.supplierCategory.useRecDatePromised;
        this.useRecDateMRP = this.srCategorySpecificData.supplierCategory.useRecDateMRP;
        this.nullDateOntime = this.srCategorySpecificData.supplierCategory.nullDateOntime;
        this.qualUsesDateRec = this.srCategorySpecificData.supplierCategory.qualUsesDateRec;
        this.useWorkDays = this.srCategorySpecificData.supplierCategory.useWorkDays;

        //Nonconformance
        this.ncScaleData = this.srCategorySpecificData.ncScale;
        this.ncWeightPieces = this.srCategorySpecificData.supplierCategory.ncWeightPieces;
        this.ncWeightLots = this.srCategorySpecificData.supplierCategory.ncWeightLots;
        this.useNcScales = this.srCategorySpecificData.supplierCategory.useNcScales;
        this.includeDpmoCalc = this.srCategorySpecificData.supplierCategory.includeDpmoCalc;
        this.ncDispositionCodes = this.srCategorySpecificData.dispositionCodes;
        this.alwNcpcsGtNcqty = this.srCategorySpecificData.supplierCategory.alwNcpcsGtNcqty;

        //Comments
        this.comment = this.srCategorySpecificData.srCategoryComment;
        this.commentOriginal = this.srCategorySpecificData.srCategoryComment;
        this.commentAttachSettings.attachmentGrp = this.srCategorySpecificData.supplierCategory.attachmentGrp;
        this.commentsMtsn = this.srCategorySpecificData.supplierCategory.commentsMtsn;

        // blendedRating
        this.receivingDeliveryWeight = this.srCategorySpecificData.supplierCategory.receivingDeliveryWeight;
        this.poLineDeliveryWeight = this.srCategorySpecificData.supplierCategory.poLineDeliveryWeight;
        this.qualitativeAnalysisWeight = this.srCategorySpecificData.supplierCategory.qualitativeAnalysisWeight;
        this.qriQual = this.srCategorySpecificData.supplierCategory.qriQual;
        this.finalNcRatingWeight = this.srCategorySpecificData.supplierCategory.finalNcRatingWeight;
        this.qca = this.srCategorySpecificData.supplierCategory.qca;
        this.dpmoWeight = this.srCategorySpecificData.supplierCategory.dpmoWeight;
        this.rriDel = this.srCategorySpecificData.supplierCategory.rriDel;
        this.poLineDeliveryWeightOverall = this.srCategorySpecificData.supplierCategory.poLineDeliveryWeightOverall;
        this.qualitativeAnalysisWeightOverall = this.srCategorySpecificData.supplierCategory.qualitativeAnalysisWeightOverall;
        this.rriQual = this.srCategorySpecificData.supplierCategory.rriQual;
        this.finalNcRatingWeightOverall = this.srCategorySpecificData.supplierCategory.finalNcRatingWeightOverall;
        this.rca = this.srCategorySpecificData.supplierCategory.rca;
        this.dpmoWeightOverall = this.srCategorySpecificData.supplierCategory.dpmoWeightOverall;

        // validation
        this.pnValidate = this.srCategorySpecificData.supplierCategory.pnValidate;
        this.capabilityValidate = this.srCategorySpecificData.supplierCategory.capabilityValidate;
        this.vendorTypeValidate = this.srCategorySpecificData.supplierCategory.vendorTypeValidate;
        this.commodityValidate = this.srCategorySpecificData.supplierCategory.commodityValidate;
        this.partStatusEffectiveFrom = this.srCategorySpecificData.supplierCategory.partStatusEffectiveFrom;
        this.partStatusEffectiveTo = this.srCategorySpecificData.supplierCategory.partStatusEffectiveTo;
        this.parentVNumberValidate = this.srCategorySpecificData.supplierCategory.parentVNumberValidate;

        // reporting
        this.ratingAlertUser = this.srCategorySpecificData.supplierCategory.ratingAlertUser;
        this.alertRatingPercnt = this.srCategorySpecificData.supplierCategory.alertRatingPercnt;
        this.alertUseRate = this.srCategorySpecificData.supplierCategory.alertUseRate;
        this.gblDlvrPrfmTrgt = this.srCategorySpecificData.supplierCategory.gblDlvrPrfmTrgt;
        this.gblQltyPrfmTrgt = this.srCategorySpecificData.supplierCategory.gblQltyPrfmTrgt;

        //PO
        this.poDeliveryScaleData = this.srCategorySpecificData.srPoScale;
        this.poRateMethod = this.srCategorySpecificData.supplierCategory.poRateMethod || "";
        this.poPurchaseTypes = this.srCategorySpecificData.supplierCategory.poPurchaseTypes;
        //this.poDelivPieces = this.srCategorySpecificData.supplierCategory.poDelivPieces;
        //this.poDelivLots = this.srCategorySpecificData.supplierCategory.poDelivLots;
        this.poEarlyShipDays = this.srCategorySpecificData.supplierCategory.poEarlyShipDays;
        this.poLateShipDays = this.srCategorySpecificData.supplierCategory.poLateShipDays;
        this.usePoDateScheduled = this.srCategorySpecificData.supplierCategory.usePoDateScheduled;
        this.usePoDatePromised = this.srCategorySpecificData.supplierCategory.usePoDatePromised;
        this.usePoDateMRP = this.srCategorySpecificData.supplierCategory.usePoDateMRP;
        this.poNullDateOntime = this.srCategorySpecificData.supplierCategory.poNullDateOntime;
        //Qualitative
        this.qualitativeQicCode = this.srCategorySpecificData.srQicCodes;
        this.qualitativeQicCode.sort((a, b) => (a.qicCode > b.qicCode) ? 1 : -1);

        this.qicWeightsData = this.srCategorySpecificData.srQicWeights;
        this.qualitativeTotal(this.qicWeightsData);

        //Lock
        this.lockParentVNumberFld = this.srCategorySpecificData.supplierCategory.lockParentVNumberFld;

        if (!this.userData.menuAccessMap.SRfrmSrSetup468) {
            this.gridCanEdit = false;
            this.domain.isSrSetupReadOnly = true;
            this.domain.isHeaderDisabled = true;
            this.warningMessage = this.vari[0].NOT_AUTH_ACCESS_SR_SETUP_WARNING_MESSAGE;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.userData.menuAccessMap.SRfrmSrSetup468.accessType == "E") {
            if (this.srCategorySpecificData.supplierCategory.businessUnit == this.userData.businessUnit) {
                this.gridCanEdit = true;
                this.domain.isSrSetupReadOnly = false;
                this.domain.isHeaderDisabled = false;
            } else {
                this.gridCanEdit = false;
                this.domain.isSrSetupReadOnly = true;
                this.domain.isHeaderDisabled = false;
            }
        } else if (this.userData.menuAccessMap.SRfrmSrSetup468.accessType == "V") {
            this.gridCanEdit = false;
            this.domain.isSrSetupReadOnly = true;
            this.domain.isHeaderDisabled = true;
        }
    }

    updateCategoryList() {
        let supplierCategory =  this.domain.srCategorySpecificData.supplierCategory;
        let supplierCategoryInfo = {};
        supplierCategoryInfo.srSetupPk = supplierCategory.srSetupPk;
        supplierCategoryInfo.srCategory = supplierCategory.srCategory;
        supplierCategoryInfo.srCategoryDesc = supplierCategory.srCategoryDesc;
        supplierCategoryInfo.revisionDate = supplierCategory.revisionDate;
        supplierCategoryInfo.revisedBy = supplierCategory.revisedBy;
        supplierCategoryInfo.srCategoryRev = supplierCategory.srCategoryRev;
        supplierCategoryInfo.businessUnit = supplierCategory.businessUnit;

        this.domain.categoryListGridData[this.domain.currentRecordIndex] = supplierCategoryInfo;
        let index  = this.domain.originalCategoryListGridData.findIndex(record => record.srCategory == supplierCategoryInfo.srCategory && record.businessUnit == supplierCategoryInfo.businessUnit);
        if (index != -1) {
            this.domain.originalCategoryListGridData.splice(index, 1, supplierCategoryInfo);
        }
    }

    emptyCategoryInfo() {
        // grids
        this.historyGridData = [];
        this.qicWeightsData = [];
        this.poDeliveryScaleData = [];
        this.ncScaleData = [];
        this.recDeliveryScaleData = [];
        // generalTab
        this.srCategory = "";
        this.srCategoryDesc = "";
        this.calcActiveOrCal = "";
        this.dormantInactiveMonths = "";
        this.srCertFromSmPn = "";
        this.srCategoryRevision = "";
        this.srCategoryRevisionBy = "";
        this.srCategoryDateRevised = "";
        this.certCreditAmount = "";
        this.certCreditPercnt = "";
        this.bidcalcUseRate = "";
        this.useInSkipLot = "F";
        this.setResetCategoryForSkipLot = "";
        this.setOrResetFlag = "";
        this.skipLotUseRating = "";
        this.skipFrequency = "";
        this.qualLotsReq = "";
        this.overrideDays = "";
        this.lowRatingDisableSkipLot = "F";
        this.lowRatingResetQualLots = "F";
        this.defaultInternalContact1 = "";
        this.defaultInternalContact2 = "";
        this.carryoverForNoActiv = "T";
        this.valueForNoActiv = "";
        this.carryoverForNoRecpt = "T";
        this.valueForNoRecpt = "";
        this.caStatusRate = "";
        this.useCaCcaCode = "F";
        this.ncAllowNegative = "F";

        // caTab
        this.caPoints = "";
        this.caLatePoints = "";
        this.caLateFlwPnts = "";
        this.includeLateTasks = "F";

        //Receiving

        this.winOrScaleDel = "";
        this.recPurchaseTypes = "";
        this.riWeightPieces = "";
        this.riWeightLots = "";
        this.riDelivPieces = "";
        this.riDelivLots = "";
        this.earlyShipDays = "";
        this.lateShipDays = "";
        this.useRecDateScheduled = "F";
        this.useRecDatePromised = "F";
        this.useRecDateMRP = "F";
        this.nullDateOntime = "";
        this.qualUsesDateRec = "F";
        this.useWorkDays = "F";

        //Nonconformance
        this.ncWeightPieces = "";
        this.ncWeightLots = "";
        this.useNcScales = "F";
        this.includeDpmoCalc = "F";
        this.alwNcpcsGtNcqty = "T";

        //Comments
        this.comment = "";
        this.commentAttachSettings.attachmentGrp = 0;
        this.commentsMtsn = 0;

        // blendedRating
        this.receivingDeliveryWeight = "";
        this.poLineDeliveryWeight = "";
        this.qualitativeAnalysisWeight = "";
        this.qriQual = "";
        this.finalNcRatingWeight = "";
        this.qca = "";
        this.dpmoWeight = "";
        this.rriDel = "";
        this.poLineDeliveryWeightOverall = "";
        this.qualitativeAnalysisWeightOverall = "";
        this.rriQual = "";
        this.finalNcRatingWeightOverall = "";
        this.rca = "";
        this.dpmoWeightOverall = "";

        // validation
        this.pnValidate = "";
        this.capabilityValidate = "";
        this.vendorTypeValidate = "";
        this.commodityValidate = "";
        this.partStatusEffectiveFrom = "";
        this.partStatusEffectiveTo = "";
        // this.parentVNumberValidate = "";

        // reporting
        this.ratingAlertUser = "";
        this.alertRatingPercnt = "";
        this.alertUseRate = "";
        this.gblDlvrPrfmTrgt = "";
        this.gblQltyPrfmTrgt = "";

        //PO
        this.poRateMethod = "";
        this.poPurchaseTypes = "";
        //this.poDelivPieces = "";
        //this.poDelivLots = "";
        this.poEarlyShipDays = "";
        this.poLateShipDays = "";
        this.usePoDateScheduled = "F";
        this.usePoDatePromised = "F";
        this.usePoDateMRP = "F";
        this.poNullDateOntime = "F";

        this.setDefaultValues();
    }

    getReceivingScaleFactorsGridConfig(scope) {
        let receivingGridConfig = new GridController().getGridDefaultConfig();
        receivingGridConfig['columns'] = this.supplierCategoryService.getReceivingScaleFactorsGridColumns(this.vari[0], scope.checkForDupInRecScale, this.$scope, this.$compile);
        receivingGridConfig['editing'] = {
            "mode": 'row'
        };
        receivingGridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        receivingGridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            e.component.columnOption("daysEarlyLate", "allowEditing", false);
        };
        receivingGridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            this.isRecScaleUpdating = true;
        };
        receivingGridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.component.columnOption("daysEarlyLate", "allowEditing", true);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.srCategory = e.data.srCategory.toUpperCase();
        };
        receivingGridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.isRecScaleUpdating = true;
            this.recDeliveryScaleData.length == 0 ? this.recDeliveryScaleData.push(e.data) : this.recDeliveryScaleData;
        };

        return receivingGridConfig;
    }

    getPoScaleFactorsGridConfig(scope) {
        let poGridConfig = new GridController().getGridDefaultConfig();
        poGridConfig['columns'] = this.supplierCategoryService.getPOScaleFactorsGridColumns(this.vari[0], scope.checkForDupInPoScale, this.$scope, this.$compile);
        poGridConfig['editing'] = {
            "mode": 'row'
        };

        poGridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };

        poGridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            e.component.columnOption("daysEarlyLate", "allowEditing", false);
        };

        poGridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            this.isPoScaleUpdating = true;
            this.updateField();
        };

        poGridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.component.columnOption("daysEarlyLate", "allowEditing", true);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.srCategory = e.data.srCategory.toUpperCase();
        };

        poGridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
        };

        poGridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.isPoScaleUpdating = true;
            this.updateField();
        };

        poGridConfig['onRowRemoved'] = (e) => {
            $log.info('onRowRemoved', e);
            this.isPoScaleUpdating = true;
            this.updateField();
        };

        let self = this;
        poGridConfig.stateStoring = initGridStateStoring(self, self.poDeliveryGridContainer, self.poDeliveryGridGenericName);
        poGridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.poDeliveryGridContainer, self.poDeliveryGridGenericName, self.gridConfigList, self.vari[0]);
        };

        return poGridConfig;
    }

    getHistoryGridConfig() {
        let historyGridConfig = new GridController().getGridDefaultConfig();
        historyGridConfig['columns'] = this.supplierCategoryService.getHistoryGridColumns(this.vari[0], this.$scope, this.$compile);
        historyGridConfig['editing'] = {
            "mode": 'row'
        };
        historyGridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        let superOnContentReady = historyGridConfig.onContentReady;
        historyGridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.historyGridContainer);
            if (dataGrid) {
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                    let rowData = e.component.getSelectedRowsData(0)[0];
                    if (rowData) {
                        this.historyAttachSettings.attachmentGrp = rowData.attachmentGrp;
                        this.getHistoryComments(rowData);
                    }
                }
            }
        };
        historyGridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        historyGridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.historyAttachSettings.attachmentGrp = e.data.attachmentGrp;
                this.getHistoryComments(e.data);
            }
        };

        historyGridConfig.stateStoring = initGridStateStoring(this, this.historyGridContainer, this.historyGridGenericName);
        historyGridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.historyGridContainer, this.historyGridGenericName, this.gridConfigList, this.vari[0]);
        };

        return historyGridConfig;
    }

    saveCommentAttachments(attachmentGrp) {
        this.commentAttachSettings.attachmentGrp = attachmentGrp;
        this.isAttachmentUpdating = true;
        this.domain.dataModified();
    }

    getHistoryComments(histInfo) {
        let params = {
            "moduleType":   "SR",
            "mtsn":         histInfo.commentsMtsn,
            "businessUnit": histInfo.businessUnit
        };
        if (histInfo.commentsMtsn != 0) {
            this.supplierCategoryService.getSupplierHistoryCommentsData(params)
                .then(data => {
                    if (data.message) {
                        this.$state.go('error', { "data": data.message });
                    }
                    this.historyCommentsData = data.text;
                    $log.info('historyCommentsDataResult: ', this.historyCommentsData);
                });
        } else {
            this.historyCommentsData = "";
        }
    }

    getQualitativeScaleFactorsGridConfig(scope) {
        var self = scope;
        let qualitativeGridConfig = new GridController().getGridDefaultConfig();
        qualitativeGridConfig['columns'] = this.supplierCategoryService.getQualitativeScaleFactorsGridColumns(this.vari[0], scope.checkForDupInQicWeights, this.$scope, this.$compile);
        qualitativeGridConfig['editing'] = {
            "mode": 'row'
        };
        qualitativeGridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        qualitativeGridConfig['customizeColumns'] = (columns) => {
            $.each(columns, function (index, col) {
                if (col.dataField === 'qicCode') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.qualitativeQicCode
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'qicCode',
                        "displayExpr": 'qicCode'
                    };
                }
            });
        };
        qualitativeGridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            e.component.columnOption("qicCode", "allowEditing", false);
            this.updateQualitativeGridEditFlags();
        };
        qualitativeGridConfig['onRowUpdating'] = (e) => {
            $log.info('onRowUpdating', e);
        };
        qualitativeGridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            self.qualitativeTotal(self.qicWeightsData);
            // if ( self.qiTotal != 100 ) {
            //     this.warningMessage = this.vari[0].QUALITATIVE_WEIGHTS_WARNING_MESSAGE;
            //     angular.element('#warningMess').modal('show');
            // }
            this.updateQualitativeGridEditFlags();
        };
        qualitativeGridConfig['onRowRemoving'] = (e) => {
            //using direct calculation on removing instead of qualitativeTotal
            //reason explained in comment block for "onRowInserting" AEF 3/14/2018
            $log.info('onRowRemoving', e);
            this.qiTotal = parseInt(this.qiTotal) - parseInt(e.data.qicWeight);
            this.updateQualitativeGridEditFlags();
            // if ( self.qiTotal != 100 ) {
            //     this.warningMessage = this.vari[0].QUALITATIVE_WEIGHTS_WARNING_MESSAGE;
            //     angular.element('#warningMess').modal('show');
            // }
        };
        qualitativeGridConfig['onRowRemoved'] = (e) => {
            $log.info('onRowRemoved', e);
            e.component.refresh();
        };
        qualitativeGridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.component.columnOption("qicCode", "allowEditing", true);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.srCategory =  lodash.toUpper(this.srCategory);
            this.updateQualitativeGridEditFlags();
        };
        qualitativeGridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            //there was a bug as follows: onRowInserted and onRowRemoved handler events were firing at awkward times
            //instead of ALL the time.
            //this code allows the total to be calculated properly regardless, since inserting and removing always fired.
            //the actual "rowInserted" method which is part of the grid will always "push" the data into qicWeightsData.
            //for RowRemoving. the item is not actually removed yet, so the total needs to be updated from there as well.
            //AEF 3/14/2018
            if (this.qiTotal == "" || this.qiTotal == null) {
                this.qiTotal = 0;
            }
            this.qiTotal = parseInt(this.qiTotal) + parseInt(e.data.qicWeight);
            this.updateQualitativeGridEditFlags();
            // if ( self.qiTotal != 100 ) {
            //     this.warningMessage = this.vari[0].QUALITATIVE_WEIGHTS_WARNING_MESSAGE;
            //     angular.element('#warningMess').modal('show');
            // }
        };
        qualitativeGridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.qicWeightsData.length == 0 ? this.qicWeightsData.push(e.data) : this.qicWeightsData;
            this.updateQualitativeGridEditFlags();
        };

        qualitativeGridConfig.stateStoring = initGridStateStoring(self, self.qicWeightsGridContainer, self.qicWeightsGridGenericName);
        qualitativeGridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.qicWeightsGridContainer, self.qicWeightsGridGenericName, self.gridConfigList, self.vari[0]);
        };

        return qualitativeGridConfig;
    }

    updateQualitativeGridEditFlags() {
        this.isQicWeightsUpdating = true;
        this.domain.dataModified();
    }

    parseFloat(val) {
        return isNaN(parseFloat(val)) ? 0 : parseFloat(val);
    }
    //this method is use for making total of Qualitative Grid data.
    qualitativeTotal(data) {
        var total = 0;
        if (data.length > 0) {
            for (var i = 0; i < data.length; i++) {
                total += data[i].qicWeight;
                this.qiTotal = total;
            }
        } else {
            this.qiTotal = "";
        }
    }

    deleteSrCategory(row, defer) {
        let params = {
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "srCategory":         row.srCategory,
            "isCategoryDeleting": true
        };
        this.supplierCategoryService.deleteSrCategory(params).then(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // defer.resolve();
                this.removeFromGrid(row);
            }
        });
    }

    removeFromGrid(row) {
        let index = this.domain.originalCategoryListGridData.indexOf(row);
        if (index != -1) {
            this.domain.originalCategoryListGridData.splice(index, 1);
        }
        if (this.domain.categoryListGridData.length > 0) {
            this.domain.categoryListGridData.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedCategoryRecord = this.domain.categoryListGridData[this.domain.currentRecordIndex];
            this.createMapSource();
            this.updateGridRow();
            this.getSrCategoryData(this.domain.currentSelectedCategoryRecord);
        }
        if (this.domain.originalCategoryListGridData.length == 0) {
            this.domain.currentSelectedCategoryRecord = null;
        }
    }

    donotUpdatePnCert() {
        this.updatePnCert = false;
        this.saveSrCategory();
    }

    addNewSrCategory() {
        this.domain.isSrSetupReadOnly = false;
        this.domain.isCategoryCreating = true;
        this.domain.dataModified();
        this.domain.currentSelectedCategoryRecord = null;
        this.domain.setOriginalSrCategorySpecificData(this.domain.srCategorySpecificData);
        this.emptyCategoryInfo();
        if (this.$state.current.name.includes('suppliercategoryuiconfig')) {
            this.$state.go('app.suppliercategory');
        }
        this.$timeout(()=> {
            angular.element('#genTab').trigger('click');
        });
    }

    saveData() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.validateAndSaveSrCategory();
        });
    }

    deleteRecord() {
        if (this.domain.currentSelectedCategoryRecord && this.domain.currentSelectedCategoryRecord.srSetupPk > 0) {
            let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSrCategory(this.domain.currentSelectedCategoryRecord);
                }
            });
        }
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.srCategorySpecificData = angular.copy(this.domain.originalSrCategorySpecificData);
            this.domain.srCategorySpecificData = angular.copy(this.domain.originalSrCategorySpecificData);
            this.updateCategoryInfo();
            this.refreshUpdatedGrids();
            this.setUpdatingFlagsToFalse();
            this.domain.resetDataModifiedFlags();
            this.domain.isCategoryCreating = false;
            this.domain.localizationService.cancelChanges();
            this.$timeout(()=>{
                this.$scope.$broadcast('CANCEL_SR_CATEGORY_UI_CONFIG_CHANGES');
            }, 100);
        });
    }

    validateAndSaveSrCategory() {
        if (this.useInSkipLot == "T" && (this.useInSkipLotOriginal == "F" || !this.useInSkipLotOriginal)) {
            this.updatePnCert = true;
            this.updatePnCertWarning = this.vari[0].CONFIRM_SKIPLOT_PROCESSING;
            angular.element('#updatePnCertWarning').modal('show');
        } else {
            this.saveSrCategory();
        }
    }

    setValuesFromDomain() {
        this.vendorTypeValidate = lodash.get(this.domain, 'srCategorySpecificData.supplierCategory.vendorTypeValidate');
        this.lockParentVNumberFld = lodash.get(this.domain, 'srCategorySpecificData.supplierCategory.lockParentVNumberFld');
        this.parentVNumberValidate = lodash.get(this.domain, 'srCategorySpecificData.supplierCategory.parentVNumberValidate');
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveSrCategory());
        }
    }

    saveSrCategory() {
        this.isCategoryUpdating = (this.isRecScaleUpdating || this.isNcScaleUpdating || this.isPoScaleUpdating || this.isQicWeightsUpdating
            || this.isSrCategroyUpdated  || this.commentOriginal != this.comment ? true : false || this.isAttachmentUpdating
            || (this.domain.dataEdited && !this.domain.isCategoryCreating));
        this.isCategoryUpdating = this.domain.isCategoryCreating ? false : this.isCategoryUpdating;
        this.setValuesFromDomain();
        this.setSrCategoryInQicWeight();

        let params = {
            "businessUnit":                     this.userData.businessUnit,
            "loginId":                          this.userData.loginId,
            "srCategoryRev":                    this.srCategoryRevision,
            "isCategoryCreating":               this.domain.isCategoryCreating,
            "isCategoryUpdating":               this.isCategoryUpdating,
            "isCategoryDeleting":               this.isCategoryDeleting,
            "isRecScaleUpdating":               this.isRecScaleUpdating,
            "isNcScaleUpdating":                this.isNcScaleUpdating,
            "isPoScaleUpdating":                this.isPoScaleUpdating,
            "isQicWeightsUpdating":             this.isQicWeightsUpdating,
            "isCommentsUpdating":               this.commentOriginal != this.comment ? true : false,
            "srCategory":                       this.srCategory.toUpperCase(),
            "srCategoryDesc":                   this.srCategoryDesc,
            "calcActiveOrCal":                  this.calcActiveOrCal,
            "dormantInactiveMonths":            this.dormantInactiveMonths,
            "srCertFromSmPn":                   this.srCertFromSmPn,
            "certCreditAmount":                 this.certCreditAmount,
            "certCreditPercnt":                 this.certCreditPercnt,
            "bidcalcUseRate":                   this.bidcalcUseRate,
            "useInSkipLot":                     this.useInSkipLot,
            "updatePnCert":                     this.updatePnCert,
            "setResetCategoryForSkipLot":       this.setResetCategoryForSkipLot,
            "setOrResetFlag":                   this.setOrResetFlag,
            "skipLotRequiredRating":            this.skipLotRequiredRating,
            "skipLotUseRating":                 this.skipLotUseRating,
            "skipFrequency":                    this.skipFrequency,
            "qualLotsReq":                      this.qualLotsReq,
            "overrideDays":                     this.overrideDays,
            "lowRatingDisableSkipLot":          this.lowRatingDisableSkipLot,
            "lowRatingResetQualLots":           this.lowRatingResetQualLots,
            "caPoints":                         this.caPoints,
            "caStatusRate":                     this.caStatusRate,
            "useCaCcaCode":                     this.useCaCcaCode,
            "ncAllowNegative":                  this.ncAllowNegative,
            "caLatePoints":                     this.caLatePoints,
            "caLateFlwPnts":                    this.caLateFlwPnts,
            "includeLateTasks":                 this.includeLateTasks,
            "winOrScaleDel":                    this.winOrScaleDel,
            "recPurchaseTypes":                 this.recPurchaseTypes,
            "earlyShipDays":                    this.earlyShipDays,
            "lateShipDays":                     this.lateShipDays,
            "useRecDateScheduled":              this.useRecDateScheduled,
            "useRecDatePromised":               this.useRecDatePromised,
            "useRecDateMRP":                    this.useRecDateMRP,
            "nullDateOntime":                   this.nullDateOntime,
            "recDeliveryScale":                 this.recDeliveryScaleData,
            "poDelScale":                       this.poDeliveryScaleData,
            "qicWeights":                       this.qicWeightsData,
            "riWeightLots":                     this.riWeightLots,
            "riWeightPieces":                   this.riWeightPieces,
            "riDelivPieces":                    this.riDelivPieces,
            "riDelivLots":                      this.riDelivLots,
            "ncScale":                          this.ncScaleData,
            "useNcScales":                      this.useNcScales,
            "includeDpmoCalc":                  this.includeDpmoCalc,
            "ncWeightPieces":                   this.ncWeightPieces,
            "ncWeightLots":                     this.ncWeightLots,
            "receivingDeliveryWeight":          this.receivingDeliveryWeight,
            "poLineDeliveryWeight":             this.poLineDeliveryWeight,
            "qualitativeAnalysisWeight":        this.qualitativeAnalysisWeight,
            "finalNcRatingWeight":              this.finalNcRatingWeight,
            "dpmoWeight":                       this.dpmoWeight,
            "poLineDeliveryWeightOverall":      this.poLineDeliveryWeightOverall,
            "qualitativeAnalysisWeightOverall": this.qualitativeAnalysisWeightOverall,
            "finalNcRatingWeightOverall":       this.finalNcRatingWeightOverall,
            "dpmoWeightOverall":                this.dpmoWeightOverall,
            "pnValidate":                       this.pnValidate,
            "capabilityValidate":               this.capabilityValidate,
            "vendorTypeValidate":               this.vendorTypeValidate,
            "commodityValidate":                this.commodityValidate,
            "partStatusEffectiveFrom":          this.partStatusEffectiveFrom,
            "partStatusEffectiveTo":            this.partStatusEffectiveTo,
            "ratingAlertUser":                  this.ratingAlertUser,
            "alertUseRate":                     this.alertUseRate,
            "alertRatingPercnt":                this.alertRatingPercnt,
            "gblDlvrPrfmTrgt":                  this.gblDlvrPrfmTrgt,
            "gblQltyPrfmTrgt":                  this.gblQltyPrfmTrgt,
            "poRateMethod":                     this.poRateMethod && this.poRateMethod != "" ? this.poRateMethod : null,
            "poPurchaseTypes":                  this.poPurchaseTypes,
            "poEarlyShipDays":                  this.poEarlyShipDays,
            "poLateShipDays":                   this.poLateShipDays,
            "usePoDateScheduled":               this.usePoDateScheduled,
            "usePoDatePromised":                this.usePoDatePromised,
            "usePoDateMRP":                     this.usePoDateMRP,
            "poNullDateOntime":                 this.poNullDateOntime,
            //"poDelivPieces":                    this.poDelivPieces,
            //"poDelivLots":                      this.poDelivLots,
            "commentsMtsn":                     this.commentsMtsn,
            "commentsText":                     this.comment,
            "attachmentGrp":                    this.commentAttachSettings.attachmentGrp,
            "rriDel":                           this.rriDel,
            "qca":                              this.qca,
            "qriQual":                          this.qriQual,
            "rca":                              this.rca,
            "rriQual":                          this.rriQual,
            "defaultInternalContact1":          this.defaultInternalContact1,
            "defaultInternalContact2":          this.defaultInternalContact2,
            "carryoverForNoActiv":              this.carryoverForNoActiv,
            "valueForNoActiv":                  this.valueForNoActiv,
            "carryoverForNoRecpt":              this.carryoverForNoRecpt,
            "valueForNoRecpt":                  this.valueForNoRecpt,
            "qualUsesDateRec":                  this.qualUsesDateRec,
            "useWorkDays":                      this.useWorkDays,
            "alwNcpcsGtNcqty":                  this.alwNcpcsGtNcqty,
            "lockParentVNumberFld":             this.lockParentVNumberFld,
            "parentVNumberValidate":            this.parentVNumberValidate
        };

        let isValidSrCategory = this.validateSrcategorySetup();
        if (!isValidSrCategory) {
            // No need to reload tab when validation fails.
            this.shouldPreventProcessError = true;
            this.$timeout(()=>{
                angular.element('#warningMess').modal('show');
            }, 100);
        } else {
            this.supplierCategoryService.saveSrCategory(params).then(data => {
                $log.info('saveSrCategory: ', data);
                let message = data.message;
                if (message) {
                    if (data.messageType == "INFO") {
                        // Redirect to List screen and refresh the controller
                        this.warningMessage = this.vari[0][message];
                        angular.element('#skiplotWarningMess').modal('show');
                    } else {
                        if (this.vari[0][message]) {
                            this.warningMessage = this.vari[0][message];
                        } else {
                            this.warningMessage = message;
                        }
                        angular.element('#warningMess').modal('show');
                    }
                } else if (this.goingToState && !this.goingToSelfState() ) { //to reload the list while saving from ui config state.
                    this.setUpdatingFlagsToFalse();
                    this.domain.isCategoryCreating = false;
                    this.domain.resetDataModifiedFlags();
                    this.$state.go(this.goingToState);
                } else {
                    this.setUpdatingFlagsToFalse();
                    if (this.domain.isCategoryCreating) {
                        this.domain.categoryListGridData = this.domain.categoryListGridData ? this.domain.categoryListGridData : [];
                        let categoryObj = {
                            "srCategory":   this.srCategory.toUpperCase(),
                            "businessUnit": params.businessUnit
                        };
                        this.domain.categoryListGridData.push(categoryObj);
                        this.domain.originalCategoryListGridData.push(categoryObj);
                        this.domain.currentRecordIndex = this.domain.categoryListGridData.length - 1;
                    }
                    this.domain.isCategoryCreating = false;
                    this.domain.resetDataModifiedFlags();
                    let categoryInfo = {};
                    categoryInfo.srCategory = params.srCategory;
                    categoryInfo.businessUnit = params.businessUnit;
                    this.domain.shouldUpdateCategoryList = true;
                    this.domain.currentSelectedCategoryRecord = this.domain.categoryListGridData[this.domain.currentRecordIndex];
                    this.$scope.$broadcast('SR_CATEGORY_UI_CONFIG_LOADED', categoryInfo);
                    this.getSrCategoryData(this.domain.currentSelectedCategoryRecord )
                        .then(() => {
                            if (this.domain.currentSelectedCategoryRecord) {
                                this.domain.currentSelectedCategoryRecord = this.domain.categoryListGridData.find(r => r.srCategory == this.domain.currentSelectedCategoryRecord.srCategory && r.businessUnit == this.domain.currentSelectedCategoryRecord.businessUnit);
                                let dataGrid = getGridInstance(this.categoryListGridContainer);
                                if (dataGrid) {
                                    dataGrid.selectRows(this.domain.currentSelectedCategoryRecord, false);
                                }
                                this.getSrCategoryData(this.domain.currentSelectedCategoryRecord);
                            }
                        });
                }
            });
        }
    }

    validateSrcategorySetup() {
        this.warningMessage = "";
        let riTotal = parseInt(this.piecesLotsTotal(this.riDelivPieces, this.riDelivLots));
        let riQualityTotal = parseInt(this.piecesLotsTotal(this.riWeightPieces, this.riWeightLots));
        let ncTotal = parseInt(this.piecesLotsTotal(this.ncWeightPieces, this.ncWeightLots));
        //let poTotal = parseInt(this.piecesLotsTotal(this.poDelivPieces, this.poDelivLots));
        /*
        if (this.setResetCategoryForSkipLot == 'true') {
            if (this.setOrResetFlag !== "set") {
                this.warningMessage = this.vari[0].GENERAL_SET_RADIO_WARNING_MESSAGE;
            }
            else if ((this.skipLotRequiredRating > 100 || this.skipLotRequiredRating < 0) || (!this.skipLotRequiredRating)) {
                this.warningMessage = this.vari[0].GENERAL_RATING_REQUIRED_WARNING_MESSAGE;
            }
            else if (!this.skipLotUseRating) {
                this.warningMessage = this.vari[0].GENERAL_SKIP_LOT_RATING_WARNING_MESSAGE;
            }
            else if (this.skipFrequency <= 0 || !this.skipFrequency) {
                this.warningMessage = this.vari[0].GENERAL_SKIP_LOTS_FREQUENCY_WARNING_MESSAGE;
            }
        }
        else */
        if (this.srCategory == "") {
            this.warningMessage = this.vari[0].GENERAL_SR_CATEGORY_WARNING_MESSAGE;
        } else if (riTotal !== 100) {
            this.warningMessage = this.vari[0].RECEIVING_DELIVERY_WEIGHTS_WARNING_MESSAGE;
        } else if (riQualityTotal !== 100) {
            this.warningMessage = this.vari[0].RECEIVING_QUALITY_WEIGHTS_WARNING_MESSAGE;
        } else if (ncTotal !== 100) {
            this.warningMessage = this.vari[0].NONCONFORMANCE_WEIGHTS_WARNING_MESSAGE;
        } else if (this.deliveryTotal !== 100) {
            this.warningMessage = this.vari[0].BLENDING_RATING_DELIVERY_WARNING_MESSAGE;
        } else if (this.qualityTotal !== 100) {
            this.warningMessage = this.vari[0].BLENDING_RATING_QUALITY_WARNING_MESSAGE;
        } else if (this.overallTotal !== 100) {
            this.warningMessage = this.vari[0].BLENDING_RATING_OVERALL_WARNING_MESSAGE;
        } else if ((this.qicWeightsData != null && this.qicWeightsData.length > 0) && (this.qiTotal !== 100)) {
            this.warningMessage = this.vari[0].QUALITATIVE_WEIGHTS_WARNING_MESSAGE;
        }

        if (this.warningMessage == "") {
            return true;
        } else {
            this.errorWindowDirector = this.warningMessage;
            return false;
        }
    }
    processError() {
        if (this.shouldPreventProcessError) {
            this.shouldPreventProcessError = false;
            return;
        }
        var test = this.errorWindowDirector;
        switch (this.errorWindowDirector) {
            case this.vari[0].GENERAL_SET_RADIO_WARNING_MESSAGE:
                this.warningMessage = "";
                angular.element('#genTab').trigger('click');
                break;
            case this.vari[0].GENERAL_RATING_REQUIRED_WARNING_MESSAGE:
                this.warningMessage = "";
                angular.element('#genTab').trigger('click');
                break;
            case this.vari[0].GENERAL_SR_CATEGORY_WARNING_MESSAGE://
                this.warningMessage = "";
                angular.element('#genTab').trigger('click');
                break;
            case this.vari[0].RECEIVING_DELIVERY_WEIGHTS_WARNING_MESSAGE://
                this.warningMessage = "";
                angular.element('#recTab').trigger('click');
                break;
            case this.vari[0].RECEIVING_QUALITY_WEIGHTS_WARNING_MESSAGE://
                this.warningMessage = "";
                angular.element('#recTab').trigger('click');
                break;
            case this.vari[0].NONCONFORMANCE_WEIGHTS_WARNING_MESSAGE://
                this.warningMessage = "";
                angular.element('#ncTab').trigger('click');
                break;
            case this.vari[0].BLENDING_RATING_DELIVERY_WARNING_MESSAGE://
                this.warningMessage = "";
                angular.element('#blendTab').trigger('click');
                break;
            case this.vari[0].BLENDING_RATING_QUALITY_WARNING_MESSAGE://
                this.warningMessage = "";
                angular.element('#blendTab').trigger('click');
                break;
            case this.vari[0].BLENDING_RATING_OVERALL_WARNING_MESSAGE://
                this.warningMessage = "";
                angular.element('#blendTab').trigger('click');
                break;
            case this.vari[0].PO_DELIVERY_WEIGHTS_WARNING_MESSAGE://
                this.warningMessage = "";
                angular.element('#pordTab').trigger('click');
                break;
            case this.vari[0].QUALITATIVE_WEIGHTS_WARNING_MESSAGE://
                this.warningMessage = "";
                angular.element('#qualTab').trigger('click');
                break;
        }
    }

    piecesLotsTotal(pieces, lots) {
        let total = pieces + lots;
        return total;
    }

    checkSupplierCategoryName() {
        const category = this.srCategory.toUpperCase();
        if (this.domain.lastCheckedSupplierCategory != category) {
            this.domain.lastCheckedSupplierCategory = category;
            let params = {
                "loginId":          this.userData.loginId,
                "businessUnit":     this.userData.businessUnit,
                "supplierCategory": category
            };
            this.supplierCategoryService.checkForDupplicateCategory(params).then(data => {
                $log.info('checkForDupplicateCategory: ', data);
                this.dupplicateCategoryResponse = {};
                this.dupplicateCategoryResponse = data;
                if (this.dupplicateCategoryResponse.isActiveCategoryExist) {
                    this.warningMessage = this.vari[0][data.message];
                    angular.element('#warningMess').modal('show');
                    this.lastCheckedSupplierCategory = '';
                } else if (this.dupplicateCategoryResponse.isInActiveCategoryExist) {
                    this.dupplicateCategotWarningMessage = this.vari[0][data.message];
                    angular.element('#dupplicateCategotyModal').modal('show');
                    this.srCategoryRevision = lodash.get(this, "dupplicateCategoryResponse.supplierCategory.srCategoryRev", "");
                } else {
                    this.srCategoryRevision = "";
                }
            });
        }
    }

    loadCategoryInfo() {
        this.srCategorySpecificData.supplierCategory = this.dupplicateCategoryResponse.supplierCategory;
        this.srCategorySpecificData.srCategoryComment = this.dupplicateCategoryResponse.srCategoryComment;
        this.srCategorySpecificData.deliveryScale = this.dupplicateCategoryResponse.deliveryScale;
        this.srCategorySpecificData.ncScale = this.dupplicateCategoryResponse.ncScale;
        this.srCategorySpecificData.srPoScale = this.dupplicateCategoryResponse.srPoScale;
        this.srCategorySpecificData.srQicWeights = this.dupplicateCategoryResponse.srQicWeights;
        this.srCategorySpecificData.dispositionCodes = this.dupplicateCategoryResponse.dispositionCodes;
        this.srCategorySpecificData.supplierCategoryHist = [];
        this.updateCategoryInfo();
    }

    setDefaultValues() {
        this.srCertFromSmPn = "S";
        this.calcActiveOrCal = "A";
        this.dormantInactiveMonths = 24;
        this.caPoints = 5;
        this.winOrScaleDel = "Window";
        this.earlyShipDays = 999;
        this.lateShipDays = 3;
        this.useRecDatePromised = "T";
        this.nullDateOntime = "T";
        this.riWeightPieces = 100;
        this.riDelivPieces = 100;
        this.ncWeightPieces = 100;
        this.receivingDeliveryWeight = 70;
        this.poLineDeliveryWeight = 30;
        this.qualitativeAnalysisWeight = 10;
        this.finalNcRatingWeight = 70;
        this.qca = 20;
        this.rriDel = 30;
        this.poLineDeliveryWeightOverall = 10;
        this.qualitativeAnalysisWeightOverall = 5;
        this.finalNcRatingWeightOverall = 45;
        this.rca = 10;
        this.pnValidate = "L";
        this.capabilityValidate = "O";
        this.domain.srCategorySpecificData.supplierCategory.vendorTypeValidate = "O";
        this.commodityValidate = "O";
        this.partStatusEffectiveFrom = "T";
        this.partStatusEffectiveTo = "T";
        this.alertUseRate = "Q01";
        this.gblDlvrPrfmTrgt = 95;
        this.gblQltyPrfmTrgt = 98;
        this.poRateMethod = "Window";
        this.poEarlyShipDays = 999;
        this.poLateShipDays = 3;
        this.usePoDatePromised = "T";
        this.poNullDateOntime = "T";
        this.caStatusRate = "CLS";
        this.parentVNumberValidate = "O";
        this.lockParentVNumberFld = "F";
        //this.poDelivPieces = 100;
        this.qualitativeTotal(this.qicWeightsData);
    }

    onDefaultContact1Blur() {
        this.validateInternalContact("defaultInternalContact1");
    }

    onDefaultContact2Blur() {
        this.validateInternalContact("defaultInternalContact2");
    }

    onCarryOverPrevMonthNoActivity() {
        if ((this.carryoverForNoActiv == "T") && (this.valueForNoActiv != "") && (this.valueForNoActiv != 0)) {
            this.valueForNoActiv = "";
            this.isSrCategroyUpdated = true;
        }
    }

    onCarryOverPrevMonthNoReceipt() {
        if ((this.carryoverForNoRecpt == "T") && (this.valueForNoRecpt != "") && (this.valueForNoActiv != 0)) {
            this.valueForNoRecpt = "";
            this.isSrCategroyUpdated = true;
        }
    }

    isSingleCase(value) {
        if ( value == value.toUpperCase() ) {
            return null;
        } else if ( value == value.toLowerCase() ) {
            return null;
        } else {
            return this.vari[0].INVALID_MIXED;
        }
    }

    validateInternalContact(id) {
        if ( this[id] ) {
            // Check for mixed case
            this.warningMessage = this.isSingleCase(this[id]);
            if ( this.warningMessage ) {
                this[id] = "";
                angular.element('#warningMess').modal('show');
            } else {
                let params = {
                    "loginId": this[id]
                };
                this.dataService.validateAssignToData(params).then(data =>{
                    $log.info('validateInternalContact', data);
                    if (data.data.message) {
                        this[id] = "";
                        this.warningMessage = this.vari[0][data.data.message];
                        angular.element('#warningMess').modal('show');
                    }
                });
            }
        }
    }

    updateField(toValue) {
        this.isSrCategroyUpdated = true;
        this.domain.dataModified();
        this.domain.setOriginalSrCategorySpecificData(this.domain.srCategorySpecificData);
    }

    updateRecDate(id) {
        switch (id) {
            case "dateScheduled":
                this.useRecDateScheduled = 'T';
                this.useRecDatePromised = 'F';
                this.useRecDateMRP = 'F';
                break;
            case "datePromised":
                this.useRecDateScheduled = 'F';
                this.useRecDatePromised = 'T';
                this.useRecDateMRP = 'F';
                break;
            case "dateMRP":
                this.useRecDateScheduled = 'F';
                this.useRecDatePromised = 'F';
                this.useRecDateMRP = 'T';
                break;
        }
        this.updateField();
    }

    updatePoDate(id) {
        switch (id) {
            case "dateScheduled":
                // this.usePoDateScheduled = 'T';
                this.usePoDatePromised = 'F';
                this.usePoDateMRP = 'F';
                break;
            case "datePromised":
                this.usePoDateScheduled = 'F';
                // this.usePoDatePromised = 'T';
                this.usePoDateMRP = 'F';
                break;
            case "dateMRP":
                this.usePoDateScheduled = 'F';
                this.usePoDatePromised = 'F';
                // this.usePoDateMRP = 'T';
                break;
        }
        this.updateField();
    }

    openListTab(event1) {
        $log.info("openListTab event:", event1);
        this.uiConfigTabActive = false;
        this.UpdateWarningMessage = "";
        this.isSrCategroyUpdated = (this.isRecScaleUpdating || this.isNcScaleUpdating || this.isPoScaleUpdating || this.isQicWeightsUpdating || this.isCommentsUpdating || this.isAttachmentUpdating) ? true : this.isSrCategroyUpdated;
        $log.info("isSrCategroyUpdated:", this.isSrCategroyUpdated);
        if (this.domain.isCategoryCreating || this.domain.dataEdited || this.isLanguageEdited()) {
            let warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            if (event1) {
                event1.preventDefault();
            }
        } else if (this.isSrCategroyUpdated) {
            if (event1) {
                event1.preventDefault();
            }
            this.UpdateWarningMessage = this.vari[0].SUPPLIER_CATEGORY_MODIFIED_WARNING_MESSAGE;
            angular.element('#SrCatUpdateWarningMess').modal('show');
        } else {
            this.$state.go("app.suppliercategory");
            this.$timeout(()=> {
                openTab(event1, 'list');
            }, 300);
        }
        this.activateListTab();
    }

    activateListTab() {
        this.firstLoad = true;
        if (!this.domain.originalCategoryListGridData) {
            this.domain.originalCategoryListGridData = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalCategoryListGridData.slice(),
            "paginate": false
        });
        this.domain.categoryListGridData = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.categoryListGridContainer );
        dataGrid.selectRows(this.domain.currentSelectedCategoryRecord, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
        });
    }

    openHistoryTab(event2) {
        this.uiConfigTabActive = false;
        let dataGrid = getGridInstance(this.historyGridContainer);
        this.$state.go("app.suppliercategory");
        this.$timeout(()=> {
            dataGrid.refresh();
            openTab(event2, 'history');
        }, 300);
    }

    donotUpdateSrCat(event) {
        //angular.element('#lstTab').trigger('click');
        this.setUpdatingFlagsToFalse();
        if (this.goingToState) {
            angular.element('#SrCatUpdateWarningMess').modal('hide');
            this.$state.go(this.goingToState);
        } else {
            this.srCategorySpecificData = this.domain.srCategorySpecificData;
            this.updateCategoryInfo();
            openTab(event, 'list');
        }
    }

    setUpdatingFlagsToFalse() {
        this.isSrCategroyUpdated = false;
        this.isRecScaleUpdating = false;
        this.isNcScaleUpdating = false;
        this.isPoScaleUpdating = false;
        this.isQicWeightsUpdating = false;
        this.isCommentsUpdating = false;
        this.isAttachmentUpdating = false;
    }

    refreshUpdatedGrids() {
        if (this.isQicWeightsUpdating) {
            let dataGrid = getGridInstance(this.qicWeightsGridContainer);
            dataGrid.refresh();
        }
    }

    commentUpdated() {
        this.isCommentsUpdating = true;
    }

    acceptSkiplotWarning() {
        angular.element('#skiplotWarningMess').modal('hide');
        this.$state.go('app.suppliercategory', {}, { "reload": 'app.suppliercategory' });
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":

                $log.info("goingtostate=", super.getGoingToState());
                this.goingToState = super.getGoingToState();
                doLogout = false;
                break;
            // case "tip:download":
            //     if (this.resultAttachSettings.viewingDoc || this.instructionAttachSettings.viewingDoc || this.auditorsRemarksAttachSettings.viewingDoc) {
            //         this.resultAttachSettings.viewingDoc = false;
            //         this.instructionAttachSettings.viewingDoc = false;
            //         this.auditorsRemarksAttachSettings.viewingDoc = false;
            //         doLogout = false;
            //     }
            //     break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                this.validateAndSaveSrCategory();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    drilldownHistoryRevisedBy(index) {
        let datagrid = getGridInstance(this.historyGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownEmailRecipientLoginId(index) {
        let datagrid = getGridInstance(this.historyGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.ratingAlertUser, this.vari[0].EMAIL_RECIPIENT_LOGINID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownInternalContact1(index) {
        let datagrid = getGridInstance(this.historyGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.defaultInternalContact1, this.vari[0].INTERNAL_CONTACT, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownInternalContact2(index) {
        let datagrid = getGridInstance(this.historyGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.defaultInternalContact2, this.vari[0].INTERNAL_CONTACT2, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    openLoginIdFindForm(findFromData, selectedTab, tabElementId) {
        this.loginIdFindFromData = findFromData;
        this.selectedTab = selectedTab;
        this.tabElementId = tabElementId;

        this.findFormLoaded.loginId = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this, false);
            this.unhideBackgroundTab(tabElementId, selectedTab);
            angular.element('#loginIdQuery').on('hide.bs.modal', () => {
                angular.element('#' + this.selectedTab).trigger('click');
                angular.element('#loginIdQuery').on('hide.bs.modal', () => {
                });
            });
        }, 0);
    }

    loginIdFindFormGridClickOK(selectedRowsData) {
        angular.element("#loginIdQuery").modal("hide");
        if (selectedRowsData && selectedRowsData.length > 0) {
            this[this.loginIdFindFromData] = selectedRowsData[0].loginId;
            this.updateField();
        }

        angular.element('#' + this.selectedTab).trigger('click');
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.commentUpdated();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isSrSetupReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.comment',
            "readOnly": 'vm.domain.isSrSetupReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.categoryListGridData[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.categoryListGridData[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.categoryListGridData[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.categoryListGridData.length - 1;
        this.setRecord(this.domain.categoryListGridData[this.domain.currentRecordIndex]);
    }

    setRecord(record) {
        this.domain.currentSelectedCategoryRecord = record;
        this.updateGridRow();
        this.getSrCategoryData(record).then(() => {
            this.$scope.$broadcast('SR_CATEGORY_UI_CONFIG_LOADED');
        });
    }

    allowPrev () {
        return this.domain.categoryListGridData && this.domain.categoryListGridData.length > 1 && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 && !this.isLanguageEdited();
    }

    allowNext () {
        return this.domain.categoryListGridData && this.domain.saveDataDisable && !this.isLanguageEdited()
            && this.domain.currentRecordIndex < ( this.domain.categoryListGridData.length - 1 ) && this.domain.categoryListGridData.length > 1;
    }

    openClickedTab($event, tabId) {
        switch (tabId) {
            case 'list':
                this.openListTab($event);
                break;
            case 'history':
                this.openHistoryTab($event);
                break;
            case 'uiConfig':
                this.uiConfigTabActive = true;
                angular.element('#generalUiConfig').trigger('click');
                openTab($event, tabId);
                this.$state.go('app.suppliercategory.suppliercategoryuiconfig.general');
                break;
            default:
                this.uiConfigTabActive = false;
                this.$state.go("app.suppliercategory");
                this.$timeout(()=> {
                    openTab($event, tabId);
                }, 300);
                break;
        }
    }

    goingToUiConfigStates() {
        return (this.goingToState.includes('app.suppliercategory.suppliercategoryuiconfig.general')
            || this.goingToState.includes('app.suppliercategory.suppliercategoryuiconfig.address')
            || this.goingToState.includes('app.suppliercategory.suppliercategoryuiconfig.reportsetup')
            || this.goingToState.includes('app.suppliercategory.suppliercategoryuiconfig.surveyresult')
            || this.goingToState.includes('app.suppliercategory.suppliercategoryuiconfig.currentrating'));
    }

    goingToSelfState() {
        return this.goingToState.includes('app.suppliercategory');
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedCategoryRecord = null;
        let dataGrid = getGridInstance(this.categoryListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.categoryListGridData.indexOf(this.domain.currentSelectedCategoryRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.categoryListGridData.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedCategoryRecord = this.domain.categoryListGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    isSrSetupReadOnly() {
        return this.domain.srCategorySpecificData &&
        this.domain.srCategorySpecificData.supplierCategory &&
        this.domain.srCategorySpecificData.supplierCategory.businessUnit != this.userData.businessUnit;
    }

    setSrCategoryInQicWeight() {
        if (this.isQicWeightsUpdating && this.qicWeightsData && this.qicWeightsData.length > 0) {
            this.qicWeightsData.forEach(item => {
                if (this.isNullOrEmptyString(item.srCategory)) {
                    item.srCategory = lodash.toUpper(this.srCategory);
                }
            });
        }
    }
}

export default SupplierCategoryController;
