import { Component, OnInit} from "@angular/core";

import DataService from "src/sm_client/app/common/dataservice/dataService";
import { BsModalRef, BsModalService } from "ngx-bootstrap/modal";
import { MESSAGE_DIALOG_BOX } from "../common/enums-angular";
import { Subject } from "rxjs";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";

@Component({
    selector: 'message-dialog-box-angular',
    templateUrl: './messageDialogBoxAngular.html',
})

export class MessageDialogBoxAngular implements OnInit {
    vari: any[];
    modalMode: String;
    showOk: boolean;
    showYes: boolean;
    showNo: boolean;
    showCancel: boolean;
    showWipe: boolean;
    showKeep: boolean;
    ok: (response: any) => void;
    cancel: (response: any) => void;
    modalHeader: string;
    isHtmlMessage: boolean;
    message: string;
    onClose: Subject<string>;
    dataService: DataService;

    constructor(public bsModalService: BsModalService, public tipSharedService: TipSharedService, public bsModalRef: BsModalRef) {
        this.dataService = this.tipSharedService.dataService;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        this.onClose = new Subject();
        this.showNo = false;
        this.showYes = false;
        this.showCancel = false;
        this.showOk = false;
        this.showWipe = false;
        this.showKeep = false;
        switch (this.modalMode) {
            case MESSAGE_DIALOG_BOX.OK:
                this.showOk = true;
                break;
            case MESSAGE_DIALOG_BOX.YESNO:
                this.showYes = true;
                this.showNo = true;
                break;
            case MESSAGE_DIALOG_BOX.YESNOCANCEL:
                this.showYes = true;
                this.showNo = true;
                this.showCancel = true;
                break;
            case MESSAGE_DIALOG_BOX.OKCANCEL:
                this.showOk = true;
                this.showCancel = true;
                break;
            case MESSAGE_DIALOG_BOX.WIPEKEEPCANCEL:
                this.showWipe = true;
                this.showKeep = true;
                this.showCancel = true;
                break;
        }

        this.ok = function(response) {
            this.onClose.next(MESSAGE_DIALOG_BOX[response]);
            this.bsModalRef.hide();
        };

        this.cancel = function(response) {
            this.onClose.next(MESSAGE_DIALOG_BOX[response]);
            this.bsModalRef.hide();
        };
    }
}