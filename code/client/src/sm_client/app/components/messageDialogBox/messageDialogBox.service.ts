import { first, map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';

import { AngularDataService } from '../../common/dataservice/angularDataService.service';
import { MessageDialogBox } from './messageDialogBox.component';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})

export default class MessageDialogBoxService {
    
    bsModalRef?: BsModalRef;
    vari: any[];
    constructor(public modalService: BsModalService, public angularDataService: AngularDataService, public angularDataService: AngularDataService) {
    }

    show(key, modalMode, modalHeader?, { isHtmlMessage, onModalReady } = { "isHtmlMessage": false,"onModalReady": null }) : Promise<string> {
        return new Promise<string>((resolve) => {
            let modalMessage: string = key.trim();
            if (!this.vari || this.vari.length <= 0) {
                this.vari = this.angularDataService.returnLanguage();
            }
            if (this.vari[0][modalMessage]) {
                modalMessage = this.vari[0][modalMessage];
            }
            const currentInitialState = {
                message: modalMessage,
                modalMode: modalMode,
                modalHeader: modalHeader,
                isHtmlMessage: isHtmlMessage,
                vari: this.vari,
            };

            this.bsModalRef = this.modalService.show(MessageDialogBox, {
                keyboard: true,
                ignoreBackdropClick: false,
                animated: false,
                initialState: currentInitialState
            });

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
