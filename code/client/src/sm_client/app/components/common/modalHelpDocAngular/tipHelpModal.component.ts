import { OnInit, OnDestroy, ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { environment } from 'src/environments/environment';
import { TipHelpModalService } from './tipHelpModal.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'tip-help-modal',
  templateUrl: './tipHelpModal.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})
export class TipHelpModalComponent implements OnInit, OnDestroy {
    readonly lang = computed(() => this.angularDataService?.languageObject()?.[0]);
    userData: any;
    angularDataService: AngularDataService;
    tipHelpModalService: TipHelpModalService;
    fileHelpPage: any; 
    fileData: any; // used in the modal template and service
    modalName: string; // used in the modal template and service
    
	constructor(angularDataService: AngularDataService, tipHelpModalService: TipHelpModalService) {
		this.angularDataService = angularDataService;
        this.tipHelpModalService = tipHelpModalService;
	}

    ngOnInit(): void {
        // TODO: Fix hlog usage - $log.info('TipHelpModal On Init');
        if (!this.userData) {
            this.userData = this.angularDataService.getUser().getUserData();
        }
    }

    ngOnDestroy(): void {
        // TODO: Fix hlog usage - $log.info('TipHelpModal On Destroy');
        this.modalName = "";
        this.fileData = "";
        this.fileHelpPage="";
    }

    //Open the Madcap web help page in a new tab. This method is called from a button press in the html.
    openHelp() {
        let helpDocRoot = this.tipHelpModalService.getHelpDocRoot();
        let helpDocAppExt = environment.helpDocAppPathExt;
        window.open(helpDocRoot + helpDocAppExt+ this.fileHelpPage, '_blank');
        this.closeModal();
    }

    closeModal() {
        this.tipHelpModalService.resetFocus();
    }

}
