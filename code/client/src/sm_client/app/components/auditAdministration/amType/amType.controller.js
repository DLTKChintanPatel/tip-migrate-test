// LINT_TAG A8F4738360C6B79D01565E861398C9567E5DA7BE08AC3A3650EF61EDE186DC8B
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class AmTypeController extends ComponentController {
    constructor(name, amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = amTypeDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.amTypeService = amTypeService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        this.domain.allAttachmentBarSettings = [];

        if (this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.AMfrmAmType472 && this.userData.menuAccessMap.AMfrmAmType472.accessType && this.domain.currentSelectedRecord && (this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit)) {
            this.isScreenReadOnly = this.userData.menuAccessMap.AMfrmAmType472.accessType == 'E' ? false : true;
        } else {
            this.isScreenReadOnly = true;
        }
        this.domain.isScreenReadOnly = this.isScreenReadOnly;

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("AmType tip:logout");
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

        super.activate();
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setScreenAccess();
        this.domain.isScreenReadOnly = this.isScreenReadOnly;
        this.Scope.$broadcast('AM_TYPE_RECORD_CHANGED');
    }

    setScreenAccess() {
        if (this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.AMfrmAmType472 && this.userData.menuAccessMap.AMfrmAmType472.accessType && this.domain.currentSelectedRecord && (this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit)) {
            this.isScreenReadOnly = this.userData.menuAccessMap.AMfrmAmType472.accessType == 'E' ? false : true;
        } else {
            this.isScreenReadOnly = true;
        }
    }

    firstRecord() {
        if (this.domain.amTypeGridResults && this.domain.amTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.amTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    prevRecord() {
        if (this.domain.amTypeGridResults && this.domain.amTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.amTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.amTypeGridResults && this.domain.amTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.amTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.amTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.amTypeGridResults && this.domain.amTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.amTypeGridResults.length - 1;
            this.setRecord(this.domain.amTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.updateSaveAmTypeRecord());
        }
    }

    updateSaveAmTypeRecord() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            const params = {
                "amType":         this.domain.currentSelectedRecord,
                "isDeleting":     false,
                "businessUnit":   this.userData.businessUnit,
                "memoText":       this.domain.memoText,
                "memoTextEdited": this.domain.memoTextEdited
            };

            return this.amTypeService
                .updateSaveAmTypeRecord(params)
                .then(data => {
                    if (data.message) {
                        if (data.message === 'USE_AM_TYPE_HISTORY') {
                            this.warningYesNoMessage = this.vari[0].USE_AM_TYPE_HISTORY;
                            angular.element( '#amTypeYesNoParentWarningModal' ).modal( 'show' );
                        } else {
                            this.warningMessage = this.vari[0][data.message] || data.message;
                            angular.element('#amTypeWarningModal').modal('show');
                        }
                    } else {
                        if (this.domain.newRecord) {
                            this.domain.amTypeGridData = this.domain.amTypeGridData.filter(row => row.amTypePk > 0);
                            this.domain.amTypeGridData.push(data.amType);
                            this.domain.amTypeGridOriginalData = angular.copy(this.amTypeGridData);
                            this.domain.amTypeGridResults.push(data.amType);
                            this.domain.currentRecordIndex = this.domain.amTypeGridResults.length - 1;
                            this.domain.currentSelectedRecord = data.amType;
                        } else {
                            let index = this.domain.amTypeGridData.indexOf(this.domain.currentSelectedRecord);
                            if (index != -1) {
                                this.domain.amTypeGridData[index] = data.amType;
                            }
                            this.domain.amTypeGridResults[this.domain.currentRecordIndex] = data.amType;
                            this.domain.amTypeGridOriginalData = angular.copy(this.amTypeGridData);
                            this.domain.currentSelectedRecord = data.amType;
                        }
                        this.Scope.$broadcast('SAVE_CONFIGURATION');
                        this.domain.clearFlags();
                    }
                });
        });
    }

    openDeleteConfirmModal() {
        if ( !this.domain.newRecord && this.domain.currentSelectedRecord ) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            angular.element( '#amTypeYesNoParentWarningModal' ).modal( 'show' );
        }
    }

    softWarningMessageClickYes() {
        switch (this.warningYesNoMessage) {
            case this.vari[0].DELETE_RECORD_CONFIRM:
                this.deleteAmTypeRecord();
                break;
            case this.vari[0].USE_AM_TYPE_HISTORY:
                this.reactivateAmTypeRecord();
                break;
        }
    }

    deleteAmTypeRecord() {
        const params = {
            "amType":         this.domain.currentSelectedRecord,
            "isDeleting":     true,
            "businessUnit":   this.userData.businessUnit,
            "memoText":       this.domain.memoText,
            "memoTextEdited": this.domain.memoTextEdited
        };

        return this.amTypeService
            .updateSaveAmTypeRecord(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    angular.element('#amTypeWarningModal').modal('show');
                } else {
                    this.domain.amTypeGridData.splice(this.domain.amTypeGridData.indexOf(this.domain.currentSelectedRecord), 1);
                    this.domain.amTypeGridResults.splice(this.domain.amTypeGridResults.indexOf(this.domain.currentSelectedRecord), 1);
                    if (this.domain.amTypeGridResults.length) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.amTypeGridResults[0];
                    }
                    this.domain.clearFlags();
                    this.$state.go('app.amtype.amtypelist');
                }
            });
    }

    reactivateAmTypeRecord() {
        const params = {
            "amType":         this.domain.currentSelectedRecord,
            "histReactivate": true,
            "businessUnit":   this.userData.businessUnit,
            "memoText":       this.domain.memoText,
            "memoTextEdited": this.domain.memoTextEdited
        };

        return this.amTypeService
            .updateSaveAmTypeRecord(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    angular.element('#amTypeWarningModal').modal('show');
                } else {
                    this.domain.amTypeGridData.push(data.amType);
                    this.domain.amTypeGridOriginalData = angular.copy(this.amTypeGridData);
                    this.domain.amTypeGridResults.push(data.amType);
                    this.domain.currentRecordIndex = this.domain.amTypeGridResults.length - 1;
                    this.domain.currentSelectedRecord = data.amType;
                    this.domain.clearFlags();
                }
            });
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.clearFlags();
            this.domain.amTypeGridData = angular.copy(this.domain.amTypeGridOriginalData);
            this.domain.localizationService.cancelChanges();
            this.setRecord(this.domain.amTypeGridData[this.domain.currentRecordIndex]);
        });
    }

    createNewAmType() {
        this.domain.newRecord = true;
        const newAuditType = {
            "amTypePk":                  0,
            "auditTypeCode":             '',
            "typeDesc":                  '',
            "businessUnit":              this.userData.businessUnit,
            "schedDateRelTo":            'C',
            "alwDateInspEdit":           'F',
            "statusRequired":            'F',
            "pventClsWOpnCa":            'F',
            "vupdateResults":            'M',
            "lockFactoryFld":            'F',
            "lockProjectFld":            'F',
            "resetEscIfReassign":        'T',
            "allowCompleteWithoutCa":    'N',
            "attachmentGrp":             0,
            "typeCostPopup":             'N',
            "popupComplete":             'F',
            "lockDateCompleted":         'T',
            "passCritInstToCa":          'T',
            "reqPassFail":               'N',
            "clearSupplier":             'F',
            "clearProject":              'F',
            "clearLocation":             'F',
            "clearFactory":              'F',
            "programValidate":           'O',
            "customerValidate":          'O',
            "lockSiteCode":              'F',
            "clearSiteCode":             'F',
            "reqSupSiteCode":            'F',
            "useTypeToCaTypeRel":        'F',
            "forceSummary":              'F',
            "alwDateCompleteEdit":       'F',
            "showAuditScoring":          'O',
            "activateScheduleComments":  'F',
            "reqApprovalBeforeComplete": 'F',
            "fracasValidate":            'O',
            "siteCodeValidate":          'O',
            "locationValidate":          'O',
            "supplierValidate":          'O',
            "projectValidate":           'O',
            "processValidate":           'O',
            "factoryValidate":           'O',
            "commodityValidate":         'O',
            "partgroupValidate":         'O',
            "pnValidate":                'O',
            "showTabProcessCode":        'T',
            "showTabCommCode":           'T',
            "showTabPartGroup":          'T',
            "showTabPartNumber":         'T',
            "auditGrpOrder":             1,
            "procGrpOrder":              2,
            "pgrpGrpOrder":              3,
            "commGrpOrder":              4,
            "specGrpOrder":              5,
            "amTypeExt":                 {
                "amTypePk":             0,
                "auditTypeCode":        '',
                "businessUnit":         this.userData.businessUnit,
                "notiTempltAssigned":   '',
                "notiTempltAudited":    '',
                "notiTempltWarnUser":   '',
                "notiTempltEscalation": ''
            }

        };

        this.domain.amTypeGridData.push(newAuditType);
        this.domain.currentSelectedRecord = newAuditType;
        this.domain.currentRecordIndex = this.domain.amTypeGridData.length - 1;
        this.dataChanged();
        this.$state.go('app.amtype.amtypeactivation');
    }

    dataChanged() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    toggleHistory() {
        this.domain.showHistory = !this.domain.showHistory;
        this.loadAuditTypeListGridData().then(() => {
            this.Scope.$broadcast('AM_SHOW_HISTORY_CHANGED');
        });
    }

    loadAuditTypeListGridData() {
        let dataPromise;
        if (!this.domain.showHistory) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            dataPromise = this.amTypeService.getAmTypeCurrentList(params);
        } else {
            const params = {
                "auditTypeCode": this.domain.currentSelectedRecord.auditTypeCode,
                "businessUnit":  this.userData.businessUnit
            };
            dataPromise = this.amTypeService.getAuditTypeHistory(params);
        }

        return dataPromise.then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.amTypes && data.amTypes.length > 0) {
                    this.domain.amTypeGridData = data.amTypes;
                    this.domain.currentSelectedRecord = this.domain.amTypeGridData[0];
                    this.domain.currentRecordIndex = 0;
                } else {
                    this.domain.amTypeGridData = [];
                    this.domain.currentSelectedRecord = {};
                    this.domain.currentRecordIndex = -1;
                }
                this.domain.amTypeGridOriginalData = angular.copy(this.domain.amTypeGridData);
                this.domain.firstLoad = true;
            }
        });
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                const goingToState = super.getGoingToState();
                $log.info( "goingtostate=", goingToState );
                const shouldPreventStateChange =  (this.domain.recordEdited || this.isLanguageEdited()) &&
                    (!goingToState.startsWith('app.amtype') || goingToState === 'app.amtype.amtypelist');
                if ( shouldPreventStateChange ) {
                    event.preventDefault();
                    if (!this.domain.saveDataWarningModalActive) {
                        this.domain.saveDataWarningModalActive = true;
                        this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => this.domain.saveDataWarningModalActive = false);
                    }
                }
                doLogout = false;

                break;
            }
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

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    disablePrevRecord() {
        return this.domain.currentRecordIndex == 0 || this.domain.amTypeGridResults.length == 0;
    }

    disableNextRecord() {
        return this.domain.currentRecordIndex == this.domain.amTypeGridResults.length - 1 || this.domain.amTypeGridResults.length == 0;
    }
}

export default AmTypeController;
