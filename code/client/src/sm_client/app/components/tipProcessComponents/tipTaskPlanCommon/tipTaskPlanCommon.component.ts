import { Component, model, output } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { getVariMessage } from "src/sm_client/app/utils/tipUtils";
import { Enums } from "src/sm_client/app/components/common/enums-angular";

@Component({
    selector: 'tip-task-plan-common',
    templateUrl: './tipTaskPlanCommon.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class TipTaskPlanCommonComponent {
    vari?: any;
    reasonDateExtended = model<string>('');
    onReasonDateExtendedModalClosed = output<ReasonDateExtendedModalClosedEvent>();

    constructor (public tipSharedService: TipSharedService) {
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
	}

    showReasonDateExtendedCommentModal (): void {
        showModal('#reasonDateExtendedModal');
    }

    reasonDateExtendedModalOkClicked (): void {        
        hideModal('#reasonDateExtendedModal');
        
        if (this.reasonDateExtended().trim() == '') {
            this.reasonDateExtendedCancel();
        } else {
            this.emitModlaClosedEvent(this.reasonDateExtended(), true);
        }
    }

    reasonDateExtendedCancel (): void {
        this.showPreventWarningMessage('REASON_DATE_EXTENDED_REQUIRED_MESSAGE').then(() => {
            this.emitModlaClosedEvent('', false);
        });        
    }

    emitModlaClosedEvent (reason: string, okClicked: boolean): void {
        this.cleanUp();
        this.onReasonDateExtendedModalClosed.emit({
            reason: reason, 
            okClicked: okClicked,
        });
    }

    cleanUp (): void {
        this.reasonDateExtended.set('');
    }

    getVariMessage (message: string): string {
        return getVariMessage(this.vari, message);
    }

    showPreventWarningMessage (message: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), new Enums().MESSAGE_DIALOG_BOX.OK);
    }
}

export type ReasonDateExtendedModalClosedEvent = {
    reason?: string;
    okClicked?: boolean;
}
