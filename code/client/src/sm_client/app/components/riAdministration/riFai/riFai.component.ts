import { Router, RouterModule } from '@angular/router';import { RiFaiCommonController } from './riFaiCommon.controller';
import { RiFaiDomain } from './riFai.domain';
import { RiFaiService } from './riFai.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { RiFaiSaveUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/riFaiSaveUpdateDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { TipAuditTrailComponent } from '../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RiFaiReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFaiReportRequestDTO.model';
import * as lodash from 'lodash';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'ri-fai',
	templateUrl: './riFai.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        TipAttachmentBarComponent,
        TipDownloadFileComponent,
        TipInfoDrilldownComponent,
        PartNumberFindFormComponent,
        SupplierFindFormComponent,
        TipAuditTrailComponent,
        CapitalizeDirective
    ]
})
export class RiFai extends RiFaiCommonController implements OnInit, OnDestroy {
    partNumberMRUValues: any;
    supplierMRUValues: any;
    warningMessage: string;
    currentModified: boolean;
    isNewRecord: boolean;
    faiWarningMessage: any;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(e: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(e);
    }

    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    @ViewChild(TipDownloadFileComponent) tipDowloadFileComponent: TipDownloadFileComponent;

    constructor(public riFaiService: RiFaiService, riFaiDomain: RiFaiDomain, tipSharedService: TipSharedService, 
        public navigationService: NavigationService, router: Router) {
        super( "riFai", riFaiDomain, tipSharedService, riFaiService, router);
        this.domain = riFaiDomain;
    }

