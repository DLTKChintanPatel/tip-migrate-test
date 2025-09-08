import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController, { StateTransitionInfo } from "../../baseComponent.controller";
import { GtTypeService } from "./gtType.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { GtTypeDomain } from "./gtType.domain";
import { frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { GtTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtTypeRequestDTO.model";

export class GtTypeCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    domain: GtTypeDomain;
    gtTypeService: GtTypeService;

    constructor(public name: string, domain: GtTypeDomain, public tipSharedService: TipSharedService, gtTypeService: GtTypeService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.domain = domain;
        this.gtTypeService = gtTypeService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    manageScreenAccess(): boolean {
        return this.isGTTypeModuleViewOnly();
    }
    
    deleteGTType(changeSelectedRow?: Function): void {
        let params: GtTypeRequestDTO = {
            businessUnit:   this.domain.gtType.businessUnit,
            gtype:          this.domain.gtType.gtype,
        };
        this.gtTypeService.deleteGtType(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                if (this.domain.gtTypeListGridData && this.domain.gtTypeListGridData.length > 0) {
                    let rowIndex = this.domain.gtTypeListGridData.indexOf(this.domain.gtType);
                    if (rowIndex > -1) {
                        this.domain.gtTypeListGridData.splice(rowIndex, 1);
                    }
                    let index = this.domain.originalGridData.findIndex(x => x.gtTypePk === this.domain.gtType.gtTypePk);
                    if (index > -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    if (this.domain.originalGridData.length) {
                        if (this.domain.currentRecordIndex > 0) {
                            this.domain.currentRecordIndex--;
                        } else {
                            this.domain.currentRecordIndex = 0;
                        }
                        this.domain.setGTType(this.domain.gtTypeListGridData[this.domain.currentRecordIndex]);
                        if (changeSelectedRow) {
                            changeSelectedRow();
                        }
                    } else {
                        this.domain.gtType = null;
                    }
                    this.router.navigate(['/app/gttype/gttypelist'], { queryParams: {"reload": 'app.gttype.gttypelist'} });
                }
            }
        });
    }

    checkGoingIsTotallyNewState(transitionInfo: StateTransitionInfo): boolean {
        let goingToState = transitionInfo.goingToState;
        if (!goingToState.includes("app.gttype")) {
            return true;
        }
        return false;
    }

    validateDispositionForce(): boolean {
        if (this.domain.gtType.fillDisNew == "T" || this.domain.gtType.fillDisWpd == "T" ||
            this.domain.gtType.fillDisSpr == "T" || this.domain.gtType.fillDisWd == "T") {
            return true;
        }
        let warningMessage = this.vari[0].DISPOSITION_CODE_REQUIRED;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            this.router.navigate(['/app/gttype/gttypecodeusage/force']);
        });
        return false;
    }

    dataModified(): void {
        this.domain.saveDataDisable = false;
    }

    isGTTypeModuleViewOnly(): boolean {
        if (this.domain.gtType.gtTypePk != 0 && this.domain.saveDataDisable == true) {
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = false;
            }
            if (this.domain.accessType != "E" || this.domain.gtType.businessUnit != this.userData.businessUnit) {
                this.domain.screenIsViewOnly = true;
                this.domain.deleteDisable = true;
                this.domain.saveDataDisable = true;
                return true;
            } else {
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
                this.domain.screenIsViewOnly = false;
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

    showYesNoWarningMessage(msg: string, callback: (response: string) => void): void {
        this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(callback);
    }

    formatDate(): void {
        this.domain.gtType.revisionDate = this.domain.gtType.revisionDate ? frmtDateToDate( this.domain.gtType.revisionDate ) : null;
    }

    isLanguageEdited(): boolean {
        return this.domain.localizationService && this.domain.localizationService.edited;
    }
}