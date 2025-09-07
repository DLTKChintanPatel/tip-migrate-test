import { RouterModule, Router } from '@angular/router';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { FaiDomain } from './fai.domain';
import { FaiService } from './fai.service';
import { TipAuditTrailComponent } from 'src/sm_client/app/components/tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { FaiCommonController } from './faiCommon.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { IpFaiReportRequestDTO } from "src/sm_client/app/common/dataservice/dto/ipFaiReportRequestDTO.model";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Component({
    selector: 'fai',
    templateUrl: './fai.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        TipAuditTrailComponent,
        TipDownloadFileComponent,
        TipAttachmentBarComponent
    ],})
export class FaiComponent extends FaiCommonController implements OnInit, OnDestroy, AfterViewInit {
    faiWarningMessage: string;
    faiYN: string;

    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }
    @ViewChild(TipDownloadFileComponent) tipDowloadFileComponent: TipDownloadFileComponent;
    
    constructor(public faiService: FaiService, public domain: FaiDomain, public notificationService: NotificationService, public tipSharedService: TipSharedService, router: Router, public angularDataService: AngularDataService) {
        super('fai', faiService, domain, tipSharedService, notificationService, router);
        this.domain.setUserData(this.userData);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.activate();
    }

    activate () {
        // TODO: Fix hlog usage - $log.info( "FaiController activate" );
        super.activate();
    }

    clickFaiWarningYes () {
        switch ( this.faiYN ) {
            case "deleteRecord":
                this.deleteRecord();
                break;
            case "createRecord":
                this.domain.currentModified = false;
                this.createFaiButton();
                break;
            default:
                break;
        }
        this.faiYN = "";
    }

    clickFaiWarningNo () {
        switch ( this.faiYN ) {
            default:
                break;
        }
        this.faiYN = "";
    }

    canCreateFai (): boolean {
        if ( this.domain.userCanEdit && !this.domain.isNewRecord && !this.domain.currentModified ) {
            return true;
        } else {
            return false;
        }
    }

    isFaiIdentPopulated (): boolean {
        if ( this.domain.userCanEdit && this.domain.currentRecord && !isNullOrUndefined(this.domain.currentRecord.ipsn) ) {
            return true;
        } else {
            return false;
        }
    }

    runReport () {
        if ( this.domain.currentRecord.ipsn ) {
            let params: IpFaiReportRequestDTO = {
                'ipsn': this.domain.currentRecord.ipsn,
                'businessUnit': this.userData.businessUnit,
                'loginId': this.userData.loginId
            };
            
            this.tipDowloadFileComponent.downloadFileFromServer( 
            {
                method: "PUT", 
                name: 'ip/getFaiReport', 
                fields: params
            });
        }
    }

    canDeleteFai () {
        if ( this.tipSharedService.stateInfoService.getCurrentState() != 'app.fai.faiquery' && this.domain.userCanEdit &&
                this.domain.selectedRow && !this.domain.isNewRecord && !this.domain.currentModified ) {
            return true;
        } else {
            return false;
        }
    }

    canSaveFai () {
        if ( this.tipSharedService.stateInfoService.getCurrentState() == 'app.fai.faiinspect' && this.domain.getUserCanEdit() &&
                this.domain.currentRecord && this.domain.currentModified ) {
            return true;
        } else {
            return false;
        }
    }

    canCancelFai () {
        if ( this.tipSharedService.stateInfoService.getCurrentState() == 'app.fai.faiinspect' && this.domain.getUserCanEdit() &&
                this.domain.currentRecord &&
                ( this.domain.currentModified || this.domain.isNewRecord ) ) {
            return true;
        } else {
            return false;
        }
    }

    canViewAudits () {
        if ( this.tipSharedService.stateInfoService.getCurrentState() != 'app.fai.faiquery' && this.domain.selectedRow &&
                !this.domain.currentModified && !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    canDownload () {
        if ( this.tipSharedService.stateInfoService.getCurrentState() != 'app.fai.faiquery' && this.domain.selectedRow &&
                !this.domain.currentModified && !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    allowPrevFai () {
        if ( this.domain.gridResults.length > 0 && this.domain.faiListIdx > 0 &&
                this.tipSharedService.stateInfoService.getCurrentState() != 'app.fai.faiquery' && !this.domain.currentModified &&
                !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    allowNextFai () {
        if ( this.domain.gridResults.length > 0 &&
                this.domain.faiListIdx < this.domain.gridResults.length - 1 &&
                this.tipSharedService.stateInfoService.getCurrentState() != 'app.fai.faiquery' && !this.domain.currentModified &&
                !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    cancelFaiChanges () {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            // TODO: Fix hlog usage - $log.info( "cancelFaiChanges" );
            if ( !this.domain.selectedRow ) {
                this.domain.currentModified = false;
                this.domain.isNewRecord = false;
                this.router.navigate([this.navigationService.getRouteForState('app.fai.faiquery')]);
            } else {
                this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
            }
        });
    }

    createFaiButton () {
        if ( this.tipSharedService.stateInfoService.getCurrentState() == 'app.fai.faiinspect' ) {
            if ( this.domain.currentModified ) {
                this.faiYN = "createRecord";
                this.tipSharedService.messageDialogBoxService.show(this.vari[0].WARN_ON_NAVIGATION, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.clickFaiWarningYes();
                    } else {
                        this.clickFaiWarningNo();
                    }
                })
            } else {
                this.domain.dispatchEvent( 'FAI_NEW_RECORD' );
            }
        } else {
            this.domain.isNewRecord = true;
            this.router.navigate([this.navigationService.getRouteForState('app.fai.faiinspect')]);
        }
    }

    deleteFaiButton () {
        // confirm delete
        this.faiYN = "deleteRecord";
        this.tipSharedService.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.clickFaiWarningYes();
            } else {
                this.clickFaiWarningNo();
            }
        })
    }

    deleteRecord () {
        // TODO: Fix hlog usage - $log.info( "deleteRecord" );
        this.faiService.deleteFirstReceipt(this.domain.selectedRow).subscribe(data => {
            if ( data.message ) {
                if ( this.vari[0][data.message] ) {
                    this.faiWarningMessage = this.vari[0][data.message];
                } else {
                    this.faiWarningMessage = data.message;
                }
                this.tipSharedService.messageDialogBoxService.show(this.faiWarningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let fai = data;
                if ( fai.ipFirstReceiptPk ) {
                    let idx = this.domain.faiListData.findIndex(( element ) => {
                        return element.ipFirstReceiptPk == fai.ipFirstReceiptPk;
                    } );
                    if ( idx > -1 ) {
                        this.domain.faiListData.splice( idx, 1 );
                        this.domain.faiListIdx = -1;
                        this.domain.selectedRow = null;
                        if ( this.domain.faiListData.length > 0 ) {
                            this.router.navigate([this.navigationService.getRouteForState('app.fai.failist')]);
                        } else {
                            this.router.navigate([this.navigationService.getRouteForState('app.fai.faiquery')]);
                        }
                    }
                } else {
                    this.tipSharedService.messageDialogBoxService.show(this.vari[0].DELETE_FAILED, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    saveFaiChanges () {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent( 'FAI_SAVE_RECORD' );
        });
    }

    downloadReport () {
        // TODO: Fix hlog usage - $log.info( "downloadReport" );
    }

    firstFai () {
        this.domain.faiListIdx = 0;
        this.domain.selectedRow = this.domain.gridResults[this.domain.faiListIdx];
        this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
    }

    prevFai () {
        this.domain.faiListIdx--;
        this.domain.selectedRow = this.domain.gridResults[this.domain.faiListIdx];
        this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
    }

    nextFai () {
        this.domain.faiListIdx++;
        this.domain.selectedRow = this.domain.gridResults[this.domain.faiListIdx];
        this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
    }

    lastFai () {
        this.domain.faiListIdx = this.domain.gridResults.length - 1;
        this.domain.selectedRow = this.domain.gridResults[this.domain.faiListIdx];
        this.domain.dispatchEvent( 'FAI_RECORD_CHANGED' );
    }

    showAuditTrail(): void {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail('FAI', this.domain.selectedRow.ipFirstRecptId, this.domain.selectedRow.businessUnit);
            })
    }
}// Missing CommonModule export
