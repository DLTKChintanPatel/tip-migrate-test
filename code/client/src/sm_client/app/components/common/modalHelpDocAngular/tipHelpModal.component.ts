// LINT_TAG 24EC2296AA17B358074A282758938609DDBF8A2C3E660B06384F5BBEA6E9E0BF

import $log from 'hlog';
import { OnInit, OnDestroy, Component } from '@angular/core';
import DataService from '../../../common/dataservice/dataService';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { environment } from 'src/environments/environment';
import { TipHelpModalService } from './tipHelpModal.service';

@Component({
  selector: 'tip-help-modal',
  templateUrl: './tipHelpModal.html'
})
export class TipHelpModalComponent implements OnInit, OnDestroy {
    vari: any;
    userData: any;
    dataService: DataService;
    angularDataService: AngularDataService;
    tipHelpModalService: TipHelpModalService;
    fileHelpPage: any; 
    fileData: any; // used in the modal template and service
    modalName: string; // used in the modal template and service
    disableMoreInfoButton: boolean; // used in the modal template and service

	constructor(dataService: DataService, angularDataService: AngularDataService, tipHelpModalService: TipHelpModalService) {
		this.dataService = dataService;
        this.angularDataService = angularDataService;
        this.tipHelpModalService = tipHelpModalService;
	}

    ngOnInit(): void {
        $log.info('TipHelpModal On Init');
        if (!this.userData) {
            this.userData = this.dataService.getUser().getUserData();
        }
        if (!this.vari) {
            this.vari = this.dataService.returnLanguage();
        }
    }

    ngOnDestroy(): void {
        $log.info('TipHelpModal On Destroy');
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
