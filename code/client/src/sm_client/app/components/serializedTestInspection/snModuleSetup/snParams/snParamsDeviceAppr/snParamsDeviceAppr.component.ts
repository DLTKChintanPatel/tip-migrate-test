import { SnParamsCommonController } from '../snParamsCommon.controller';
import { Router } from '@angular/router';
import { OnInit, OnDestroy, ViewChild, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnParamsDomain } from '../snParams.domain';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { SnParamsService } from '../snParams.service';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { SnParamsDeviceApprService } from './snParamsDeviceAppr.service';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'sn-params-device-appr',
    templateUrl: './snParamsDeviceAppr.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        CapitalizeDirective,
        TipTrueFalseValueDirective,
        SkillLevelFindFormComponent
    ]
})
export class SnParamsDeviceAppr extends SnParamsCommonController implements OnInit, OnDestroy {
    screenIsViewOnly: boolean;
    isScreenReadOnlyGrid: boolean;
    gridCanEdit: boolean;
    templateFindFormDataField: string;
    alreadySelectedTemplateDescription: string;
    nmpOptions: { id: string; name: string; }[];
    skillLevelFindForm = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormInit(element: SkillLevelFindFormComponent) {
        this.skillLevelFindForm.componentSetter(element);
    }

    constructor(domain: SnParamsDomain, public tipSharedService: TipSharedService, 
        private snParamsDeviceApprService: SnParamsDeviceApprService, snParamsService: SnParamsService, router: Router) {
        super("snParamsDeviceAppr", domain, tipSharedService, snParamsService, router);
        
    }
    ngOnInit(): void {
        super.onInit();
        this.nmpOptions = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    openSkillLevelFindFormModal() {
        this.skillLevelFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    skillLevelFindFormGridClickOK(selectedRows: SkillLevelFindFormEvent) {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0].skillLevel) {
            this.domain.selectedListRow.deviceApprSkillLevel = selectedRows[0].skillLevel;
            this.dataChanged();
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                if(!this.allowStateChange(transitionInfo.goingToState)) {
                    this.showWarningMessage("SAVE_DATA_WARNING");
                    return false;
                }
            }
            break;
        }
        return true;
    }
}
