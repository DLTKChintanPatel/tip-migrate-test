// LINT_TAG B5226C86E320DD673F75D6CCBF984BC01A73D5C11CE048AAF73D99947FDAF944
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';
import { openProductGroupFindForm } from '../../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';
import { openFactoryFindForm } from '../../../common/factoryFindForm/factoryFindForm.controller';
import { openCommodityFindForm } from '../../../common/commodityFindForm/commodityFindForm.controller';
import { openPartCriticalityFindForm } from '../../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ItemMasterPartNumber extends ItemMasterController {
    constructor(itemMasterPartNumberService, dataService, $state, itemmasterdomain, itemMasterService, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('itemMasterPartNumber', dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterPartNumberService = itemMasterPartNumberService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state;

        var self = this;

        $scope.$on('tip:logout', () => {
            $log.info("itemMasterPartNumber tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('UPDATE_DOMAIN_OBJ', function (event, arg) {
            self.updateDomainItemMasterObjectOnTabChange();
        });

        $scope.$on('CREATE_NEW_RECORD', function (event, arg) {
            self.createNewRecord();
            setTimeout(function () {
                $("#partNumber").focus();
            }, 300);
        });

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function (event, arg) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        });

        $scope.$on( 'LOAD_ITEM_MASTER_HOLD_DATA', function ( event, arg ) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        } );

        this.mslLevelArray = [ '', '1', '2', '3', '3a', '4', '5', '5a', '6' ];

        this.cureTypeArray = [
            {
                "displayValue": this.getVariMessage('N_A'),
                "displayKey":   'N/A'
            },
            {
                "displayValue": this.getVariMessage('SINGLE_CURE'),
                "displayKey":   'Single Cure'
            },
            {
                "displayValue": this.getVariMessage('MULTIPLE_CURE'),
                "displayKey":   'Multiple Cure'
            },
        ];

        this.itemTypeArray = [
            {
                "displayValue": this.getVariMessage('ENGINEERING'),
                "displayKey":   'E'
            },
            {
                "displayValue": this.getVariMessage('MANUFACTURING'),
                "displayKey":   'M'
            },
            {
                "displayValue": this.getVariMessage('PHANTOM'),
                "displayKey":   'P'
            },
            {
                "displayValue": this.getVariMessage('REPAIR'),
                "displayKey":   'R'
            },
        ];

        this.softwareTypeArray = [
            {
                "displayValue": this.getVariMessage('N_A'),
                "displayKey":   'N'
            },
            {
                "displayValue": this.getVariMessage('CSC'),
                "displayKey":   'C'
            },
            {
                "displayValue": this.getVariMessage('CSCI'),
                "displayKey":   'I'
            }
        ];

        this.itemmasterdomain.createNewDisable = false;
        this.itemmasterdomain.deleteDisable = false;

        this.isDataModified = false;
        this.loadDataOnScreen();
        this.getSnSetUp();
    }

    loadDataOnScreen() {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? angular.copy(this.itemmasterdomain.modifiedItemMasterRecord) : angular.copy(this.itemmasterdomain.selectedListRow);
        if (this.itemmasterdomain.recordCreationInProcess) {
            this.createNewRecord();
        }
        if (this.itemMasterRecord) {
            this.critDate = this.dateToFrmtDateDetailed(this.itemMasterRecord.critDate);
            this.dateModified = this.itemMasterRecord.dateModified ? this.frmtDateToDate(this.itemMasterRecord.dateModified) : null;
            this.updateHeaderInfo(this.itemMasterRecord);
        }
        this.manageScreenAccess();
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
    }

    manageScreenAccess() {
        this.isScreenReadOnly = false;
        if (this.isFromUIConfig) {
            this.isScreenReadOnly = true;
        }
        this.itemmasterdomain.saveDataDisable = this.itemmasterdomain.modifiedItemMasterRecord || this.itemmasterdomain.recordCreationInProcess ? false : true;
        if (this.itemmasterdomain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.itemmasterdomain.deleteDisable = true;
            if (this.itemmasterdomain.accessType != "E") {
                this.itemmasterdomain.createNewDisable = true;
                this.itemmasterdomain.deleteDisable = true;
            }
        } else if (this.itemmasterdomain.modifiedItemMasterRecord) {
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true;
        }
        this.handleBUSynchronizationParam();
    }

    convertStringToBoolean(property) {
        return property == "T" ? true : false;
    }

    convertBooleanPropertiesToString(property) {
        return property == true ? "T" : "F";
    }

    handleBUSynchronizationParam() {
        this.syncFieldEnabled = false;
        if (this.itemMasterRecord) {
            if (this.userData.businessUnit != this.itemMasterRecord.businessUnit && this.itemMasterRecord.RStatus == "A"
                && this.userData.businessUnitObj.buIsMasterBu == "T" && this.itemmasterdomain.buObject.allowMassUpdateItemMaster == "T"
                && this.itemmasterdomain.accessType == "E") {
                this.syncFieldEnabled = true;
            } else if (this.userData.businessUnit == this.itemMasterRecord.businessUnit && this.itemMasterRecord.RStatus == "A" && this.itemmasterdomain.accessType == "E") {
                this.syncFieldEnabled = true;
            }
        }
    }

    updateDomainItemMasterObjectOnTabChange() {
        if (this.itemMasterRecord) {
            if (this.isDataModified && (!this.isScreenReadOnly || this.syncFieldEnabled)) {
                // this.assignBooleanFieldToStringProperty();
                // this.itemMasterRecord.dateExpires = this.dateToFrmtDate( this.itemMasterRecord.dateExpires );
                this.itemmasterdomain.modifiedItemMasterRecord = this.itemMasterRecord;
            } else {
                this.itemmasterdomain.modifiedItemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? this.itemmasterdomain.modifiedItemMasterRecord : null;
            }
        }
    }

    dataChanged() {
        if (!this.dataLoading && (!this.isScreenReadOnly || this.syncFieldEnabled)) {
            this.isDataModified = true;
            this.itemmasterdomain.saveDataDisable = false;
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true;
            this.enableDisableFields();
        }
    }

    createNewRecord() {
        this.dataLoading = false;
        this.itemmasterdomain.deleteDisable = true;
        this.itemmasterdomain.createNewDisable = true;
        this.itemMasterRecord = {};
        this.itemMasterRecord.RStatus = "A";
        this.itemMasterRecord.rStatus = "A";
        this.itemMasterRecord.partNumber = "";
        this.itemMasterRecord.partRevision = "";
        this.itemMasterRecord.partDesc = "";
        this.itemMasterRecord.partCriticalityCode = "";
        this.itemMasterRecord.unitOfMeasure = "";
        this.itemMasterRecord.commRefNum = "";
        this.itemMasterRecord.receivingOpportunityCount = 1;
        this.itemMasterRecord.partStdCost = null;
        this.itemMasterRecord.classCode = "";
        this.itemMasterRecord.invCode = "";
        this.itemMasterRecord.partGroup = "";
        this.itemMasterRecord.factoryCode = "";
        this.itemMasterRecord.routeCodeSn = "";
        this.itemMasterRecord.routingNumber = null;
        this.itemMasterRecord.nationalStockNumber = "";
        this.itemMasterRecord.partBuyer = "";
        this.itemMasterRecord.partPlanner = "";
        this.itemMasterRecord.productGroup = "";
        this.itemMasterRecord.productSubgroup = "";
        this.itemMasterRecord.drawingNumber = "";
        this.itemMasterRecord.mslLevel = '1';
        this.itemMasterRecord.timeControlledItem = "F";
        this.itemMasterRecord.lifeCycleDuration = null;
        this.itemMasterRecord.traceBySerialNumber = "F";
        this.itemMasterRecord.traceByLotCode = "F";
        this.itemMasterRecord.traceByDateCode = "F";
        this.itemMasterRecord.traceByReceiverNumber = "F";
        this.itemMasterRecord.traceByShelfLife = "F";
        this.itemMasterRecord.traceByHeatCode = "F";
        this.itemMasterRecord.traceByWorkOrder = "F";
        this.itemMasterRecord.traceByTraceCode = "F";
        this.itemMasterRecord.traceByUid = "F";
        this.itemMasterRecord.traceByInventoryItemNumber = "F";
        this.itemMasterRecord.shelfLife = 0;
        this.itemMasterRecord.itemType = "E";
        this.itemMasterRecord.appliesToFracas = "F";
        this.itemMasterRecord.hazmatControlled = "F";
        this.itemMasterRecord.softwareRequired = "F";
        this.itemMasterRecord.configurationRequired = "F";
        this.itemMasterRecord.msdsNumber = "";
        this.itemMasterRecord.softwareType = "N";
        this.itemMasterRecord.lineReplaceableUnit = "F";
        this.itemMasterRecord.cotsItem = "F";
        this.itemMasterRecord.customerReportable = "F";
        this.itemMasterRecord.autoGenSerialNumber = "O";
        this.itemMasterRecord.serialNumberUniqueness = "P";// Based on SNSETUP
        this.itemMasterRecord.startingSerialNumber = "";
        this.itemMasterRecord.lastSerialNumberUsed = "";
        this.itemMasterRecord.endingSerialNumber = "";
        this.itemMasterRecord.patternNumber = "";
        this.itemMasterRecord.promptCustSnInfo = "F";
        this.itemMasterRecord.allowQtyGreaterThanOne = "F";
        this.itemMasterRecord.externallyManaged = "F";
        this.itemMasterRecord.manageByAssetNumber = "F";
        this.itemMasterRecord.allowSnSpecialChars = "F";
        this.itemMasterRecord.allowDupLlForAQty = "F";
        this.itemMasterRecord.allowDupLlForQty = null;
        this.itemMasterRecord.proprietary = "F";
        this.itemMasterRecord.countryCode = "";
        this.itemMasterRecord.tariffCode = "";
        this.itemMasterRecord.designAuthority = "";
        this.itemMasterRecord.prvntWoCloseOpenIp = this.userData.businessUnitObj.prvntWoCloseOpenIp;
        this.itemMasterRecord.prvntWoCloseOpenNc = this.userData.businessUnitObj.prvntWoCloseOpenNc;
        this.itemMasterRecord.prvntWoCloseMissingConfig = this.userData.businessUnitObj.prvntWoCloseMissingConfig;
        this.itemMasterRecord.prvntWoCloseIncompConfig = this.userData.businessUnitObj.prvntWoCloseIncompConfig;
        this.itemMasterRecord.prvntWoCloseDeviceConfig = this.userData.businessUnitObj.prvntWoCloseDeviceConfig;
        this.itemMasterRecord.prvntWoCloseRoutedQty = this.userData.businessUnitObj.prvntWoCloseRoutedQty;
        this.itemMasterRecord.classKDefectLimit = 0;
        this.itemMasterRecord.excessiveReworkLimit = 0;
        this.itemMasterRecord.excessiveDeliddingLimit = 0;
        this.itemMasterRecord.itemMake = "T";
        this.itemMasterRecord.itemBuy = "F";
        this.itemMasterRecord.itemCfeGfe = "F";
        this.itemMasterRecord.riPlanningRequired = "F";
        this.itemMasterRecord.inspRequired = "T";
        this.itemMasterRecord.partIsOnHold = "F";
        this.itemMasterRecord.released = "F";
        this.itemMasterRecord.dateModified = null;
        this.itemMasterRecord.whoModified = this.userData.loginId;
        this.itemMasterRecord.businessUnit = this.userData.businessUnit;
        this.itemMasterRecord.gitemMasterPk = 0;
        this.itemMasterRecord.cureType = 'N/A';
        this.itemMasterRecord.requalificationLimit = 0;
        this.itemMasterRecord.tcmOverConsumptionVld = "N";
        this.itemMasterRecord.sendBuyerMatOverConsNotif = "F";
        this.itemMasterRecord.requireManufactureDate = "F";
        this.itemMasterRecord.warnDaysPastManufacture = 0;
        this.itemMasterRecord.suppressMatAllocToHost = "F";
        this.itemMasterRecord.lifeLimitDays = 0;
        this.setSerialNumberUniquess();
        this.updateHeaderInfo(this.itemMasterRecord);
        this.dataChanged();
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsRevisionView = {
            "connectWith": '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsDurationView = {
            "connectWith": '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsTraceView = {
            "connectWith": '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsExtraView = {
            "connectWith": '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.receiving = false;
                }
            }
        };

        if (!this.userData.isWebAdmin || !this.isFromUIConfig) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true,
            };
            this.sortableOptionsGeneralView = {
                "disabled": true,
            };
            this.sortableOptionsRevisionView = {
                "disabled": true,
            };
            this.sortableOptionsDurationView = {
                "disabled": true,
            };
            this.sortableOptionsTraceView = {
                "disabled": true,
            };
            this.sortableOptionsExtraView = {
                "disabled": true
            };
        }
    }

    updateViews() {
        $log.info('updateViews');
        this.formatDate();
        this.populateCodes(this.lookUpUIElementById);
        this.itemMasterRecordOrig = angular.copy(this.itemMaster);
        this.assignViewDataSources(this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.adminadminDrawerView);
    }

    /**Set screen in view only mode */
    setScreenViewOnly(canEditThisStatus) {
        this.setIsStatusViewOnly(true, canEditThisStatus);
        // $('#ncSummary').attr('contenteditable', false);
        // setTimeout(()=>{
        //     if (this.customDataDivArray) {
        //         this.customDataDivArray.map(e =>{
        //             $("#" + e).attr('contenteditable', false);
        //         });
        //     }
        // });
        let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.adminDrawerView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
        if (this.ncData.message) {
            this.warningMessage = this.ncData.message;
            angular.element('#warningMessNcIdent').modal('show');
        }
    }

    isElementValid(element) {
        $log.info("isElementValid --> " + element);

        if (element.isRequired &&
            ((element.isCustomElement && this.isNullOrEmpty(this.customElementData[element.bindValue])) ||
                (!element.isCustomElement && element.elementType !== 'number' && this.isNullOrEmpty(this.ncRecord[element.id])) ||
                (
                    !element.isCustomElement && element.elementType == 'number' &&
                    (
                        ((element.minimum == null || element.minimum == undefined) && (this.ncRecord[element.bindValue] == undefined || this.ncRecord[element.bindValue] <= 0)) ||
                        (typeof element.minimum === 'number' && (this.ncRecord[element.bindValue] == undefined || this.ncRecord[element.bindValue] < element.minimum))
                    )))) {
            this.lookUpUIElementById[element.id].drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                }
                if (element.isCustomElement) {
                    this.warningMessage = this.warningMessage.replace("%1%", element.label);
                } else {
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][element.displayLabelID]);
                }
                this.focusId = element.id;
            }
        } else {
            this.lookUpUIElementById[element.id].drawRedBorder = false;
        }
    }

    validateRequiredFields() {
        return this.$q((resolve, reject) => {
            this.validData = true;
            this.focusId = "";

            this.generalView.forEach(element => {
                this.isElementValid(element);
            });

            this.revisionView.forEach(element => {
                this.isElementValid(element);
            });

            this.durationView.forEach(element => {
                this.isElementValid(element);
            });

            this.traceView.forEach(element => {
                this.isElementValid(element);
            });

            this.extraView.forEach(element => {
                this.isElementValid(element);
            });

            if (!this.validData) {
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    resolve(false);
                });
            } else {
                resolve(true);
            }
        });
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        //let self = this;
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     'IM',
                "typeRev":      this.uiConfig.typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.quantityView, uiLayoutObj.generalView, uiLayoutObj.partView, uiLayoutObj.adminDrawerView, uiLayoutObj.popupView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.NCDrawView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.quantityView) {
                            this.quantityView = this.mergeUiLayout(uiLayoutObj.quantityView, this.quantityView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.generalView) {
                            this.generalView = this.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.partView) {
                            this.partView = this.mergeUiLayout(uiLayoutObj.partView, this.partView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.popupView) {
                            this.popupView = this.mergeUiLayout(uiLayoutObj.popupView, this.popupView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + this.uiConfig.typeCode);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.NCDrawView);
                let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.NCDrawView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.manageScreenAccess();
                this.enableDisableFields();
                if (this.isFromUIConfig) {
                    this.uiConfigSetup(); //Only for NcType maintenance
                }
                // this.loadCustomElementsData();
                this.updateViews();
                // this.showHideQtySection();
            });
        });
    }

    // Look at code starting from here on Friday
    /** Set element state based on NC type */
    setElementState(element, readOnlyValue, validateValue, forceRequired, editWoRevValue) {
        if (readOnlyValue == 'T' || this.isScreenReadOnly) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !(editWoRevValue && editWoRevValue == 'T');
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isViewOnlyUser = this.itemmasterdomain.accessType != 'E';

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.adminDrawerView.length; i++) {
                let hiddenElement = this.adminDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById[element].isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = angular.copy(this.lookUpUIElementById[element]);
                delete this.lookUpUIElementById[element];
                elmentToMove.isVisible = true;
                this.generalView = this.generalView.filter(function (el) {
                    return el.id != element;
                });
                this.revisionView = this.revisionView.filter(function (el) {
                    return el.id != element;
                });
                this.durationView = this.durationView.filter(function (el) {
                    return el.id != element;
                });
                this.traceView = this.traceView.filter(function (el) {
                    return el.id != element;
                });
                this.extraView = this.extraView.filter(function (el) {
                    return el.id != element;
                });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    /** Set element state based on NC type */
    setElementStateSyncField(element, readOnlyValue, validateValue, forceRequired, editWoRevValue) {
        if (readOnlyValue == 'T' || (this.isScreenReadOnly && !this.syncFieldEnabled)) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !(editWoRevValue && editWoRevValue == 'T');
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isViewOnlyUser = this.itemmasterdomain.accessType != 'E';

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.adminDrawerView.length; i++) {
                let hiddenElement = this.adminDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById[element].isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = angular.copy(this.lookUpUIElementById[element]);
                delete this.lookUpUIElementById[element];
                elmentToMove.isVisible = true;
                this.generalView = this.generalView.filter(function (el) {
                    return el.id != element;
                });
                this.revisionView = this.revisionView.filter(function (el) {
                    return el.id != element;
                });
                this.durationView = this.durationView.filter(function (el) {
                    return el.id != element;
                });
                this.traceView = this.traceView.filter(function (el) {
                    return el.id != element;
                });
                this.extraView = this.extraView.filter(function (el) {
                    return el.id != element;
                });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        this.setElementState("partNumber", this.itemMasterRecord.gitemMasterPk > 0 ? "T" : this.uiConfig.lockPartNumber, this.uiConfig.validatePartNumber, "F");
        this.setElementState("partRevision", this.uiConfig.lockPartRevision, this.uiConfig.validatePartRevision, "F");
        this.setElementState("partIsOnHold", this.uiConfig.lockPartIsOnHold, this.uiConfig.validatePartIsOnHold, "F");
        this.setElementState("partBuyer", this.uiConfig.lockPartBuyer, this.uiConfig.validatePartBuyer, "F");
        this.setElementState("partPlanner", this.uiConfig.lockPartPlanner, this.uiConfig.validatePartPlanner, "F");
        this.setElementState("partDesc", this.uiConfig.lockPartDesc, this.uiConfig.validatePartDesc, "F");
        this.setElementState("prodGroup", this.uiConfig.lockProdGroup, this.uiConfig.validateProdGroup, "F");
        this.setElementState("productSubgroup", this.uiConfig.lockProductSubgroup, this.uiConfig.validateProductSubgroup, "F");
        this.setElementStateSyncField("drawingNumber", this.uiConfig.lockDrawingNumber, this.uiConfig.validateDrawingNumber, "F");
        this.setElementState("mslLevel", this.uiConfig.lockMslLevel, this.uiConfig.validateMslLevel, "F");
        this.setElementState("partCriticalityCode", this.uiConfig.lockPartCriticalityCode, this.uiConfig.validatePartCriticalityCode, "F");
        this.setElementState("unitOfMeasure", this.uiConfig.lockUnitOfMeasure, this.uiConfig.validateUnitOfMeasure, "F");
        this.setElementState("commRefNum", this.uiConfig.lockCommRefNum, this.uiConfig.validateCommRefNum, "F");
        this.setElementState("recevingOpportunityCount", this.uiConfig.lockRecevingOpportunityCount, this.uiConfig.validateRecevingOpportunityCount, "F");
        this.setElementState("partStdCost", this.uiConfig.lockPartStdCost, this.uiConfig.validatePartStdCost, "F");
        this.setElementState("modelNumber", this.uiConfig.lockModelNumber, this.uiConfig.validateModelNumber, "F");
        this.setElementState("classCode", this.uiConfig.lockClassCode, this.uiConfig.validateClassCode, "F");
        this.setElementStateSyncField("invCode", this.uiConfig.lockInvCode, this.uiConfig.validateInvCode, "F");
        this.setElementStateSyncField("partGroup", this.uiConfig.lockPartGroup, this.uiConfig.validatePartGroup, "F");
        this.setElementState("factoryCode", this.uiConfig.lockFactoryCode, this.uiConfig.validateFactoryCode, "F");
        this.setElementState("routeCodeSn", this.uiConfig.lockRouteCodeSn, this.uiConfig.validateRouteCodeSn, "F");
        this.setElementState("routeNumber", this.uiConfig.lockRouteNumber, this.uiConfig.validateRouteNumber, "F");
        this.setElementState("nationalStockNumber", this.uiConfig.lockNationalStockNumber, this.uiConfig.validateNationalStockNumber, "F");
        this.setElementState("manufacturingPlanRequired", this.uiConfig.lockManufacturingPlanRequired, this.uiConfig.validateManufacturingPlanRequired, "F");
        this.setElementState("planningApprovalType", this.domain.headerData.manufacturingPlanRequired == 'no' ? "T" : this.uiConfig.lockPlanningApprovalType, this.uiConfig.validatePlanningApprovalType, "F");
        this.setElementState("limitEditUserToChangeInventoryStatusOnly", this.uiConfig.lockLimitEditUserToChangeInventoryStatusOnly, this.uiConfig.validateLimitEditUserToChangeInventoryStatusOnly, "F");
        this.setElementState("timeControlledItem", this.uiConfig.lockTimeControlledItem, this.uiConfig.validateTimeControlledItem, "F");
        this.setElementState("lifeCycleDuration", this.uiConfig.lockLifeCycleDuration, this.uiConfig.validateLifeCycleDuration, "F");
        this.setElementState("shelfLife", this.uiConfig.lockShelfLife, this.uiConfig.validateShelfLife, "F");
        this.setElementState("shelfLifeWarningDays", this.uiConfig.lockShelfLifeWarningDays, this.uiConfig.validateShelfLifeWarningDays, "F");
        this.setElementState("shelfLifeDaysWip", this.uiConfig.lockShelfLifeDaysWip, this.uiConfig.validateShelfLifeDaysWip, "F");
        this.setElementState("lifeLimitDays", this.uiConfig.lockLifeLimitDays, this.uiConfig.validateLifeLimitDays, "F");
        this.setElementState("requireManufactureDate", this.uiConfig.lockRequireManufactureDate, this.uiConfig.validateRequireManufactureDate, "F");
        this.setElementState("warnDaysPastManufacture", this.uiConfig.lockWarnDaysPastManufacture, this.uiConfig.validateWarnDaysPastManufacture, "F");
        this.setElementState("temperatureControlledItem", this.uiConfig.lockTemperatureControlledItem, this.uiConfig.validateTemperatureControlledItem, "F");
        this.setElementState("roomLifeMinutes", this.uiConfig.lockRoomLifeMinutes, this.uiConfig.validateRoomLifeMinutes, "F");
        this.setElementState("roomLifeWarningMinutes", this.uiConfig.lockRoomLifeWarningMinutes, this.uiConfig.validateRoomLifeWarningMinutes, "F");
        this.setElementState("coolerLifeMinutes", this.uiConfig.lockCoolerLifeMinutes, this.uiConfig.validateCoolerLifeMinutes, "F");
        this.setElementState("minimumWarmupMinutes", this.uiConfig.lockMinimumWarmupMinutes, this.uiConfig.validateMinimumWarmupMinutes, "F");
        this.setElementState("requalificationLimit", this.uiConfig.lockRequalificationLimit, this.uiConfig.validateRequalificationLimit, "F");
        this.setElementState("suppressMatAllocToHost", this.uiConfig.lockSuppressMatAllocToHost, this.uiConfig.validateSuppressMatAllocToHost, "F");
        this.setElementState("cureType", this.uiConfig.lockCureType, this.uiConfig.validateCureType, "F");
        this.setElementState("traceBySerialNumber", this.uiConfig.lockTraceBySerialNumber, this.uiConfig.validateTraceBySerialNumber);
        this.setElementState("traceByHeatCode", this.uiConfig.lockTraceByHeatCode, this.uiConfig.validateTraceByHeatCode);
        this.setElementState("traceByLotCode", this.uiConfig.lockTraceByLotCode, this.uiConfig.validateTraceByLotCode);
        this.setElementState("traceByTraceCode", this.uiConfig.lockTraceByTraceCode, this.uiConfig.validateTraceByTraceCode);
        this.setElementState("traceByDateCode", this.uiConfig.lockTraceByDateCode, this.uiConfig.validateTraceByDateCode);
        this.setElementState("traceByWorkOrder", this.uiConfig.lockTraceByWorkOrder, this.uiConfig.validateTraceByWorkOrder);
        this.setElementState("traceByReceiverNumber", this.uiConfig.lockTraceByReceiverNumber, this.uiConfig.validateTraceByReceiverNumber);
        this.setElementState("traceByUid", this.uiConfig.lockTraceByUid, this.uiConfig.validateTraceByUid);
        this.setElementState("traceByShelfLife", this.uiConfig.lockTraceByShelfLife, this.uiConfig.validateTraceByShelfLife);
        this.setElementState("traceByInventoryItemNumber", this.uiConfig.lockTraceByInventoryItemNumber, this.uiConfig.validateTraceByInventoryItemNumber);
        this.setElementState("itemType", this.uiConfig.lockItemType, this.uiConfig.validateItemType, "F");
        this.setElementState("appliesToFracas", this.uiConfig.lockAppliesToFracas, this.uiConfig.validateAppliesToFracas, "F");
        this.setElementState("configurationRequired", this.uiConfig.lockConfigurationRequired, this.uiConfig.validateConfigurationRequired, "F");
        this.setElementState("lineReplaceableUnit", this.uiConfig.lockLineReplaceableUnit, this.uiConfig.validateLineReplaceableUnit, "F");
        this.setElementState("hazmatControlled", this.uiConfig.lockHazmatControlled, this.uiConfig.validateHazmatControlled, "F");
        this.setElementState("msdsNumber", this.uiConfig.lockMsdsNumber, this.uiConfig.validateMsdsNumber, "F");
        this.setElementState("cotsItem", this.uiConfig.lockCotsItem, this.uiConfig.validateCotsItem, "F");
        this.setElementState("customerReportable", this.uiConfig.lockCustomerReportable, this.uiConfig.validateCustomerReportable, "F");
        this.setElementState("softwareRequired", this.uiConfig.lockSoftwareRequired, this.uiConfig.validateSoftwareRequired, "F");
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateNcType(scope) {
        let self = scope;
        self.updateCustomElementValidations(self);
        self.uiConfig.lockDueDate = self.lookUpUIElementById.dueDate.isLocked ? "T" : "F";

        self.itemmasterdomain.saveDataDisable = false;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.NCDrawView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the uiConfig in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.NCDrawView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateNcType);
    }

    assignViewDataSources(generalView, revisionView, durationView, traceView, extraView, adminDrawerView) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(revisionView);
        this.assignUILayoutDataSources(durationView);
        this.assignUILayoutDataSources(traceView);
        this.assignUILayoutDataSources(extraView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    defaultUiFields() {
        this.adminDrawerView = [

        ];
        this.generalView = [ {
            "id":                      "partNumber",
            "elementType":             "input",
            "displayLabelID":          "PART_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partNumber",
            "ngChangeEventName":       "dataChanged",
            "blurEventName":           "validatePnWhenCreation",
            "maxlength":               50,
            "helpName":                "Part_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partRevision",
            "elementType":             "input",
            "displayLabelID":          "PART_REVISION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partNumber",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               10,
            "helpName":                "Part_Revision",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partIsOnHold",
            "elementType":             "checkbox",
            "displayLabelID":          "ON_HOLD",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partIsOnHold",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "On_Hold_chkbx",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partBuyer",
            "elementType":             "input",
            "displayLabelID":          "BUYER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partBuyer",
            "ngChangeEventName":       "dataChanged",
            "isDrilldown":             true,
            "drilldownClickEventName": "drilldownPartBuyer",
            "maxlength":               12,
            "helpName":                "Buyer",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partPlanner",
            "elementType":             "input",
            "displayLabelID":          "PLANNER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partBuyer",
            "ngChangeEventName":       "dataChanged",
            "isDrilldown":             true,
            "drilldownClickEventName": "drilldownPartPlanner",
            "maxlength":               12,
            "helpName":                "Planner",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partDesc",
            "elementType":             "textareaForTextSummary",
            "displayLabelID":          "DESCRIPTION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partDesc",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               240,
            "helpName":                "Description",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "prodGroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "prodGroup",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openProdGroupFindForm",
            "maxlength":               16,
            "helpName":                "Product_Group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "productSubgroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_SUB_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "productSubgroup",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openProductSubGroupFindForm",
            "maxlength":               16,
            "helpName":                "Product_Sub_Group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "drawingNumber",
            "elementType":             "input",
            "displayLabelID":          "DRAWING_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "drawingNumber",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               30,
            "helpName":                "Drawing_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "mslLevel",
            "elementType":             "dropdown",
            "displayLabelID":          "MOISTURE_SENSITIVITY_LEVEL",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "mslLevel",
            "ngChangeEventName":       "dataChanged",
            "dropdownselection":       this.mslLevelArray,
            "helpName":                "Moisture_Sensitivity_Lvl",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partCriticalityCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "PART_CRITICALITY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partCriticalityCode",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openPartCriticalityForm",
            "maxlength":               15,
            "helpName":                "Part_Criticality",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "unitOfMeasure",
            "elementType":             "mixedcaseinput",
            "displayLabelID":          "UNIT_OF_MEASURE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "unitOfMeasure",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               4,
            "helpName":                "Unit_of_Measure",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "commRefNum",
            "elementType":             "searchableinput",
            "displayLabelID":          "COMMODITY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "commRefNum",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openCommodityCodeFindForm",
            "maxlength":               81,
            "helpName":                "Commodity_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "recevingOpportunityCount",
            "elementType":             "number",
            "displayLabelID":          "RECEIVING_OPPORUNITY_COUNT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "recevingOpportunityCount",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Receiving_Opportunity_Count",
            "numMinValue":             0,
            "numMaxValue":             9999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partStdCost",
            "elementType":             "number",
            "displayLabelID":          "PART_STANDARD_COST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partStdCost",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Part_Standard_Cost",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "modelNumber",
            "elementType":             "mixedcaseinput",
            "displayLabelID":          "END_USE_PART_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "modelNumber",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               50,
            "helpName":                "End_Use_Part_Model_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "classCode",
            "elementType":             "input",
            "displayLabelID":          "ITEM_CLASS_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "classCode",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               6,
            "helpName":                "Item_Class_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "invCode",
            "elementType":             "input",
            "displayLabelID":          "INVENTORY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "invCode",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               6,
            "helpName":                "Inventory_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "invCode",
            "elementType":             "input",
            "displayLabelID":          "INVENTORY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "invCode",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               40,
            "helpName":                "Inventory_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partGroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PART_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partGroup",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openPartGroupForm",
            "maxlength":               20,
            "helpName":                "Part_Group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "factoryCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "FACTORY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "factoryCode",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openFactoryForm",
            "maxlength":               10,
            "helpName":                "Factory_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "routeCodeSn",
            "elementType":             "searchableinput",
            "displayLabelID":          "ROUTE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "routeCodeSn",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openRouteFindForm",
            "maxlength":               32,
            "helpName":                "Route_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "routeNumber",
            "elementType":             "number",
            "displayLabelID":          "ROUTING_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "routeNumber",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Routing_Number",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "nationalStockNumber",
            "elementType":             "input",
            "displayLabelID":          "NATIONAL_STOCK_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "nationalStockNumber",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               15,
            "helpName":                "N_Stock_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "manufacturingPlanRequired",
            "elementType":             "paramcheckbox",
            "displayLabelID":          "MANUFACTURING_PLAN_REQUIRED_FIELD",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "domain.headerData",
            "bindValue":               "manufacturingPlanRequired",
            "ngChangeEventName":       "dataChanged",
            "trueValue":               "yes",
            "falselValue":             "no",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "planningApprovalType",
            "elementType":             "dropdown",
            "displayLabelID":          "PLANNING_APPROVAL_TYPE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "domain.headerData",
            "bindValue":               "planningApprovalType",
            "ngChangeEventName":       "dataChanged",
            "dropdownselection":       this.domain.headerData.planningApprovalTypeList,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.durationView = [ {
            "id":                      "limitEditUserToChangeInventoryStatusOnly",
            "elementType":             "checkbox",
            "displayLabelID":          "LIMIT_EDIT_USER_TO_CHANGE_INVENTORY_STATUS_ONLY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "limitEditUserToChangeInventoryStatusOnly",
            "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "timeControlledItem",
            "elementType":             "checkbox",
            "displayLabelID":          "TIME_CONTROLLED_ITEM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "timeControlledItem",
            "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "lifeCycleDuration",
            "elementType":             "number",
            "displayLabelID":          "LIFE_CYCLE_DURATION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "lifeCycleDuration",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Life_Cycle_Duration",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "shelfLife",
            "elementType":             "number",
            "displayLabelID":          "SHELF_LIFE_DAYS",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "shelfLife",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Shelf_Life_Days",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "shelfLifeWarningDays",
            "elementType":             "number",
            "displayLabelID":          "SHELF_LIFE_WARNING_DAYS",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "shelfLifeWarningDays",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "shelfLifeDaysWip",
            "elementType":             "number",
            "displayLabelID":          "SHELF_LIFE_DAYS_WIP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "shelfLifeDaysWip",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "lifeLimitDays",
            "elementType":             "number",
            "displayLabelID":          "LIFE_LIMIT_DAYS_NOTE_NO_LIMIT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "lifeLimitDays",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "requireManufactureDate",
            "elementType":             "checkbox",
            "displayLabelID":          "REQUIRE_MANUFACTURE_DATE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "requireManufactureDate",
            "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "warnDaysPastManufacture",
            "elementType":             "number",
            "displayLabelID":          "DAYS_PAST_MANUFACTURE_TO_WARN",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "warnDaysPastManufacture",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "temperatureControlledItem",
            "elementType":             "number",
            "displayLabelID":          "TEMPERATURE_CONTROLLED_ITEM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "temperatureControlledItem",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "roomLifeMinutes",
            "elementType":             "number",
            "displayLabelID":          "ROOM_LIFE_MINUTES",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "roomLifeMinutes",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "roomLifeWarningMinutes",
            "elementType":             "number",
            "displayLabelID":          "ROOM_LIFE_WARNING_MINUTES",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "roomLifeWarningMinutes",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "roomLifeWarningMinutes",
            "elementType":             "number",
            "displayLabelID":          "ROOM_LIFE_WARNING_MINUTES",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "roomLifeWarningMinutes",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "coolerLifeMinutes",
            "elementType":             "number",
            "displayLabelID":          "COOLER_LIFE_MINUTES",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "coolerLifeMinutes",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "minimumWarmupMinutes",
            "elementType":             "number",
            "displayLabelID":          "MINIMUM_WARMUP_MINUTES",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "minimumWarmupMinutes",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "requalificationLimit",
            "elementType":             "number",
            "displayLabelID":          "REQUALIFICATION_LIMIT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "requalificationLimit",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "suppressMatAllocToHost",
            "elementType":             "checkbox",
            "displayLabelID":          "SUPPRESS_MATERIAL_ALLOCATION_TO_HOST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "suppressMatAllocToHost",
            "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "cureType",
            "elementType":             "checkbox",
            "displayLabelID":          "CURE_TYPE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "cureType",
            "ngChangeEventName":       "dataChanged",
            "radioGroupOptions":       this.cureTypeArray,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.revisionView = [ {
            "id":                      "whoModified",
            "elementType":             "input",
            "displayLabelID":          "REVISED_BY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "whoModified",
            "maxlength":               8,
            "helpName":                "Revised_By_or_Reviewed_By",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "dateModified",
            "elementType":             "input",
            "displayLabelID":          "DATE_REVISED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "dateModified",
            "helpName":                "Date_Revised_or_Date_Reviewed",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "whoModified",
            "elementType":             "input",
            "displayLabelID":          "BUSINESS_UNIT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "whoModified",
            "maxlength":               3,
            "helpName":                "Business_Unit",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.traceView = [ {
            "id":                      "traceBySerialNumber",
            "elementType":             "checkbox",
            "displayLabelID":          "SERIAL_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceBySerialNumber",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByHeatCode",
            "elementType":             "checkbox",
            "displayLabelID":          "HEAT_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByHeatCode",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByLotCode",
            "elementType":             "checkbox",
            "displayLabelID":          "LOT_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByLotCode",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByTraceCode",
            "elementType":             "checkbox",
            "displayLabelID":          "TRACE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByTraceCode",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByDateCode",
            "elementType":             "checkbox",
            "displayLabelID":          "DATE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByDateCode",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByWorkOrder",
            "elementType":             "checkbox",
            "displayLabelID":          "WORK_ORDER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByWorkOrder",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByReceiverNumber",
            "elementType":             "checkbox",
            "displayLabelID":          "RECEIVER_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByReceiverNumber",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByUid",
            "elementType":             "checkbox",
            "displayLabelID":          "UID",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByUid",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByShelfLife",
            "elementType":             "checkbox",
            "displayLabelID":          "SHELF_LIFE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByShelfLife",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Shelf_Life_Time_Sensitive",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByInventoryItemNumber",
            "elementType":             "checkbox",
            "displayLabelID":          "INVENTORY_ITEM_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByInventoryItemNumber",
            "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.extraView = [ {
            "id":                      "itemType",
            "elementType":             "radiogroup",
            "displayLabelID":          "ITEM_TYPE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "itemType",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Item_Type_GB",
            "radioGroupOptions":       this.itemTypeArray,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "appliesToFracas",
            "elementType":             "checkbox",
            "displayLabelID":          "APPLIES_TO_FRACAS",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "appliesToFracas",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Applies_to_FRACAS",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "configurationRequired",
            "elementType":             "checkbox",
            "displayLabelID":          "CONFIGURATION_RECORD_REQUIRED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "configurationRequired",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Configuration_Record",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "lineReplaceableUnit",
            "elementType":             "checkbox",
            "displayLabelID":          "LINE_REPLACEABLE_UNIT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "lineReplaceableUnit",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Line_Replaceable_Unit",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "hazmatControlled",
            "elementType":             "checkbox",
            "displayLabelID":          "HAZMAT_CONTROLLED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "hazmatControlled",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Hazmat_Controlled",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "msdsNumber",
            "elementType":             "input",
            "displayLabelID":          "MSDS_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "msdsNumber",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               10,
            "helpName":                "MSDS_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "cotsItem",
            "elementType":             "checkbox",
            "displayLabelID":          "COTS_ITEM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "cotsItem",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "COTS_Item",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "customerReportable",
            "elementType":             "checkbox",
            "displayLabelID":          "CUSTOMER_REPORTABLE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "customerReportable",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Customer_Reportable",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "softwareRequired",
            "elementType":             "checkbox",
            "displayLabelID":          "SOFTWARE_REQUIRED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "softwareRequired",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Software_Required",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "softwareType",
            "elementType":             "checkbox",
            "displayLabelID":          "SOFTWARE_TYPE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "softwareType",
            "radioGroupOptions":       this.itemTypeArray,
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Software_Type",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.setDefaultWidths();
    }

    setDefaultWidths () {
        for (let element of this.revisionView) {
            if (!element.width) {
                element.width = 'col-md-4';
            }
        }
        let views = [ this.generalView, this.durationView, this.traceView, this.extraView ];
        for (let view of views) {
            for (let element of view) {
                if (!element.width) {
                    element.width = "col-md-12";
                }
            }
        }
    }

    // We are here right now

    setSerialNumberUniquess() {
        if (this.itemmasterdomain.snSetupObj) {
            let snSetupObj = this.itemmasterdomain.snSetupObj;
            if (snSetupObj.snUniqueOrSnPn == "P") {
                this.itemMasterRecord.serialNumberUniqueness = "P";
            } else if (snSetupObj.snUniqueOrSnPn == "S") {
                this.itemMasterRecord.serialNumberUniqueness = "S";
            }
        }
    }

    openProdGroupFindForm() {
        angular.element('#productGroupQuery').modal('show');
        openProductGroupFindForm(this);
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].productGroup) {
            this.itemMasterRecord.prodGroup = selectedRow[0].productGroup;
            this.dataChanged();
        }
    }

    productGroupFindFormClickCancel() {
        angular.element('#productGroupQuery').modal('hide');
    }

    openProductSubGroupFindForm() {
        angular.element("#productSubGroupQuery").modal('show');
        openProductSubGroupFindForm(this);
    }

    productSubGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productSubGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].productSubgroup) {
            this.itemMasterRecord.productSubgroup = selectedRow[0].productSubgroup;
            this.dataChanged();
        }
    }

    openRouteFindForm() {
        angular.element('#routeCodeQuery').modal('show');
        openRouteCodeFindForm(this);
    }

    routeCodeFindFormGridClickOK(selectedRow) {
        angular.element('#routeCodeQuery').modal('hide');
        if (selectedRow) {
            this.itemMasterRecord.routeCodeSn = selectedRow.routeCode;
            this.itemMasterRecord.routeNumber = selectedRow.routeNumber;
            this.dataChanged();
        }
    }

    openPartGroupForm() {
        angular.element('#partGroupQuery').modal('show');
        openPartGroupFindForm(this);
    }

    partGroupFindFormGridClickOK(selectedRow) {
        angular.element('#partGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].partGroup) {
            this.itemMasterRecord.partGroup = selectedRow[0].partGroup;
            this.dataChanged();
        }
    }

    openFactoryForm() {
        angular.element('#factoryQuery').modal('show');
        openFactoryFindForm(this);
    }

    factoryFindFormGridClickOK(selectedRow) {
        angular.element('#factoryQuery').modal('hide');
        if (selectedRow && selectedRow[0].factoryCode) {
            this.itemMasterRecord.factoryCode = selectedRow[0].factoryCode;
            this.dataChanged();
        }
    }

    factoryFindFormClickCancel() {
        angular.element('#factoryQuery').modal('hide');
    }

    openCommodityCodeFindForm() {
        angular.element('#commodityQuery').modal('show');
        openCommodityFindForm(this);
    }

    commodityFindFormGridClickOK(selectedRow) {
        angular.element('#commodityQuery').modal('hide');
        if (selectedRow && selectedRow[0].commRefNum) {
            this.itemMasterRecord.commRefNum = selectedRow[0].commRefNum;
            this.dataChanged();
        }
    }

    openPartCriticalityForm() {
        openPartCriticalityFindForm(this);
    }

    partCriticalityFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.partCriticalityCode) {
            this.itemMasterRecord.partCriticalityCode = selectedRow.partCriticalityCode;
            this.dataChanged();
        }
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.itemMasterRecord.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    getSnSetUp() {
        if (!this.itemmasterdomain.snSetupObj) {
            this.itemMasterPartNumberService.getSnSetup().then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#warningMess").modal('show');
                } else {
                    this.itemmasterdomain.snSetupObj = data.snSetup;
                }
            });
        }
    }

    validatePnWhenCreation() {
        if (this.itemMasterRecord.partNumber && this.itemMasterRecord.gitemMasterPk == 0) {
            let params = {
                "businessUnit": this.itemMasterRecord.businessUnit,
                "partNumber":   this.itemMasterRecord.partNumber
            };
            this.itemMasterPartNumberService.validatePartNum(params).then(data => {
                if (data.isValidPartNumber) {
                    this.warningMessage = this.vari[0].DUPLICATE_PART_NUMBER_EXIST;
                    angular.element('#warningMess').modal('show');
                    this.clickOk = function () {
                        setTimeout(function () {
                            $("#partNumber").focus();
                        }, 300);
                    };
                }
            });
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.isDataModified || this.itemmasterdomain.modifiedItemMasterRecord) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.updateDomainItemMasterObjectOnTabChange();
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

    warnClickOK() {
        switch (this.okExecute) {
            case "methodReset":
                this.resetMethod();
                break;
            default:
                break;
        }
        this.okExecute = null;
    }

    manufacturingPlanRequiredChanged() {
        if (this.domain.headerData.manufacturingPlanRequired == "no") {
            this.domain.headerData.planningApprovalType = null;
        }
        this.dataChanged();
    }

    drilldownPartBuyer() {
        this.showInfoDrilldownFrom(this.itemMasterRecord.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }

    drilldownPartPlanner() {
        this.showInfoDrilldownFrom(this.itemMasterRecord.partPlanner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }
}

export default ItemMasterPartNumber;
