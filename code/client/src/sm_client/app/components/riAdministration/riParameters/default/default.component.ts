// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { DefaultService } from './default.service';
import { RiParametersDomain } from '../riParameters.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';


import { RiParametersCommonController } from '../riParametersCommon.controller';
import lodash from 'lodash';
import { GetAQLListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { RiParametersService } from '../riParameters.service';
import { CountryCodeFindFormComponent } from '../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.component';

@Component({
    selector: 'ri-parameters-default',
    templateUrl: './default.html'
})
export class Default extends RiParametersCommonController implements OnInit, OnDestroy {
    defaultService: DefaultService;
    angularDataService: AngularDataService;
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    inspTypeDfltOptions: { type: string; label: string; }[];
    recOrPartPriorOptions: { type: string; label: string; }[];
    sampMthdDfltOptions: { label: string; method: string; }[];
    inspLevelDfltOptions: { label: string; level: string; }[];
    asSampMthdDfltOptions: { label: string; method: string; }[];
    riDfltInspLevelOptions: { label: string; level: string; }[];
    aqlArrayList: {order: number, aql: number}[];
    asAqlArrayList: {order: number, aql: number}[];
    findFormLoaded: { countryCode: boolean } = { countryCode: false };
    countryFieldType: string;
    @ViewChild(CountryCodeFindFormComponent) countryCodeFindFormComponent: CountryCodeFindFormComponent;

    constructor(defaultService: DefaultService,
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService,
            riParametersService: RiParametersService) {
        super("default", riParametersService, riParametersDomain, tipSharedService);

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

    /**
     * Opens the country code find form
     * @param type - The type of country field ('origin' or 'melt')
     */
    openCountryCodeFindForm(type: string) {
        this.countryFieldType = type;
        this.countryCodeFindFormComponent.showFindForm();
    }

    /**
     * Handle the selection from the country code lookup
     * @param event - The selected country code
     */
    countryCodeGridClickOK(event: any) {
        if (event && event.length > 0) {
            const selectedCountry = event[0];
            if (this.countryFieldType === 'origin') {
                this.domain.currentSelectedRevision.country = selectedCountry.countryCode;
            } else if (this.countryFieldType === 'melt') {
                this.domain.currentSelectedRevision.countryOfMelt = selectedCountry.countryCode;
            }
            this.valueChanged();
        }
        this.findFormLoaded.countryCode = false;
    }
}
