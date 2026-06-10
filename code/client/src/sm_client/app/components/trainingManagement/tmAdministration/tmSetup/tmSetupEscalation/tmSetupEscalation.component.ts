import { OnInit, OnDestroy, Component, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TmSetupDomain } from "../tmSetup.domain";
import { TmSetupCommonController } from "../tmSetupCommon.controller";
import { TmSetupEscalationService } from "./tmSetupEscalation.service";
import { PersonnelIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PersonnelIdResponseDTO } from 'src/sm_client/app/common/dataservice/dto/personnelIdResponseDTO.model';

@Component({
    selector: 'tm-setup-escalation',
    templateUrl: './tmSetupEscalation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        PersonnelIdFindFormComponent
    ],    
})
export class TmSetupEscalation extends TmSetupCommonController implements OnInit, OnDestroy {
    tmSetupEscalationService: TmSetupEscalationService;
    domain: TmSetupDomain
    findFormLoaded: any;
    personnelIdFindFormComponent = new LazyLoadedChildHelper<PersonnelIdFindFormComponent>();

    @ViewChild(PersonnelIdFindFormComponent) set personnelIdFindFormInit(e: PersonnelIdFindFormComponent) {
        this.personnelIdFindFormComponent.componentSetter(e);
    }

    constructor(tmSetupEscalationService: TmSetupEscalationService, tmSetupDomain: TmSetupDomain, tipSharedService: TipSharedService, router: Router) {
        super('tmSetupEscalation', tmSetupDomain, tipSharedService, router);
        this.tmSetupEscalationService = tmSetupEscalationService;
        this.domain = tmSetupDomain;
        this.angularDataService = tipSharedService.angularDataService;
    }
    ngOnInit(): void {
        super.onInit();
        this.findFormLoaded = {};

        if ( !this.vari ) {
            this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", (event) => {
                this.vari = this.angularDataService.returnLanguage();
            });
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    openPersonnelIdFindFormModal() {
        this.personnelIdFindFormComponent
            .loadComponent()
            .then(element => {
                element.showFindForm();
            });
    }

    personnelIdFindFormGridClickOK(rows: PersonnelIdResponseDTO[]) {
        if (rows && rows[0] && rows[0].personnelId) {
            this.domain.currentSelectedRecord.trainingCoordinatorId = rows[0].personnelId;
            this.dataChanged();
        }
    }

    cleanup(eventType, transitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                //, TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.dataChanged && this.domain.currentSelectedRecord && (!transitionInfo.goingToState.includes("tmsetup") || transitionInfo.goingToState.includes("tmsetuplist"))) {
                    this.warningMessage = this.getVariMessage("SAVE_DATA_WARNING");
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "tip:download":
                return false;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
