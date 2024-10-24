import { Component, model, output } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { getVariMessage } from "src/sm_client/app/utils/tipUtils";
import { Enums } from "../../common/enums-angular";

@Component({
    selector: 'tip-task-plan-common',
    templateUrl: './tipTaskPlanCommon.html'
})
export class TipTaskPlanCommonComponent {
    vari?: any;
    reasonDateExtended = model<string>('');
    reasonDateExtendedModalOkClick = output<string>();

    constructor(public tipSharedService: TipSharedService) {
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
	}

    showReasonDateExtendedCommentModal(): void {
        showModal('#reasonDateExtendedModal');
    }

    reasonDateExtendedModalOkClicked() {
        if (this.reasonDateExtended().trim() == '') {
            this.reasonDateExtendedCancel();
        } else {
            hideModal('#reasonDateExtendedModal');
            this.reasonDateExtendedModalOkClick.emit(this.reasonDateExtended());
        }
    }

    reasonDateExtendedCancel() {
        this.reasonDateExtended.set('');

        const warningMessage = this.vari[0].REASON_DATE_EXTENDED_REQUIRED_MESSAGE;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
    }

    getVariMessage(message: string): string {
        return getVariMessage(this.vari, message);
    }
}