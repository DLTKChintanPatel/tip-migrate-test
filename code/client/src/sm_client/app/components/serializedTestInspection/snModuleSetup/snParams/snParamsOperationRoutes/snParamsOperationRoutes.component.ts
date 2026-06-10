import { OnInit, OnDestroy, Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnParamsDomain } from '../snParams.domain';
import { SnParamsCommonController } from '../snParamsCommon.controller';
import { SnParamsService } from '../snParams.service';
import { SnParamsOperationRoutesService } from './snParamsOperationRoutes.service';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'sn-params-operation-routes',
    templateUrl: './snParamsOperationRoutes.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        CapitalizeDirective,
        TipTrueFalseValueDirective,
        OperationFindFormComponent
    ]
})
export class SnParamsOperationRoutes extends SnParamsCommonController implements OnInit, OnDestroy  {
    nmpOptions: { id: string; name: string; }[];
    opCodeFfFrom: string;
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(element);
    }

   constructor(domain: SnParamsDomain, public tipSharedService: TipSharedService, 
    private snParamsOperationRoutesService: SnParamsOperationRoutesService, snParamsService: SnParamsService, router: Router) {
        super("snParamsOperationRoutesModule", domain, tipSharedService, snParamsService, router);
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

    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    openOperationFindFormModal(opCodeFfFrom: string): void {
        this.opCodeFfFrom = opCodeFfFrom;
        this.operationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    operationFindFormGridClickOK(selectedRows: OperationFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            switch (this.opCodeFfFrom) {
                case "A":
                    this.domain.selectedListRow.dfltLabelOpCode = selectedRows[0].operationCode;
                    break;
                case "R":
                    this.domain.selectedListRow.dfltReAsgnOpcde = selectedRows[0].operationCode;
                    break;
                case "U":
                    this.domain.selectedListRow.dfltUnAsgnOpcde = selectedRows[0].operationCode;
                    break;
                case "S":
                    this.domain.selectedListRow.dfltScrapOpCode = selectedRows[0].operationCode;
                    break;
                default:
                    break;
            }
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

