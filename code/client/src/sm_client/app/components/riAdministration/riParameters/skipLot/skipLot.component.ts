import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SkipLotService } from './skipLot.service';
import { RiParametersDomain } from '../riParameters.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { RiParametersCommonController } from '../riParametersCommon.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { RiParametersService } from '../riParameters.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
import { TipTrimSpaceDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.directive';
@Component({
    selector: 'ri-parameters-skip-lot',
    templateUrl: './skipLot.html',
    standalone: true,
    imports: [
        FormsModule,
        CommonModule,
        TipTrueFalseValueDirective,
        TipTrimSpaceDirective,
        TipDateFieldComponent,
        LoginIdFindFormComponent
    ]
})
export class SkipLot extends RiParametersCommonController implements OnInit, OnDestroy {
    skipLotService: SkipLotService;
    angularDataService: AngularDataService;
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    checkBoxes: string[];

    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }

    constructor(skipLotService: SkipLotService,
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService,
            riParametersService: RiParametersService, router: Router) {
        super("skipLot", riParametersService, riParametersDomain, tipSharedService, router);

        this.skipLotService = skipLotService;
        this.domain = riParametersDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.checkBoxes = [
            'skipactive',
            'skipLotReject',
            'skipLotScrap',
            'skipLotMrb'
    ];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openLoginIdForm() {
        this.loginIdFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRowsData: LoginIdFindFormEvent) {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.domain.currentSelectedRevision.skipLotEmailTo = selectedRowsData[0].loginId;
            this.valueChanged();
        }
    }

    dateValueChanged() {
        this.domain.currentSelectedRevision.skipLotRunDate = dateToFrmtDate(this.domain.currentSelectedRevision.skipLotRunDate);
        this.valueChanged();
    }
}
