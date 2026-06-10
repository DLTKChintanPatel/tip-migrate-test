import DataSource from "devextreme/data/data_source";
import * as lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import BaseComponentController from "../../baseComponent.controller";
import { TraceableBOMDomain } from "./traceableBOM.domain";
import { TraceableBOMService } from "./traceableBOM.service";
import { SnBomUpper } from "src/sm_client/app/common/dataservice/domain/snBomUpper.model";
import { SnBomLower } from "src/sm_client/app/common/dataservice/domain/snBomLower.model";
import { TcBOMRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcBOMRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";

export class TraceableBOMCommonController extends BaseComponentController {

    traceableBOMService: TraceableBOMService;
    domain: TraceableBOMDomain;
    traceableBOMUpperHistoryData: SnBomUpper[];
    traceableBOMLowerHistoryData: SnBomLower[];
    currentSelectedLowerHistoryRecord: SnBomLower;
    currentSelectedUpperHistoryRecord: SnBomUpper;
    llHistoryMemoText: string;
    ulHistoryMemoText: string;
    dataLoading: boolean;
    isScreenReadOnly: boolean;
    placeholderLowerPk: number = -1;
    
    constructor(name: string, traceableBomService: TraceableBOMService, domain: TraceableBOMDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);

        this.traceableBOMService = traceableBomService;
        this.domain = domain;

        this.initiate();
    }

    initiate() {
        this.domain.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.domain.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");

        if (this.domain.snPwadmin == null) {
           this.getSnPwAdmin();
        }

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/traceablebom")) {
            this.domain.clear();
        }

        this.setAccess();
        super.activate();
    }

    setAccess() {
       this.validateUnAuthorizedAccess("SNfrmSnBOM5", "NOT_AUTHORIZED");
       this.domain.accessType =  this.userData.menuAccessMap.SNfrmSnBOM5.accessType;;
       this.domain.isScreenReadOnly = (this.domain.accessType != 'E' ||
       (this.domain && this.domain.currentSelectedRecord && lodash.get(this.domain.currentSelectedRecord, "businessUnit", "") != this.userData.businessUnit));
    }

    isState(state: string) {
        return this.tipSharedService.stateInfoService.getCurrentState() == state ?  true : false;
    }

    setState(isUpperQueryState: boolean, isUpperListState: boolean, isLowerRelState: boolean) {
        this.domain.isUpperQueryState = isUpperQueryState;
        this.domain.isUpperListState = isUpperListState;
        this.domain.isLowerRelState = isLowerRelState;
    }

    getSnPwAdmin() {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.traceableBOMService.getSnPwAdmin(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.snPwadmin = data.snPwadmin;
            }
        });
    }

    isReadOnly() {
        this.domain.isScreenReadOnly = (this.domain.accessType != 'E' ||
            (this.domain && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit));
    }

    getAllAttachmentBarSettings() {
        let allAttachmentBarSettings = this.domain.upperAttachmentBarComponents.slice();
        allAttachmentBarSettings.splice(allAttachmentBarSettings.length, 0, ...this.domain.lowerAttachmentBarComponents);
        return allAttachmentBarSettings;
    }

    setRecord(record: SnBomUpper) {
        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(record);
        this.domain.currentSelectedRecord = lodash.cloneDeep(record);
        this.domain.dispatchEvent('TRACEABLE_BOM_RECORD_CHANGED');
        this.loadTraceableConfiguration();
    }

    firstRecord() {
        if (this.domain.traceableBOMUpperGridResults && this.domain.traceableBOMUpperGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.traceableBOMUpperGridResults[this.domain.currentRecordIndex]);
        }
    }

    prevRecord() {
        if (this.domain.traceableBOMUpperGridResults && this.domain.traceableBOMUpperGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.traceableBOMUpperGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.traceableBOMUpperGridResults && this.domain.traceableBOMUpperGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.traceableBOMUpperGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.traceableBOMUpperGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.traceableBOMUpperGridResults && this.domain.traceableBOMUpperGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.traceableBOMUpperGridResults.length - 1;
            this.setRecord(this.domain.traceableBOMUpperGridResults[this.domain.currentRecordIndex]);
        }
    }

    loadTraceableConfiguration () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.ulsn ) {
            this.isReadOnly();
            const params: TcBOMRequestDTO = {
                "ulsn":         this.domain.currentSelectedRecord.ulsn,
                "rev":          this.domain.currentSelectedRecord.ulRev,
                "bomConfigId":  this.domain.currentSelectedRecord.bomConfigId,
                "bomRevision":  this.domain.currentSelectedRecord.bomRevision,
                "ulPartNumber": this.domain.currentSelectedRecord.ulPartNumber,
                "ulPartRev":    this.domain.currentSelectedRecord.ulPartRev,
                "workOrder":    this.domain.currentSelectedRecord.workOrder,
                "rStatus":      this.domain.currentSelectedRecord.rstatus,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            return this.traceableBOMService.getTraceableConfiguration(params).subscribe(data => {
                if (data.message) {
                    const message = this.vari[0][data.message] || data.message;
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    Object.assign(this.domain.currentSelectedRecord, data.upperLevel);
                    if (!this.domain.traceableBOMLowerRelGridData) {
                        this.domain.traceableBOMLowerRelGridData = data.lowerLevels;
                    } else {
                        this.domain.traceableBOMLowerRelGridData.splice(0, this.domain.traceableBOMLowerRelGridData.length, ...data.lowerLevels);
                    }
                    this.domain.traceableBOMLowerRelOriginalGridData = lodash.cloneDeep(data.lowerLevels);
                    this.domain.memoText = '';
                    this.domain.modKeyMemo = '';
                    this.domain.lowerRelDataEdited = false;
                    this.loadUlMemoText();
                    this.domain.ulCommentsAttachSettings.attachmentGrp = this.domain.currentSelectedRecord.attachmentGrp;
                    this.domain.ulCommentsAttachSettings.isViewOnly = this.upperCommentsDisabled();
                    this.isReadOnly();
                    this.domain.dispatchEvent('TRACEABLE_BOM_LOWER_CHANGED');
                }
            });
        } else {
            this.domain.traceableBOMLowerRelGridData = [];
            this.domain.traceableBOMLowerRelOriginalGridData = [];
        }
    }

    loadUlMemoText () {
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "SN",
            "rStatus":      "A",
            "mtsn":         this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord.ulBomMtsn : 0,
            "businessUnit": this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return firstValueFrom(this.traceableBOMService.getMemoText( memoTextReqDto ))
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.domain.memoText = data.memoHtml;
                    } else {
                        this.domain.memoText = '';
                    }
                    this.dataLoading = false;
                } );
        } else {
            this.domain.memoText = '';
            this.domain.memoTextEdited = false;
        }

        return Promise.resolve();
    }

    upperCommentsDisabled() {
        return this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRecord) || !this.domain.currentSelectedRecord.ulsn || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    loadBomUpperMapSource() {
        this.domain.mapSource = new DataSource({
            "store":    this.domain.traceableBOMUpperListGridData.slice(),
            "paginate": false,
            "pageSize": 8
        });

        this.domain.traceableBOMUpperGridResults = lodash.cloneDeep(this.domain.traceableBOMUpperListGridData);
    }

}