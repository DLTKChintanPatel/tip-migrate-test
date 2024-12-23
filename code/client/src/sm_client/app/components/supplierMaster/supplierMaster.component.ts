import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { NotificationService } from "../../common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { SupplierMasterService } from "./supplierMaster.svc";
import { SupplierMasterCommonController } from "./supplierMasterCommon.controller";
import { SupplierMasterDomainNew } from "./supplierMasterNew.domain";
import $log from 'hlog';
import { BaseSupplierRequestDTO } from "../../common/dataservice/dto/baseSupplierRequestDTO.model";
import { pwAdminRequestDTO } from "../../common/dataservice/dto/pwAdminRequestDTO.model";
import { SupplierMasterAuditTrailComponent } from "./supplierMasterAuditTrail/supplierMasterAuditTrail.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { TipDownloadFileComponent } from "../tipBasicComponents/tip-download-file/tip-download-file.component";
import { GVendorRequestDTO } from "../../common/dataservice/dto/gVendorRequestDTO.model";

type ProcessReportOption = {
    reportOption?: string;
    includeRatingHistory?: boolean;
    includeAllInOneReport?: boolean;
}

enum reportOptionEnum {
    SELECTED_CUR_SM = 'selectedCurSm',
    ALL_SM_IN_CQ = 'allSmInCq',
}

@Component({
    selector: 'supplier-master',
    templateUrl: './supplierMaster.html'
})
export class SupplierMasterComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    auditTrailModal = new LazyLoadedChildHelper<SupplierMasterAuditTrailComponent>();
    @ViewChild(SupplierMasterAuditTrailComponent) set auditTrailModalInit(element: SupplierMasterAuditTrailComponent) {
        this.auditTrailModal.componentSetter(element);
    }
    processReport: ProcessReportOption;

    constructor( public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public changeManagementService: SupplierMasterService) {
            super('suppliermaster', domain, tipSharedService, notificationService, changeManagementService);
            this.domain.setUserData(this.userData);
        }


    ngOnInit(): void {
        super.onInit();
        this.vari = this.angularDataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage();
        }
        this.domain.allAttachmentBarSettings = [];
        this.userData = this.angularDataService.getUser().getUserData();
        this.activateBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false;
        super.activate();

        this.getSuppliers();

        this.getPwadmin();
    }

    ngAfterViewInit(): void {
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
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
                    this.uiRouter.stateService.go('error', { "data": this.warningMessage });
                } else {
                    this.removeFromGrid();
                    if (this.domain.supplierList.length > 0) {
                        this.setSupplierAfterRemove();
                    } else {
                        this.domain.currentSupplier = null;
                    }
                    this.domain.setCurrentSupplier(this.domain.currentSupplier);
                    this.domain.dispatchEvent('SUPPLIER_CHANGED');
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
                $log.info( 'get pwadmin: ', data );
                if ( data.message ) {
                    this.uiRouter.stateService.go( 'error', { "data": data.message } );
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
        if (this.uiRouter.globals.current.name.includes('smgeneral')) {
            this.domain.dispatchEvent('SR_RECORD_CREATE');
        } else {
            this.uiRouter.stateService.go("app.suppliermaster.smgeneral");
        }

        if ( this.domain.smRecords && this.domain.smRecords.smResults ) {
            this.domain.smRecords.smResults = null;
        }
    }

    hasPrevSup(): boolean {
        return this.domain.currentRecordIndex > 0 ? true : false;
    }

    hasNextSup(): boolean {
        return ( (this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) ? true : false );
    }

    moveToFirstSupplier(): void {
        $log.info('clickFirstSupplier');
        let index = this.getSupplierCurrentIndex();
        if (index <= 0) {
            return;
        } else {
            this.selectSupplierByIndex(0);
        }
    }

    moveToPrevSupplier(): void {
        $log.info('clickPrevSupplier');
        let index = this.getSupplierCurrentIndex();
        if (index <= 0) {
            return;
        } else {
            this.selectSupplierByIndex(index - 1);
        }
    }

    moveToNextSupplier(): void {
        $log.info('clickNextSupplier');
        let index = this.getSupplierCurrentIndex();
        if (index >= this.domain.currentGridResults.length - 1) {
            return;
        } else {
            this.selectSupplierByIndex(index + 1);
        }
    }

    moveToLastSupplier(): void {
        $log.info('clickLastSupplier');
        let index = this.getSupplierCurrentIndex();
        if (index >= this.domain.currentGridResults.length - 1) {
            return;
        } else {
            this.selectSupplierByIndex(this.domain.currentGridResults.length - 1);
        }
    }

    triggerDelete(): void {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        showModal('#smWarningDelete');
    }

    deleteSegment(): void {
        let params: BaseSupplierRequestDTO = {
            "supplierNumber": this.domain.currentSupplier.supplier,
            "businessUnit":   this.domain.currentSupplier.businessUnit
        };
        this.supplierMasterService.deleteSmRecord(params).subscribe(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.domain.dispatchEvent("SET_WARNING_MESS", data.message);
                showModal('#warningMess');
            } else {
                this.removeFromGrid();
                if (this.domain.supplierList.length > 0) {
                    this.setSupplierAfterRemove();
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('DELETE_DATA');
                } else {
                    this.domain.currentSupplier = null;
                    this.domain.saveCancel();
                }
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

    removeFromGrid() {
        this.domain.supplierList.splice(this.domain.supplierList.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex]), 1);
        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
    }

    setSupplierAfterRemove() {
        if (this.domain.currentRecordIndex == 0) {
            this.domain.currentSupplier = this.domain.currentGridResults[this.domain.currentRecordIndex];
            //this.domain.currentSelectedRecord = this.domain.supplierList[this.domain.currentRecordIndex];
        } else {
            this.domain.currentRecordIndex--;
            this.domain.currentSupplier = this.domain.currentGridResults[this.domain.currentRecordIndex];
        }
    }

    openReportModal(): void {
        this.processReport = {
            'reportOption':            reportOptionEnum.SELECTED_CUR_SM,
            'includeRatingHistory':    false,
            'includeAllInOneReport':   false
        };
        showModal("#processReport")
    }

    downloadReport() {
        if(this.validateRequestData()) {
            let params: GVendorRequestDTO = this.prepParamsForReport();
            this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'supplierMasterReport', fields: params});
        }
    }

    validateRequestData(): boolean {
        let isValid = true;
        if (!this.domain.currentSupplier.supplier || !this.userData.businessUnit) {
            $log.info("Select Supplier Master before continue.");
            isValid = false;
        }
        return isValid;
    }

    prepParamsForReport(): GVendorRequestDTO {
        let params: GVendorRequestDTO = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
        };
        params.vnumber = this.domain.currentSupplier.supplier;
        if (params.reportOption == reportOptionEnum.ALL_SM_IN_CQ) {
            params.vnumberList = [...new Set(this.domain.supplierList.map(s => s.supplier))];
        } else {
            params.vnumberList = [];
            if (this.domain.currentSupplier.supplier) {
                params.vnumberList.push(this.domain.currentSupplier.supplier);
            }
        }
        return params;
    }

    allowPrintReport(): boolean {
       return this.domain.currentSupplier ? true : false;
    }
}
