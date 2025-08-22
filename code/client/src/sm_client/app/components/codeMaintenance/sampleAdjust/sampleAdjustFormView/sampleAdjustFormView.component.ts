// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {SampleAdjustFormViewService} from './sampleAdjustFormView.service';
import {SampleAdjustDomain, SampleMethod} from '../sampleAdjust.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {GenericCodeMaintenanceFormViewComponent} from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import {objectIsEmpty} from 'src/sm_client/app/utils/objectUtils';
import * as lodash from 'lodash';
import {MESSAGE_DIALOG_BOX} from "src/sm_client/app/components/common/enums-angular";
import {GSamplePlans} from "src/sm_client/app/common/dataservice/domain/gSamplePlans.model";
import {GAutoLevelDTO} from "src/sm_client/app/common/dataservice/dto/gAutoLevelDTO.model";
import {TabInfo} from "../../genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'sample-adjust-form-view',
    templateUrl: './sampleAdjustFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule,
        TipDateFieldModule
    ]
})
export class SampleAdjustFormView extends BaseComponentController implements OnInit, OnDestroy {
    sampleAdjustFormViewService: SampleAdjustFormViewService;
    angularDataService: AngularDataService;
    domain: SampleAdjustDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newSampleAdjustRecord: GAutoLevelDTO;
    record: GAutoLevelDTO;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(sampleAdjustFormViewService: SampleAdjustFormViewService, angularDataService: AngularDataService,
        sampleAdjustDomain: SampleAdjustDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("sampleAdjustFormView", angularDataService, navigationService, sampleAdjustDomain, tipSharedService);

        this.sampleAdjustFormViewService = sampleAdjustFormViewService;
        this.domain = sampleAdjustDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.getSetupInfo();
        this.activate();
    }

    getSetupInfo() {
        if (!this.domain.sampleMethod || this.domain.sampleMethod.length == 0) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            let self = this;
            this.sampleAdjustFormViewService.getSampleAdjustSetup(params).subscribe( data => {
                // TODO: Fix hlog usage - $log.info("getSampleAdjustSetup: ", data);
                if (data.message) {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.sampleMethod = self.buildMethods(data.samplePlans);
                    self.domain.sampleMethod.sort((a, b) => (a.name > b.name) ? 1 : -1);
                    self.domain.sampleLevels = data.sampleLevels;
                    self.domain.aqlSample = data.aqlSample;
                }
            });
        }
    }

    buildMethods(plans: GSamplePlans[]) {
        let result = [];
        result.push({ "id": "%", "name": "% -- " + this.vari[0].PERCENTAGE });
        result.push({ "id": "F", "name": "F -- " + this.vari[0].FIXED_QUANTITY });
        if (plans) {
            for (let i = 0; i < plans.length; i++) {
                let plan = plans[i].planCode;
                if (plan !== '%' && plan !== 'F' && plans[i].tipDefault !== 'T') {
                    let name = plan + " -- " + plans[i].planName;
                    result.push({ "id": plan, "name": name });
                }
            }
        }
        return result;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        if (this.domain.newRecord) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.populateChoices();
        }
    }

    populateChoices() {
        this.domain.levelChoices = [];
        if (this.domain.sampleLevels) {
            let filterFunc;
            switch (this.record.sampleType) {
                case 'Z1.4':
                    filterFunc = (item) => {
                        return item.planCode == 'Z14';
                    };
                    break;
                case '1916':
                    filterFunc = (item) => {
                        return item.planCode == '1916';
                    };
                    break;
                default:
                    filterFunc = (item) => {
                        return !item.planCode || item.planCode == this.record.planCode;
                    };
                    break;
            }

            let filtList = this.domain.sampleLevels.filter( filterFunc );
            if (filtList && filtList.length > 0) {
                for (let i = 0; i < filtList.length; i++) {
                    this.domain.levelChoices.push( { "id": filtList[i].inspectionLevel, "name": filtList[i].inspectionLevel + " - " + filtList[i].inspLevelName });
                }
            }
            this.domain.levelChoices.sort((a, b) => (a.name > b.name) ? 1 : -1);
        }
        this.domain.aqlChoices = [];
        if (this.domain.aqlSample) {
            let filtList = this.domain.aqlSample.filter( item => {
                return item.planCode == this.record.planCode;
            }).map( item => {
                return item.aql;
            });
            this.domain.aqlChoices = lodash.sortedUniq(filtList);
        }
    }

    methodChanged() {
        this.domain.recordEdited = true;
        this.record.inspectionLevel = null;
        this.record.aql = null;
        this.record.percentQty = null;
        this.populateChoices();
    }

    recordViewOnly() {
        return this.domain.viewOnly || (this.record && this.record.sampleType !== 'AUTO');
    }

    levelViewOnly() {
        return this.domain.viewOnly || (this.record && this.record.sampleType == '1916') || this.hasQtyPerc();
    }

    qtyViewOnly() {
        return this.domain.viewOnly || !this.hasQtyPerc();
    }

    hasQtyPerc() {
        return this.record.planCode == 'F' || this.record.planCode == '%';
    }

    markChanged() {
        this.domain.recordEdited = true;
    }

    validationCheck() {
        if (!this.record.autoLevel) {
            this.messageDialogBoxService.show("PLEASE_ENTER_AUTO_LEVEL", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                $('#autoLevel').focus();
                return false;
            });
        } else if (!this.record.planCode) {
            this.messageDialogBoxService.show("PLEASE_ENTER_A_SAMPLE_METHOD_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                $('#planCode').focus();
                return false;
            });
        } else if (this.hasQtyPerc() && !this.record.percentQty) {
            this.messageDialogBoxService.show("PLEASE_ENTER_QTY_OR_PERC", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                $('#percentQty').focus();
                return false;
            });
        } else if (!this.record.autoLevelOrder) {
            this.messageDialogBoxService.show("PLEASE_ENTER_A_DISAPLAY_ORDER", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                $('#autoLevelOrder').focus();
                return false;
            });
        } else {
            return true;
        }
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        let self = this;
        self.record.autoLevel = lodash.toUpper(self.record.autoLevel);
        self.sampleAdjustFormViewService.saveSampleAdjustDetail(self.record).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("saveSampleAdjustDetail: ", data);
            if (data.message) {
                self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    $('#autoLevel').focus();
                });
            } else {
                let record = data.autoLevelList[0];
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(record, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(record);
                this.domain.clearFlags();
            }
        });
    }

    filterBy(record: GAutoLevelDTO, item: GAutoLevelDTO) {
        return item.autoLevel == record.autoLevel;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    recordChanged(record: GAutoLevelDTO) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        this.populateChoices();
    }

    trackSampleMethodBy(index: number, item: SampleMethod) {
        return item.id;
    }

    onKeypressEvent(event: any) {
        return event.charCode >= 48 && event.charCode <= 57;
    }
}
