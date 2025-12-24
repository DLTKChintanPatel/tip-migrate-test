import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { DmTypeDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmTypeDeleteRequestDTO.model";
import { DmTypeService } from "./dmType.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { DmTypeDomain } from "./dmType.domain";
import { getVariMessage } from "src/sm_client/app/utils/tipUtils";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { frmtDateToDate } from "src/sm_client/app/utils/dateUtils";

export class DmTypeCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    domain: DmTypeDomain;
    dmTypeService: DmTypeService;

    constructor(public name: string, domain: DmTypeDomain, public tipSharedService: TipSharedService, dmTypeService: DmTypeService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.domain = domain;
        this.dmTypeService = dmTypeService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    
    deleteDMType(changeSelectedRow?: Function): void {
        let params: DmTypeDeleteRequestDTO = {};
        params.dmTypePk = this.domain.dmType.dmTypePk;
        this.dmTypeService.deleteDmType(params).subscribe(data => {
            if (!data.success) {
                this.showWarningMessage(data.message ? data.message : "DELETE_FAILED");
            } else {
                if (this.domain.dmTypeListGridData && this.domain.dmTypeListGridData.length > 0) {
                    let rowIndex = this.domain.dmTypeListGridData.indexOf(this.domain.dmType);
                    if (rowIndex > -1) {
                        this.domain.dmTypeListGridData.splice(rowIndex, 1);
                    }
                    let index = this.domain.originalGridData.findIndex(x => x.dmTypePk === this.domain.dmType.dmTypePk);
                    if (index > -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    if (this.domain.originalGridData.length) {
                        if (this.domain.currentRecordIndex > 0) {
                            this.domain.currentRecordIndex--;
                        } else {
                            this.domain.currentRecordIndex = 0;
                        }
                        this.domain.setDMType(this.domain.dmTypeListGridData[this.domain.currentRecordIndex]);
                        if (changeSelectedRow) {
                            changeSelectedRow();
                        }
                    } else {
                        this.domain.dmType = null;
                    }
                    this.navigateWithReload('/app/dmtype/dmtypelist', {"reload": '/app/dmtype/dmtypelist'});
                }
            }
        });
    }

    validateNotificationTemplate(field: string): Promise<void> {
        this.domain.validNotificationTemplate = true;
        if (!this.domain.dmType.dmTypeExt[field]) {
            return;
        }
        let params = {
            "moduleType":   'DM',
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.dmTypeService.getNotificationTemplates(params)).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                let templateList = data.notificationTemplateList ? data.notificationTemplateList : [];
                for (let item of templateList) {
                    if (this.domain.dmType.dmTypeExt[field] == item.description) {
                        return;
                    }
                }
                this.domain.validNotificationTemplate = false;
                this.messageDialogBoxService.show(this.getVariMessage('INVALID_NOTIFICATION_TEMPLATE'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    dataModified(): void {
        this.domain.saveDataDisable = false;
    }

    isDMTypeModuleViewOnly(): boolean {
        if (this.domain.dmType.dmTypePk != 0 && this.domain.saveDataDisable == true) {
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = false;
                this.domain.screenIsViewOnly = true;
            }
            if (this.domain.accessType != "E" || this.domain.dmType.businessUnit != this.userData.businessUnit) {
                this.domain.deleteDisable = true;
                this.domain.saveDataDisable = true;
                this.domain.isUIConfigLabelEditable = false;
                return true;
            } else {
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
                this.domain.screenIsViewOnly = false;
                this.domain.isUIConfigLabelEditable = true;
                return false;
            }
        } else {
            this.domain.screenIsViewOnly = false;
            return false;
        }
    }

    showWarningMessage(msg: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    formatDate(): void {
        this.domain.dmType.revisionDate = this.domain.dmType.revisionDate ? frmtDateToDate( this.domain.dmType.revisionDate ) : null;
    }
    
    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        switch (eventType) {
            case "stateChange": {
                super.cleanup();
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo);
                if (shouldPreventStateChange) {
                    this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            }
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    checkShouldPreventStateChange(transitionInfo: StateTransitionInfo): boolean {
        let leavingState = transitionInfo.leavingState;
        let goingToState = transitionInfo.goingToState;
        let allowedState = [ '/app/dmtype/dmtypeactivation', '/app/dmtype/dmtypecodeusage', 
            '/app/dmtype/dmtypecomments', '/app/dmtype/dmtypeescalation', '/app/dmtype/dmtypeintegration', 
            '/app/dmtype/dmtypevalidation', '/app/dmtype/dmtypevoidrevreassign' ];
        return (this.domain.edited || !this.domain.saveDataDisable || this.isLanguageEdited()) 
            && (!allowedState.includes(goingToState) || leavingState.startsWith('/app/dmtype/dmtypeuiconfig'));
    }

    isLanguageEdited(): boolean {
        return this.domain.localizationService?.edited;
    }
}