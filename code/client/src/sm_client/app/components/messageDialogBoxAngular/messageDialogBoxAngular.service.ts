import { first, map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { MessageDialogBoxAngular } from './messageDialogBoxAngular.component';
import DataService from '../../common/dataservice/dataService';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';

@Injectable({
    providedIn: 'root',
})

export class MessageDialogBoxAngularService {
    
    bsModalRef?: BsModalRef;
    vari: any[];
    dataService: DataService;
    constructor(public modalService: BsModalService,public tipSharedService: TipSharedService) {
        this.dataService = this.tipSharedService.dataService;
    }

    show(key, modalMode, modalHeader?, { isHtmlMessage, onModalReady } = { "isHtmlMessage": false,"onModalReady": null }) : Promise<string> {
        return new Promise<string>((resolve) => {
            let modalMessage: string = key.trim();
            if (!this.vari || this.vari.length <= 0) {
                this.vari = this.dataService.returnLanguage();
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

            this.bsModalRef = this.modalService.show(MessageDialogBoxAngular, {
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