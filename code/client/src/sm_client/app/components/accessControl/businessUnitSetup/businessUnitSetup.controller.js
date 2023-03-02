// LINT_TAG 3471370638D52F7B5CDAD76D152C4FE42DDAEBD68E9DA4DA9E1B69012EB0B5EB
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig } from '../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class BusinessUnitSetupController extends ComponentController {
    constructor(name, dataService, businessUnitSetupDomain, businessUnitSetupService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.businessUnitSetupScope = $scope;
        this.domain = businessUnitSetupDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.state = $state;
        this.buscope = $scope;
        this.timeout = $timeout;
        this.domain.allAttachmentBarSettings = [];
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        super.activate();
        this.loadAllTimeZoneList();
        this.getServerInfo();

        let self = this;
        $scope.$on('tip:logout', () => {
            $log.info("BusinessUnitSetupController tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
        this.interfaceTabEnabled = this.userData.menuAccessMap.ACtsAcBumInterface487 && this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'N';
        this.domain.sfeActionItemEmailTemplate = this.enums.SFE_ACTION_ITEM_EMAIL_TEMPLATE;
        // this.activate();
    }

    // switchTabs(tab) {
    //     if (tab == "SECURITY_GROUP_LIST") {
    //         if (this.domain.accessTypeChanged) {
    //             this.showWarningForSaveOrCancel(true);
    //         } else {
    //             this.$state.go('app.accesscontrol.menuitemaccess.securitygrouplist');
    //         }
    //     } else if (tab == "MENU_ITEM_ACCESS") {
    //         if (!this.domain.currentSelectedModule) {
    //             this.showWarningForModuleSelect();
    //         } else {
    //             this.$state.go('app.accesscontrol.menuitemaccess.menuitemaccessdetails');
    //         }
    //     }
    // }

    // moduleTypeChanged(previousModule){
    //     if(this.domain.accessTypeChanged){
    //         this.domain.currentSelectedModule = previousModule;
    //         this.showWarningForSaveOrCancel();
    //         return;
    //     }
    //     this.menuItemAccessScope.$broadcast('MODULE_TYPE_CHANGED');
    // }

    // setRecord(record) {
    //     this.domain.currentSelectedSecurityGroupRecord = record;
    //     this.menuItemAccessScope.$broadcast('SECURITY_GROUP_RECORD_CHANGED');
    // }

    // showWarningForSaveOrCancel( switchTab = false ) {
    //     if (switchTab) {
    //         this.warningMessage = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_LEAVING_THIS_TAB;
    //     } else {
    //         this.warningMessage = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING;
    //     }
    //     angular.element("#menuItemBuWarningModal").modal("show");
    // }

    // showWarningForModuleSelect() {
    //     this.warningMessage = this.vari[0].PREVENT_UM_0007;
    //     angular.element("#menuItemBuWarningModal").modal("show");
    // }

    prevRecord() {
        // if (this.domain.accessTypeChanged) {
        //     this.showWarningForSaveOrCancel();
        //     return;
        // }
        if (this.domain.showBuHistory && this.domain.businessUnitList &&
                this.domain.businessUnitList.length > 1 && this.domain.currentGridPointer > 0) {
            this.domain.currentGridPointer--;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.businessUnitList[this.domain.currentGridPointer]);
        } else if (this.domain.navigateList && this.domain.navigateList.length > 1 && this.domain.currentGridPointer > 0) {
            this.domain.currentGridPointer--;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.navigateList[this.domain.currentGridPointer]);
        }
    }

    nextRecord() {
        // if (this.domain.accessTypeChanged) {
        //     this.showWarningForSaveOrCancel();
        //     return;
        // }
        if (this.domain.showBuHistory && this.domain.businessUnitList && this.domain.businessUnitList.length > 1
                && this.domain.currentGridPointer < this.domain.businessUnitList.length - 1) {
            this.domain.currentGridPointer++;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.businessUnitList[this.domain.currentGridPointer]);
        } else if (this.domain.navigateList && this.domain.navigateList.length > 1 && this.domain.currentGridPointer < this.domain.navigateList.length - 1) {
            this.domain.currentGridPointer++;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.navigateList[this.domain.currentGridPointer]);
        }
    }

    firstRecord() {
        // if (this.domain.accessTypeChanged) {
        //     this.showWarningForSaveOrCancel();
        //     return;
        // }
        if (this.domain.showBuHistory && this.domain.businessUnitList && this.domain.businessUnitList.length > 1) {
            this.domain.currentGridPointer = 0;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.businessUnitList[this.domain.currentGridPointer]);
        } else if (this.domain.navigateList && this.domain.navigateList.length > 1) {
            this.domain.currentGridPointer = 0;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.navigateList[this.domain.currentGridPointer]);
        }
    }

    lastRecord() {
        // if (this.domain.accessTypeChanged) {
        //     this.showWarningForSaveOrCancel();
        //     return;
        // }
        if (this.domain.showBuHistory && this.domain.businessUnitList && this.domain.businessUnitList.length > 1) {
            this.domain.currentGridPointer = this.domain.businessUnitList.length - 1;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.businessUnitList[this.domain.currentGridPointer]);
        } else if (this.domain.navigateList && this.domain.navigateList.length > 1) {
            this.domain.currentGridPointer = this.domain.navigateList.length - 1;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.navigateList[this.domain.currentGridPointer]);
        }
    }

    setRecord(record) {
        this.domain.setCurrentRecord(record);
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.saveDataDisable = true;
        this.domain.edited = false;
        this.buscope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.businessUnitList && this.domain.saveDataDisable && this.domain.currentGridPointer > 0 ) ? true : false;
    }

    allowNext () {
        if (this.domain.showBuHistory) {
            return ( this.domain.businessUnitList && this.domain.saveDataDisable && this.domain.currentGridPointer < ( this.domain.businessUnitList.length - 1 ) ) ? true : false;
        }
        return ( this.domain.businessUnitList && this.domain.saveDataDisable && this.domain.currentGridPointer < ( this.domain.navigateList.length - 1 ) ) ? true : false;
    }

    toggleSfeAutoPrompt() {
        if(this.domain.currentBuRecord.gBusinessUnitExt.sfeClockOnAutoPrompt === 'F') {
            this.domain.toggledAutoClock = true;
        } else {
            this.domain.toggledAutoPrompt = false;
        }
        this.dataModified();
    }

    dataModified() {
        this.domain.saveDataDisable = false;
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.resetBuObj();
            this.buscope.$broadcast('CANCEL_DATA');
        });
    }

    deleteBuConfirm() {
        this.warningYesNoMessage = this.vari[0].CONFIRM_BU_DELETE;
        angular.element("#menuItemBuWarningYesNoModal").modal("show");
        this.softWarningMessageClickYes = this.deleteRecord;
        this.softWarningMessageClickNo = null;
    }

    deleteRecord() {
        let buObjReq = angular.copy(this.domain.currentBuRecord);
        if (buObjReq.reportHeaderImage) {
            delete buObjReq.reportHeaderImage;
        }
        let params = {
            "businessUnitObj": buObjReq,
            "isCreating":      false,
            "isUpdating":      false,
            "isDeleting":      true
        };

        this.dataService.saveOrUpdateBusinessUnit(params).then(data =>{
            if (data.data.message) {
                this.this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // this.domain.businessUnitList = [];
                this.domain.businessUnitList.splice(this.domain.currentRecordIndex, 1);
                if (this.domain.isARootBU(this.domain.currentBuRecord)) {
                    this.domain.navigateList.splice(this.domain.currentGridPointer, 1);
                }
                if (this.domain.navigateList && this.domain.navigateList.length > 0) {
                    this.domain.currentBuRecord = this.domain.navigateList[0];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentGridPointer = 0;
                } else {
                    this.domain.currentBuRecord = {};
                }
                this.$state.go( 'app.accesscontrol.businessunitsetup.businessunitlist', {}, { "reload": 'app.accesscontrol.businessunitsetup.businessunitlist' } );
            }
        });
    }

    autoClockOnPromptBeforeSave() {
        if (this.domain.currentBuRecord.gBusinessUnitExt.sfeClockOnAutoPrompt == 'F' && this.domain.toggledAutoClock) {
            this.warningMessage = this.vari[0].SFE_AUTO_CLOCK_DISABLED;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                if(res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.saveData();
                } else {
                    this.domain.currentBuRecord.gBusinessUnitExt.sfeClockOnAutoPrompt = 'T';
                    setTimeout(function() {
                        $('#sfeClockOnAutoPrompt').focus();
                    }, 300);
                }
            });
            this.domain.toggledAutoClock = false;
        } else {
            this.saveData();
        }
    }

    // save data
    saveData() {
        if (!this.domain.currentBuRecord.businessUnit || (this.domain.newRec && this.domain.currentBuRecord.businessUnit.length < 3)) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_VALID_BUSINESS_UNIT, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            let buObjReq = angular.copy(this.domain.currentBuRecord);
            if (!buObjReq.gbusinessUnitPk) {
                buObjReq.gbusinessUnitPk = 0;
            }
            this.setCommentTextInReqObj(buObjReq);

            let tempReportHeaderImage;
            if (buObjReq.reportHeaderImage) {
                tempReportHeaderImage = angular.copy(buObjReq.reportHeaderImage);
                delete buObjReq.reportHeaderImage;
            }

            if (buObjReq.timeZoneInfo) {
                buObjReq.gBusinessUnitExt = buObjReq.gBusinessUnitExt || {};
                buObjReq.gBusinessUnitExt.timeZoneId = buObjReq.timeZoneInfo.zoneId;
            }

            let params = {
                "businessUnitObj":      buObjReq,
                "isCreating":           buObjReq.gbusinessUnitPk ? false : true,
                "isUpdating":           buObjReq.gbusinessUnitPk ? true : false,
                "isDeleting":           false,
                "strReportHeaderImage": tempReportHeaderImage ? tempReportHeaderImage : null,
                "gtType":               this.domain.newGtType,
                "gtTypeBusUnit":        this.domain.newGtTypeBusUnit
                // useHistory:         this.useHistory
            };

            let self = this;
            this.dataService.saveOrUpdateBusinessUnit(params).then(data =>{
                if (data.data.message) {
                    self.messageDialogBoxService.show(data.data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.businessUnitObj) {
                        // this.useHistory = false
                        this.domain.currentBuRecord = data.data.businessUnitObj;
                        this.domain.currentBuRecord.reportHeaderImage = data.data.businessUnitResponseObj.reportHeaderImage;
                        this.domain.currentBuRecord.isCommentRevised = "F";
                        this.domain.originalRecord = angular.copy(this.domain.currentBuRecord);
                        this.domain.currentBuRecord.commentText = "";
                        this.domain.originalNcType = angular.copy(this.domain.currentBuRecord);
                        if ( !params.isCreating ) {
                            this.domain.businessUnitList[this.domain.currentRecordIndex] = data.data.businessUnitObj;
                            if (this.domain.isARootBU(data.data.businessUnitObj)) {
                                this.domain.updateNavigateListRecord(data.data.businessUnitObj);
                            }
                        } else {
                            this.domain.businessUnitList.push( data.data.businessUnitObj );
                            this.domain.currentRecordIndex = this.domain.businessUnitList.length - 1;
                            if (this.domain.isARootBU(data.data.businessUnitObj)) {
                                this.domain.navigateList.push( data.data.businessUnitObj);
                                this.domain.currentGridPointer = this.domain.navigateList.length - 1;
                            }
                        }
                        if (this.domain.isControlInspectionsAtMbuModified && this.domain.currentBuRecord.buIsMasterBu == "T") {
                            let childBuList = this.domain.businessUnitList.filter(bu => bu.parentBu == this.domain.currentBuRecord.businessUnit);
                            childBuList.forEach(bu => {
                                bu.controlInspectionsAtMbu = this.domain.currentBuRecord.controlInspectionsAtMbu;
                            });
                            this.domain.isControlInspectionsAtMbuModified = false;
                        }
                        this.domain.createNewDisable = false;
                        this.domain.deleteDisable = false;
                        this.domain.saveDataDisable = true;
                        this.domain.newRec = false;
                        this.domain.newGtType = null;
                        this.domain.newGtTypeBusUnit = null;
                        this.alreadyEnabledWarehouseItemRel = this.domain.currentBuRecord.enableWarehouseItemRel === 'T';
                        this.buscope.$broadcast('RECORD_SAVED');
                    }
                }
            });
        });          
    }

    setCommentTextInReqObj(buObjReq) {
        buObjReq.isCommentRevised = this.domain.currentBuRecord.isCommentRevised;
        if (this.domain.currentBuRecord && this.domain.currentBuRecord.isCommentRevised == "T") {
            buObjReq.commentText = this.removeHeadAndBodyTagsFromHTML(this.domain.currentBuRecord.commentText);
        }
    }

    createTrigger() {
        this.parentBuList = [];
        for (var i = 0; i < this.domain.businessUnitList.length; i++) {
            if (this.domain.businessUnitList[i].buIsMasterBu == "T") {
                this.parentBuList.push(this.domain.businessUnitList[i].businessUnit);
            }
        }
        this.domain.newGtType = null;
        this.domain.newGtTypeBusUnit = null;
        this.addBusinessUnit = {};
        this.addBusinessUnit.buType = "CHILD";
        //taken out possibly put into clean db
        // this.addBusinessUnit.assocaiteStandalone = false;
        // this.addBusinessUnit.inspMbuLevel = false;
        this.addBusinessUnit.parentBu = "";
        this.addBusinessUnit.whoModified = this.userData.loginId;
        this.addBusinessUnit.timeZoneInfo =  this.domain.allTimeZoneList.find(timezone =>
            timezone.zoneId === this.domain.currentServerTimeZone);
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        this.addBusinessUnit.dateRevised = currentDate;
        angular.element("#buCreateModal").modal("show");
    }

    updateCreateModel() {
        //taken out possibly put into clean db
        // this.addBusinessUnit.assocaiteStandalone = false;
        // this.addBusinessUnit.inspMbuLevel = false;
        this.addBusinessUnit.parentBu = "";
    }

    validateCreateBu() {
        if (this.addBusinessUnit.businessUnit != null && this.addBusinessUnit.businessUnit != "") {
            if (this.addBusinessUnit.buType == "CHILD" && this.addBusinessUnit.parentBu == "") {
                this.buscope.$emit("SET_WARNING_MESS", this.vari[0].A_PARENT_BUSINESS_UNIT_MUST_BE_ACTIVATE_AND_MUST_BE_FLAGGED_AS_A_MASTER_BU);
                angular.element('#warningMess').modal('show');
            } else if (this.addBusinessUnit.buType != "MASTER") {
                angular.element("#buCreateModal").modal("hide");
                this.selectToolType();
            } else {
                angular.element("#buCreateModal").modal("hide");
                this.createBusinessUnit();
            }
        } else {
            this.buscope.$emit("SET_WARNING_MESS", this.vari[0].PLEASE_ENTER_A_BUSINESS_UNIT_BEFORE_CONTINUING);
            angular.element('#warningMess').modal('show');
        }
    }

    selectToolType() {
        this.createToolSelect = [];

        let params = {
            "businessUnit": this.userData.businessUnit,
        };

        this.dataService.getToolForBuCreate(params).then(data =>{
            if (data.data.message) {
                this.this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.createToolSelect = data.data.toolType;
                this.gridGtContainer = "gridGtContainer";
                this.gridGtConfig = this.getGtGridConfigs(this);
                angular.element("#gtSelectModal").modal("show");
            }
        });
    }

    createBusinessUnit() {
        this.domain.createNewRecord(this.addBusinessUnit);
        this.buscope.$broadcast('RECORD_CHANGED');
        this.state.go('app.accesscontrol.businessunitsetup.businessunitactivation');
    }

    getGtGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getGtGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.columnMinWidth = 200;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            //var keys = e.component.getSelectedRowKeys();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            self.addBusinessUnit.gtType = e.selectedRowsData[0].gtype;
            self.addBusinessUnit.gtTypeBusUnit = e.selectedRowsData[0].businessUnit;
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        return gridConfig;
    }

    getGtGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   lang.TOOL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'gtypeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'maintScreen',
                "caption":   lang.MAINTENANCE_SCREEN
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang.ORDER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'locValidate',
                "caption":   lang.LOCATION_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'categoryValidate',
                "caption":   lang.CATEGORY_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'repairValidate',
                "caption":   lang.REPAIR_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'employeeValidate',
                "caption":   lang.EMPLOYEE_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'calDueConfig',
                "caption":   lang.DATE_NEXT_CALIBRATION_DUE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'dfltNumInvTrans',
                "caption":   lang.DFLT_NUM_INV_TRANS
            },
            {
                "alignment": 'center',
                "dataField": 'calLabelPrint',
                "caption":   lang.CALIBRATION_LABEL_COMMAND
            },
            {
                "alignment": 'center',
                "dataField": 'usingNcTrace',
                "caption":   lang.NC_USAGE
            },
            {
                "alignment": 'center',
                "dataField": 'calDueOnCkIn',
                "caption":   lang.CALIBRATION_MESSAGE_BEFORE_CHECK_IN
            },
            {
                "alignment": 'center',
                "dataField": 'calDueBfCkOut',
                "caption":   lang.CALIBRATION_MESSAGE_BEFORE_CHECK_OUT
            },
            {
                "alignment": 'center',
                "dataField": 'woValidate',
                "caption":   lang.WORK_ORDER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'editCalEmployee',
                "caption":   lang.EDIT_CAL_EMPLOYEE
            },
            {
                "alignment": 'center',
                "dataField": 'supValidate',
                "caption":   lang.SUPPLIER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'poValidate',
                "caption":   lang.PO_NUMBER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'escOverduePm',
                "caption":   lang.VERIFY_QUANTITY_ON_HAND
            },
            {
                "alignment": 'center',
                "dataField": 'defaultStockRoom',
                "caption":   lang.DEFAULT_STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'revDate',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'sendWarnDirectToEscid',
                "caption":   lang.SEND_WARNING_EMAIL_DIRECTLY_TO_THE_ESCALATION_ID_IF_THERE_IS_NO_WARN_USER_SETUP
            },
        ];
        return columns;
    }

    removeHeadAndBodyTagsFromHTML ( memoText ) {
        if (memoText) {
            let htmlText = memoText;
            $log.info( 'Original text :' + htmlText );
            let wrapped = $( "<div>" + htmlText + "</div>" );
            wrapped.find( "meta" ).remove();
            wrapped.find( "title" ).remove();
            memoText = wrapped.html();
            $log.info( 'Modified text with Head and Body removed :' + memoText );
            return memoText;
        } else {
            return memoText;
        }
    }

    // BU History
    getBusinessUnitHistoryList() {
        let params = {
            "businessUnit": this.domain.currentBuRecord.businessUnit
        };
        this.dataService.getBusinessUnitHistory(params).then(data => {
            if (data.data.message) {
                this.this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.data.businessUnitList) {
                    this.domain.businessUnitList = data.data.businessUnitList;
                    this.domain.showBuHistory = true;
                    this.domain.currentBuMaxRev = this.domain.businessUnitList[0].businessUnitRev;
                } else {
                    this.domain.businessUnitList = [];
                }
                this.$state.go( 'app.accesscontrol.businessunitsetup.businessunitlist', {}, { "reload": 'app.accesscontrol.businessunitsetup.businessunitlist' } );
            }
        });
    }

    getBusinessUnitList() {
        this.dataService.getAllBusinessUnitList().then(data => {
            if (data.message) {
                this.this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.businessUnitList) {
                    this.domain.businessUnitList = data.businessUnitList;
                    this.domain.showBuHistory = false;
                } else {
                    this.domain.businessUnitList = [];
                    this.businessUnitListTreeView = [];
                }
                this.$state.go( 'app.accesscontrol.businessunitsetup.businessunitlist', {}, { "reload": 'app.accesscontrol.businessunitsetup.businessunitlist' } );
            }
        });
    }

    changeState(event) {
        if (!this.domain.saveDataDisable) {
            event.preventDefault();
            this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    loadAllTimeZoneList() {
        if (this.domain.allTimeZoneList && this.domain.allTimeZoneList.length === 0) {
            this.dataService.getAllTimeZoneList()
                .then(data => {
                    if (data.data.essage) {
                        console.log("error");
                        return;
                    }
                    this.domain.allTimeZoneList = data.data.timeZoneList;
                    this.domain.currentServerTimeZone = data.data.currentServerTimeZone;
                });
        }
    }

    getServerInfo() {
        this.dataService.getAgentServers().then(data => {
            if (data.data.agentServers) {
                this.domain.agentServers = data.data.agentServers;
                this.domain.agentServers.sort();
            }
        });
    }
}

export default BusinessUnitSetupController;
