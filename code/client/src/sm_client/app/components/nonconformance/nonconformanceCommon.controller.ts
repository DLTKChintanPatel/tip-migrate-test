import { UIRouter } from "@uirouter/core";
import lodash from "lodash";
import DataService from "../../common/dataservice/dataService";
import { NotificationService } from "../../common/notification/notification.svc";
import { StateInfoService } from "../../common/stateInfoService/stateInfoService.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import NonconformanceDomain from "./nonconformance.domain";
import NonconformanceService from "./nonconformance.service";
import { generateRecordLockInfoMessage } from "../../utils/recordLockUtils";
import { firstValueFrom } from "../../utils/observableUtils";
import { RecordLockingRequestDTO } from "../../common/dataservice/dto/recordLockingRequestDTO.model";


export class NonconformanceCommonController extends BaseComponentController {
	constructor(public name: string, public dataService: DataService, public uiRouter: UIRouter,
		public domain: NonconformanceDomain, public tipSharedService: TipSharedService,
		public notificationService: NotificationService, public nonconformanceService: NonconformanceService, public stateInfoService: StateInfoService) {
		
			super(name, dataService, uiRouter, domain, tipSharedService);

			// if ( this.userData.moduleId == this.enums.MODULE_NAME.SFE ) {
			// 	this.scope.$emit('SFE_SPLITTER_LOAD');
			// }
	
			//Clearing process report type lists so that they are freshly fetched when visiting from different screen.
			if (!this.stateInfoService.getPreviousState().includes("app.shopfloorexecution.sfenonconformance")
					&& !this.stateInfoService.getPreviousState().includes("app.nonconformance")) {
				this.domain.clearProcessReportTypeLists();
			}
			
			 if (!this.domain.startMs) {
				this.domain.startMs = this.dataService.getStartMs();
			}
			this.domain.isShopFloorNc = this.stateInfoService.getCurrentState().includes('shopfloorexecution');
			this.domain.externalCreateFlag = (!this.domain.isShopFloorNc);
			this.domain.allAttachmentBarSettings = [];
			this.domain.updateTcModalRecord = {};
			this.domain.isNcUpdating = false;
			this.domain.isNcCreating = false;
			this.domain.isCustomDataLoading = false;
			this.domain.userHasEditAccess = this.getUserHasEditAccess();
			this.domain.userHasViewAccessNcType = this.getUserHasViewAccess();
			this.domain.relatedNcTypeAllowsEdit = this.getNcTypeAllowEdit();
			this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
	}

    getUserHasEditAccess(): boolean {
        return (!this.objectIsEmpty(this.userData.menuAccessMap.NCfrmNcProcess65) && this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'E')
            && !this.isShopFloorNcViewOnly();
    }

    getNcTypeAllowEdit(): boolean {
        return (!this.domain.getNcData() || !this.domain.getNcData().ncRecord
                    || this.userData.allowDenyMap.NCTypesEdit.includes(this.domain.getNcData().ncRecord.ncType));
    }

    getUserHasViewAccess(): boolean {
        return (!this.objectIsEmpty(this.userData.menuAccessMap.NCfrmNcType372) && this.userData.menuAccessMap.NCfrmNcType372.accessType == 'V');
    }

    isShopFloorNcViewOnly(): boolean {
        return this.domain.isShopFloorNc && lodash.get(this, 'userData.menuAccessMap.SFEfrmSfeProcess822.accessType', 'V') !== 'E';
    }

    dataModified(): void {
        if ( this.domain.ncRecord.ncsn) {
            this.domain.isNcUpdating = true;
            //Lock the record
            if (this.domain.lockedNcsn != this.domain.ncRecord.ncsn) {
                this.lockNc(this.domain.ncRecord.ncsn);
            }
        }
    }

    lockNc(ncsn: number): Promise<boolean> {
        if (ncsn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "ncsn":         ncsn,
            };

            return this.dataService.nonconformanceLock(params).then( result => {
                if (result.data && result.data && result.data.lockStatus) {
                    if (result.data.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, result.data.lockStatus);
                        if (result.data.lockStatus.lockedInOtherSession === 'T') {
                            return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("NC", ncsn).then(() => {
                                        return result.data.lockStatus;
                                    });
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                                return result.data.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(ncsn, false);
                        }
                    } else {
                        this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, result.data.lockStatus);
                        this.updateLockStatus(0, true);
                    }
                    return result.data.lockStatus;
                }

                return null;
            });
        }
    }

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number): Promise<any> {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.nonconformanceService.updateRecordLockWithNewSession(params)).then(data => {
            if (data) {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockSn, false);
                }
            }
        });
    }

    updateLockStatus(lockSn: number, lockByOther: boolean) {
        this.domain.lockedNcsn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

}