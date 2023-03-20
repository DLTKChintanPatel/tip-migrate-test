import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import { RiFaiCommonController } from './riFaiCommon.controller';
import angular from 'angular';
import messageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import RiFaiController from './riFai.controller';
import { RiFaiDomain } from './riFai.domain';
import { RiFaiService } from './riFai.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { RiFaiTransactRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFaiTransactRequestDTO.model';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { RiFaiSaveUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/riFaiSaveUpdateDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from '../../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { TipAuditTrailComponent } from '../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';

@Component({
	selector: 'ri-fai',
	templateUrl: './riFai.html'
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

    constructor( private riFaiService: RiFaiService, riFaiDomain: RiFaiDomain, tipSharedService: TipSharedService) {
        super( "riFai", riFaiDomain, tipSharedService);
        this.domain = riFaiDomain;
    }

    ngOnInit(): void {
        super.onInit();
        
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        
        this.tipSharedService.rootScope.$on('UPDATE_LANG', () => { //! it's calling in baseComponent.Do I need it here?
            this.vari = this.dataService.returnLanguage();
        });

        this.domain.allAttachmentBarComponents = [];

        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate(): void {
        $log.info( "RiFaiController activate" );
        super.activate();
    }


    canCreateFai(): boolean {
        if ( this.domain.userCanEdit && !this.domain.isNewRecord && !this.domain.currentModified ) {
            return true;
        } else {
            return false;
        }
    }

    setCurrentRecordFromSelected(): void {
        if ( this.domain.selectedRow ) {
            this.domain.currentRecord = angular.copy( this.domain.selectedRow );
            this.validateSupplierAndGetSiteCodes();
        } else {
            this.domain.currentRecord = {};
        }

        //Get RiFAITransact
        let params: RiFaiTransactRequestDTO = {
            "riFirstArticleId": this.domain.currentRecord.riFirstArticleId,
            "revision":         this.domain.currentRecord.revision,
            "businessUnit":     this.domain.currentRecord.businessUnit
        };
        this.riFaiService.getRiFaiTransact(params).subscribe( data => {
            $log.info( "getRiFaiTransact: ", data );
            if ( data.message ) {
                this.showOkWarningMessage(data.message);
            } else {
                this.domain.currentRecord.riFAITransactList = data.riFAITransactList;
            }
        } );

        // handle dates
        let sr = this.domain.selectedRow;
        let cr = this.domain.currentRecord;
        if ( sr && sr.firstDate ) {
            cr.firstDate = new Date( sr.firstDate );
        }
        if ( sr && sr.dateModified ) {
            cr.dateModified = new Date( sr.dateModified );
        }
        if ( sr && sr.reviewDate ) {
            cr.reviewDate = new Date( sr.reviewDate );
        }
        if ( sr && sr.dateCompleted ) {
            cr.dateCompleted = new Date( sr.dateCompleted );
        }
        if ( sr && sr.configEffectiveDate ) {
            cr.configEffectiveDate = new Date( sr.configEffectiveDate );
        }
        this.currentModified = false;
        this.isNewRecord = false;
    }

    canDeleteFai(): boolean {
        if ( this.tipSharedService.stateInfoService.getCurrentState() != 'app.rifai.rifaiquery' && this.domain.userCanEdit &&
                this.domain.selectedRow && !this.domain.isNewRecord && !this.domain.currentModified) {
            return true;
        } else {
            return false;
        }
    }

    canSaveFai(): boolean {
        if ( this.tipSharedService.stateInfoService.getCurrentState() == 'app.rifai.rifaiinspect' && this.domain.getUserCanEdit() &&
                this.domain.currentRecord && this.domain.currentModified ) {
            return true;
        } else {
            return false;
        }
    }

    canCancelFai(): boolean {
        if ( this.tipSharedService.stateInfoService.getCurrentState() == 'app.rifai.rifaiinspect' && this.domain.getUserCanEdit() &&
                this.domain.currentRecord && ( this.domain.currentModified || this.domain.isNewRecord ) ) {
            return true;
        } else {
            return false;
        }
    }

    canViewAudits(): boolean {
        if ( this.tipSharedService.stateInfoService.getCurrentState() != 'app.rifai.rifaiquery' && this.domain.selectedRow &&
                !this.domain.currentModified && !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    canDownload(): boolean {
        if ( this.tipSharedService.stateInfoService.getCurrentState() != 'app.rifai.rifaiquery' && this.domain.selectedRow &&
                !this.domain.currentModified && !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    allowPrevFai(): boolean {
        if ( this.domain.gridResults.length > 0 && this.domain.riFaiListIdx > 0 &&
                this.tipSharedService.stateInfoService.getCurrentState() != 'app.rifai.rifaiquery' && !this.domain.currentModified &&
                !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    allowNextFai(): boolean {
        if ( this.domain.gridResults.length > 0 &&
                this.domain.riFaiListIdx < this.domain.gridResults.length - 1 &&
                this.tipSharedService.stateInfoService.getCurrentState() != 'app.rifai.rifaiquery' && !this.domain.currentModified &&
                !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    cancelFaiChanges(): void {
        $log.info( "cancelFaiChanges" );
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            if ( !this.domain.selectedRow ) {
                this.domain.currentModified = false;
                this.domain.isNewRecord = false;
                this.uiRouter.stateService.go( 'app.rifai.rifaiquery' );
            } else {
                this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
            }
        });
    }

    createFaiButton(): void {
        if ( this.tipSharedService.stateInfoService.getCurrentState() == 'app.rifai.rifaiinspect' ) {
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
            this.uiRouter.stateService.go( 'app.rifai.rifaiinspect' );
        }
    }

    deleteFaiButton(): void {
        // confirm delete
        this.faiWarningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.showYesNoWarningMessage(this.faiWarningMessage, this.deleteRecord);

        //?? should maybe just call delete from here.
    }

    deleteRecord(): void {
        $log.info( "deleteRecord" );
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            var self = this;
            this.domain.selectedRow.dateCompleted = dateToFrmtDate( this.domain.selectedRow.dateCompleted );
            this.domain.selectedRow.dateModified = dateToFrmtDate( this.domain.selectedRow.dateModified );
            this.domain.selectedRow.firstDate = dateToFrmtDate( this.domain.selectedRow.firstDate );
            this.domain.selectedRow.reviewDate = dateToFrmtDate( this.domain.selectedRow.reviewDate );

            this.riFaiService.deleteRiFAI( this.domain.selectedRow ).subscribe( result => {
                $log.info( "deleteRecord", result );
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
                                this.uiRouter.stateService.go( 'app.rifai.rifailist' );
                            } else {
                                this.uiRouter.stateService.go( 'app.rifai.rifaiquery' );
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
        this.domain.selectedRow = this.domain.gridResults[this.domain.riFaiListIdx];
        this.setCurrentRecordFromSelected();
        this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
    }

    prevFai(): void {
        this.domain.riFaiListIdx--;
        this.domain.selectedRow = this.domain.gridResults[this.domain.riFaiListIdx];
        this.setCurrentRecordFromSelected();
        this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
    }

    nextFai(): void {
        this.domain.riFaiListIdx++;
        this.domain.selectedRow = this.domain.gridResults[this.domain.riFaiListIdx];
        this.setCurrentRecordFromSelected();
        this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
    }

    lastFai(): void {
        this.domain.riFaiListIdx = this.domain.gridResults.length - 1;
        this.domain.selectedRow = this.domain.gridResults[this.domain.riFaiListIdx];
        this.setCurrentRecordFromSelected();
        this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
    }

    // Find Forms
    openPartFind(): void {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK( selectedRows: PartNumberFindFormEvent ): void {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].partNumber) {
            this.domain.currentRecord.partNumber = selectedRows[0].partNumber;
        }
    }

    openSupplierFindForm(): void {
        this.supplierFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent): void {
        if (selectedRow && selectedRow.length > 0 && selectedRow[0].supplierNumber) {
            this.domain.currentRecord.vnumber = selectedRow[0].supplierNumber;
        }
    }

    validateSupplierAndGetSiteCodes(): void {
        if (this.domain.currentRecord && this.domain.currentRecord.vnumber) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.currentRecord.vnumber
            };
            this.riFaiService.getSupplierName(params).subscribe(data => {
                this.domain.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (this.domain.siteCodeList && this.domain.currentRecord.siteCode && this.domain.siteCodeList.indexOf(this.domain.currentRecord.siteCode) < 0) {
                    this.domain.queryData.siteCode = "";
                }
                this.domain.siteCodeList.sort();
            });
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
}

