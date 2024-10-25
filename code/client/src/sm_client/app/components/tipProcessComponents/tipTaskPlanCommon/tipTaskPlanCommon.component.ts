import { Component, model, output } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { getVariMessage } from "src/sm_client/app/utils/tipUtils";
import { Enums } from "../../common/enums-angular";

export interface reasonDateExtendedModalClosedEvent {
    reason: string;
    okClicked: boolean;
}

@Component({
    selector: 'tip-task-plan-common',
    templateUrl: './tipTaskPlanCommon.html'
})
export class TipTaskPlanCommonComponent {
    vari?: any;
    reasonDateExtended = model<string>('');
    onReasonDateExtendedModalClosed = output<reasonDateExtendedModalClosedEvent>();

    constructor(public tipSharedService: TipSharedService) {
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
	}

    showReasonDateExtendedCommentModal(): void {
        showModal('#reasonDateExtendedModal');
    }

    reasonDateExtendedModalOkClicked(): void {
        if (this.reasonDateExtended().trim() == '') {
            this.reasonDateExtendedCancel();
        } else {
            hideModal('#reasonDateExtendedModal');
            this.emitModlaClosedEvent(this.reasonDateExtended(), true);
        }
    }

    reasonDateExtendedCancel(): void {
        const warningMessage = this.getVariMessage('REASON_DATE_EXTENDED_REQUIRED_MESSAGE');
        this.tipSharedService.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK).then(() => {
            this.emitModlaClosedEvent('', false);
        });        
    }

    emitModlaClosedEvent(reason: string, okClicked: boolean): void {
        this.cleanUp();
        this.onReasonDateExtendedModalClosed.emit({
            reason: reason, 
            okClicked: okClicked,
        });
    }

    cleanUp(): void {
        this.reasonDateExtended.set('');
    }

    getVariMessage(message: string): string {
        return getVariMessage(this.vari, message);
    }
}