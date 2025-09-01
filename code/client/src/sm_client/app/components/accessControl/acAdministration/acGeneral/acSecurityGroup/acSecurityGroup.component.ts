// LINT_TAG B5B73407169CE6E79349190E9C40EF16D1B5D8C90D32744C773C469928DF4C50
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import BaseComponentController from '../../../../baseComponent.controller';
import { AcSecurityGroupDomain } from './acSecurityGroup.domain';
import { NavigationService } from '../../../../../services/navigation.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AcSecurityGroupService } from './acSecurityGroup.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { map } from 'rxjs/operators';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SecurityGroupSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/securityGroupSaveRequestDTO.model';
import { LocalizationServiceType } from 'src/sm_client/app/common/localizationService/localizationService.type';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';

@Component({
    selector: 'ac-security-group',
    templateUrl: './acSecurityGroup.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule
    ],    
})
export class AcSecurityGroupComponent extends BaseComponentController implements OnInit, OnDestroy {
    domain: AcSecurityGroupDomain;
    acSecurityGroupService: AcSecurityGroupService;
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;
    navigationService: NavigationService;

    constructor(acSecurityGroupService : AcSecurityGroupService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, private router: Router){
        super("acSecurityGroup", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService);
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupService = acSecurityGroupService;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        let self = this;
        this.navigationService = navigationService;

        this.validateUnAuthorizedAccess("ACfrmSecGroupMaint326", "NOT_AUTHORIZED");

        this.domain.viewOnly = this.userData.menuAccessMap.ACfrmSecGroupMaint326.accessType == 'E' ? false : true;
        // if(this.navigationService.getCurrentParams() && this.navigationService.getCurrentParams().accessType && this.navigationService.getCurrentParams().accessType == "E"){
        //     this.domain.viewOnly = false;
        // }else{
        //     this.domain.viewOnly = true;
        // }
        
       this.activate();

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.angularDataService.returnLanguage();
        });

    }

    activate(): void {
        super.activate();
        if (!this.navigationService.getCurrentState().name.includes('app.accesscontrol.acsecuritygroup.itemmasteruiconfig')) {
            this.domain.localizationService = this.createLocalizationService(this.angularDataService);
            this.domain.localizationService.initialize(true);
        }
    }

    createLocalizationService(angularDataService) {
        let options: LocalizationServiceType = {
            "labelEditEnabled":     this.isUiLabelEditEnabled(),
            "exceptionOccurred":    (message) => this.showWarningMessage(message),
            "selectingNewLanguage": () => {
                return this.isSelectingNewLanguageAllowed();
            },
            "onNewLangSelected": () => {
                this.domain.dispatchEvent('UI_CONFIG_LANGUAGE_CHANGED');
            }
        }
        return new LocalizationService(this.tipSharedService, options);
    }

	isSelectingNewLanguageAllowed() {
        if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

	isUiLabelEditEnabled() {
        return this.userData.isWebAdmin;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    cancelSecurityGroup() {
        if (this.domain.newRecord) {
            if (this.domain.orignalSelectedData) {
                this.domain.saveCancel();
                this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.orignalSelectedData);
                this.domain.localizationService?.cancelChanges();
                this.domain.dispatchEvent('RECORD_CHANGED');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.orignalSelectedData);
            this.domain.localizationService?.cancelChanges();
            this.domain.dispatchEvent('RECORD_CHANGED');
        }
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService?.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.triggerSave());
        }
    }

    triggerSave() {
        this.domain.dispatchEvent('SAVE_DATA');
    }

    saveSecurityGroup(record) {
        let params:SecurityGroupSaveRequestDTO = {
            "isNewSecurityGroup": this.domain.newRecord,
            "securityGroup":      record,
            "businessUnit":       this.userData.businessUnit
        };

        this.acSecurityGroupService.saveOrUpdateSecurityGroup( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveOrUpdateSecurityGroup: ', data );
                let message = data.message;
                if (message) {
                    let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord = record;
                    this.domain.orignalSelectedData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( record );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                        let params1 = {
                            "itemMasterUiConfig": this.defaultUiConfig()
                        };
                        params1.itemMasterUiConfig.securityGroup = this.domain.currentSelectedRecord.securityGroup;
                        this.angularDataService.updateItemMasterUiConfig(params1).pipe(map(response => response.body )).subscribe(data1 => {
                            if (data1.message) {
                                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        });
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = record;
                    }
                    this.domain.saveCancel();
                     this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    defaultUiConfig() {
        return {
            "acItemMasterUiConfigPk":         0,
            "uiConfigRev":                    0,
            "lockPartNumber":                 "F",
            "lockPartRevision":               "F",
            "lockPartIsOnHold":               "F",
            "lockPartBuyer":                  "F",
            "lockPartPlanner":                "F",
            "lockPartDesc":                   "F",
            "lockProdGroup":                  "F",
            "lockProductSubgroup":            "F",
            "lockDrawingNumber":              "F",
            "lockMslLevel":                   "F",
            "lockPartCriticalityCode":        "F",
            "lockUnitOfMeasure":              "F",
            "lockCommRefNum":                 "F",
            "lockRecevingOpportunityCount":   "F",
            "lockPartStdCost":                "F",
            "lockModelNumber":                "F",
            "lockClassCode":                  "F",
            "lockInvCode":                    "F",
            "lockPartGroup":                  "F",
            "lockFactoryCode":                "F",
            "lockRouteCodeSn":                "F",
            "lockRouteNumber":                "F",
            "lockNationalStockNumber":        "F",
            "lockManufacturingPlanRequired":  "F",
            "lockPlanningApprovalType":       "F",
            "lockTimeControlledItem":         "F",
            "lockLifeCycleDuration":          "F",
            "lockShelfLife":                  "F",
            "lockShelfLifeWarningDays":       "F",
            "lockShelfLifeDaysWip":           "F",
            "lockLifeLimitDays":              "F",
            "lockRequireManufactureDate":     "F",
            "lockWarnDaysPastManufacture":    "F",
            "lockTemperatureControlledItem":  "F",
            "lockRoomLifeMinutes":            "F",
            "lockRoomLifeWarningMinutes":     "F",
            "lockCoolerLifeMinutes":          "F",
            "lockMinimumWarmupMinutes":       "F",
            "lockRequalificationLimit":       "F",
            "lockSuppressMatAllocToHost":     "F",
            "lockCureType":                   "F",
            "lockTraceBySerialNumber":        "F",
            "lockTraceByHeatCode":            "F",
            "lockTraceByLotCode":             "F",
            "lockTraceByTraceCode":           "F",
            "lockTraceByDateCode":            "F",
            "lockTraceByWorkOrder":           "F",
            "lockTraceByReceiverNumber":      "F",
            "lockTraceByUid":                 "F",
            "lockTraceByShelfLife":           "F",
            "lockTraceByInventoryItemNumber": "F",
            "lockItemType":                   "F",
            "lockAppliesToFracas":            "F",
            "lockConfigurationRequired":      "F",
            "lockLineReplaceableUnit":        "F",
            "lockHazmatControlled":           "F",
            "lockMsdsNumber":                 "F",
            "lockCotsItem":                   "F",
            "lockCustomerReportable":         "F",
            "lockSoftwareRequired":           "F",
            "lockSoftwareType":               "F",
            "securityGroup":                  "",
            "lockPartType":                   "F"
        };
    }

    triggerDelete() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSecurityGroup();
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].SECURITY_GROUP);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }

    reactivateSegment() {
        let params = {
            "isNewSecurityGroup": false,
            "securityGroup":      this.domain.currentSelectedRecord,
            "businessUnit":       this.userData.businessUnit
        };
        params.securityGroup.RStatus = "A";

        this.acSecurityGroupService.saveOrUpdateSecurityGroup( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveOrUpdateSecurityGroup: ', data );
                if (data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }
                        this.domain.orignalSelectedData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
                    } else {
                        this.domain.currentSelectedRecord = {};
                        this.domain.orignalSelectedData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    deleteSecurityGroup() {
        let params = {
            "isNewSecurityGroup": false,
            "securityGroup":      this.domain.currentSelectedRecord,
            "businessUnit":       this.userData.businessUnit
        };
        params.securityGroup.RStatus = "I";

        this.acSecurityGroupService.saveOrUpdateSecurityGroup( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveOrUpdateSecurityGroup: ', data );
                if (data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }
                        this.domain.orignalSelectedData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
                    } else {
                        this.domain.currentSelectedRecord = {};
                        this.domain.orignalSelectedData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    addSecurityGroup() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.domain.dispatchEvent('CREATE_DATA');
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.orignalSelectedData = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    navToFormViewTab() {
        this.router.navigate([this.navigationService.getRouteForState('app.accesscontrol.acsecuritygroup.acsecuritygroupsecurityview')]));
    }

    navToQueryTab() {
        this.router.navigate([this.navigationService.getRouteForState('app.accesscontrol.acsecuritygroup.acsecuritygroupquery')]));
    }

    isLanguageEdited() {
        return this.domain.localizationService?.edited;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