    ngOnInit(): void {
        super.onInit();
        
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.domain.allAttachmentBarComponents = [];
        this.activate();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate(): void {
        // TODO: Fix hlog usage - $log.info( "RiFaiController activate" );
        super.activate();
    }

    canCreateFai(): boolean {
        if ( this.domain.userCanEdit && !this.domain.isNewRecord && !this.domain.currentModified ) {
            return true;
        } else {
            return false;
        }
    }

    canDeleteFai(): boolean {
        if ( this.tipSharedService.stateInfoService.getCurrentState() != '/app/rifai/rifaiquery' && this.domain.userCanEdit &&
                this.domain.selectedRow && !this.domain.isNewRecord && !this.domain.currentModified) {
            return true;
        } else {
            return false;
        }
    }

    canSaveFai(): boolean {
        if ( this.tipSharedService.stateInfoService.getCurrentState() == '/app/rifai/rifaiinspect' && this.domain.getUserCanEdit() &&
                this.domain.currentRecord && this.domain.currentModified ) {
            return true;
        } else {
            return false;
        }
    }

    canCancelFai(): boolean {
        if ( this.tipSharedService.stateInfoService.getCurrentState() == '/app/rifai/rifaiinspect' && this.domain.getUserCanEdit() &&
                this.domain.currentRecord && ( this.domain.currentModified || this.domain.isNewRecord ) ) {
            return true;
        } else {
            return false;
        }
    }

    canViewAudits(): boolean {
        if ( this.tipSharedService.stateInfoService.getCurrentState() != '/app/rifai/rifaiquery' && this.domain.selectedRow &&
                !this.domain.currentModified && !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    canDownload(): boolean {
        if ( this.tipSharedService.stateInfoService.getCurrentState() != '/app/rifai/rifaiquery' && this.domain.selectedRow &&
                !this.domain.currentModified && !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    allowPrevFai(): boolean {
        if ( this.domain.currentGridResults.length > 0 && this.domain.riFaiListIdx > 0 &&
                this.tipSharedService.stateInfoService.getCurrentState() != '/app/rifai/rifaiquery' && !this.domain.currentModified &&
                !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    allowNextFai(): boolean {
        if ( this.domain.currentGridResults.length > 0 &&
                this.domain.riFaiListIdx < this.domain.currentGridResults.length - 1 &&
                this.tipSharedService.stateInfoService.getCurrentState() != '/app/rifai/rifaiquery' && !this.domain.currentModified &&
                !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    cancelFaiChanges(): void {
        // TODO: Fix hlog usage - $log.info( "cancelFaiChanges" );
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            if ( !this.domain.selectedRow ) {
                this.domain.currentModified = false;
                this.domain.isNewRecord = false;
                this.domain.currentRecord = {};
                this.navigate(['/app/rifai/rifaiquery']);
            } else {
                this.domain.currentRecord = lodash.cloneDeep(this.domain.selectedRow);
                this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
            }
        });
    }

    createFaiButton(): void {
        if ( this.tipSharedService.stateInfoService.getCurrentState() == '/app/rifai/rifaiinspect' ) {
            if ( this.domain.currentModified ) {
                this.faiWarningMessage = this.vari[0].WARN_ON_NAVIGATION;
                this.showYesNoWarningMessage(this.faiWarningMessage, () => {
                    this.domain.currentModified = false;
                    this.createFaiButton();
                });
            } else {
                this.domain.dispatchEvent( 'FAI_NEW_RECORD' );
            }
        } else {
            this.domain.isNewRecord = true;
            this.domain.siteCodeList = [];
            this.navigate(['/app/rifai/rifaiinspect']);
        }
    }

    deleteFaiButton(): void {
        // confirm delete
        this.faiWarningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.showYesNoWarningMessage(this.faiWarningMessage, this.deleteRecord.bind(this));
    }

    deleteRecord(): void {
        // TODO: Fix hlog usage - $log.info( "deleteRecord" );
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.selectedRow.dateCompleted = dateToFrmtDate( this.domain.selectedRow.dateCompleted );
            this.domain.selectedRow.dateModified = dateToFrmtDate( this.domain.selectedRow.dateModified );
            this.domain.selectedRow.firstDate = dateToFrmtDate( this.domain.selectedRow.firstDate );
            this.domain.selectedRow.reviewDate = dateToFrmtDate( this.domain.selectedRow.reviewDate );

            this.riFaiService.deleteRiFAI( this.domain.selectedRow ).subscribe( result => {
                // TODO: Fix hlog usage - $log.info( "deleteRecord", result );
                if ( result.message ) {
                    this.showOkWarningMessage(result.message);
                } else {
                    let fai: RiFaiSaveUpdateDTO = result;
                    if ( fai.riFirstArticlePk ) {
                        //delete row from list, update idx if needed
                        let idx: number = this.domain.riFaiListData.findIndex( function ( element ) {
                            return element.riFirstArticlePk == fai.riFirstArticlePk;
                        } );
                        if ( idx > -1 ) {
                            this.domain.riFaiListData.splice( idx, 1 );
                            this.domain.riFaiListIdx = -1;
                            this.domain.selectedRow = null;
                            if ( this.domain.riFaiListData.length > 0 ) {
                                this.navigate(['/app/rifai/rifailist']);
                            } else {
                                this.navigate(['/app/rifai/rifaiquery']);
                            }
                        }
                    } else {
                        // we failed to delete for some reason...
                        this.faiWarningMessage = this.vari[0].DELETE_FAILED;
                        this.showOkWarningMessage(this.faiWarningMessage);
                    }
                }
            } );
        });
    }

    saveFaiChanges(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent( 'FAI_SAVE_RECORD' );
        });
    }

    firstFai(): void {
        this.domain.riFaiListIdx = 0;
        this.domain.selectedRow = this.domain.currentGridResults[this.domain.riFaiListIdx];
        this.setCurrentRecordFromSelected();
        this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
    }

    prevFai(): void {
        this.domain.riFaiListIdx--;
        this.domain.selectedRow = this.domain.currentGridResults[this.domain.riFaiListIdx];
        this.setCurrentRecordFromSelected();
        this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
    }

    nextFai(): void {
        this.domain.riFaiListIdx++;
        this.domain.selectedRow = this.domain.currentGridResults[this.domain.riFaiListIdx];
        this.setCurrentRecordFromSelected();
        this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
    }

    lastFai(): void {
        this.domain.riFaiListIdx = this.domain.currentGridResults.length - 1;
        this.domain.selectedRow = this.domain.currentGridResults[this.domain.riFaiListIdx];
        this.setCurrentRecordFromSelected();
        this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
    }

    // Find Forms
    openPartFind(): void {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent): void {
        this.domain.currentRecord.partNumber = selectedRows[0].partNumber;
        this.domain.currentRecord.partRevision = this.getPartRevision(selectedRows[0].partRevision);
    }

    getPartRevision(partRevision: string): string {
        return this.domain.riSetup.ignorePartRev == "T" || !partRevision?.trim()
            ? this.domain.riSetup.substPartRev
            : partRevision;
    }
    
    getPartDetail(): void {
        if (!this.domain.currentRecord.partNumber) {
            this.domain.currentRecord.partRevision = null;
            return;
        }
        if (this.domain.riSetup.ignorePartRev == "T") {
            this.domain.currentRecord.partRevision = this.domain.riSetup.substPartRev;
            return;
        }
        const params: ItemMasterRequestDTO = {
            "partNumber":   this.domain.currentRecord.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.riFaiService.getItemMaster(params).subscribe(data => {
            this.domain.currentRecord.partRevision = this.getPartRevision(data.itemMaster?.partRevision);
        });
    }

    openSupplierFindForm(): void {
        this.supplierFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent): void {
        if (selectedRow && selectedRow.length > 0 && selectedRow[0].supplierNumber) {
            this.domain.currentRecord.vnumber = selectedRow[0].supplierNumber;
            this.domain.currentRecord.siteCode = selectedRow[0].siteCode ? selectedRow[0].siteCode : null;
            this.validateSupplierAndGetSiteCodes();
        }
    }

    showAuditTrail(): void {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail('RI_FAI', this.domain.selectedRow.riFirstArticleId, this.domain.selectedRow.businessUnit);
            })
    }

    showInfoDrilldownFrom(fieldData: string, caption: string, type: number, fieldData2?: string): void {
        if (!isNullOrEmpty(fieldData) && type != null) {
            this.infoDrillDown
                .loadComponent()
                .then(element => {
                    let params: InfoDrilldownRequestDTO = {
                        "drilldownValue":  fieldData,
                        "drilldownValue2": fieldData2,
                        "businessUnit":    this.domain.currentRecord.businessUnit,
                        "drilldownType":   type
                    };
                    element.showInfoDrilldown(caption, params);
                })
        }
    }

    showYesNoWarningMessage(message: string, onYesClick: Function, onNoClick?: Function): void {
        this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if(res == MESSAGE_DIALOG_BOX.YES) {
                    onYesClick();
                } else{
                    onNoClick();
                }
            })
    }

    isFaiIdentPopulated (): boolean {
        if ( this.domain.userCanEdit && this.domain.currentRecord && !isNullOrUndefined(this.domain.currentRecord.risn) ) {
            return true;
        } else {
            return false;
        }
    }

    runReport () {
        if ( this.domain.currentRecord.risn ) {
            let params: RiFaiReportRequestDTO = {
                'risn': this.domain.currentRecord.risn,
                'businessUnit': this.userData.businessUnit,
                'loginId': this.userData.loginId
            };
            
            this.tipDowloadFileComponent.downloadFileFromServer( 
            {
                method: "PUT", 
                name: 'ri/getFaiReport', 
                fields: params
            });
        }
    }
}

