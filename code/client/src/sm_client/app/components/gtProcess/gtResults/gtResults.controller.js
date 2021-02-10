// LINT_TAG DD0BD6B304BB150B5FC30E51D6862F69C27B2A3B57E873FC872DAA8C000AE25C
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';

// For handling the common functionality
class GtResultsController extends GtProcessController {
    constructor(name,  dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $timeout, gtprocessservice, messageDialogBoxService, notificationService) {
        super(name, dataService, gtprocessdomain, gtprocessservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.scope = $scope;
        this.$state = $state;
        // this.fromState = $stateParams.fromState;
        this.gtprocessservice = gtprocessservice;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtprocessdomain = gtprocessdomain;

        let self = this;
    }

    enableDisableShowHideFields(lookUpUIElementById, gtMasterRec, recordType, pmSchedList) {
        let gtTypeObj = this.domain.gtType;
        if (this.domain.gtSelectRow && (this.domain.gtSelectRow.inspStatus == "S" || this.domain.gtSelectRow.inspStatus == "C")) {
            if (gtTypeObj) {
                lookUpUIElementById["locationCode"].isRequiredIconVisible = gtTypeObj.issuedToValidate == 'V';
                lookUpUIElementById["supplier"].isRequiredIconVisible = gtTypeObj.supValidate == "V" && gtMasterRec.calIntOrExt == "E";
                lookUpUIElementById["siteCode"].isRequiredIconVisible = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' && gtTypeObj.supValidate == "V" && gtMasterRec.calIntOrExt == "E";

                if (recordType == "C") {
                    //40820 - Removed condition to check for Completed By and Completed Date regardless of internal or external
                    lookUpUIElementById["startDate"].isReadOnly = gtTypeObj.lockCalStartdate == "T";
                    lookUpUIElementById["endLogin"].isReadOnly = gtTypeObj.editCalEmployee == 'F' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T');
                    lookUpUIElementById["completeDate"].isReadOnly = gtTypeObj.editCompleteDate == 'F' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T');
                    lookUpUIElementById["calDueDate"].isReadOnly = gtTypeObj.lockCalDueRslt == 'T' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal == 'F');
                    lookUpUIElementById["nextCalDate"].isReadOnly = gtTypeObj.lockNextCalDate == 'T' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal == 'F');
                } else {
                    lookUpUIElementById["startDate"].isReadOnly = gtTypeObj.lockCalStartdate == "T" || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.allowEditClosedPm != 'T');
                    lookUpUIElementById["completeDate"].isReadOnly = gtTypeObj.editCompleteDate == 'F' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.allowEditClosedPm != 'T');
                    lookUpUIElementById["endLogin"].isReadOnly = gtTypeObj.editCalEmployee == 'F' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.allowEditClosedPm != 'T');
                }
            }
            if (recordType == "C") {
                lookUpUIElementById["cirtificateNumber"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T';
                lookUpUIElementById["passOrFail"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T';
                lookUpUIElementById["supplier"].isReadOnly = gtMasterRec.calIntOrExt == "I";
                lookUpUIElementById["siteCode"].isReadOnly = gtMasterRec.calIntOrExt == "I";
                lookUpUIElementById["calibrationCost"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'W' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal == 'F');
                lookUpUIElementById["calibWithAdj"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T';
                lookUpUIElementById["locationCode"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T' ? true : (this.domain.gtSelectRow.inspStatus != 'C' ? true : false);
            } else {
                lookUpUIElementById["cirtificateNumber"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.allowEditClosedPm != 'T';
                lookUpUIElementById["passOrFail"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.allowEditClosedPm != 'T';
                lookUpUIElementById["supplier"].isReadOnly = !this.isSupplierSiteCodeEditable(pmSchedList);
                lookUpUIElementById["siteCode"].isReadOnly = !this.isSupplierSiteCodeEditable(pmSchedList);
                lookUpUIElementById["locationCode"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.allowEditClosedPm != 'T' ? true : (this.domain.gtSelectRow.inspStatus != 'C' ? true : false);
            }
        } else {
            lookUpUIElementById["startDate"].isReadOnly = true;
            if (recordType == "C") {
                lookUpUIElementById["endLogin"].isReadOnly = true;
                lookUpUIElementById["completeDate"].isReadOnly = true;
                lookUpUIElementById["calDueDate"].isReadOnly = true;
                lookUpUIElementById["nextCalDate"].isReadOnly = true;
                lookUpUIElementById["cirtificateNumber"].isReadOnly = true;
                lookUpUIElementById["passOrFail"].isReadOnly = true;
                lookUpUIElementById["supplier"].isReadOnly = true;
                lookUpUIElementById["siteCode"].isReadOnly = true;
                lookUpUIElementById["calibrationCost"].isReadOnly = true;
                lookUpUIElementById["calibWithAdj"].isReadOnly = true;
                lookUpUIElementById["locationCode"].isReadOnly = true;
            } else {
                lookUpUIElementById["completeDate"].isReadOnly = true;
                lookUpUIElementById["endLogin"].isReadOnly = true;
                lookUpUIElementById["passOrFail"].isReadOnly = true;
                lookUpUIElementById["supplier"].isReadOnly = true;
                lookUpUIElementById["siteCode"].isReadOnly = true;
                lookUpUIElementById["locationCode"].isReadOnly = true;
                lookUpUIElementById["cirtificateNumber"].isReadOnly = true;
            }
        }
    }

    isSupplierSiteCodeEditable(maintSchedList) {
        let isAnyE = false;
        let existingMainIOrE = maintSchedList.map(row => row.maintainedIntOrExt);
        if (existingMainIOrE.includes("E")) {
            isAnyE = true;
        }
        return isAnyE;
    }

    isAllEType(maintSchedList) {
        let isAllE = true;
        let existingMainIOrE = maintSchedList.map(row => row.maintainedIntOrExt);
        if (existingMainIOrE.includes("I")) {
            isAllE = false;
        }
        return isAllE;
    }

    commonValidateSupplierAndGetSiteCodes(mainRecord, supplier, businessUnit) {
        if (supplier) {
            let params = {
                "businessUnit": businessUnit,
                "supplier":     supplier
            };
            this.dataService.getSupplierName(params).then(data => {
                if (data.data.message && data.data.message != "Supplier Name") {
                    this.warningMessage = data.data.message;
                    angular.element("#gtCalibResultsWarningModal").modal("show");
                } else {
                    mainRecord.siteCodeList = data.data.siteCodeList || [];
                    // mainRecord.siteCode = "";
                    if (mainRecord.siteCodeList && mainRecord.siteCode && mainRecord.siteCodeList.indexOf(mainRecord.siteCode) < 0) {
                        mainRecord.siteCode = "";
                    }
                }
            });
        }
    }

    getListGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'toolNum',
            "caption":   lang.ASSET_NUMBER
        },
        {
            "alignment":    'center',
            "dataField":    'toolDesc',
            "caption":      lang.ASSET_NUMBER_DESC,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":          'center',
            "dataField":          'autoLoad',
            "caption":            lang.AUTO_LOADED,
            "allowEditing":       false,
            "cssClass":           'readonly',
            "dataType":           "boolean",
            "calculateCellValue": function ( data ) {
                let cellvalue = ( data.autoLoad == 'T' || data.autoLoad == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":    'center',
            "dataField":    'whoModified',
            "caption":      lang.RECORDED_BY,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":          'center',
            "dataField":          'dateModified',
            "caption":            lang.DATE_RECORDED,
            "allowEditing":       false,
            "dataType":           'date',
            "calculateCellValue": data => this.dateToFrmtDateDetailed(data.dateModified),
            "cssClass":           'readonly'
        },
        ];
        return columns;
    }

    getMaintSchedulingListGridColumns(lang) {
        let columns = [ {
            "alignment":    'center',
            "dataField":    'gtsn',
            "caption":      lang.SEQUENCE_NUMBER,
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'pmType',
            "caption":      lang.PM_TYPE,
            "allowEditing": false,
        },
        {
            "alignment":          'center',
            "dataField":          'lastPmDate',
            "caption":            lang.DATE_LAST_MAINTAINED,
            "allowEditing":       false,
            "dataType":           'date',
            "calculateCellValue": data => this.dateToFrmtDate(data.lastPmDate),
        },
        {
            "alignment":          'center',
            "dataField":          'pmDueDate',
            "caption":            lang.NEXT_DUE_DATE,
            "allowEditing":       false,
            "dataType":           'date',
            "calculateCellValue": data => this.dateToFrmtDate(data.pmDueDate),
        },
        {
            "alignment":    'center',
            "dataField":    'maintainedIntOrExt',
            "caption":      lang.MAINTAINED_INTERNAL_EXTERNAL,
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'commRefNum',
            "caption":      lang.PROCEDURE_CODE,
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'intervalType',
            "caption":      lang.INTERVAL_TYPE,
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'intervalsQtyToDate',
            "caption":      lang.CURRENT_INTERVAL,
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'pmIntervalFrequency',
            "caption":      lang.INTERVAL_FREQUENCY,
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'pmIntervalsDue',
            "caption":      lang.INTERVAL_DUE,
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'pmLastIntervalCompleted',
            "caption":      lang.LAST_INTERVAL_COMPLETED,
            "allowEditing": false,
        },
        ];
        return columns;
    }

    getAuditListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.historyListGridContainer, self.historyListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.historyListGridContainer, self.historyListGenericName, self.gridConfigList, self.vari[0]);
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, self.historyList );
        };
        return gridConfig;
    }

    openStdToolNumAuditTrail(self) {
        if (self.domain.gtSelectRow && self.domain.gtSelectRow.toolNum) {
            let params = {
                "gtsn":         self.domain.gtSelectRow.gtsn,
                "businessUnit": self.domain.gtSelectRow.businessUnit
            };
            self.gtProcessCaliResultsService.getGtStdToolsUsedHistoryList(params).then(data =>{
                if (data.message) {
                    self.warningMessage = data.message;
                    angular.element("#gtCalibResultsWarningModal").modal("show");
                } else {
                    self.historyList = data.standardToolUsedHistoryList || [];
                    angular.element("#stdToolUsageAuditModal").modal("show");
                    self.stdToolNumHistoryListGridConfig = self.getAuditListGridConfig(self);
                }
            });
        }
    }

    getAssetStatusList(self) {
        if (!self.domain.assetStatusList) {
            let params = {
                "status":       "A",
                "businessUnit": self.userData.businessUnit
            };
            self.dataService.getAssetStatusList( params )
                .then( data => {
                    data = data.data;
                    if ( data.message ) {
                        self.warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                        angular.element('#gtCalibResultsWarningModal').modal('show');
                    } else {
                        self.domain.assetStatusList = data.statusList;
                    }
                } );
        }
    }

    screenIsReadOnly() {
        let isReadOnly = false;
        if (!this.domain.gtSelectRow || !this.domain.gtSelectRow.gtsn || this.domain.gtSelectRow.inspStatus == "W" || this.domain.lockedByOther) {
            isReadOnly = true;
        }
        return isReadOnly;
    }

    navigateToNcRecordForCal() {
        if (this.getUserCanViewPage(this, this.userData.menuAccessMap.NCfrmNcProcess65)) {
            if (this.currentCalibRec.ncNumber) {
                let ncsn = this.getSnFromNumber(this.currentCalibRec.ncNumber);
                if (ncsn) {
                    this.$state.go('app.nonconformance.ncidentification', { "ncsn": ncsn, "stateToReturn": this.$state.current.name });
                }
            }
        } else {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_NC;
            angular.element( '#gtCalibResultsWarningModal' ).modal( 'show' );
        }
    }

    navigateToNcRecordForPm() {
        if (this.getUserCanViewPage(this, this.userData.menuAccessMap.NCfrmNcProcess65)) {
            if (this.currentPrevMaintRec.ncNumber) {
                let ncsn = this.getSnFromNumber(this.currentPrevMaintRec.ncNumber);
                if (ncsn) {
                    this.$state.go('app.nonconformance.ncidentification', { "ncsn": ncsn, "stateToReturn": this.$state.current.name });
                }
            }
        } else {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_NC;
            angular.element( '#gtPrevMaintResultsWarningModal' ).modal( 'show' );
        }
    }

    getUserCanViewPage ( thisScope, normalTab ) {
        return ( !thisScope.objectIsEmpty( normalTab ) && normalTab.accessType != 'N' );
    }
}

export default GtResultsController;
