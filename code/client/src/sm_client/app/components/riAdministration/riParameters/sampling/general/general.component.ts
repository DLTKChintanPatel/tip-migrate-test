// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import { GeneralService } from './general.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { RiParametersDomain } from '../../riParameters.domain';
import { RiParametersCommonController } from '../../riParametersCommon.controller';


@Component({
    selector: 'ri-parameters-form-view',
    templateUrl: './general.html'
})
export class General extends RiParametersCommonController implements OnInit, OnDestroy {
    generalService: GeneralService;
    dataService: DataService;
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    checkBoxes: string[];
    ncStatusRateOptions: string[];


    constructor(generalService: GeneralService,
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService) {
        super("general", generalService, riParametersDomain, tipSharedService);

        this.generalService = generalService;
        this.domain = riParametersDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.checkBoxes = [
            'insertAutoSamp',
            'allowAllNcSamp',
            'activateSamplingOverride',
        ];
        this.ncStatusRateOptions = ['WA','WCL','CLS'];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
