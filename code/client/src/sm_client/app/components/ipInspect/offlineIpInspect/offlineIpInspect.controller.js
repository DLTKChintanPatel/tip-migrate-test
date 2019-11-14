// LINT_TAG 64547161A5B53F10655A6B1C75D0FE2370970FD7BE1AAD6F55E59F9B2AD8212
'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';

class OfflineIpInspectController extends IpInspectController {
    constructor(offlineIpInspectService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService) {
        super('offlineIpInspect', dataService, ipinspectdomain, offlineIpInspectService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.offlineIpInspectService = offlineIpInspectService;
        this.isRecordViewOnly = false;
        //this.userData = this.dataService.getUser().getUserData();
        this.activate();

        $scope.$on('tip:logout', (event) => {
            $log.info("ipInspectOffline tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    activate() {
        super.activate();
        this.saveHTML();
    }

    cleanup(eventType) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                // switch (super.getGoingToState()) {
                //     case "app.auditprocess.auditidentification":
                //     case "app.auditprocess.offlineAudit":
                //         break;
                //     default:
                //         this.unlockAudit();
                //         break;
                // }
                doLogout = false;
                break;
            case "tip:download":
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                // this.unlockAudit(true);
                doLogout = true;
                break;
        }
        return doLogout;
    }

    saveHTML() {
        localStorage.removeItem("offlineIpInspect");
        localStorage.setItem("offlineIpInspect", JSON.stringify($("#offline").html()));
    }

    cancelIpInspect() {
        this.$state.go("app.ipinspect.ipinspectlist");
    }

    saveIpInspect() {
        // var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        // window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { "READ_WRITE": "readwrite" };
        // window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        // var _this = this;

        // var ipsn = $('#ipsn').val();
        // if (ipsn != "Select Sequence Number") {
        //     var open = indexedDB.open(ipsn, 1);

        //     open.onsuccess = function(e) {
        //         var db = e.target.result;
        //         var tx = db.transaction(ipsn, "readwrite");
        //         var store = tx.objectStore(ipsn);

        //         var getUser = store.get("user");

        //         getUser.onsuccess = function() {
        //             if (_this.userData.loginId == getUser.result) {
        //                 _this.checkRevision(ipsn);
        //             } else {
        //                 console.log("wrong user");
        //             }
        //         };
        //     };
        // }
    }

    saveRecord(amsn) {
        var _this = this;

        var open = indexedDB.open(amsn, 1);

        open.onsuccess = function(e) {
            var db = e.target.result;
            var tx = db.transaction(amsn, "readwrite");
            var store = tx.objectStore(amsn);

            var getCriteria = store.get("criteria");

            getCriteria.onsuccess = function() {
                var getRemarks = store.get("ipInspectRemarks");

                getRemarks.onsuccess = function(m) {
                    let params = {
                        "loginId":              _this.userData.loginId,
                        "businessUnit":         getCriteria.result.ipInspectRecord.businessUnit,
                        "amSn":                 getCriteria.result.ipInspectRecord.amsn,
                        "inspMtsn":             getCriteria.result.ipInspectRecord.inspMtsn,
                        "ipInspectRemarksText": m.target.result.text,
                        "memoChanged":          m.target.result.isMemoChanged,
                        "attachmentGrp":        getCriteria.result.ipInspectRecord.attachmentGrp
                    };

                    _this.offlineIpInspectService.saveIpInspectRecord(params).then(data =>{
                        if (data.message) {
                            _this.warningMessage = data.message;
                            angular.element('#warningMess').modal('show');
                        }
                        //clear db
                        _this.$state.go("app.ipinspect.ipinspectlist");
                        var DBDeleteRequest = indexedDB.deleteDatabase(amsn, 1);

                        var openType = indexedDB.open("offlineIpInspect", 1);

                        openType.onsuccess = function(f) {
                            var db2 = f.target.result;
                            var tx2 = db2.transaction("offlineIpInspect", "readwrite");
                            var store2 = tx2.objectStore("offlineIpInspect");

                            var DBKeyDelete = store2.delete(parseInt(amsn));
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
        open.onsuccess = function(e) {
            var db = e.target.result;
            var tx = db.transaction(amsn, "readwrite");
            var store = tx.objectStore(amsn);

            var getCriteria = store.get("criteria");

            getCriteria.onsuccess = function(c) {
                for (var i = 0;i < getCriteria.result.criteriaDetailsResponseListDTO.length;i++) {
                    let params = {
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
                    _this.offlineIpInspectService.saveCriteriaRow(params)
                        .then(data => {
                            if (data.message) {
                                this.warningMessage = data.message;
                                angular.element('#warningMess').modal('show');
                            }
                        });
                }
            };
        };
    }

    checkRevision(amsn) {
        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        var _this = this;

        var open = indexedDB.open(amsn, 1);

        open.onsuccess = function(e) {
            var db = e.target.result;
            var tx = db.transaction(amsn, "readwrite");
            var store = tx.objectStore(amsn);

            var getIdentification = store.get("identification");

            getIdentification.onsuccess = function() {
                let request = {
                    "amSn":              getIdentification.result.amRecord.amsn,
                    "ipInspectTypeRev":  getIdentification.result.amRecord.ipInspectTypeRev,
                    "loginId":           _this.userData.loginId,
                    "businessUnit":      getIdentification.result.amRecord.businessUnit,
                    "ipInspectTypeCode": getIdentification.result.amRecord.ipInspectType,
                    "lockRecord":        false
                };
                if (request.amSn && request.ipInspectTypeRev && request.loginId && request.businessUnit && request.ipTypeCode) {
                    _this.offlineIpInspectService.getIpInspectIdentificationData(request)
                        .then(data => {
                            $log.info('Received: ', data);
                            if (data.message && data.messageType == 'ERROR') {
                                _this.$state.go('error', { "data": data.message });
                            } else {
                                if (data.amRecord.revision <= getIdentification.result.amRecord.revision) {
                                    _this.saveCriteriaRows(amsn);
                                    _this.saveRecord(amsn);
                                } else {
                                    if (confirm('Current version of ip record is newer then offline version. Would you like to append ip record?')) {
                                        _this.appendResultText(amsn);
                                        _this.$state.go("app.ipinspect.ipinspectlist");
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
        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        var _this = this;

        var open = indexedDB.open(amsn, 1);

        open.onsuccess = function(e) {
            var db = e.target.result;
            var tx = db.transaction(amsn, "readwrite");
            var store = tx.objectStore(amsn);

            var getCriteria = store.get("criteria");

            getCriteria.onsuccess = function() {
                var q = 0;
                for (var i = 0;i < getCriteria.result.criteriaDetailsResponseListDTO.length;i++) {
                    //get updated Memo
                    let resultMemoReqDto = {
                        "mtsn":         getCriteria.result.criteriaDetailsResponseListDTO[q].memo.resultMtsn,
                        "businessUnit": getCriteria.result.ipInspectRecord.businessUnit
                    };
                    if (resultMemoReqDto.mtsn != null && resultMemoReqDto.mtsn != 0) {
                        _this.offlineIpInspectService.getMemoText(resultMemoReqDto)
                            .then(data => {
                                var appendedMemo = data.text;
                                var timestamp = "<" + _this.userData.loginId + "> on " + Date();
                                appendedMemo = timestamp + "\n" + getCriteria.result.criteriaDetailsResponseListDTO[q].memo.resultText + "\n---\n" + appendedMemo;

                                data = getCriteria.result;
                                data.criteriaDetailsResponseListDTO[q].memo.resultText = appendedMemo;

                                var tx2 = db.transaction(amsn, "readwrite");
                                var store2 = tx2.objectStore(amsn);

                                // var updateResultText = store2.put(data, "criteria");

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

    unlockIpInspect(cleanup) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "amSn":         this.amsn
        };
        this.dataService.unlockIpInspect(params, cleanup);
    }
}

export default OfflineIpInspectController;

