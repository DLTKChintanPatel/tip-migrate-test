import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CriteriaService } from './criteria.service';
import { RiParametersDomain } from '../riParameters.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { RiParametersCommonController } from '../riParametersCommon.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ReassigneeFindFormComponent} from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { RiParametersService } from '../riParameters.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipTrimSpaceDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.directive';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'ri-parameters-criteria',
    templateUrl: './criteria.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceDirective,
        TipTrueFalseValueDirective,
        ReassigneeFindFormComponent
    ]
})
export class Criteria extends RiParametersCommonController implements OnInit, OnDestroy {
    criteriaService: CriteriaService;
    angularDataService: AngularDataService;
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    thisContext: Criteria;
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    checkBoxes: string[];
    autofillRcvrCritOptions: { option: string; label: string; }[];
    reqResultTextOptions: { option: string; label: string; }[];
    reqPassFailOptions: { option: string; label: string; }[];
    alwPfEdAftMeasOptions: { option: string; label: string; }[];
    useSupOrPnCertOptions: { option: string; label: string; }[];
    specGrpOrdOptions: number[];
    commGrpOrdOptions: number[];
    pgrpGrpOrdOptions: number[];
    clauseGrpOrdOptions: number[];
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    constructor(criteriaService: CriteriaService,
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService,
            riParametersService: RiParametersService, router: Router) {
        super("criteria", riParametersService, riParametersDomain, tipSharedService, router);

        this.criteriaService = criteriaService;
        this.domain = riParametersDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.thisContext = this;
        
    }

    ngOnInit(): void {
        super.onInit();
        this.checkBoxes = [
            'useDefIfnoCrit',
            'statusRequired',
            'requireSerialMeasurements',
            'ignoreCritCert',
            'activatePlanningCheck',
            'reqCritApproval',
            'reqApprovalDiff'
    ];
        this.autofillRcvrCritOptions = [
            { "option": 'A', "label": this.vari[0].AMN_ALWAYS },
            { "option": 'M', "label": this.vari[0].AMN_MESSAGE },
            { "option": 'N', "label": this.vari[0].AMN_NO }
        ];
        this.reqResultTextOptions = [
            { "option": 'N', "label": this.vari[0].NMP_NO_VALIDATION },
            { "option": 'M', "label": this.vari[0].NMP_MESSAGE },
            { "option": 'P', "label": this.vari[0].NMP_PREVENT }
        ];
        this.reqPassFailOptions = [
            { "option": 'N', "label": this.vari[0].NMP_NO_VALIDATION },
            { "option": 'M', "label": this.vari[0].NMP_MESSAGE },
            { "option": 'P', "label": this.vari[0].NMP_PREVENT }
        ];
        this.alwPfEdAftMeasOptions = [
            { "option": 'N', "label": this.vari[0].NMP_NO_VALIDATION },
            { "option": 'M', "label": this.vari[0].NMP_MESSAGE },
            { "option": 'P', "label": this.vari[0].NMP_PREVENT }
        ];
        this.useSupOrPnCertOptions = [
            { "option": 'S', "label": this.vari[0].SPB_SUPPLIER },
            { "option": 'P', "label": this.vari[0].SPB_PART_NUMBER },
            { "option": 'B', "label": this.vari[0].SPB_BOTH }
        ];
        if (!this.objectIsEmpty(this.domain.operationStati)) {
            this.dfltCritStatusOptions = this.domain.operationStati.map(status => {
                return {
                    "label":  status.statusCode + ' - ' + status.statusCodeDesc,
                    "status": status.statusCode
                };
            });
            this.dfltCritStatusOptions.sort((a, b) => (a.label > b.label) ? 1 : -1);
        }
        this.specGrpOrdOptions = [ 1, 2, 3, 4 ];
        this.commGrpOrdOptions = [ 1, 2, 3, 4 ];
        this.pgrpGrpOrdOptions = [ 1, 2, 3, 4 ];
        this.clauseGrpOrdOptions = [ 1, 2, 3, 4 ];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openPersonApprovalGroupModal () {
        this.reassignFindForm.loadComponent()
        .then(element => {
            element.showPersonApprovalFindForm(false);
        })
    }

    approvalGroupFindFormGridClickOK(data: AssigneeRecordDataDTO) {
        if (data) {
            this.domain.currentSelectedRevision.approvalGroup = data.apprGrp;
            this.valueChanged();
        }
    }
}
