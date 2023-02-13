import lodash from 'lodash';
import $log from 'hlog';
import { MemoRequestDTO } from './../../../common/dataservice/dto/memoRequestDTO.model';
import { AuditIdentificationRequestDTO } from './../../../common/dataservice/dto/auditIdentificationRequestDTO.model';
import { UpdateCriteriaRequestDTO } from './../../../common/dataservice/dto/updateCriteriaRequestDTO.model';
import { SaveAuditRequestDTO } from './../../../common/dataservice/dto/saveAuditRequestDTO.model';
import { StateTransitionInfo, CleanUpEvents } from './../../baseComponent.controller';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { AuditProcessCommonController } from "../auditProcessCommon.controller";
import { OfflineAuditService } from "./offlineAudit.service";
import { AuditProcessService } from "../auditProcess.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';
import { AuditProcessDomain } from "../auditProcess.domain";
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';

var indexedDB;      //TODO:

@Component({
    selector: 'offline-audit',
    templateUrl: './offlineAudit.html'
})
export class OfflineAuditComponent extends AuditProcessCommonController implements OnInit, OnDestroy {
    isRecordViewOnly: boolean;
    amsn: number;      //TODO:  verify

    constructor(private offlineAuditService: OfflineAuditService, 
            public auditProcessService: AuditProcessService, 
            public domain: AuditProcessDomain,
            public tipSharedSevice: TipSharedService,
            public notificationService: NotificationService) {
    
        super('offlineAudit', auditProcessService, domain, tipSharedSevice, notificationService);
        this.userData = this.dataService.getUser().getUserData();
        this.isRecordViewOnly = false;
        this.amsn = this.domain.getAuditIdentificationParams().amsn;
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        super.activate();
        this.saveHTML();
    }

    saveHTML() {
        localStorage.removeItem("offlineAudit");
        localStorage.setItem("offlineAudit", JSON.stringify($("#offline").html()));
    }

    cancelAudit() {
        this.tipSharedService.uiRouter.stateService.go('app.auditprocess.auditlist');
    }

    saveAudit() {
        var indexedDB = window.indexedDB || (window as any).mozIndexedDB || (window as any).webkitIndexedDB || (window as any).msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || (window as any).webkitIDBTransaction || (window as any).msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || (window as any).webkitIDBKeyRange || (window as any).msIDBKeyRange;

        let _this = this;

        let amsn = $('#amsn').val();
        if (amsn != "Select Sequence Number") {
            let open = indexedDB.open(amsn, 1);

            open.onsuccess = (e) => {
                let db = e.target.result;
                let tx = db.transaction(amsn, "readwrite");
                let store = tx.objectStore(amsn);

                let getUser = store.get("user");

                getUser.onsuccess = () => {
                    if (_this.userData.loginId == getUser.result) {
                        _this.checkRevision(amsn);
                    } else {
                        console.log("wrong user");
                    }
                };
            };
        }
    }

    saveRecord(amsn) {
        let _this = this;
        var open = indexedDB.open(amsn, 1);

        open.onsuccess = (e) => {
            let db = e.target.result;
            let tx = db.transaction(amsn, "readwrite");
            let store = tx.objectStore(amsn);
            let getCriteria = store.get("criteria");

            getCriteria.onsuccess = () => {
                let getRemarks = store.get("auditRemarks");

                getRemarks.onsuccess = (m) => {
                    let params: SaveAuditRequestDTO = {
                        "loginId":          _this.userData.loginId,
                        "businessUnit":     getCriteria.result.auditRecord.businessUnit,
                        "amSn":             getCriteria.result.auditRecord.amsn,
                        "inspMtsn":         getCriteria.result.auditRecord.inspMtsn,
                        "auditRemarksText": m.target.result.text,
                        "memoChanged":      m.target.result.isMemoChanged,
                        "attachmentGrp":    getCriteria.result.auditRecord.attachmentGrp
                    };

                    _this.offlineAuditService.saveAuditRecord(params).subscribe(data =>{
                        if (data.message) {
                            _this.warningMessage = data.message;
                            showModal('#warningMess');      // TODO: couldn't find #warningMess
                        }
                        //clear db
                        _this.tipSharedService.uiRouter.stateService.go('app.auditprocess.auditlist')
                        let DBDeleteRequest = indexedDB.deleteDatabase(amsn);
                        let openType = indexedDB.open("offlineAudit", 1);

                        openType.onsuccess = (f) => {
                            let db2 = f.target.result;
                            let tx2 = db2.transaction("offlineAudit", "readwrite");
                            let store2 = tx2.objectStore("offlineAudit");

                            let DBKeyDelete = store2.delete(parseInt(amsn));
                        };
                    });
                };
            };
        };
    }

