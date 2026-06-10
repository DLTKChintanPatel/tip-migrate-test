import { ChangeDetectionStrategy, Component, computed, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BsModalRef, BsModalService } from "ngx-bootstrap/modal";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { Subject } from "rxjs";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";

@Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
    selector: 'message-dialog-box',
    templateUrl: './messageDialogBox.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})

export class MessageDialogBox implements OnInit {
    readonly lang = computed(() => this.angularDataService?.languageObject()?.[0]);
    modalMode: String;
    showOk: boolean;
    showYes: boolean;
    showNo: boolean;
    showCancel: boolean;
    showWipe: boolean;
    showKeep: boolean;
    showOkToContinue: boolean;
    ok: (response: any) => void;
    cancel: (response: any) => void;
    modalHeader: string;
    isHtmlMessage: boolean;
    message: string;
    onClose: Subject<string>;
    angularDataService: AngularDataService;
    preserveSpace: boolean;

    constructor(public bsModalService: BsModalService, public tipSharedService: TipSharedService, public bsModalRef: BsModalRef) {
        this.angularDataService = this.tipSharedService.angularDataService;
    }

    ngOnInit(): void {
        this.onClose = new Subject();
        this.showNo = false;
        this.showYes = false;
        this.showCancel = false;
        this.showOk = false;
        this.showWipe = false;
        this.showKeep = false;
        this.showOkToContinue = false;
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
            case MESSAGE_DIALOG_BOX.OKCONTINUE:
                this.showOk = true;
                this.showOkToContinue = true;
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
}// Missing CommonModule export
