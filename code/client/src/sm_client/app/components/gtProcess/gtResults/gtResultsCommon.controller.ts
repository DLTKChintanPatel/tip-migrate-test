// LINT_TAG 1E1E8157CBC08689FB6C0366F10DADA8E512C723D3317364B4685A4DB4F302F
'use strict';

import $log from 'hlog';
import lodash from "lodash";
import { GtProcCalibResultsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcCalibResultsResponseDTO.model';
import { GtUpdateCaliResultsRequestObj } from 'src/sm_client/app/common/dataservice/dto/gtUpdateCaliResultsRequestObj.model';
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate, dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { getSnFromNumber } from 'src/sm_client/app/utils/stringUtils';
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { TipGridColumn, TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { GtProcessDomain } from "../gtProcess.domain";
import { GtProcessService } from "../gtProcess.service";
import { GtProcessCommonController } from "../gtProcessCommon.controller";
import { GtResultsService } from "./gtResults.service";
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';
import { StandardToolUsedObj } from 'src/sm_client/app/common/dataservice/dto/standardToolUsedObj.model';
import { GtProcCalibPmResultsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcCalibPmResultsRequestDTO.model';
import { GtCalResultRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalResultRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';

// For handling the common functionality

export class GtResultsCommonController extends GtProcessCommonController {
    auditListGridConfig: TipGridConfig<any>;
    currentPrevMaintRec: any; // TODO: type check
    currentCalibRec: any;
    stdToolNumGridData: StandardToolUsedObj[];
    origStdToolNumGridData: StandardToolUsedObj[];
    gridDataModified: boolean;
    gtCalResultList: any[];
    stdToolNumGridContainer : GRID_CONTAINERS_GENERIC_NAMES;
    stdToolNumGenericName : GRID_CONTAINERS_GENERIC_NAMES;
    historyListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    historyListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    stdToolNumGridHelper: GridHelper;
    stdToolNumGridConfig: TipGridConfig<any>;
    stdToolNumHistoryListGridConfig: TipGridConfig<any>;
    parentScope: any;
    
    constructor(public name: string, public domain: GtProcessDomain, public gtResultsService: GtResultsService,
        public tipSharedService: TipSharedService, public gtProcessService: GtProcessService, public notificationService: NotificationService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, tipSharedService, gtProcessService, domain, notificationService);

    }

    enableDisableShowHideFields(lookUpUIElementById: any, gtMasterRec: any, recordType: string, pmSchedList: any[]): void {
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

    isSupplierSiteCodeEditable(maintSchedList): boolean {
        let isAnyE: boolean = false;
        let existingMainIOrE = maintSchedList.map(row => row.maintainedIntOrExt);
        if (existingMainIOrE.includes("E")) {
            isAnyE = true;
        }
        return isAnyE;
    }

    isAllEType(maintSchedList): boolean {
        let isAllE: boolean = true;
        let existingMainIOrE = maintSchedList.map(row => row.maintainedIntOrExt);
        if (existingMainIOrE.includes("I")) {
            isAllE = false;
        }
        return isAllE;
    }

    commonValidateSupplierAndGetSiteCodes(mainRecord, supplier: string, businessUnit: string): void {
        if (!lodash.isEmpty(supplier)) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": businessUnit,
                "supplier":     supplier
            };
            this.gtResultsService.getSupplierName(params).subscribe(data => {
                if (data.message && data.message != "Supplier Name") {
                    this.warningMessage = data.message;
                    showModal('#gtCalibResultsWarningModal')
                } else {
                    mainRecord.siteCodeList = data.siteCodeList || [];
                    // mainRecord.siteCode = "";
                    if (mainRecord.siteCodeList && mainRecord.siteCode && mainRecord.siteCodeList.indexOf(mainRecord.siteCode) < 0) {
                        mainRecord.siteCode = "";
                    }
                }
            });
        }
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
        {
            "alignment": 'center',
            "dataField": 'toolNum',
            "caption":   lang['ASSET_NUMBER'],
            "cellTemplate": "assetNumberViewTemplate",
            "editCellTemplate": "assetNumberEditTemplate",
        },
        {
            "alignment":    'center',
            "dataField":    'toolDesc',
            "caption":      lang['ASSET_NUMBER_DESC'],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":          'center',
            "dataField":          'autoLoad',
            "caption":            lang['AUTO_LOADED'],
            "allowEditing":       false,
            "cssClass":           'readonly',
            "dataType":           "boolean",
            "calculateCellValue":( data ) => {
                let cellvalue: boolean = ( data.autoLoad == 'T' || data.autoLoad == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":    'center',
            "dataField":    'whoModified',
            "caption":      lang['RECORDED_BY'],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":          'center',
            "dataField":          'dateModified',
            "caption":            lang['DATE_RECORDED'],
            "allowEditing":       false,
            "dataType":           'date',
            "calculateCellValue": (data) => dateToFrmtDateDetailed(data.dateModified),
            "cssClass":           'readonly'
        },
        ];
        return columns;
    }

    getMaintSchedulingListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [ {
            "alignment":    'center',
            "dataField":    'gtsn',
            "caption":      lang['SEQUENCE_NUMBER'],
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'pmType',
            "caption":      lang['PM_TYPE'],
            "allowEditing": false,
        },
        {
            "alignment":          'center',
            "dataField":          'lastPmDate',
            "caption":            lang['DATE_LAST_MAINTAINED'],
            "allowEditing":       false,
            "dataType":           'date',
            "calculateCellValue": data => dateToFrmtDate(data.lastPmDate),
        },
        {
            "alignment":          'center',
            "dataField":          'pmDueDate',
            "caption":            lang['NEXT_DUE_DATE'],
            "allowEditing":       false,
            "dataType":           'date',
            "calculateCellValue": data => dateToFrmtDate(data.pmDueDate),
        },
        {
            "alignment":    'center',
            "dataField":    'maintainedIntOrExt',
            "caption":      lang['MAINTAINED_INTERNAL_EXTERNAL'],
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'commRefNum',
            "caption":      lang['PROCEDURE_CODE'],
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'intervalType',
            "caption":      lang['INTERVAL_TYPE'],
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'intervalsQtyToDate',
            "caption":      lang['CURRENT_INTERVAL'],
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'pmIntervalFrequency',
            "caption":      lang['INTERVAL_FREQUENCY'],
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'pmIntervalsDue',
            "caption":      lang['INTERVAL_DUE'],
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'pmLastIntervalCompleted',
            "caption":      lang['LAST_INTERVAL_COMPLETED'],
            "allowEditing": false,
        },
        ];
        return columns;
    }

    getAuditListGridConfig(self): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig();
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
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
        };
        gridConfig.stateStoring = self.auditListGridHelper.initGridStateStoring(/* TODO: add function in domain */); // TODO: add auditListGridHelper in child
        gridConfig.toolbar = self.auditListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    openStdToolNumAuditTrail(self): void {
        if (self.domain.gtSelectRow && self.domain.gtSelectRow.toolNum) {
            let params = {
                "gtsn":         self.domain.gtSelectRow.gtsn,
                "businessUnit": self.domain.gtSelectRow.businessUnit
            };
            self.gtProcessCaliResultsService.getGtStdToolsUsedHistoryList(params).then(data =>{
                if (data.message) {
                    self.warningMessage = data.message;
                    showModal('#gtCalibResultsWarningModal');
                } else {
                    self.historyList = data.standardToolUsedHistoryList || [];
                    showModal('#stdToolUsageAuditModal');
                    self.stdToolNumHistoryListGridConfig = self.getAuditListGridConfig(self);
                }
            });
        }
    }

    getAssetStatusList(self): void {
        if (!self.domain.assetStatusList) {
            let params = {
                "status":       "A",
                "businessUnit": self.userData.businessUnit
            };
            self.dataService.getAssetStatusList( params )
                .then( data => {
                    data = data.data;
                    if ( data.message ) {
                        self.warningMessage = self.getVariMessage(data.message);
                        showModal('#gtCalibResultsWarningModal');
                    } else {
                        self.domain.assetStatusList = data.statusList;
                    }
                } );
        }
    }

    screenIsReadOnly(): boolean {
        let isReadOnly = false;
        if (!this.domain.gtSelectRow || !this.domain.gtSelectRow.gtsn || this.domain.gtSelectRow.inspStatus == "W" || this.domain.lockedByOther) {
            isReadOnly = true;
        }
        return isReadOnly;
    }

    navigateToNcRecordForCal(): void {
        if (this.getUserCanViewPage(this, this.userData.menuAccessMap.NCfrmNcProcess65)) {
            if (this.currentCalibRec.ncNumber) {
                let ncsn: number = getSnFromNumber(this.currentCalibRec.ncNumber);
                if (ncsn) {
                    this.tipSharedService.uiRouter.stateService.go('app.nonconformance.ncidentification', { "ncsn": ncsn, "stateToReturn": /* this.$state.current.name */ this.tipSharedService.uiRouter.globals.current.name });
                }
            }
        } else {
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED_NC');
            showModal('#gtCalibResultsWarningModal');
        }
    }

    navigateToNcRecordForPm(): void {
        if (this.getUserCanViewPage(this, this.userData.menuAccessMap.NCfrmNcProcess65)) {
            if (this.currentPrevMaintRec.ncNumber) {
                let ncsn: number = getSnFromNumber(this.currentPrevMaintRec.ncNumber);
                if (ncsn) {
                    this.tipSharedService.uiRouter.stateService.go('app.nonconformance.ncidentification', { "ncsn": ncsn, "stateToReturn": this.tipSharedService.uiRouter.globals.current.name });
                }
            }
        } else {
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED_NC');
            showModal('#gtPrevMaintResultsWarningModal')
        }
    }

    getUserCanViewPage ( thisScope, normalTab ): boolean {
        return ( !thisScope.objectIsEmpty( normalTab ) && normalTab.accessType != 'N' );
    }

    getStandardToolNumbers(): void {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0 && this.domain.gtSelectRow.businessUnit) {
            let params: GtProcCalibPmResultsRequestDTO = {
                "gtsn":         this.domain.gtSelectRow.gtsn,
                "businessUnit": this.domain.gtSelectRow.businessUnit
            };
            this.gtResultsService.getGtStdToolsUsed(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#gtCalibResultsWarningModal');
                } else {
                    this.stdToolNumGridData = data.standardToolUsedList || [];
                    this.origStdToolNumGridData = lodash.cloneDeep(this.stdToolNumGridData);
                    this.gridDataModified = false;
                }
            });
        }
    }

    loadCalResults(): void {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
            let bu: string = this.domain.gtSelectRow.businessUnit ? this.domain.gtSelectRow.businessUnit : this.userData.businessUnit;
            let params: GtCalResultRequestDTO = {
                "gtsn":         this.domain.gtSelectRow.gtsn,
                "businessUnit": bu
            };
            this.gtResultsService.getGtCalResultList(params).subscribe(data => {
                $log.info("getGtCalResultList result: ", data);
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#gtPrevMaintResultsWarningModal');
                } else {
                    this.gtCalResultList = data.calResults || [];
                }
            });
        } else {
            this.gtCalResultList = [];
        }
    }

    convertStringToDateForListData(row: any, dateFields: string[]): any {
        dateFields.forEach(field => {
            row[field] = row[field] ? new Date(row[field]) : null;
        });
        return row;
    }
}