    saveCriteriaRows(amsn) {
        //creation of _this is needed to reach class inside indexeddb
        var _this = this;
        var open = indexedDB.open(amsn, 1);
        open.onsuccess = function (e) {
            var db = e.target.result;
            var tx = db.transaction(amsn, "readwrite");
            var store = tx.objectStore(amsn);

            var getCriteria = store.get("criteria");

            getCriteria.onsuccess = (c) => {
                for (let i = 0;i < getCriteria.result.criteriaDetailsResponseListDTO.length;i++) {
                    let params: UpdateCriteriaRequestDTO = {
                        "amsn":                getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.amsn,
                        "critSn":              getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.critSn,
                        "critCode":            getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.critCode,
                        "critType":            getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.critType,
                        "passFailCode":        getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.pfCode,
                        "operationStatus":     getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.operationStatus,
                        "caRequired":          getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.caRequired,
                        "resultMtsn":          getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.resultMtsn,
                        "resultMemoText":      getCriteria.result.criteriaDetailsResponseListDTO[i].memo.resultText,
                        "resultAttachmentGrp": getCriteria.result.criteriaDetailsResponseListDTO[i].attachmentGrp,
                        "businessUnit":        getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.businessUnit
                    };
                    _this.offlineAuditService.saveCriteriaRow(params)
                        .subscribe(data => {
                            if (data.message) {
                                this.warningMessage = data.message;
                                showModal('#warningMess');      // TODO: couldn't find #warningMess
                            }
                        });
                }
            };
        };
    }

    checkRevision(amsn) {
        let indexedDB = window.indexedDB || (window as any).mozIndexedDB || (window as any).webkitIndexedDB || (window as any).msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || (window as any).webkitIDBTransaction || (window as any).msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || (window as any).webkitIDBKeyRange || (window as any).msIDBKeyRange;

        let _this = this;

        let open = indexedDB.open(amsn, 1);

        open.onsuccess = (e) => {
            let db = e.target.result;
            let tx = db.transaction(amsn, "readwrite");
            let store = tx.objectStore(amsn);

            let getIdentification = store.get("identification");

            getIdentification.onsuccess = () => {
                let request: AuditIdentificationRequestDTO = {
                    "amSn":          getIdentification.result.amRecord.amsn,
                    "auditTypeRev":  getIdentification.result.amRecord.auditTypeRev,
                    "loginId":       _this.userData.loginId,
                    "businessUnit":  getIdentification.result.amRecord.businessUnit,
                    "auditTypeCode": getIdentification.result.amRecord.auditType,
                    "lockRecord":    false
                };
                if (request.amSn && request.auditTypeRev && request.loginId && request.businessUnit && request.auditTypeCode) {
                    _this.offlineAuditService.getAuditIdentificationData(request)
                        .subscribe(data => {
                            $log.info('Received: ', data);
                            if (data.message && data.messageType == 'ERROR') {
                                _this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
                            } else {
                                if (data.amRecord.revision <= getIdentification.result.amRecord.revision) {
                                    _this.saveCriteriaRows(amsn);
                                    _this.saveRecord(amsn);
                                } else {
                                    if (confirm('Current version of audit is newer then offline version. Would you like to append audit?')) {
                                        _this.appendResultText(amsn);
                                        _this.tipSharedService.uiRouter.stateService.go('app.auditprocess.auditlist');
                                    } else {
                                    //do nothing
                                    }
                                }
                            }
                        });
                }
            };
        };
    }

    appendResultText(amsn) {
        let indexedDB = window.indexedDB || (window as any).mozIndexedDB || (window as any).webkitIndexedDB || (window as any).msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || (window as any).webkitIDBTransaction || (window as any).msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || (window as any).webkitIDBKeyRange || (window as any).msIDBKeyRange;

        let _this = this;
        let open = indexedDB.open(amsn, 1);

        open.onsuccess = (e) => {
            let db = e.target.result;
            let tx = db.transaction(amsn, "readwrite");
            let store = tx.objectStore(amsn);
            let getCriteria = store.get("criteria");

            getCriteria.onsuccess = () => {
                let q = 0;
                for (let i = 0; i < getCriteria.result.criteriaDetailsResponseListDTO.length; i++) {
                    //get updated Memo
                    let resultMemoReqDto: MemoRequestDTO = {
                        "mtsn":         getCriteria.result.criteriaDetailsResponseListDTO[q].memo.resultMtsn,
                        "businessUnit": getCriteria.result.auditRecord.businessUnit
                    };
                    if (resultMemoReqDto.mtsn != null && resultMemoReqDto.mtsn != 0) {
                        _this.offlineAuditService.getMemoText(resultMemoReqDto)
                            .subscribe(data => {
                                let appendedMemo = data.text;
                                let timestamp = "<" + _this.userData.loginId + "> on " + Date();
                                appendedMemo = timestamp + "\n" + getCriteria.result.criteriaDetailsResponseListDTO[q].memo.resultText + "\n---\n" + appendedMemo;

                                data = getCriteria.result;
                                // data.criteriaDetailsResponseListDTO[q].memo.resultText = appendedMemo;   // TODO: commented this line out, not used 

                                let tx2 = db.transaction(amsn, "readwrite");
                                let store2 = tx2.objectStore(amsn);

                                // let updateResultText = store2.put(data, "criteria");

                                if (q == (getCriteria.result.criteriaDetailsResponseListDTO.length) - 1) {
                                    _this.saveCriteriaRows(amsn);
                                    _this.saveRecord(amsn);
                                }
                                q++;
                            });
                    }
                }
            };
        };
    }

    unlockAudit(cleanup: boolean) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "amSn":         this.amsn
        };
        this.offlineAuditService.unlockAudit(params, cleanup);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) { 
        $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                switch (transitionInfo.goingToState) {
                    case "app.auditprocess.auditidentification":
                    case "app.auditprocess.offlineAudit":
                        break;
                    default:
                        this.unlockAudit(false);    // TODO: sent false from here. verify
                        break;
                }
                doLogout = false;
                break;
            case "tip:download":
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockAudit(true);
                doLogout = true;
                break;
        }
        return doLogout;
    }
}