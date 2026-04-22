import { Injectable } from '@angular/core';
import { first } from 'rxjs/operators';
import { BsModalService } from 'ngx-bootstrap/modal';
import { PinAuthModalComponent } from './pinAuthModal.component';

@Injectable({
    providedIn: 'root',
})
export class PinAuthModalService {

    constructor(public modalService: BsModalService) {}

    /**
     * WR-2201424-JMW-0006: Show "Help Us Verify Your Identity" modal.
     * Resolves true when PIN is verified (WR-0006.07), false when cancelled (WR-0006.04).
     */
    authenticate(loginId: string): Promise<boolean> {
        return new Promise<boolean>((resolve) => {
            const bsModalRef = this.modalService.show(PinAuthModalComponent, {
                keyboard: false,
                ignoreBackdropClick: true,
                animated: false,
                initialState: { loginId }
            });

            // Match z-index stacking from messageDialogBoxService
            setTimeout(() => {
                const modals = document.querySelectorAll('.modal');
                if (modals.length > 0) {
                    const topModal = modals[modals.length - 1] as HTMLElement;
                    if (topModal) {
                        topModal.style.zIndex = `${1050 + modals.length * 10}`;
                        topModal.focus();
                        // Constrain dialog width to match modal-content (removes gray gap)
                        const dialog = topModal.querySelector('.modal-dialog') as HTMLElement;
                        if (dialog) {
                            dialog.style.width = '400px';
                            dialog.style.borderRadius = '12px';
                        }
                    }
                }
            }, 0);

            // Fallback: if modal is hidden without onClose firing, resolve false
            bsModalRef.onHidden
                .pipe(first())
                .subscribe(() => resolve(false));

            bsModalRef.content.onClose.subscribe(result => {
                resolve(result === 'VERIFIED');
            });
        });
    }
}
