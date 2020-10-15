// LINT_TAG A18C380D73C2E1F515407221C659229B4CAAFF320CE822A5E73684849F7D4498
'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import lodash from 'lodash';
class OfflineIpInspectController extends IpInspectController {
    constructor(offlineIpInspectService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService) {
        super('offlineIpInspect', dataService, ipinspectdomain, offlineIpInspectService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.offlineIpInspectService = offlineIpInspectService;
        this.isRecordViewOnly = false;
        this.userData = this.dataService.getUser().getUserData();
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
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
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
        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        var ipsn = $('#ipsn').val();
        var open = indexedDB.open(ipsn, 1);

        let self = this;
        open.onsuccess = function(e) {
            var db = e.target.result;
            var tx = db.transaction(ipsn, "readwrite");
            var store = tx.objectStore(ipsn);

            var getInspectionDetail = store.get("inspectDetails");
            getInspectionDetail.onsuccess = function () {
                self.inspectionData = getInspectionDetail.result;
                self.ipType = self.inspectionData.ipTypeObj;
                var rows = self.inspectionData.specificCriteriaDTOList;
                self.validateCriteria(rows, self).then( data => {
                    $log.info("data: ", data);
                    var saveDefer = self.saveMultiRow( rows );
                    saveDefer.then( () => {
                        if (self.inspectionData.nonconformanceListDto && self.inspectionData.nonconformanceListDto.length > 0) {
                            let params = {
                                "nonconformanceDtoList": self.inspectionData.nonconformanceListDto,
                                "businessUnit":          self.userData.businessUnit
                            };
                            self.saveCreatedNc(params, self).then(data => {
                                var DBDeleteRequest = indexedDB.deleteDatabase(ipsn, 1);

                                var openType = indexedDB.open("offlineIpInspect", 1);

                                openType.onsuccess = function(f) {
                                    var db2 = f.target.result;
                                    var tx2 = db2.transaction("offlineIpInspect", "readwrite");
                                    var store2 = tx2.objectStore("offlineIpInspect");

                                    var DBKeyDelete = store2.delete(parseInt(ipsn));
                                };
                            });
                        } else {
                            var DBDeleteRequest = indexedDB.deleteDatabase(ipsn, 1);

                            var openType = indexedDB.open("offlineIpInspect", 1);

                            openType.onsuccess = function(f) {
                                var db2 = f.target.result;
                                var tx2 = db2.transaction("offlineIpInspect", "readwrite");
                                var store2 = tx2.objectStore("offlineIpInspect");

                                var DBKeyDelete = store2.delete(parseInt(ipsn));
                            };
                        }
                    });
                }, reason => {
                    $log.info("validateCriteria reason: ", reason);
                    if (reason) {
                        self.messageDialogBoxService.show(reason, self.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            };
        };
    }

    validateCriteria (rows, self) {
        let plist = [];
        let p = self.forceDefectValidation( self, rows );
        plist.push(p);
        p = self.requireTextValidation( self, rows );
        plist.push(p);
        // p = self.requirePassFailValidation( self, rows );
        // plist.push(p);
        // p = self.measurementsValidation( self, rows );
        // plist.push(p);
        // p = self.duplicateSnCheckValidation( self );
        // plist.push(p);
        return Promise.all(plist);
    }

    forceDefectValidation (self, rows) {
        //Force Defect Code For Failed Criteria
        return new Promise( ( resolve, reject ) => {
            if ( self.ipType.frcDefectCodeFailCrit == "M" || self.ipType.frcDefectCodeFailCrit == "P" ) {
                self.ipInspectInspectWarningData = [];

                for ( var i = 0; i < rows.length; i++) {
                    if ( rows[i].operationStatus == 'FAIL' && rows[i].defectCode == null ) {
                        self.ipInspectInspectWarningData = rows[i].critCode;
                    }
                }

                if ( self.ipInspectInspectWarningData.length > 0 && self.ipType.frcDefectCodeFailCrit == "M" ) {
                    let message = self.vari[0].ENTER_DEFECT_ON_FAILED_CRITERIA.replace( "%1%", self.ipInspectInspectWarningData );
                    self.messageDialogBoxService.show(message, self.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                            resolve( true );
                        } else {
                            reject( "" );
                        }
                    });
                } else if ( self.ipInspectInspectWarningData.length > 0 && self.ipType.frcDefectCodeFailCrit == "P" ) {
                    let message = self.vari[0].DEFECT_CODE_HAS_NOT_BEEN_ENTERED_ON_THE_FAILED_CRITERIA.replace( "%1%", self.ipInspectInspectWarningData );
                    reject( message );
                } else {
                    resolve( true );
                }
            } else {
                resolve( true );
            }
        });
    }

    requireTextValidation (self, rows) {
        //Require Text to be entered in results feild
        return new Promise( ( resolve, reject ) => {
            self.ipInspectInspectWarningData = [];

            for ( var i = 0; i < rows.length; i++) {
                if ( rows[i].result == '' || rows[i].result == null ) {
                    self.ipInspectInspectWarningData = rows[i].critCode;
                }
            }

            if ( self.ipType.reqResultText == "M" && self.ipInspectInspectWarningData.length > 0 ) {
                let message = self.vari[0].RESULT_TEXT_NOT_ENTERED_ON_CRITERIA.replace( "%1%", self.ipInspectInspectWarningData );
                self.messageDialogBoxService.show(message, self.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                        resolve( true );
                    } else {
                        reject( "" );
                    }
                });
            } else if ( self.ipType.reqResultText == "P" && self.ipInspectInspectWarningData > 0 ) {
                let message = self.vari[0].ENTER_RESULT_TEXT_FOR_CRITERIA.replace( "%1%", self.ipInspectInspectWarningData );
                reject( message );
            } else {
                resolve( true );
            }
        });
    }

    // duplicateSnCheckValidation (self) {
    //     //Duplicate SN Check on Crit
    //     return new Promise( ( resolve, reject ) => {
    //         self.ipInspectInspectWarningData = [];
    //         if ( self.inspectionData.ipRec.isSerialized == 'T' ) {
    //             if ( self.inspectionData.specificCriteriaDTOList.length > 2 ) {
    //                 for ( let i = 0; i <= self.ipInspectInspectionGridData.length - 1; i++ ) {
    //                     for ( let a = 1; a <= self.ipInspectInspectionGridData.length - 1; a++ ) {
    //                         if ( self.ipInspectInspectionGridData[i].pk == self.ipInspectInspectionGridData[a].pk && i != a) {
    //                             if ( self.ipInspectInspectionGridData[i].serialNumber && self.ipInspectInspectionGridData[a].serialNumber && self.ipInspectInspectionGridData[i].serialNumber == self.ipInspectInspectionGridData[a].serialNumber && self.ipInspectInspectionGridData[i].piece != self.ipInspectInspectionGridData[a].piece ) {
    //                                 self.ipInspectInspectWarningData.push( self.ipInspectInspectionGridData[i].serialNumber );
    //                             }
    //                         }
    //                     }
    //                 }
    //             }
    //         }
    //         var warningmess = [];
    //         $.each( self.ipInspectInspectWarningData, function ( j, col ) {
    //             if ( $.inArray( col, warningmess ) === -1 ) {
    //                 warningmess.push( col );
    //             }
    //         } );
    //         self.ipInspectInspectWarningData = warningmess;
    //         if ( self.ipInspectInspectWarningData.length > 0 ) {
    //             let message = self.vari[0].SERIAL_NUMBER_RECORDED_ON_CRITERIA_WITH_DIFFERENT_PIECE_NUMBER.replace( "%1%", self.ipInspectInspectWarningData );
    //             reject( message );
    //         } else {
    //             resolve( true );
    //         }
    //     });
    // }

    saveMultiRow ( rowData ) {
        $log.info( 'saveMultiRow' );

        let saveInspectionRowRequestDTO = {
            "ipsn":                this.inspectionData.ipRec.ipsn,
            "businessUnit":        this.inspectionData.ipRec.businessUnit,
            "isCompleting":        false,
            "isSaving":            false,
            "isCriteriaRowSaving": false,
            "inspStatus":          this.inspectionData.ipRec.inspStatus,
            "qtyAccepted":         this.inspectionData.ipRec.qtyAccepted,
            "qtyRejected":         this.inspectionData.ipRec.qtyScrap,
            "qtyMrb":              this.inspectionData.ipRec.qtyMrb,
            "whoModified":         this.userData.loginId,
            //dateModified: null,
            "hostOrderNumber":     this.inspectionData.ipRec.hostOrganization,
            "ipCrit":              [],
            "serialNumbers":       this.inspectionData.serialList,
            "inspBy":              this.inspectionData.ipRec.inspBy,
            "isUpdatingOperation": true,
        };

        for ( let i = 0;i < rowData.length; i++ ) {
            if ( rowData[i] ) {
                var saveChecks = {
                    "isNewCriteriaRow":             false,
                    "isNewMeasurement":             false,
                    "isTextRevised":                false,
                    "isBlankInstRevised":           false,
                    "isSuppressedCriteriaClearing": false
                };
                if ( !rowData[i].isNewCriteriaRow ) {
                    rowData[i].isNewCriteriaRow = false;
                }
                if ( !rowData[i].isNewMeasurement ) {
                    rowData[i].isNewMeasurement = false;
                }
                if ( !rowData[i].isTextRevised ) {
                    rowData[i].isTextRevised = false;
                }
                if ( !rowData[i].isBlankInstRevised ) {
                    rowData[i].isBlankInstRevised = false;
                }
                if ( !rowData[i].isSuppressedCriteriaClearing ) {
                    rowData[i].isSuppressedCriteriaClearing = false;
                }

                this.processResultsRemarks( rowData[i] );

                saveInspectionRowRequestDTO.isCriteriaRowSaving = true;

                rowData[i] = lodash.merge( {}, saveChecks, rowData[i] ); //set some defaults.
                saveInspectionRowRequestDTO.ipCrit.push( rowData[i] );
            }
            $log.info( 'this.saveInspectionRowRequestDTO', saveInspectionRowRequestDTO );
            //$log.info('this.rowDelta', this.rowDelta); //could be useful
        }

        return this.offlineIpInspectService.ipInspectionSave( saveInspectionRowRequestDTO ).then( result =>{
            this.domain.ipSelectRow = {
                "ipRecordPk": this.inspectionData.ipRec.ipRecordPk
            };
            this.$state.go( 'app.ipinspect.ipinspectinspect', {} );
        } );
    }

    processResultsRemarks ( rowData ) {
        rowData.isTextRevised = true;
        //set text to all other criteria lines?  Work around for master/detail issue.
        var critList = this.inspectionData.specificCriteriaDTOList.filter( c =>{
            return ( c.pk === rowData.pk ) && ( c.critSN === rowData.critSN ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.result = rowData.result;
        } );
    }

    saveCreatedNc(nonconformanceDtoList, self) {
        return self.dataService.nonconformanceCreateMultipleFromLinked( nonconformanceDtoList ).then( data =>{
            if ( data.data.message ) {
                self.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.data.ncList && data.data.ncList.length > 0 ) {
                let failedNc = data.data.ncList.filter(nc => nc.message);
                if ( failedNc && failedNc.length > 0) {
                    self.messageDialogBoxService.show(failedNc[0].message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        } );
    }
}

export default OfflineIpInspectController;

