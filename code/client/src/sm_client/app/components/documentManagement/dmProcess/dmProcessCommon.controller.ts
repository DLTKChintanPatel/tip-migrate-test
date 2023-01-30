import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DmProcessDomain } from "./dmProcess.domain";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { DmProcessService } from "./dmProcess.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { MESSAGE_DIALOG_BOX } from "../../common/enums-angular";
import { DmRecordGetResponseDTO } from "src/sm_client/app/common/dataservice/dto/dmRecordGetResponseDTO.model";

export type AttachmentUploadDTO = {
    "file"?: File,
    "filename"?: string,
    "documentStoredAs"?: DocumentStoredAsType,
    "businessUnit"?: string,
    "document"?: string,
    "docAuthor"?: string, 
    "owner"?: string,
    "autoFillTitle"?: boolean,
    "autoSaveDoc"?: boolean,
    "autoProcessFromWe"?: boolean,
    "autoReleaseDoc"?: boolean,
    "dmrsn"?: number
}

export interface ExtendedDmData extends DmRecordGetResponseDTO {
    attachedDocuments: AttachmentUploadDTO[];
}

export type DocumentStoredAsType = "P" | "S";

export class DmProcessCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;

    constructor(public name: string, public domain: DmProcessDomain, public tipSharedService: TipSharedService, 
            public dmProcessService: DmProcessService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;

    }

    showWarningMessage(msg: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), MESSAGE_DIALOG_BOX.OK);
    }
}