// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import $log from 'hlog';
import { IpMasterRelationDomain } from './ipMasterRelation.domain';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { IpSampLevelSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSampLevelSaveUpdateRequestDTO.model';
import lodash from 'lodash';

export class IpMasterRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    ipMasterRelationService: any;
    domain: IpMasterRelationDomain;
    partNumberMRUValues: any;
    partNumberDisabled: any;
    lookupParams: any = {};

    constructor(name: string,ipMasterRelationService: any,  ipMasterRelationDomain: IpMasterRelationDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, ipMasterRelationDomain, tipSharedService);
        this.ipMasterRelationService = ipMasterRelationService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = ipMasterRelationDomain;
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes('ipmasterrelation')) {
            this.domain.ipSetup = null;
            this.domain.partInformationList = null;
        }
        this.getPwAdmin();
        this.getIpSetup();
        super.activate();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.domain.recordCreationInProcess = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.domain.currentSelectedRecord = {};
            this.domain.currentSelectedRecord.isSamplingModified = false;
            this.domain.currentSelectedRecord.rStatus = "A";
            this.domain.currentSelectedRecord.operationCode = "";
            this.domain.currentSelectedRecord.partNumber = "";
            this.domain.currentSelectedRecord.businessUnit = this.userData.businessUnit;
            this.domain.currentSelectedRecord.ipMasterPk = 0;
            
            this.enabledDiabledHeaderFldsBasedOnIpSetup();
        });

        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.cancelEdit();
        });
    }

    cancelEdit () {
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.recordCreationInProcess = false;
        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.originalRecord);
        this.domain.dataChanged = false;
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CANCEL_CHANGES);
    }

    getPwAdmin() {
        if (this.objectIsEmpty(this.domain.ipPwAdmin)) {
            return this.dataService.getIPPwAdmin()
                .then(data => {
                    $log.info('get pwadmin: ', data);
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.ipPwAdmin = data.ipPwAdmin;
                    }
                });
        }
    }

    getIpSetup () {
        if ( !this.domain.ipSetup ||  !this.domain.ipSetup.ipsetupSn ) {
            this.dataService.getIpSetup().then( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.ipSetup = data.ipSetup;
                }
            } );
        }
    }

    saveDataToDb (isDeleting, isReactivating) {
        $log.info( "saveDataToDb" );
        if (!isDeleting && !isReactivating && this.tipSharedService.stateInfoService.getCurrentState() == "app.ipmasterrelation.ipmasterrelationsampling") {
            //this.ipMasterRelationScope.$broadcast( 'SAVE_SAMPLING_DATA' );
        } else {
            if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.ipMasterPk >= 0) {
                let params : IpSampLevelSaveUpdateRequestDTO = {
                    "ipMaster":       this.domain.currentSelectedRecord,
                    "businessUnit":   this.userData.businessUnit,
                    "isDeleting":     isDeleting ? true : false,
                    "isReactivating": isReactivating ? true : false,
                };

                this.ipMasterRelationService.deleteOrReactiveIpMasterRecord( params ).subscribe( data => {
                    $log.info( "saveDataToDb result: ", data );
                    if ( data.message ) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } 
                    else {
                        if (params.isDeleting || params.isReactivating) {
                            if ( this.domain.ipMasterRelGridData && this.domain.ipMasterRelGridData.length > 0 ) {
                                let rowIndex = this.domain.ipMasterRelGridData.findIndex( data => data.ipMasterPk == this.domain.currentSelectedRecord.ipMasterPk );
                                if ( rowIndex > -1 ) {
                                    this.domain.ipMasterRelGridData.splice( rowIndex, 1 );
                                }
                            }
                            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 ) {
                                let rowIndex = this.domain.currentGridResults.findIndex( data => data.ipMasterPk == this.domain.currentSelectedRecord.ipMasterPk );
                                if ( rowIndex > -1 ) {
                                    this.domain.currentGridResults.splice( rowIndex, 1 );
                                }
                            }
                            if (this.domain.currentIpMasterRelRecordIndex == this.domain.currentGridResults.length) {
                                this.domain.currentIpMasterRelRecordIndex--;
                            }
                            if (this.domain.currentIpMasterRelRecordIndex >= 0 ) {
                                this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentGridResults[this.domain.currentIpMasterRelRecordIndex]);
                                this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                            }
                        }
                        this.setRecord( this.domain.currentSelectedRecord );
                    }
                });
            }
        }
    }

    setRecord ( record ) {
        this.domain.currentSelectedRecord = record;
        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.domain.recordCreationInProcess = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
    }

    isEmptyOrNull ( fieldValue ) {
        if ( !fieldValue || fieldValue.trim() == "" ) {
            return true;
        }
    }

    enabledDiabledHeaderFldsBasedOnIpSetup() {
        this.domain.partNumberDisabled = false;
        this.domain.operationCodeDisabled = false;
    }

    findPartInformation () {
        if (this.domain.currentSelectedRecord.partNumber && this.domain.currentSelectedRecord.partNumber != "") {
            if (!this.domain.partInformationList || this.domain.partInformationList.length <= 0) {
                let params = {
                    "businessUnit": this.userData.businessUnit
                };
                this.ipMasterRelationService.getPartNumberList( params ).subscribe( data =>{
                    if ( data.message ) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.gItemMasterList.length > 0) {
                            this.domain.partInformationList = data.gItemMasterList;
                            let selectedPartList = this.domain.partInformationList.find(x => x.partNumber == this.domain.currentSelectedRecord.partNumber);
                            this.domain.currentSelectedRecord.partRevision = selectedPartList ? selectedPartList.partRevision : "";
                        }
                    }
                } );
            } else {
                let selectedPartList = this.domain.partInformationList.find(x => x.partNumber == this.domain.currentSelectedRecord.partNumber);
                this.domain.currentSelectedRecord.partRevision = selectedPartList ? selectedPartList.partRevision : "";
            }
        } else {
            this.domain.currentSelectedRecord.partRevision = "";
        }
    }
}

