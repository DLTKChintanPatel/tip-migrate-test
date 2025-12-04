import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DefaultService } from './default.service';
import { RiParametersDomain } from '../riParameters.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';

import { RiParametersCommonController } from '../riParametersCommon.controller';
import * as lodash from 'lodash';
import { GetAQLListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { RiParametersService } from '../riParameters.service';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
import { TipTrimSpaceDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.directive';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

@Component({
    selector: 'ri-parameters-default',
    templateUrl: './default.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective,
        TipTrimSpaceDirective,
        CapitalizeDirective,
        ValidateNumber
    ]
})
export class Default extends RiParametersCommonController implements OnInit, OnDestroy {
    defaultService: DefaultService;
    angularDataService: AngularDataService;
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    inspTypeDfltOptions: { type: string; label: string; }[];
    recOrPartPriorOptions: { type: string; label: string; }[];
    sampMthdDfltOptions: { label: string; method: string; }[];
    inspLevelDfltOptions: { label: string; level: string; }[];
    asSampMthdDfltOptions: { label: string; method: string; }[];
    riDfltInspLevelOptions: { label: string; level: string; }[];
    aqlArrayList: {order: number, aql: number}[];
    asAqlArrayList: {order: number, aql: number}[];

    constructor(defaultService: DefaultService,
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService,
            riParametersService: RiParametersService, router: Router) {
        super("default", riParametersService, riParametersDomain, tipSharedService, router);

        this.defaultService = defaultService;
        this.domain = riParametersDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain as any, 'RI_SETUP_LOADED', () => {
            this.loadOptions();
        });
        this.loadOptions();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadOptions() {
        this.inspTypeDfltOptions = [
            { "type": 'F', "label": this.vari[0].INSP_FIRST_ARTICLE },
            { "type": 'L', "label": this.vari[0].INSP_LOT_BY_LOT },
            { "type": 'P', "label": this.vari[0].INSP_PERIODIC },
            { "type": 'E', "label": this.vari[0].INSP_ENGINEERING }
        ];
        this.recOrPartPriorOptions = [
            { "type": 'R', "label": this.vari[0].PRIORITY_RECEIVER },
            { "type": 'P', "label": this.vari[0].PRIORITY_PART_NUMBER },
            { "type": 'N', "label": this.vari[0].PRIORITY_NONE }
        ];
        this.sampMthdDfltOptions = lodash.cloneDeep(this.domain.methodList.map(method => {
            return {
                "label":  method.planCode + ' - ' + method.planName,
                "method": method.planCode
            };
        }));
        this.sampMthdDfltOptions.sort((a, b) => (a.label > b.label) ? 1 : -1);
        this.inspLevelDfltOptions = lodash.cloneDeep(this.domain.inspectionLevelList
            .filter(level => (['F', '1916', 'Z14', '%'].indexOf(this.domain.currentSelectedRevision.sampMthdDflt) < 0) ||
                (level.planCode == this.domain.currentSelectedRevision.sampMthdDflt))
            .map(level => {
                return {
                    "label": level.inspectionLevel + ' - ' + level.inspLevelName,
                    "level": level.inspectionLevel
                };
            }));
        this.inspLevelDfltOptions.sort((a, b) => (a.label > b.label) ? 1 : -1);
        this.asSampMthdDfltOptions = lodash.cloneDeep(this.domain.methodList.map(method => {
            return {
                "label":  method.planCode + ' - ' + method.planName,
                "method": method.planCode
            };
        }));
        this.asSampMthdDfltOptions.sort((a, b) => (a.label > b.label) ? 1 : -1);
        this.riDfltInspLevelOptions = lodash.cloneDeep(this.domain.inspectionLevelList
            .filter(level => (['F', '1916', 'Z14', '%'].indexOf(this.domain.currentSelectedRevision.asSampMthdDflt) < 0) ||
                (level.planCode == this.domain.currentSelectedRevision.asSampMthdDflt))
            .map(level => {
                return {
                    "label": level.inspectionLevel + ' - ' + level.inspLevelName,
                    "level": level.inspectionLevel
                };
            }));
        this.riDfltInspLevelOptions.sort((a, b) => (a.label > b.label) ? 1 : -1);
        this.getAqlSampleListByPlanCode();
        this.getAsAqlSampleListByPlanCode();
    }

    changeSampleMethod() {
        this.getAqlSampleListByPlanCode();
        this.inspLevelDfltOptions = lodash.cloneDeep(this.domain.inspectionLevelList
            .filter(level => (['F', '1916', 'Z14', '%'].indexOf(this.domain.currentSelectedRevision.sampMthdDflt) < 0) ||
                (level.planCode == this.domain.currentSelectedRevision.sampMthdDflt))
            .map(level => {
                return {
                    "label": level.inspectionLevel + ' - ' + level.inspLevelName,
                    "level": level.inspectionLevel
                };
            }));
        this.valueChanged();
    }

    changeAsSampleMethod() {
        this.getAsAqlSampleListByPlanCode();
        this.riDfltInspLevelOptions = lodash.cloneDeep(this.domain.inspectionLevelList
            .filter(level => (['F', '1916', 'Z14', '%'].indexOf(this.domain.currentSelectedRevision.asSampMthdDflt) < 0) ||
                (level.planCode == this.domain.currentSelectedRevision.asSampMthdDflt))
            .map(level => {
                return {
                    "label": level.inspectionLevel + ' - ' + level.inspLevelName,
                    "level": level.inspectionLevel
                };
            }));
        this.valueChanged();
    }

    getAqlSampleListByPlanCode () {
        if ( this.domain.currentSelectedRevision.sampMthdDflt ) {
            let params : GetAQLListRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "planCode":     this.domain.currentSelectedRevision.sampMthdDflt
            };
            this.defaultService.getAqlSampleList( params ).subscribe( data =>{
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    this.aqlArrayList = [];
                } else {
                    let initAqlArrayList = [];
                    for (let item of data.aqlSampleList) {
                        if (initAqlArrayList.indexOf(item.aql) == -1) {
                            initAqlArrayList.push(item.aql);
                        }
                    }
                    let index = 0;
                    this.aqlArrayList = [];
                    for (let item of initAqlArrayList) {
                        this.aqlArrayList.push({
                            "aql":   item,
                            "order": index++
                        });
                    }
                    lodash.sortBy(this.aqlArrayList,(obj)=>{
                        return obj.order;
                    });
                }
            } );
        } else {
            this.aqlArrayList = [];
        }
    }

    getAsAqlSampleListByPlanCode () {
        if ( this.domain.currentSelectedRevision.asSampMthdDflt ) {
            let params : GetAQLListRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "planCode":     this.domain.currentSelectedRevision.asSampMthdDflt
            };
            this.defaultService.getAqlSampleList( params ).subscribe( data =>{
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    this.asAqlArrayList = [];
                } else {
                    let initAqlArrayList :number[]= [];
                    for (let item of data.aqlSampleList) {
                        if (initAqlArrayList.indexOf(item.aql) == -1) {
                            initAqlArrayList.push(item.aql);
                        }
                    }
                    let index = 0;
                    this.asAqlArrayList = [];
                    for (let item of initAqlArrayList) {
                        this.asAqlArrayList.push({
                            "aql":   item,
                            "order": index++
                        });
                    }
                    lodash.sortBy(this.aqlArrayList,(obj)=>{
                        return obj.order;
                    });
                }
            } );
        } else {
            this.asAqlArrayList = [];
        }
    }
}
