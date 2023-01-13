// LINT_TAG 90C622FF27C3195C5CA698A82F7C2630ABB47A0944AE014B4542D13560ACC0C2
'use strict';
import $log from 'hlog';
import dmProcessController from '../dmProcess.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance } from '../../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class DmApprovalsController extends dmProcessController {
    constructor( dmApprovalsService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, notificationService) {
        super( 'dmApprovals', dmApprovalsService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, notificationService);
        this.stateName = $state.current.name;
        this.scope = $scope;
        this.stateName = $state.current.name;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.dmApprovalsService = dmApprovalsService;
        this.$scope = $scope;
        this.$compile = $compile;
        this.disObsoleteBtn(false);
        this.dmApprovalsGridContainer = 'dmApprovalsGridContainer';
        this.todayDate = new Date();
        this.parentScope = $scope.$parent.$parent.vm;
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.defaultContacts = [];
        this.dmApprovalsgridCanEdit = false;
        this.changeAppr = {};
        this.domain.sName = $state.current.name;
        this.nextOrder = 0;
        this.yesApprAction = () => {
            angular.element('#warningMessYesNoDmAppr').modal('hide');
        };
        this.noApprAction = () => {
            angular.element('#warningMessYesNoDmAppr').modal('hide');
        };
        let self = this;

        if (this.vari) {
            this.dmApprovalsGridConfig = this.getApprovalsGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.dmApprovalsGridConfig = self.getApprovalsGridConfig(self.vari);
            });
        }
        $scope.$on('tip:logout', () => {
            $log.info("dmApprovals tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        $scope.$on('SELECTED_ROW_CHANGED', () => {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });

        this.activate();
    }

    activate() {
        super.activate();
        this.deployAttachBars();
        this.checkRecordLockStatus(this.domain.dmData.dmRecord.dmsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && this.domain.lockedByOther ) {
                    this.setScreenViewOnly(true);
                    if (data.lockedBy != this.userData.loginId) {
                        let warningMessage = this.generateRecordLockInfoMessage(data);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.notificationService) {
                        this.notificationService.subscribe("DM" + this.domain.dmData.dmRecord.dmsn + this.userData.businessUnit, this);
                    }
                }
            }
        });
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts(this.domain.dmData);
        }
        this.applyMenuItemAccess();
        this.setApprovalData();
    }

    deployAttachBars() {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "DM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.updatecommentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "DM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.commentsAttachSettings);
        this.setupAttachBars(this.updatecommentsAttachSettings);
        this.domain.allAttachmentBarSettings = [ this.updatecommentsAttachSettings ];
    }

    applyMenuItemAccess() {
        if (this.userData.menuAccessMap.DMtsApprovals659 && this.userData.menuAccessMap.DMtsApprovals659.accessType === "E"
        && this.domain.screenViewOnly == false && this.hasTypeEditAccess()) {
            this.isStatusViewOnly = false;
        } else {
            this.isStatusViewOnly = true;
        }
    }

    getApprovalsGridConfig(vari) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmApprovalsService.getApprovalsGridColumns(vari[0], this.$scope, this.$compile);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.sorting =  {
            "mode": 'none'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedRowData = e.data;
                this.selectedRowIndex = e.rowIndex;
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.dmApprovalsGridContainer);
            if (dataGrid) {
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0  && !this.selectedRowIndex) {
                    e.component.selectRowsByIndexes(0);
                    this.selectedRowData = e.component.getSelectedRowsData(0)[0];
                    this.selectedRowIndex = 0;
                } else {
                    this.selectedRowData = e.component.getSelectedRowsData( 0 )[0];
                }
            }
            if ( this.domain.pwAdmin.alwApprGroupAdd == "T" ) {
                this.initDragging( e.element, this );
            }
        };
        gridConfig.forceIsoDateParsing = false;
        gridConfig.onRowPrepared = (e) => {
            $log.info('rowPrepared', e);
            if (e.rowType != 'data') {
                return;
            }
            e.rowElement.addClass('myRow').data('keyValue', e.key);
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    addRequirement() {
        this.domain.findFormLoaded.tipreassigneefindform = true;
        this.timeout(() => {
            this.addApprovalGrp = true;
            openPersonApprovalGroupModal(this, "DM_APPROVALS");
        }, 0);
    }

    //add requirement click ok
    approvalGroupClickOk(newWhoResp) {
        this.incrementOrd();
        let params = {
            "dmsn":           this.domain.dmData.dmRecord.dmsn,
            "docRev":         this.domain.dmData.dmRecord.docRev,
            "approvedBy":     null,
            "businessUnit":   this.userData.businessUnit,
            "datetimeAppr":   null,
            "presp":          newWhoResp,
            "asmntOrder":     this.nextOrder,
            "approvalStatus": "",
            "isNew":          true

        };
        this.saveOrUpdateDmAppr(params);
    }
    incrementOrd () {
        let orders = [];
        let  lastOrder = Math.max(...this.domain.dmData.approvals.map(item => item.asmntOrder));
        this.nextOrder = lastOrder + 1;
    }
    //mark not applicable
    yesMarkNotAppli() {
        let params = {
            "dmApprPk":       this.selectedRowData.dmApprPk,
            "dmsn":           this.domain.dmData.dmRecord.dmsn,
            "docRev":         this.domain.dmData.dmRecord.docRev,
            "approvedBy":     this.userData.loginId,
            "businessUnit":   this.selectedRowData.businessUnit,
            //"datetimeAppr": this.dateToFrmtDate(this.todayDate),
            "presp":          this.selectedRowData.presp,
            "asmntOrder":     this.selectedRowData.asmntOrder,
            "approvalStatus": 'N/A',
            "isNew":          false,

        };
        this.saveOrUpdateDmAppr(params);
    }

    //mark as approved
    markAsApproved(approval) {
        let params = {
            "dmApprPk":       this.selectedRowData.dmApprPk,
            "dmsn":           this.domain.dmData.dmRecord.dmsn,
            "docRev":         this.domain.dmData.dmRecord.docRev,
            "approvedBy":     approval,
            "businessUnit":   this.selectedRowData.businessUnit,
            //"datetimeAppr": this.dateToFrmtDate(this.todayDate),
            "presp":          this.selectedRowData.presp,
            "asmntOrder":     this.selectedRowData.asmntOrder,
            "approvalStatus": 'ACC',
            "isNew":          false
        };
        this.saveOrUpdateDmAppr(params);
    }

    //mark as reject
    markAsReject(approval) {
        let params = {
            "dmApprPk":       this.selectedRowData.dmApprPk,
            "dmsn":           this.domain.dmData.dmRecord.dmsn,
            "docRev":         this.domain.dmData.dmRecord.docRev,
            "approvedBy":     approval,
            "businessUnit":   this.selectedRowData.businessUnit,
            //"datetimeAppr": this.dateToFrmtDate(this.todayDate),
            "presp":          this.selectedRowData.presp,
            "asmntOrder":     this.selectedRowData.asmntOrder,
            "approvalStatus": 'REJ',
            "isNew":          false
        };
        this.saveOrUpdateDmAppr(params);
    }

    saveOrUpdateDmAppr(params) {
        this.dataService.saveOrUpdateDmAppr(params).then(data => {
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                if (data.data.message === "SELECT_LOGINID_OR_APPROVAL_GRP") {
                    angular.element('#warningMessDmAppr').modal('show');
                } else if (data.data.message === "DUPLICATE_LOGINID_APPROVAL_GRP") {
                    angular.element('#warningMessDmAppr').modal('show');
                } else if (data.data.message === "APPROVALS_CONTROLLED_AT_PARENT_LEVEL_WARN") {
                    params.byPassPntControl = true;
                    this.yesApprAction = () => {
                        angular.element('#warningMessYesNoDmAppr').modal('hide');
                        this.saveOrUpdateDmAppr(params);
                    };
                    this.noApprAction = () => {
                        angular.element('#warningMessYesNoDmAppr').modal('hide');
                    };
                    angular.element('#warningMessYesNoDmAppr').modal('show');
                } else if (data.data.message === "PROCESS_TO_NEXT_STATE") {
                    this.domain.dmData.approvals = data.data.dmApprGroup;
                    //reset domain copy
                    this.domain.makeDmCopy();
                    this.scope.$emit("PROCESS_DM", "PROCESS_DM");
                } else if (data.data.message === "ASSIGN_LOGIN") {
                    this.forceLoginIdOpen(data.data.loginIdList).then(loginId => {
                        params.reassignTo = loginId;
                        this.saveOrUpdateDmAppr(params);
                    });
                } else {
                    angular.element('#warningMessDmAppr').modal('show');
                }
            } else {
                this.domain.dmData.approvals = data.data.dmApprGroup;
                if (data.data.dmDocument) {
                    this.domain.dmData.dmRecord = angular.copy(data.data.dmDocument);
                }
                this.loadDMApprovalsGrid();
                //reset domain copy
                this.domain.makeDmCopy();
                if (this.selectedRowIndex + 1 < this.domain.dmData.approvals.length) {
                    this.selectedRowIndex++;
                    let gridInstance = getGridInstance(this.dmApprovalsGridContainer);
                    gridInstance.selectRowsByIndexes(this.selectedRowIndex);
                    this.selectedRowData = this.domain.dmData.approvals[this.selectedRowIndex];
                }
            }
        });
    }

    allowAddReq() {
        let disable = false;
        if (this.isStatusViewOnly) {
            disable = true;
        }
        if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus != 'WA') {
            disable = true;
        }
        if (this.domain.pwAdmin.alwApprGroupAdd != "T") {
            disable = true;
        }

        return disable;
    }

    allowNotApplicable() {
        let disable = false;
        if (this.isStatusViewOnly) {
            disable = true;
        }
        if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus != 'WA') {
            disable = true;
        }
        if (this.selectedRowData && this.domain.dmData.dmRecord) {
            if (this.selectedRowData.approvalStatus || this.selectedRowData.docRev != this.domain.dmData.dmRecord.docRev) {
                disable = true;
            }
        } else {
            disable = true;
        }

        if (this.domain.pwAdmin.apprOverride != "T") {
            disable = true;
        }

        return disable;
    }

    allowApproved() {
        let disable = false;
        if (this.isStatusViewOnly) {
            disable = true;
        }
        if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus != 'WA') {
            disable = true;
        }
        if (this.selectedRowData && this.domain.dmData.dmRecord) {
            if ( this.selectedRowData.approvalStatus || this.selectedRowData.docRev != this.domain.dmData.dmRecord.docRev) {
                disable = true;
            }
        } else {
            disable = true;
        }

        return disable;
    }

    allowReject() {
        let disable = false;
        if (this.isStatusViewOnly) {
            disable = true;
        }
        if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus != 'WA') {
            disable = true;
        }
        if (this.selectedRowData && this.domain.dmData.dmRecord) {
            if (this.selectedRowData.approvalStatus || this.selectedRowData.docRev != this.domain.dmData.dmRecord.docRev) {
                disable = true;
            }
        } else {
            disable = true;
        }

        return disable;
    }

    allowComments() {
        let disable = false;
        if (this.isStatusViewOnly) {
            disable = true;
        }
        if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus != 'WA') {
            disable = true;
        }

        return disable;
    }

    clickWarningYesAppr() {
        angular.element('#warningMessYesNoDmAppr').modal('hide');
        this.yesApprAction();
    }

    clickWarningNoAppr() {
        angular.element('#warningMessYesNoDmAppr').modal('hide');
        this.noApprAction();
    }

    markNotAppli() {
        this.warningMessage = this.vari[0].MARK_NOT_APPLICABLE_WARN;
        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
        this.yesApprAction = () => {
            angular.element('#warningMessYesNoDmAppr').modal('hide');
            this.yesMarkNotAppli();
        };
        this.noApprAction = () => {
            angular.element('#warningMessYesNoDmAppr').modal('hide');
        };
        angular.element('#warningMessYesNoDmAppr').modal('show');
    }

    markAsApprovedToggle() {
        let params = {
            "loginid":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "responsibleForAppr": this.selectedRowData.presp,
            "moduleName":         "DM"
        };
        this.validateApprovedGrp = this.dmApprovalsService.validateApprovedGrp( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( '#warningMessDmAppr' ).modal( 'show' );
                } else {
                    if ( data.isValid == true ) {
                        //current user is allowed to approve
                        this.warningMessage = this.vari[0].MARK_LINE_AS_APPROVED;
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                        this.yesApprAction = () => {
                            angular.element('#warningMessYesNoDmAppr').modal('hide');
                            this.markAsApproved(this.userData.loginId);
                        };
                        this.noApprAction = () => {
                            angular.element('#warningMessYesNoDmAppr').modal('hide');
                            this.clearChangeAppr();
                        };
                        angular.element('#warningMessYesNoDmAppr').modal('show');
                    } else if (window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
                        if (this.userData.setupObj && this.userData.setupObj.suppressSsoApproval != 'T') {
                            window.localStorage.setItem('dmApprPk', this.selectedRowData.dmApprPk);
                            window.localStorage.setItem('moduleSn', this.domain.dmData.dmRecord.dmsn);
                            window.localStorage.setItem('docRev', this.domain.dmData.dmRecord.docRev);
                            window.localStorage.setItem('approvedBy', this.userData.loginId);
                            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                            window.localStorage.setItem('presp', this.selectedRowData.presp);
                            window.localStorage.setItem('asmntOrder', this.selectedRowData.asmntOrder);
                            window.localStorage.setItem('approvalStatus', 'ACC');
                            window.localStorage.setItem('isNew', false);
                            window.localStorage.setItem('moduleName', 'DM');
                            window.localStorage.setItem('userChanged', true);
                            window.localStorage.setItem('groupId', this.selectedRowData.presp);

                            window.open("../saml/login", '_blank');
                            $('#newuserDetectMessage').modal('show');
                        } else {
                            this.warningMessage = this.vari[0].FORCE_RE_AUTHENTICATION_FOR_APPROVAL_WARNING;
                            angular.element('#warningMessDmAppr').modal('show');
                        }
                    } else {
                        this.clearChangeAppr();
                        this.changeAppr.from = "APP";
                        angular.element( '#changeApprovalModel' ).modal( 'show' );
                    }
                }
            } );
    }

    markAsRejectToggle() {
        let params = {
            "loginid":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "responsibleForAppr": this.selectedRowData.presp,
            "moduleName":         "DM"
        };
        this.validateApprovedGrp = this.dmApprovalsService.validateApprovedGrp( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( '#warningMessDmAppr' ).modal( 'show' );
                } else {
                    if ( data.isValid == true ) {
                        //current user is allowed to approve
                        this.warningMessage = this.vari[0].MARK_LINE_AS_REJECT;
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                        this.yesApprAction = () => {
                            angular.element('#warningMessYesNoDmAppr').modal('hide');
                            this.markAsReject(this.userData.loginId);
                        };
                        this.noApprAction = () => {
                            angular.element('#warningMessYesNoDmAppr').modal('hide');
                            this.clearChangeAppr();
                        };
                        angular.element('#warningMessYesNoDmAppr').modal('show');
                    } else if (window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
                        if (this.userData.setupObj && this.userData.setupObj.suppressSsoApproval != 'T') {
                            window.localStorage.setItem('dmApprPk', this.selectedRowData.dmApprPk);
                            window.localStorage.setItem('moduleSn', this.domain.dmData.dmRecord.dmsn);
                            window.localStorage.setItem('docRev', this.domain.dmData.dmRecord.docRev);
                            window.localStorage.setItem('approvedBy', this.userData.loginId);
                            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                            window.localStorage.setItem('presp', this.selectedRowData.presp);
                            window.localStorage.setItem('asmntOrder', this.selectedRowData.asmntOrder);
                            window.localStorage.setItem('approvalStatus', 'REJ');
                            window.localStorage.setItem('isNew', false);
                            window.localStorage.setItem('moduleName', 'DM');
                            window.localStorage.setItem('userChanged', true);
                            window.localStorage.setItem('groupId', this.selectedRowData.presp);

                            window.open("../saml/login", '_blank');
                            $('#newuserDetectMessage').modal('show');
                        } else {
                            this.warningMessage = this.vari[0].FORCE_RE_AUTHENTICATION_FOR_APPROVAL_WARNING;
                            angular.element('#warningMessDmAppr').modal('show');
                        }
                    } else {
                        this.clearChangeAppr();
                        this.changeAppr.from = "REJ";
                        angular.element( '#changeApprovalModel' ).modal( 'show' );
                    }
                }
            } );
    }

    validateAppr() {
        angular.element( '#changeApprovalModel' ).modal( 'hide' );
        let params = {
            "loginid":            this.changeAppr.userId,
            "passwd":             this.changeAppr.password,
            "businessUnit":       this.userData.businessUnit,
            "responsibleForAppr": this.selectedRowData.presp,
            "userChanged":        true,
            "moduleName":         "DM"
        };
        this.validateApprovedGrp = this.dmApprovalsService.validateApprovedGrp( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( '#warningMessDmAppr' ).modal( 'show' );
                } else {
                    if ( data.isValid == true ) {
                        if (this.changeAppr.from == "APP") {
                            //current user is allowed to approve
                            this.warningMessage = this.vari[0].MARK_LINE_AS_APPROVED;
                            this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                            this.yesApprAction = () => {
                                angular.element('#warningMessYesNoDmAppr').modal('hide');
                                this.markAsApproved(this.changeAppr.userId);
                            };
                            this.noApprAction = () => {
                                angular.element('#warningMessYesNoDmAppr').modal('hide');
                                this.clearChangeAppr();
                            };
                            angular.element('#warningMessYesNoDmAppr').modal('show');
                        } else if (this.changeAppr.from == "REJ") {
                            //current user is allowed to reject
                            this.warningMessage = this.vari[0].MARK_LINE_AS_REJECT;
                            this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                            this.yesApprAction = () => {
                                angular.element('#warningMessYesNoDmAppr').modal('hide');
                                this.markAsReject(this.changeAppr.userId);
                            };
                            this.noApprAction = () => {
                                angular.element('#warningMessYesNoDmAppr').modal('hide');
                                this.clearChangeAppr();
                            };
                            angular.element('#warningMessYesNoDmAppr').modal('show');
                        }
                    } else {
                        this.showInvalidLogin = true;
                        angular.element( '#changeApprovalModel' ).modal( 'show' );
                    }
                }
            } );
    }

    clearChangeAppr() {
        this.showInvalidLogin = false;
        this.changeAppr = {};
    }

    setApprovalData() {
        this.commentsAttachSettings.attachmentGrp = this.domain.dmData.dmRecord.attachGrpAppr;
        let descriptionMemoReqDto = {
            "moduleType":   "DM",
            "rStatus":      "A",
            "mtsn":         this.domain.dmData.dmRecord.approvalMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0 ) {
            this.dmApprovalsService.getMemoText( descriptionMemoReqDto )
                .then( data => {
                    this.descriptionText = data.text;
                } );
        } else {
            this.descriptionText = '';
        }
        if (this.domain.dmData) {
            this.assignOrder();
            this.sortApprovals();
        }
    }
    assignOrder() {
        for (let i = 0; i < this.domain.dmData.approvals.length; i++ ) {
            this.domain.dmData.approvals[i].asmntOrder = this.nextOrder;
            this.nextOrder++;
        }
    }
    addMemoText() {
        this.memoChanged = false;
        this.updatecommentsAttachSettings.attachmentGrp = angular.copy(this.domain.dmData.dmRecord.attachGrpAppr);
        this.descriptionTextUpdate = angular.copy(this.descriptionText);
        angular.element('#approvalCommentsModel').modal('show');
    }

    saveComments() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            //call main update function
            let params = angular.copy(this.domain.dmData.dmRecord);
            params.dmDocumentToKeywordList = angular.copy(this.domain.dmData.keyword);
            params.attachGrpAppr = this.updatecommentsAttachSettings.attachmentGrp;
            params.approvalStringMtsn = this.descriptionTextUpdate;
            params.approvalMtsnEdited = true;
            params.docReviewDate = params.docReviewDate ? this.dateToFrmtDate(params.docReviewDate) : null;
            this.dataService.saveOrUpdateDmDocument(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular.element("#warningMess").modal("show");
                } else if (data.data.dmDocument) {
                    this.domain.dmData.dmRecord = data.data.dmDocument;
                    this.domain.makeDmCopy();
                    this.setApprovalData();
                }
            });
        });
    }

    cancelComments () {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings);
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                                            this.domain.saveDataDisable = true;
                                            this.domain.resetDmData();
                                            this.$state.go(this.goingToStateWithoutSaving, {});
                                        });
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (!super.getGoingToState().includes("dmprocess") || super.getGoingToState().includes("dmprocess.dmlist") ) {
                    this.unlockDocument();
                }
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                doLogout = false;
                break;
        }
        return doLogout;
    }

    drilldownApprovedBy(index) {
        let datagrid = getGridInstance(this.dmApprovalsGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.tipinfodrilldownform = true;
                this.timeout(() => {
                    this.viewInfoDrilldown(data.approvedby, this.vari[0].APPROVED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.descriptionText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorModelConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.descriptionTextUpdate',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    initDragging ( $gridElement, self ) {
        $gridElement.find( '.myRow' ).draggable( {
            "cursor": "move",
            "helper": 'clone',
            "start":  function ( event, ui ) {
                let $originalRow = $( this ),
                    $clonedRow = ui.helper;
                let $originalRowCells = $originalRow.children(),
                    $clonedRowCells = $clonedRow.children();
                for ( var i = 0; i < $originalRowCells.length; i++ ) {
                    $( $clonedRowCells.get ( i ) ).width ( $( $originalRowCells.get ( i ) ).width() );
                }
                $clonedRow
                    .width( $originalRow.width() )
                    .addClass( 'drag-helper' );
            }
        } );
        $gridElement.find( '.myRow' ).droppable( {
            "drop": function ( event, ui ) {
                let draggingRowKey = ui.draggable.data( "keyValue" );
                let targetRowKey = $( event.target ).data( "keyValue" );
                let draggingIndex = null;
                let targetIndex = null;
                if ( ( draggingRowKey.docRev == self.curruntRevision ) && ( targetRowKey.docRev == self.curruntRevision ) ) {
                    draggingIndex = self.domain.dmData.approvals.indexOf( draggingRowKey );
                    targetIndex = self.domain.dmData.approvals.indexOf( targetRowKey );
                    let draggingSequence = null;
                    let targetSequence = null;
                    draggingSequence = draggingRowKey.asmntOrder;
                    targetSequence = targetRowKey.asmntOrder;
                    let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
                    let moveTo = angular.copy( self.domain.dmData.approvals[targetIndex] );
                    for ( let dataIndex = 0; dataIndex < self.domain.dmData.approvals.length; dataIndex++ ) {
                        if ( ( self.domain.dmData.approvals[dataIndex].asmntOrder > Math.min( targetSequence, draggingSequence ) ) && ( self.domain.dmData.approvals[dataIndex].asmntOrder < Math.max( targetSequence, draggingSequence ) ) ) {
                            self.domain.dmData.approvals[dataIndex].asmntOrder += draggingDirection;
                        }
                    }
                    self.domain.dmData.approvals[targetIndex].asmntOrder += draggingDirection;
                    self.domain.dmData.approvals[draggingIndex].asmntOrder = moveTo.asmntOrder;
                    $gridElement.dxDataGrid( "instance" ).refresh();
                    $gridElement.dxDataGrid( "instance" ).repaint();
                    self.sortApprovals();
                }
            }
        } );
    }

    sortApprovals () {
        let self = this;
        let sortApprovalsReqDto = {
            "dmsn":         this.domain.dmData.dmRecord.dmsn,
            "businessUnit": this.userData.businessUnit,
            "dmApprList":   this.domain.dmData.approvals
        };
        this.dmApprovalsService.sortApprovals( sortApprovalsReqDto )
            .then( () => {
                self.loadDMApprovalsGrid();
            } );
    }

    loadDMApprovalsGrid () {
        let param = {
            "dmsn":         this.domain.dmData.dmRecord.dmsn,
            "businessUnit": this.userData.businessUnit,
        };
        this.dmApprovalsService.getDMApprovalsData( param )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.domain.dmData.approvals = data.approvalsResponseDTO;
                    this.getCurruntRevision( this.domain.dmData.approvals);
                    this.changeSelection( this.domain.dmData.approvals );
                }
            } );
    }

    getCurruntRevision ( data ) {
        if (data.length != 0 ) {
            let max_rev = data[0].docRev;
            for (let i = 1; i < data.length; i++) {
                if (data[i].docRev > max_rev) {
                    max_rev = data[i].docRev;
                }
            }
            this.curruntRevision = max_rev;
        }
    }

    changeSelection(dmApprovalsGridData) {
        for (let record of dmApprovalsGridData) {
            if (record.approvalStatus == null || record.approvalStatus != 'ACC') {
                let dataGrid = getGridInstance(this.dmApprovalsGridContainer);
                dataGrid.selectRows(record, false);
                dataGrid.refresh();
                break;
            }
        }
    }

    saveCommentAttachments (attachmentGrp) {
    }
}

export default DmApprovalsController;
