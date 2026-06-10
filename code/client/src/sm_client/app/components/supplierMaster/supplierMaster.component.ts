import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, viewChild, effect } from "@angular/core";
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { SupplierMasterService } from "./supplierMaster.svc";
import { SupplierMasterCommonController } from "./supplierMasterCommon.controller";
import { SupplierMasterDomainNew } from "./supplierMasterNew.domain";
import { BaseSupplierRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseSupplierRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { SupplierMasterAuditTrailComponent } from "./supplierMasterAuditTrail/supplierMasterAuditTrail.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { GVendorRequestDTO } from "src/sm_client/app/common/dataservice/dto/gVendorRequestDTO.model";
import { TipNavigationBarComponent, TipNavigationEvent } from "src/sm_client/app/components/tipBasicComponents/tip-nav-bar/tip-nav-bar.component";
import { firstValueFrom } from "../../utils/observableUtils";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { SupplierListResultDTO } from "src/sm_client/app/common/dataservice/dto/supplierListResultDTO.model";
import { TipAuditTrailComponent } from '../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';

type ProcessReportOption = {
    reportOption?: string;
    includeRatingHistory?: boolean;
    includeAllInOneReport?: boolean;
}

enum reportOptionEnum {
    SELECTED_CUR_SM = 'selectedCurSm',
    ALL_SELECTED_SM = 'allSelectedSm',
    ALL_SM_IN_CQ = 'allSmInCq',
    LIST_OF_ALL_SM = 'listOfAllSm',
}

@Component({
    selector: 'supplier-master',
    templateUrl: './supplierMaster.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        TipDownloadFileComponent,
        SupplierMasterAuditTrailComponent,
        TipNavigationBarComponent
    ],
})
export class SupplierMasterComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    tipDownloadFileComponent = viewChild.required<TipDownloadFileComponent>(TipDownloadFileComponent);

    auditTrailModal = new LazyLoadedChildHelper<SupplierMasterAuditTrailComponent>();
    auditTrailModalViewChild = viewChild<SupplierMasterAuditTrailComponent>(SupplierMasterAuditTrailComponent);
    processReport: ProcessReportOption;
    smListForReport: SupplierListResultDTO[];

    // Signal wrapper for srCategoryList to enable reactive updates with OnPush
    srCategoryListSignal = signal<any[]>([]);

    constructor(public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService, public notificationService: NotificationService,
        public changeManagementService: SupplierMasterService, router: Router) {
        super('suppliermaster', domain, tipSharedService, notificationService, changeManagementService, router);
            this.domain.setUserData(this.userData);

            effect(() => {
                const element = this.auditTrailModalViewChild();
                if (element) {
                    this.auditTrailModal.componentSetter(element);
                }
            });
        }

    ngOnInit(): void {
        super.onInit();
        this.userData = this.angularDataService.getUser().getUserData();
        this.activateBySiteCode.set(this.userData.businessUnitObj.activateSupplierBySiteCode == 'T');
        super.activate();
        this.getPwadmin();
    }

    ngAfterViewInit(): void {
        
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    viewReactivateButton(): boolean {
        let canReactivate = false;
        if (this.domain.getCurrentSupplier() && this.domain.getCurrentSupplier().businessUnit == this.userData.businessUnit && this.domain.getCurrentSupplier().rStatus == 'I') {
            canReactivate = true;
        }
        return canReactivate;
    }

    reactivateSupplier(confirmed?: boolean): void {
        if (confirmed) {
            let params: BaseSupplierRequestDTO = {
                "supplierNumber": this.domain.getCurrentSupplier().supplier,
                "businessUnit":   this.domain.getCurrentSupplier().businessUnit
            };
            this.supplierMasterService.reactivateSupplier(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.navigate(['/error'], { "data": this.warningMessage });
                } else {
                    this.domain.setDeletionPerformed(true, this.domain.currentSupplier[this.domain.getKeyName()]);
                    this.navigate(['/app/suppliermaster/supplierquery']);
                }
            });
        } else {
            showModal("#confirmMess");
        }
    }

    getPwadmin (): void {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.supplierMasterService.getDmPwAdmin( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.navigate(['/error'], { "data": data.message });
                } else {
                    this.domain.setDmPwadmin( data.dmPwadmin );
                    this.domain.dmPwadmin = data.dmPwadmin;
                }
            } );
    }

    createSupplier(): void {
        this.openSrCategoryModal();
    }

    openSrCategoryModal(): void {
        this.domain.selectedSrCategoryForNewSmRecord = null;
        this.populateSrCategoryListForCreatingSmRecord().then(() => {
            // Trigger signal update for reactive state management with OnPush
            this.srCategoryListSignal.set(this.srCategoryList);
            showModal("#srCategorySelectionModal");
        });
    }

    async okClickedFromSrCatergoryModal() {
        this.domain.isCreating = true;
        await this.setSrSetupAndPreserveOrigSrSetupRecord();
        this.actuallyCreateSupplier();
        hideModal("#srCategorySelectionModal");
    }

    async setSrSetupAndPreserveOrigSrSetupRecord(): Promise<any> {
        this.domain.setOriginalSrSetup(this.domain.srSetup);
        let categoryInfo = {
            "srCategory":   this.domain.selectedSrCategoryForNewSmRecord,
            "businessUnit": this.userData.businessUnit
        };
        return this.getSrSetupRecord(categoryInfo).then(data => {
            this.domain.setSrSetup(data);
        });
    }

    actuallyCreateSupplier(): void {
        if (this.navigationService.getCurrentState().name.includes('smgeneral')) {
            this.domain.dispatchEvent('SR_RECORD_CREATE');
        } else {
            this.navigate(['/app/suppliermaster/smgeneral']);
        }

        if ( this.domain.smRecords && this.domain.smRecords.smResults ) {
            this.domain.smRecords.smResults = null;
        }
    }

    areNavigationButtonsHidden(): boolean {
       return this.tipSharedService.stateInfoService.getCurrentState() == "/app/suppliermaster/supplierquery";
	}
    
    setDataOnNavigation(data: TipNavigationEvent): void {
        const newSup = this.domain.getListGridHeaderPageResults()[data.index];
        this.setupDomainValues(newSup);
        this.setHeaderInfo(newSup);
        this.getSrSetupRecord(newSup).then(data => {
            this.domain.setSrSetup(data);
            this.domain.dispatchEvent('SUPPLIER_CHANGED');
        });
    }

    triggerDelete(): void {
        this.warningMessage = this.lang().DELETE_RECORD_CONFIRM;
        showModal('#smWarningDelete');
    }

    deleteSegment(): void {
        let params: BaseSupplierRequestDTO = {
            "supplierNumber": this.domain.currentSupplier.supplier,
            "businessUnit":   this.domain.currentSupplier.businessUnit
        };
        this.supplierMasterService.deleteSmRecord(params).subscribe(data => {
            if (data.message) {
                this.domain.dispatchEvent("SET_WARNING_MESS", data.message);
                showModal('#warningMess');
            } else {
                this.domain.setDeletionPerformed(true, this.domain.currentSupplier[this.domain.getKeyName()]);
                this.navigate(['/app/suppliermaster/supplierquery']);
            }
        });
    }

    isAuditHistoryDisabled(): boolean {
        const supplier = this.domain.getCurrentSupplier();
        return !supplier || !supplier.supplier || !this.domain.getCurrentSiteCode();
    }

    openAuditTrail(): void {
        this.auditTrailModal.loadComponent().then(element => {
            element.openSupplierMasterAuditTrail(this.domain.getCurrentSupplier().supplier,
                this.domain.getCurrentSiteCode(),
                this.userData.businessUnit,
                this.userData.businessUnitObj.activateSupplierBySiteCode == 'T',
                this.domain.getCurrentSupplier().srCategory);
        });
    }

    openReportModal(): void {
        this.processReport = {
            'reportOption':            reportOptionEnum.SELECTED_CUR_SM,
            'includeRatingHistory':    false,
            'includeAllInOneReport':   false
        };
        showModal("#processReport");
    }

    async downloadReport(): Promise<void> {
        if (await this.isReportRequestValid()) {
            const params = this.prepParamsForReport();
            const listContainer = (params.reportOption != reportOptionEnum.LIST_OF_ALL_SM) ? "vnumberList" : null;
            this.tipDownloadFileComponent().downloadFileFromServer({method: "POST", name: 'supplierMasterReport', fields: params, listContainer: listContainer});
        }
    }

    async isReportRequestValid(): Promise<boolean> {
        const reportOption = this.processReport.reportOption;
        const isPrintCurrentRecord = reportOption == reportOptionEnum.SELECTED_CUR_SM;
        const isPrintSelectedRecords = reportOption == reportOptionEnum.ALL_SELECTED_SM;
        const isPrintAllRecords =
            reportOption == reportOptionEnum.ALL_SM_IN_CQ ||
            reportOption == reportOptionEnum.LIST_OF_ALL_SM;
        const noCurrentRecord = !this.domain.currentSupplier?.supplier;
        const noSelectedRows = !this.domain.getAllSelectedListRows()?.length;
        const noGridData = !this.domain.gridStateInfo?.totalCount;

        if ((noCurrentRecord && isPrintCurrentRecord) || (noSelectedRows && isPrintSelectedRecords)) {
            this.showMessageBox('RECORD_SELECTION_REQUIRED_TO_PRINT_REPORT', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        if (noGridData && isPrintAllRecords) {
            this.showMessageBox('NO_DATA_TO_PRINT', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        
        if (isPrintCurrentRecord) {
            return true;
        }

        this.smListForReport = await this.loadListForReportDownload();
        if (reportOption == reportOptionEnum.ALL_SELECTED_SM) {
            this.smListForReport = this.domain.getAllSelectedListRows().filter(row =>
                this.smListForReport.some(s => s[this.domain.getKeyName()] == row[this.domain.getKeyName()]));
            if (!this.smListForReport?.length) {
                this.showMessageBox('RECORD_SELECTION_REQUIRED_TO_PRINT_REPORT', this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }

        return true;
    }

    prepParamsForReport(): GVendorRequestDTO {
        let params: GVendorRequestDTO = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
        };
        params.vnumber = this.domain.currentSupplier.supplier;
        if (params.reportOption == reportOptionEnum.ALL_SM_IN_CQ || params.reportOption == reportOptionEnum.ALL_SELECTED_SM) {
            params.vnumberList = [...new Set(this.smListForReport.map(s => s.supplier))];
        } else if (params.reportOption == reportOptionEnum.LIST_OF_ALL_SM) {
            const smDetailList = lodash.uniqBy(
                this.smListForReport.map(s => ({
                    supplier:       s.supplier,
                    supplierName:   s.supplierName,
                    supplierStatus: s.supplierStatus,
                    siteCode:       s.siteCode,
                    quality3Month:  s.quality3Month,
                    delivery3Month: s.delivery3Month,
                    lastReceipt:    s.lastReceipt
                })),
                item => JSON.stringify(item)
            );
            params.smListJson = JSON.stringify(smDetailList);
        } else {
            params.vnumberList = [this.domain.currentSupplier.supplier];
        }
        return params;
    }
    
    async loadListForReportDownload(): Promise<SupplierListResultDTO[]> {
        const params = {...this.domain.lastQuery, exportingData: true};
        const data = await firstValueFrom(this.supplierMasterService.getSupplierListData(params as QueryRequestDTO));
        if (data.message) {
            this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return data.supplierListResponseDTO ?? [];
    }

    allowPrintReport(): boolean {
       return !!this.domain.currentSupplier;
    }

    reportOptionChanged(): void {
        if (this.isIncludeAllInOneReportDisabled()) {
            this.processReport.includeAllInOneReport = false;
        }
        if (this.isIncludeRatingHistoryDisabled()) {
            this.processReport.includeRatingHistory = false;
        }
    }

    isIncludeAllInOneReportDisabled(): boolean {
        return this.processReport.reportOption != reportOptionEnum.ALL_SM_IN_CQ 
            && this.processReport.reportOption != reportOptionEnum.ALL_SELECTED_SM;
    }

    isIncludeRatingHistoryDisabled(): boolean {
        return this.processReport.reportOption == reportOptionEnum.LIST_OF_ALL_SM;
    }
}
