import { first } from 'rxjs/operators';
import { computed, Injectable } from "@angular/core";
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MessageDialogBox } from './messageDialogBox.component';

@Injectable({
    providedIn: 'root',
})
export class MessageDialogBoxService {
    readonly lang = computed(() => this.angularDataService?.languageObject()?.[0]);
    bsModalRef?: BsModalRef;
    
    constructor(public modalService: BsModalService, public angularDataService: AngularDataService) {
    }

    show(key, modalMode, modalHeader?, { isHtmlMessage, onModalReady } = { "isHtmlMessage": false,"onModalReady": null }, preserveSpace?: boolean) : Promise<string> {
        return new Promise<string>((resolve) => {
            let modalMessage: string = key?.trim();
            if (modalMessage && this.lang()[modalMessage]) {
                modalMessage = this.lang()[modalMessage];
            }
            const currentInitialState = {
                message: modalMessage,
                modalMode: modalMode,
                modalHeader: modalHeader,
                isHtmlMessage: isHtmlMessage,
                preserveSpace: preserveSpace,
            };

            this.bsModalRef = this.modalService.show(MessageDialogBox, {
                keyboard: true,
                ignoreBackdropClick: false,
                animated: false,
                initialState: currentInitialState
            });

            setTimeout(() => {
                const modals = document.querySelectorAll('.modal');
                if (modals.length > 0) {
                    const topModal = modals[modals.length - 1] as HTMLElement; // Get the latest modal
                    if (topModal) {
                        topModal.style.zIndex = `${1050 + modals.length * 10}`; // Increment z-index dynamically
                        topModal.focus(); // Bring to focus
                    }
                }
            }, 0);

            if (onModalReady) {
                onModalReady(this.bsModalRef);
            }
            this.bsModalRef.onHidden
            .pipe(first())
            .subscribe(() => {
                resolve("");
                setTimeout(() => {
                    if ($('.modal').hasClass('in')) {
                        $('body').addClass('modal-open');
                    }
                }, 100);
            });
            this.bsModalRef.content.onClose.subscribe(result => {
                resolve(result);
            })
        });
    }
}

export default MessageDialogBoxService;
