import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AutomaticSamplingService } from './automaticSampling.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { RiParametersDomain } from '../../riParameters.domain';
import { RiParametersCommonController } from '../../riParametersCommon.controller';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { RiParametersService } from '../../riParameters.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'ri-parameters-automatic-sampling',
    templateUrl: './automaticSampling.html',
    standalone: true,
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule
    ]
})
export class AutomaticSampling extends RiParametersCommonController implements OnInit, OnDestroy {
    automaticSamplingService: AutomaticSamplingService;
    angularDataService: AngularDataService;
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    readOnly: boolean;
    checkBoxes: string[];
    dispRiNcBthHstOptions: { option: string; label: string; }[];
    srStatusNotifyOptions: { option: string; label: string; }[];
    riInitAutoLevelOptions: { label: string; level: string; }[];
    z14InitSampLvlOptions: { label: string; level: string; }[];
    initMinorSampLvl1916Options: { label: string; level: string; }[];
    initMajorSampLvl1916Options: { label: string; level: string; }[];

    constructor(automaticSamplingService: AutomaticSamplingService,
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService,
            riParametersService: RiParametersService, router: Router) {
        super("automaticSampling", riParametersService, riParametersDomain, tipSharedService, router);

        this.automaticSamplingService = automaticSamplingService;
        this.domain = riParametersDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        let self = this;
        this.subscribeToEventQueueService(this.domain as any, 'RI_SETUP_LOADED', () => {
            this.loadOptions();
        });
        this.loadOptions();

        this.checkBoxes = [
            'activateSrcInsp',
            'prntNonReqInsp',
            'enableRiCriteriaImport',
            'activateTimeTrac',
            'firstReceipt',
            'forceFiIfFirst',
            'activateFirstArticle',
            'forceFiIfFirstArticle',
            'activateFaiRslt',
            'notifyFai',
            'deactivateFaiForCots',
            'labelPrompt',
            'allowLblPrintingStarted'
    ];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadOptions() {
        this.riInitAutoLevelOptions = [];
        if (this.domain && this.domain.autoInspectionList) {
            this.riInitAutoLevelOptions = lodash.cloneDeep(this.domain.autoInspectionList
                .filter(level => level.sampleType == 'AUTO')
                .map(level => {
                    return {
                        "label": level.autoLevel + (isNullOrEmpty(level.autoLevelDesc) ? "" : ' - ' + level.autoLevelDesc),
                        "level": level.autoLevel
                    };
                }));
            this.riInitAutoLevelOptions.sort((a, b) => (a.label > b.label) ? 1 : -1);
        }
        this.z14InitSampLvlOptions = [
            { "label": `Z14R - ${this.vari[0].Z14_REDUCED}`, "level": 'Z14R' },
            { "label": `Z14N - ${this.vari[0].Z14_NORMAL}`, "level": 'Z14N' },
            { "label": `Z14T - ${this.vari[0].Z14_TIGHTEN}`, "level": 'Z14T' }
        ];
        // this.z14InitSampLvlOptions = lodash.cloneDeep(this.domain.inspectionLevelList
        //     .filter(level => level.planCode == 'Z14')
        //     .map(level => {
        //         return {
        //             "label": level.inspectionLevel + ' - ' + level.inspLevelName,
        //             "level": level.inspectionLevel
        //         };
        //     });
        // Filter inspection level with '1916...' #WR-VI-35484-0073.03
        this.initMinorSampLvl1916Options = lodash.cloneDeep(this.domain.inspectionLevelList
            .filter(level => level.planCode == '1916')
            .map(level => {
                return {
                    "label": level.inspectionLevel + ' - ' + level.inspLevelName,
                    "level": level.inspectionLevel
                };
            }));
        this.initMinorSampLvl1916Options.sort((a, b) => (a.label > b.label) ? 1 : -1);
        this.initMajorSampLvl1916Options = lodash.cloneDeep(this.domain.inspectionLevelList
            .filter(level => level.planCode == '1916')
            .map(level => {
                return {
                    "label": level.inspectionLevel + ' - ' + level.inspLevelName,
                    "level": level.inspectionLevel
                };
            }));
        this.initMajorSampLvl1916Options.sort((a, b) => (a.label > b.label) ? 1 : -1);
    }
}
