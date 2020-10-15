// LINT_TAG 3840E4A79948FED3251CEB752394800C55E154215F4191C8C9100ADE97305367
'use strict';
import $log from 'hlog';
import MotdController from '../motd.controller';
import { popTheMotdPopUp } from '../motdPopUp/motdPopUp.controller';

class MotdDetailController extends MotdController {
    constructor(motdDetailService, dataService, $state, motdDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("motdDetail", motdDetailService, dataService, $state, motdDomain, $stateParams, $q, $scope,  $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.motdDetailService = motdDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.timeout = $timeout;
        this.getCaPwadmin();
        this.getNcPwadmin();
        this.getApqPwAdmin();
        this.getAllGtPwadminList();
        let self = this;

        $scope.$on('MOTD_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.selectedRow);
        });

        $scope.$on('CANCEL_MOTD_CHANGES', function() {
            self.changeRecordTo(self.domain.selectedRow);
        });

        $scope.$on('DELETE_MOTD_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.selectedRow);
        } );

        $scope.$on('SAVE_MOTD_CHANGES', (event) => {
            this.saveData();
        });
    }

    getCaPwadmin() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getCaPwAdmin(params).then(data => {
            $log.info('get pwadmin: ', data);
            if (data.data.message) {
                let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.caPwAdmin = data.data.caPwadmin;
                if (this.caPwAdmin.modSpecificMotd != "T") {
                    this.caModSpecificMotd = true;
                }
            }
        });
    }

    getNcPwadmin() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getNcPwAdmin(params).then(data => {
            $log.info('get pwadmin: ', data);
            if (data.data.message) {
                let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ncPwAdmin = data.data.ncPwAdmin;
                if (this.ncPwAdmin.modSpecificMotd != "T") {
                    this.ncModSpecificMotd = true;
                }
            }
        });
    }

    getApqPwAdmin() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getApqPwAdmin(params).then(data => {
            $log.info('get pwadmin: ', data);
            if (data.data.message) {
                let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqPwadmin = data.data.apqPwadmin;
                if (this.apqPwadmin.modSpecificMotd != "T") {
                    this.apqModSpecificMotd = true;
                }
            }
        });
    }

    getAllGtPwadminList() {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "securityGroupList": this.userData.securityGroups
        };
        this.motdDetailService.getAllGtPwadminList(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] || data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.isGtMotdEnabled = data.gtMotdEnabled;
            }
            this.changeRecordTo(this.domain.selectedRow);
            this.toggledCheck = true;
        });
    }

    changeRecordTo(record) {
        this.timeout(() => {
            if (this.objectIsEmpty(record)) {
                record = {};
            }
            record.expireDate = this.frmtDateToDate(record.expireDate);
            this.record = angular.copy(record);
            this.record.isScreenReadOnly = this.record.businessUnit != this.userData.businessUnit || this.domain.readOnly;
            this.loadMotdMemo(this.record.motdMtsn);
            this.recordIsReadOnly = (this.record.appliesToGt == "T" || this.record.appliesToGt == true) && !this.isGtMotdEnabled;
            this.initializeAttachmentBar();
        }, 0);
    }

    valueChanged() {
        this.recordIsEdited();
    }

    motdTextUpdated() {
        this.record.commentsUpdated = true;
        this.valueChanged();
    }

    initializeAttachmentBar() {
        this.motdAttachmentSettings = {
            "isViewOnly":          this.record.businessUnit != this.userData.businessUnit || this.domain.readOnly || this.recordIsReadOnly,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.record.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.motdAttachmentSettings);
    }

    saveMotdAttachment(attachmentGrp) {
        this.record.attachmentGrp = attachmentGrp;
        this.valueChanged();
    }

    saveData() {
        let params = {
            "motd": {
                ...this.record,
                "readEveryLogin":  this.record.readEveryLogin == true ? 'T' : 'F',
                "expireDate":      this.record.expireDate,
                "appliesToAc":     this.record.appliesToAc == true ? 'T' : 'F',
                "appliesToCa":     this.record.appliesToCa == true ? 'T' : 'F',
                "appliesToGt":     this.record.appliesToGt == true ? 'T' : 'F',
                "appliesToIp":     this.record.appliesToIp == true ? 'T' : 'F',
                "appliesToNc":     this.record.appliesToNc == true ? 'T' : 'F',
                "appliesToRi":     this.record.appliesToRi == true ? 'T' : 'F',
                "appliesToSn":     this.record.appliesToSn == true ? 'T' : 'F',
                "appliesToSpc":    this.record.appliesToSpc == true ? 'T' : 'F',
                "appliesToSr":     this.record.appliesToSr == true ? 'T' : 'F',
                "appliesToAm":     this.record.appliesToAm == true ? 'T' : 'F',
                "appliesToCh":     this.record.appliesToCh == true ? 'T' : 'F',
                "appliesToTm":     this.record.appliesToTm == true ? 'T' : 'F',
                "appliesToDm":     this.record.appliesToDm == true ? 'T' : 'F',
                "appliesToDmv":    this.record.appliesToDmv == true ? 'T' : 'F',
                "appliesToSpr":    this.record.appliesToSpr == true ? 'T' : 'F',
                "appliesToSfe":    this.record.appliesToSfe == true ? 'T' : 'F',
                "dmvUnrestricted": this.record.dmvUnrestricted == true ? 'T' : 'F',
                "gMotdExt":        this.getParamForExtensionToSave(this.record)
            }
        };
        delete params.motd.expireDateValue;
        params.motd.expireDate = this.dateToFrmtDate(params.motd.expireDate);
        this.motdDetailService.saveOrUpdateMotd(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.motd) {
                let motd = data.motd;
                //motd.expireDateValue = this.dateToFrmtDate(motd.expireDate);
                motd.expireDate = this.frmtDateToDate(motd.expireDate);
                motd.readEveryLogin = motd.readEveryLogin == 'T' ? true : false;
                motd.appliesToAc = motd.appliesToAc == 'T' ? true : false;
                motd.appliesToCa = motd.appliesToCa == 'T' ? true : false;
                motd.appliesToGt = motd.appliesToGt == 'T' ? true : false;
                motd.appliesToIp = motd.appliesToIp == 'T' ? true : false;
                motd.appliesToNc = motd.appliesToNc == 'T' ? true : false;
                motd.appliesToRi = motd.appliesToRi == 'T' ? true : false;
                motd.appliesToSn = motd.appliesToSn == 'T' ? true : false;
                motd.appliesToSpc = motd.appliesToSpc == 'T' ? true : false;
                motd.appliesToSr = motd.appliesToSr == 'T' ? true : false;
                motd.appliesToAm = motd.appliesToAm == 'T' ? true : false;
                motd.appliesToCh = motd.appliesToCh == 'T' ? true : false;
                motd.appliesToTm = motd.appliesToTm == 'T' ? true : false;
                motd.appliesToDm = motd.appliesToDm == 'T' ? true : false;
                motd.appliesToSpr = motd.appliesToSpr == 'T' ? true : false;
                motd.appliesToSfe = motd.appliesToSfe == 'T' ? true : false;
                motd.dmvUnrestricted = motd.dmvUnrestricted == 'T' ? true : false;
                motd.appliesToDmv = motd.appliesToDmv == 'T' ? true : false;
                this.processResponseExtensionForUI(motd);
                let index = this.domain.originalGridData.findIndex(row => row.gmotdPk == motd.gmotdPk);
                if (index != -1) {
                    this.domain.originalGridData[index] = motd;
                } else {
                    this.domain.currentMotdGridResults.push(motd);
                }

                index = this.domain.currentMotdGridResults.findIndex(row => row.gmotdPk == motd.gmotdPk);
                if (index != -1) {
                    this.domain.currentMotdGridResults[index] = motd;
                } else {
                    this.domain.currentMotdGridResults.push(motd);
                    this.domain.currentRecordIndex = this.domain.currentMotdGridResults.length - 1;
                }

                this.domain.selectedRow = motd;
                this.changeRecordTo(this.domain.selectedRow);
                this.clearDomainFlags();
            }
        });
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if (goingToState == "app.motd.motddetail") {
            return false;
        }
        return true;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.recordEdited && this.checkGoingToStateToSaveModifiedData()) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    popMotd() {
        this.motdPopUpLoaded = true;
        let popupList = [];
        popupList.push(this.record);
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#popMotdModal').modal('show');
            popTheMotdPopUp(this, popupList);
        }, 0);
    }

    loadMotdMemo(motdData) {
        if (motdData) {
            let motdTextParams = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         motdData,
                "businessUnit": this.userData.businessUnit
            };

            this.dataService.getMemoText( motdTextParams )
                .then( data => {
                    this.record.motdCommentText = data.data.text;
                } );
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 500;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.motdTextUpdated();
                }
            });
        };
        editorConfig.bindingOptions = {
            "value":    'vm.record.motdCommentText',
            "readOnly": 'vm.record.isScreenReadOnly || vm.recordIsReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    checkAll() {
        this.record.appliesToAc = true;
        this.record.appliesToAm = true;
        this.record.appliesToCa = true;
        this.record.appliesToCh = true;
        this.record.appliesToDm = true;
        this.record.appliesToGt = true;
        this.record.appliesToIp = true;
        this.record.appliesToNc = true;
        this.record.appliesToRi = true;
        this.record.appliesToSn = true;
        this.record.appliesToSpc = true;
        this.record.appliesToSr = true;
        this.record.appliesToTm = true;
        this.record.appliesToSfe = true;
        this.record.gMotdExt.appliesToApq = true;
        this.toggledCheck = false;
        this.valueChanged();
        //this.record.appliesToSpr = true;
    }

    uncheckAll() {
        this.record.appliesToAc = false;
        this.record.appliesToAm = false;
        this.record.appliesToCa = false;
        this.record.appliesToCh = false;
        this.record.appliesToDm = false;
        this.record.appliesToGt = false;
        this.record.appliesToIp = false;
        this.record.appliesToNc = false;
        this.record.appliesToRi = false;
        this.record.appliesToSn = false;
        this.record.appliesToSpc = false;
        this.record.appliesToSr = false;
        this.record.appliesToTm = false;
        this.record.appliesToSfe = false;
        this.record.gMotdExt.appliesToApq = false;
        this.toggledCheck = true;
        this.valueChanged();
        //this.record.appliesToSpr = false;
    }
}

export default MotdDetailController;
