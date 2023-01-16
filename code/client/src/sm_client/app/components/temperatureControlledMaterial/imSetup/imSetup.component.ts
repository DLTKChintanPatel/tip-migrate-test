'use strict';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ImSetupService} from './imSetup.service';
import {ImSetupDomain} from './imSetup.domain';
import {ImSetupCommonController} from "./imSetupCommon.controller";
import {cancelAttachmentBars, saveAttachmentBars} from "../../attachmentBar/attachmentBar";
import lodash from "lodash";
import {SaveImSetupRequestDTO} from "../../../common/dataservice/dto/saveImSetupRequestDTO.model";
import {TcmExcludedLocationCodeRequestDTO} from "../../../common/dataservice/dto/tcmExcludedLocationCodeRequestDTO.model";

@Component({
    selector: 'imsetup',
    templateUrl: './imSetup.html'
})
export class ImSetup extends ImSetupCommonController implements OnInit, OnDestroy {
    imSetupService: ImSetupService;
    domain: ImSetupDomain;
    tipSharedService: TipSharedService;
    validStockRoomTypeCombination: boolean;
    constructor(imSetupService: ImSetupService, supplierCommAdminDomain: ImSetupDomain,
                tipSharedService: TipSharedService) {
        super("imSetup", supplierCommAdminDomain, tipSharedService);

        this.domain = supplierCommAdminDomain;
        this.userData = this.dataService.getUser().getUserData();
        this.imSetupService = imSetupService;
        this.tipSharedService = tipSharedService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    updateField() {
        this.domain.recordEdited = true;
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    allowPrev () {
        return this.domain.currentGridResults && !this.domain.recordEdited && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.currentGridResults && !this.domain.recordEdited && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.loadExcludedLoactionList();
        this.domain.dispatchEvent('IM_REVISION_HISTORY_RECORD_CHANGED');
    }

    canAdd() {
        return !this.domain.viewOnly && !this.domain.recordEdited;
    }

    canSaveOrCancel() {
        return !this.domain.viewOnly && this.domain.recordEdited;
    }

    createNewImSetup() {
        let maxRevision = this.domain.originalGridData[0] ? this.domain.originalGridData[0].revision : 0;
        this.domain.lastSelectedRecord = this.domain.currentSelectedRecord;
        this.domain.previousExcludedLocationGridData = this.domain.excludedLocationGridData.slice();
        if (maxRevision > 0 && this.domain.currentSelectedRecord.revision < maxRevision) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('SELECTING_A_PREVIOUS_REVISION_WILL_REVERT_ALL_PARAMETERS_TO_MATCH_THE_SETTING_OF_THE_HIGHLIGHTED_EARLIER_REVISION_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.currentSelectedRecord.revision = maxRevision + 1;
                        this.startNewSetup();
                    }
                });
        } else if (maxRevision == 0) {
            this.domain.currentSelectedRecord = this.getDefaultSetup();
            this.domain.currentSelectedRecord.commentsMtsn = 0;
            this.domain.currentSelectedRecord.commentsAttachmentGrp = 0;
            this.domain.currentSelectedRecord.revision = maxRevision + 1;
            this.startNewSetup();
        } else {
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.domain.currentSelectedRecord.revision = maxRevision + 1;
            this.startNewSetup();
        }
    }

    getDefaultSetup() {
        return {
            "toolNumValidate":               'N',
            "locateCodeValidate":            'N',
            "reqToolNum":                    "T",
            "allowShelfLifeExpirationEntry": "F",
            "autoGenLabel":                  'F',
            "matlAllocProjectValidate":      "T",
        };
    }

    startNewSetup() {
        this.domain.recordEdited = true;
        this.navToTab("activation");
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.currentSelectedRecord = this.domain.lastSelectedRecord;
            this.domain.excludedLocationGridData = this.domain.previousExcludedLocationGridData.slice();
            this.domain.isAddingNewLocateCode = false;
            this.domain.recordEdited = false;
            this.domain.actualCommentsText = "";
            this.domain.commentsTextUpdated = false;
            this.domain.dispatchEvent('IM_REVISION_HISTORY_RECORD_CHANGED');
        });
    }

    isNullOrEmpty(data) {
        return data == null || data == '' || data == undefined;
    }

    setFocusForAssetNumberOrStockRoomComb () {
        if (this.isNullOrEmpty(this.domain.currentSelectedRecord.gtype)) {
            $("#gtypeTcm").focus();
        }
        if (this.isNullOrEmpty(this.domain.currentSelectedRecord.stockRoom)) {
            $("#stockRoomTcm").focus();
        }
    }

    validateStockRoomTypeCombination() {
        return !((this.isNullOrEmpty(this.domain.currentSelectedRecord.gtype) &&  !this.isNullOrEmpty(this.domain.currentSelectedRecord.stockRoom)) ||
            (!this.isNullOrEmpty(this.domain.currentSelectedRecord.gtype) &&  this.isNullOrEmpty(this.domain.currentSelectedRecord.stockRoom)));
    }

    noNeedStockRoomTypeValidation() {
        return this.isNullOrEmpty(this.domain.currentSelectedRecord.gtype) &&
            this.isNullOrEmpty(this.domain.currentSelectedRecord.stockRoom);
    }

    validateCombination() {
        return new Promise( (resolve, reject) => {
            this.validStockRoomTypeCombination = this.validateStockRoomTypeCombination();
            if (this.validStockRoomTypeCombination == false || this.noNeedStockRoomTypeValidation()) {
                resolve(true);
            } else {
                let params : any = {
                    "businessUnit": this.userData.businessUnit,
                    "gtype":        this.domain.currentSelectedRecord.gtype,
                };
                this.tipSharedService.angularDataService.getGTTypeList(params)
                    .subscribe((data) => {
                        if (!data.gtTypeList || !data.gtTypeList.length) {
                            this.validStockRoomTypeCombination = false;
                            resolve(true);
                        } else {
                            params.stockRoom = this.domain.currentSelectedRecord.stockRoom;
                            this.tipSharedService.angularDataService.listStockRoom(params)
                                .subscribe((dataStockRoom) => {
                                    if (!dataStockRoom.gtStockRoomList || !dataStockRoom.gtStockRoomList.length) {
                                        this.validStockRoomTypeCombination = false;
                                        resolve(true);
                                    } else {
                                        resolve(true);
                                    }
                                });
                        }
                    });
            }
        });
    }

    saveChanges() {
        this.validateCombination().then( () => {
            if (!this.validStockRoomTypeCombination) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLS_ENTER_A_VALID_ASSET_TYPE_STOCK_ROOM_COMBINATION"),
                    this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    this.setFocusForAssetNumberOrStockRoomComb();
                });
            } else {
                saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                    let locationCodeList = this.domain.excludedLocationGridData.map((element) => {
                        return element.locateCode;
                    });
                    let params : SaveImSetupRequestDTO = {
                        "businessUnit": this.userData.businessUnit,
                        "imSetup":      {
                            ...this.domain.currentSelectedRecord,
                            "reqToolNum":                    this.domain.currentSelectedRecord.reqToolNum ,
                            "allowShelfLifeExpirationEntry": this.domain.currentSelectedRecord.allowShelfLifeExpirationEntry,
                            "matlAllocProjectValidate":      this.domain.currentSelectedRecord.matlAllocProjectValidate,
                        },
                        "locateCodeList": locationCodeList
                    };
                    if (this.domain.commentsTextUpdated && this.domain.actualCommentsText != this.domain.commentsText) {
                        params.commentText = this.domain.commentsText;
                        params.commentsChanged = true;
                    }
                    this.imSetupService.saveImSetup(params).subscribe(data => {
                        if (data.message) {
                            this.showWarningMessage(data.message);
                        } else {
                            // data.imSetup = {
                            //     ...data.imSetup,
                            //     "reqToolNum":                    data.imSetup.reqToolNum == 'T' ? true : false,
                            //     "allowShelfLifeExpirationEntry": data.imSetup.allowShelfLifeExpirationEntry == 'T' ? true : false,
                            //     "matlAllocProjectValidate":      data.imSetup.matlAllocProjectValidate == 'T' ? true : false,
                            // };
                            this.domain.originalGridData.unshift(data.imSetup);
                            this.domain.currentSelectedRecord = data.imSetup;
                            this.domain.recordEdited = false;
                            this.domain.commentsTextUpdated = false;
                            this.domain.excludedLocationGridData = data.locateCodeList.map((element)=> {
                                return {"locateCode": element};
                            });
                            this.domain.dispatchEvent('IM_REVISION_HISTORY_RECORD_CHANGED');
                        }
                    });
                });
            }
        });
    }



    loadExcludedLoactionList() {
        let params : TcmExcludedLocationCodeRequestDTO = {
            "revision":     this.domain.currentSelectedRecord.revision,
            "businessUnit": this.userData.businessUnit,
        };
        this.imSetupService.getExcludedLocationCodeList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.excludedLocationGridData = data.locateCodeList.map((element)=> {
                    return {"locateCode": element};
                });
            }
        });
    }
}
