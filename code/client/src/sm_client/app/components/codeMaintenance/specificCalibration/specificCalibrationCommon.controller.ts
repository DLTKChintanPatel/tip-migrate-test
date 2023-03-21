import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { MessageDialogBoxAngular } from "../../messageDialogBoxAngular/messageDialogBoxAngular.component";
import { MessageDialogBoxAngularService } from "../../messageDialogBoxAngular/messageDialogBoxAngular.service";
import { GridDataType, SpecificCalibrationDomain } from "./specificCalibration.domain";
import { SpecificCalibrationService } from "./specificCalibration.service";

export class SpecificCalibrationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxAngularService;
    constructor(name: string, public specificCalibrationService: SpecificCalibrationService, public domain: SpecificCalibrationDomain, public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxAngularService;
    }

    onInit(): void {
        super.onInit();
    }

    updateButtons (): void {
        $( '#createNewCritButton' ).prop( 'disabled', this.domain.createNewDisable );
        $( '#deleteRecordButton' ).prop( 'disabled', this.domain.deleteDisable );
        $( '#saveRecordButton' ).prop( 'disabled', this.domain.saveDataDisable );
        $( '#cancelRecordChangesButton' ).prop( 'disabled', this.domain.saveDataDisable );
    }

    updateHeaderInfo ( critRecord?: GridDataType ): void {
        this.domain.headerData.critCode = critRecord ? critRecord.critCode : "";
        this.domain.headerData.critStatus = critRecord ? critRecord.critStatus : "";
        this.domain.headerData.businessUnit = critRecord ? critRecord.businessUnit : "";
    }

    showWarningMessage(msg: string, decision: any): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }
}