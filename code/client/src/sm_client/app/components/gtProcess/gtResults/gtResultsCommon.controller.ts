'use strict';

import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { signal } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { getSnFromNumber } from 'src/sm_client/app/utils/stringUtils';
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GtCalResultExt, GtProcessDomain } from "../gtProcess.domain";
import { GtProcessService } from "../gtProcess.service";
import { GtProcessCommonController } from "../gtProcessCommon.controller";
import { GtResultsService } from "./gtResults.service";
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { StandardToolUsedObj } from 'src/sm_client/app/common/dataservice/dto/standardToolUsedObj.model';
import { GtProcCalibPmResultsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcCalibPmResultsRequestDTO.model';
import { GtCalResultRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalResultRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GtPreventMaintenance } from 'src/sm_client/app/common/dataservice/domain/gtPreventMaintenance.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

// For handling the common functionality

export class GtResultsCommonController extends GtProcessCommonController {
    // Signals
    auditListGridConfig = signal<TipGridConfig<any>>(null);
    stdToolNumGridData = signal<StandardToolUsedObj[]>([]);
    gridDataModified = signal<boolean>(false);
    stdToolNumGridHelper = signal<GridHelper>(null);
    auditListGridHelper = signal<GridHelper>(null);
    stdToolNumGridConfig = signal<TipGridConfig<any>>(null);
    stdToolNumHistoryListGridConfig = signal<TipGridConfig<any>>(null);

    // Non-signal properties
    currentPrevMaintRec: any;
    currentCalibRec: any;
    origStdToolNumGridData: StandardToolUsedObj[];
    gtCalResultList: GtCalResultExt[];
    stdToolNumGridContainer : GRID_CONTAINERS_GENERIC_NAMES;
    stdToolNumGenericName : GRID_CONTAINERS_GENERIC_NAMES;
    historyListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    historyListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    parentScope: any;
    
    constructor(public name: string, public domain: GtProcessDomain, public gtResultsService: GtResultsService, angularDataService: AngularDataService, navigationService: NavigationService, public tipSharedService: TipSharedService, public gtProcessService: GtProcessService, public notificationService: NotificationService, protected router: Router) {
        super(name, angularDataService, navigationService, tipSharedService, gtProcessService, domain, notificationService, router);

    }

    enableDisableShowHideFields(lookUpUIElementById: any, gtMasterRec: any, recordType: string, pmSchedList: GtPreventMaintenance[]): void {
        let gtTypeObj = this.domain.gtType;
        if (this.domain.gtSelectRow() && (this.domain.gtSelectRow().inspStatus == "S" || this.domain.gtSelectRow().inspStatus == "C")) {
            if (gtTypeObj) {
                lookUpUIElementById["locationCode"].isRequiredIconVisible = gtTypeObj.issuedToValidate == 'V';
                lookUpUIElementById["supplier"].isRequiredIconVisible = gtTypeObj.supValidate == "V" && gtMasterRec.calIntOrExt == "E";
                lookUpUIElementById["siteCode"].isRequiredIconVisible = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' && gtTypeObj.supValidate == "V" && gtMasterRec.calIntOrExt == "E";

                if (recordType == "C") {
                    //40820 - Removed condition to check for Completed By and Completed Date regardless of internal or external
                    lookUpUIElementById["startDate"].isReadOnly = gtTypeObj.lockCalStartdate == "T";
                    lookUpUIElementById["endLogin"].isReadOnly = gtTypeObj.editCalEmployee == 'F' || (this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.editClosedCal != 'T');
                    lookUpUIElementById["completeDate"].isReadOnly = gtTypeObj.editCompleteDate == 'F' || (this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.editClosedCal != 'T');
                    lookUpUIElementById["calDueDate"].isReadOnly = gtTypeObj.lockCalDueRslt == 'T' || (this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.editClosedCal == 'F');
                    lookUpUIElementById["nextCalDate"].isReadOnly = gtTypeObj.lockNextCalDate == 'T' || (this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.editClosedCal == 'F');
                } else {
                    lookUpUIElementById["startDate"].isReadOnly = gtTypeObj.lockCalStartdate == "T" || (this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.allowEditClosedPm != 'T');
                    lookUpUIElementById["completeDate"].isReadOnly = gtTypeObj.editCompleteDate == 'F' || (this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.allowEditClosedPm != 'T');
                    lookUpUIElementById["endLogin"].isReadOnly = gtTypeObj.editCalEmployee == 'F' || (this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.allowEditClosedPm != 'T');
                }
            }
            if (recordType == "C") {
                lookUpUIElementById["cirtificateNumber"].isReadOnly = this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.editClosedCal != 'T';
                lookUpUIElementById["passOrFail"].isReadOnly = this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.editClosedCal != 'T';
                lookUpUIElementById["supplier"].isReadOnly = gtMasterRec.calIntOrExt == "I";
                lookUpUIElementById["siteCode"].isReadOnly = gtMasterRec.calIntOrExt == "I";
                lookUpUIElementById["calibrationCost"].isReadOnly = this.domain.gtSelectRow().inspStatus == 'W' || (this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.editClosedCal == 'F');
                lookUpUIElementById["calibWithAdj"].isReadOnly = this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.editClosedCal != 'T';
                lookUpUIElementById["locationCode"].isReadOnly = this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.editClosedCal != 'T' ? true : (this.domain.gtSelectRow().inspStatus != 'C' ? true : false);
            } else {
                lookUpUIElementById["cirtificateNumber"].isReadOnly = this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.allowEditClosedPm != 'T';
                lookUpUIElementById["passOrFail"].isReadOnly = this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.allowEditClosedPm != 'T';
                lookUpUIElementById["supplier"].isReadOnly = !this.isSupplierSiteCodeEditable(pmSchedList);
                lookUpUIElementById["siteCode"].isReadOnly = !this.isSupplierSiteCodeEditable(pmSchedList);
                lookUpUIElementById["locationCode"].isReadOnly = this.domain.gtSelectRow().inspStatus == 'C' && this.domain.gtData().gtPwadmin?.allowEditClosedPm != 'T' ? true : (this.domain.gtSelectRow().inspStatus != 'C' ? true : false);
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

    isSupplierSiteCodeEditable(maintSchedList: GtPreventMaintenance[]): boolean {
        let isAnyE: boolean = false;
        let existingMainIOrE: string[] = maintSchedList.map(row => row.maintainedIntOrExt);
        if (existingMainIOrE.includes("E")) {
            isAnyE = true;
        }
        return isAnyE;
    }

    isAllEType(maintSchedList: GtPreventMaintenance[]): boolean {
        let isAllE: boolean = true;
        let existingMainIOrE: string[] = maintSchedList.map(row => row.maintainedIntOrExt);
        if (existingMainIOrE.includes("I")) {
            isAllE = false;
        }
        return isAllE;
    }

    commonValidateSupplierAndGetSiteCodes(mainRecord: any, supplier: string, businessUnit: string): void {
        if (!lodash.isEmpty(supplier)) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": businessUnit,
                "supplier":     supplier
            };
            this.gtResultsService.getSupplierName(params).subscribe(data => {
                if (data.message && data.message != "Supplier Name") {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal('#gtCalibResultsWarningModal')
                } else {
                    mainRecord.siteCodeList = data.siteCodeList || [];
                    if (mainRecord.siteCodeList && mainRecord.siteCode && mainRecord.siteCodeList.indexOf(mainRecord.siteCode) < 0) {
                        mainRecord.siteCode = "";
                    }
                }
            });
        }
    }

    getAuditListGridConfig(self): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.gtResultsService.getAuditListGridColumns(this.lang());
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
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
        };
        gridConfig.stateStoring = self.auditListGridHelper().initGridStateStoring();
        gridConfig.toolbar = self.auditListGridHelper().getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    openStdToolNumAuditTrail(self): void {
        if (self.domain.gtSelectRow() && self.domain.gtSelectRow().toolNum) {
            let params: GtProcCalibPmResultsRequestDTO = {
                "gtsn":         self.domain.gtSelectRow().gtsn,
                "businessUnit": self.domain.gtSelectRow().businessUnit
            };
            this.gtResultsService.getGtStdToolsUsedHistoryList(params).subscribe(data =>{
                if (data.message) {
                    self.warningMessage = this.getVariMessage(data.message);
                    showModal('#gtCalibResultsWarningModal');
                } else {
                    self.historyList.set(data.standardToolUsedHistoryList || []);
                    showModal('#stdToolUsageAuditModal');
                    self.stdToolNumHistoryListGridConfig.set(self.getAuditListGridConfig(self));
                }
            });
        }
    }

    screenIsReadOnly(): boolean {
        let isReadOnly = false;
        if (!this.domain.gtSelectRow() || !this.domain.gtSelectRow().gtsn || this.domain.gtSelectRow().inspStatus == "W" || this.domain.lockedByOther() || this.domain.viewOnlyUser()) {
            isReadOnly = true;
        }
        return isReadOnly;
    }

    navigateToNcRecordForCal(): void {
        if (this.getUserCanViewPage(this.userData.menuAccessMap.NCfrmNcProcess65)) {
            if (this.currentCalibRec.ncNumber) {
                let ncsn: number = getSnFromNumber(this.currentCalibRec.ncNumber);
                if (ncsn) {
                    this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": ncsn });
                }
            }
        } else {
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED_NC');
            showModal('#gtCalibResultsWarningModal');
        }
    }

    navigateToNcRecordForPm(): void {
        if (this.getUserCanViewPage(this.userData.menuAccessMap.NCfrmNcProcess65)) {
            if (this.currentPrevMaintRec.ncNumber) {
                let ncsn: number = getSnFromNumber(this.currentPrevMaintRec.ncNumber);
                if (ncsn) {
                    this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": ncsn });
                }
            }
        } else {
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED_NC');
            showModal('#gtPrevMaintResultsWarningModal')
        }
    }

    getUserCanViewPage ( normalTab: any ): boolean {
        return ( !objectIsEmpty( normalTab ) && normalTab.accessType != 'N' );
    }

    getStandardToolNumbers(): void {
        if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn > 0 && this.domain.gtSelectRow().businessUnit) {
            let params: GtProcCalibPmResultsRequestDTO = {
                "gtsn":         this.domain.gtSelectRow().gtsn,
                "businessUnit": this.domain.gtSelectRow().businessUnit
            };
            this.gtResultsService.getGtStdToolsUsed(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal('#gtCalibResultsWarningModal');
                } else {
                    this.stdToolNumGridData.set(data.standardToolUsedList || []);
                    this.origStdToolNumGridData = lodash.cloneDeep(this.stdToolNumGridData());
                    this.gridDataModified.set(false);
                }
            });
        }
    }

    loadCalResults(): void {
        if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn > 0) {
            let bu: string = this.domain.gtSelectRow().businessUnit ? this.domain.gtSelectRow().businessUnit : this.userData.businessUnit;
            let params: GtCalResultRequestDTO = {
                "gtsn":         this.domain.gtSelectRow().gtsn,
                "businessUnit": bu
            };
            this.gtResultsService.getGtCalResultList(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info("getGtCalResultList result: ", data);
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal('#gtPrevMaintResultsWarningModal');
                } else {
                    this.gtCalResultList = data.calResults || [];
                }
            });
        } else {
            this.gtCalResultList = [];
        }
    }

    onAssetNumberValueChanged(e: ValueChangedEvent, options): void {
		options.data.toolNum = lodash.toUpper(e.value);
        this.gridDataModified.set(true);
	}
    
    getResultsText(calResult: any): Promise<void> {
        let params: MemoRequestDTO = {
            "moduleType":   'GT',
            "businessUnit": calResult.businessUnit,
            "rStatus":      'A',
            "mtsn":         calResult.calResultMtsn
        };
        return firstValueFrom(this.gtResultsService.getMemoText(params)).then( data => {
            // TODO: Fix hlog usage - $log.info("getMemoText result: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#gtPrevMaintResultsWarningModal')
            } else {
                calResult.memoText = data.text;
            }
        });
    }

    getMemoText(mtsn: number): Promise<any> {
        return new Promise((resolve, reject) => {
            if (!mtsn) {
                resolve('');
            }
            if (this.userData) {
                let gtMemoTextRequestDTO: MemoRequestDTO = {
                    "moduleType":   "GT",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": this.userData.businessUnit
                };
                if (gtMemoTextRequestDTO.mtsn != null && gtMemoTextRequestDTO.mtsn != 0) {
                    this.gtResultsService.getMemoText(gtMemoTextRequestDTO).subscribe(data => {
                        if(!lodash.isEmpty(data.message)) {
                            reject(this.getVariMessage(data.message));
                        } else {
                            resolve(data.memoHtml);
                        }
                    });
                } else {
                    resolve('');
                }
            } else {
                resolve('');
            }
        });
    }
}
