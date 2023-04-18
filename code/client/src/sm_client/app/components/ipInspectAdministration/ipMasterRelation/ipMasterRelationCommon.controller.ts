// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import $log from 'hlog';
import { ExtendedIpMaster, IpMasterRelationDomain } from './ipMasterRelation.domain';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { IpSampLevelSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSampLevelSaveUpdateRequestDTO.model';
import lodash from 'lodash';
import { PartNumberFindFormEvent } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { OperationFindFormEvent } from '../../common/findFormAngular/operationFindForm/operationFindForm.component';

export class IpMasterRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    ipMasterRelationService: any;
    domain: IpMasterRelationDomain;
    partNumberMRUValues: any;
    partNumberDisabled: any;
    lookupParams: any = {};

    constructor(name: string,ipMasterRelationService: any,  ipMasterRelationDomain: IpMasterRelationDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, ipMasterRelationDomain, tipSharedService);
        this.ipMasterRelationService = ipMasterRelationService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = ipMasterRelationDomain;
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes('ipmasterrelation')) {
            this.domain.ipSetup = null;
            this.domain.partInformationList = null;
        }
    }

    onInit(): void {
        super.onInit();
        this.getPwAdmin();
        this.getIpSetup();
        super.activate();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
    }

    getPwAdmin() {
        if (this.objectIsEmpty(this.domain.ipPwAdmin)) {
            return this.ipMasterRelationService.getIPPwAdmin()
                .subscribe(data => {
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
            this.ipMasterRelationService.getIpSetup().subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.ipSetup = data.ipSetup;
                }
            } );
        }
    }

    saveDataToDb (isDeleting: boolean, isReactivating: boolean) {
        $log.info( "saveDataToDb" );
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

    setRecord ( record: ExtendedIpMaster ) {
        this.domain.currentSelectedRecord = record ? record : {};
        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.domain.recordCreationInProcess = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
    }

    isEmptyOrNull ( fieldValue: string ) {
        if ( !fieldValue || fieldValue.trim() == "" ) {
            return true;
        }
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

    partNumberFindFormGridClickOK(rowData: PartNumberFindFormEvent) {
        if (rowData && rowData[0].partNumber) {
            if (this.tipSharedService.stateInfoService.getCurrentState().includes('ipmasterrelationquery')) {
                this.domain.queryData.partNumber = rowData[0].partNumber;
            } else {
                this.domain.currentSelectedRecord.partNumber = rowData[0].partNumber;
            }
        }
    }

    selectOperationFind(selectRow: OperationFindFormEvent) {
        if (selectRow && selectRow.length > 0) {
            if (this.tipSharedService.stateInfoService.getCurrentState().includes('ipmasterrelationquery')) {
                this.domain.queryData.operationCode = selectRow[0].operationCode;
            } else {
                this.domain.currentSelectedRecord.operationCode = selectRow[0].operationCode;
            }
        }
    }
}

