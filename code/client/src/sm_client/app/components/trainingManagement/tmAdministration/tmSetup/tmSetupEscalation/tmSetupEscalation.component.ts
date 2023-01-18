import $log from 'hlog';
import { OnInit, OnDestroy, Component, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TmSetupDomain } from "../tmSetup.domain";
import { TmSetupCommonController } from "../tmSetupCommon.controller";
import { TmSetupEscalationService } from "./tmSetupEscalation.service";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { PersonnelIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PersonnelIdResponseDTO } from 'src/sm_client/app/common/dataservice/dto/personnelIdResponseDTO.model';

@Component({
    selector: 'tm-setup-escalation',
    templateUrl: './tmSetupEscalation.html',
})
export class TmSetupEscalation extends TmSetupCommonController implements OnInit, OnDestroy {
    tmSetupEscalationService: TmSetupEscalationService;
    domain: TmSetupDomain
    findFormLoaded: any;
    personnelIdFindFormComponent = new LazyLoadedChildHelper<PersonnelIdFindFormComponent>();

    @ViewChild(PersonnelIdFindFormComponent) set personnelIdFindFormInit(e: PersonnelIdFindFormComponent) {
        this.personnelIdFindFormComponent.componentSetter(e);
    }

    constructor(tmSetupEscalationService: TmSetupEscalationService, dataService: DataService, tmSetupDomain: TmSetupDomain,
            messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('tmSetupEscalation', dataService, uiRouter, tmSetupDomain, tipSharedService);
        this.tmSetupEscalationService = tmSetupEscalationService;
        this.domain = tmSetupDomain;
    }
    ngOnInit(): void {
        super.onInit();
        this.findFormLoaded = {};

        let self = this;

        if ( !this.vari ) {
            this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", (event) => {
                this.vari = this.dataService.returnLanguage();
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
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.dataChanged && this.domain.currentSelectedRecord && (!transitionInfo.goingToState.includes("tmsetup") || transitionInfo.goingToState.includes("tmsetuplist"))) {
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    showModal("#tmParamsListWarningModal");
                    return false;
                }
                break;
            case "tip:download":
                return false;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup(eventType); // return false?
                break;
        }
        return true;
    }
}
