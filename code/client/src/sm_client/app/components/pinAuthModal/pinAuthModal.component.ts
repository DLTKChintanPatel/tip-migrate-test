import { ChangeDetectionStrategy, Component, computed, OnInit, OnDestroy, signal } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BsModalRef } from "ngx-bootstrap/modal";
import { Subject } from "rxjs";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";

@Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
    selector: 'pin-auth-modal',
    templateUrl: './pinAuthModal.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})
export class PinAuthModalComponent implements OnInit, OnDestroy {
    readonly lang = computed(() => this.angularDataService?.languageObject()?.[0]);
    refreshDataSource = signal<number>(0);

    // Set via BsModalService initialState
    loginId: string = '';

    pin: string = '';
    pinError: string = '';
    verified: boolean = false;
    showPin: boolean = false;
    onClose: Subject<string>;

    angularDataService: AngularDataService;
    private successTimer: any;

    constructor(public bsModalRef: BsModalRef, public tipSharedService: TipSharedService) {
        this.angularDataService = this.tipSharedService.angularDataService;
    }

    ngOnInit(): void {
        this.onClose = new Subject();
        this.pin = '';
        this.pinError = '';
        this.verified = false;
        this.showPin = false;
        setTimeout(() => {
            const el = document.getElementById('pinAuthPin');
            if (el) el.focus();
        }, 300);
    }

    ngOnDestroy(): void {
        if (this.successTimer) clearTimeout(this.successTimer);
    }

    verify(): void {
        if (!this.pin) return;
        this.angularDataService.verifyPin({ pin: this.pin }).subscribe(result => {
            if (result && result.message === 'SUCCESS') {
                this.verified = true;
                this.pinError = '';
                this.refreshDataSource.update(v => v + 1);
                // WR-0006.07: show green success for 2 seconds then close
                this.successTimer = setTimeout(() => {
                    this.onClose.next('VERIFIED');
                    this.bsModalRef.hide();
                }, 2000);
            } else {
                // WR-0006.05/06: red hint, clear pin, return focus
                this.pinError = this.lang()?.PIN_INCORRECT_HINT || 'Your PIN is incorrect. Please Try again';
                this.pin = '';
                this.refreshDataSource.update(v => v + 1);
                setTimeout(() => {
                    const el = document.getElementById('pinAuthPin');
                    if (el) el.focus();
                }, 100);
            }
        });
    }

    cancel(): void {
        // WR-0006.04: cancel closes modal and cancels the invoking function
        this.onClose.next('CANCELLED');
        this.bsModalRef.hide();
    }
}
