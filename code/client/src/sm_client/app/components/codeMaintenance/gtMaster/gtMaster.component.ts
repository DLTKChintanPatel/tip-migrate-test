'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { GtMasterCommonController } from "./gtMasterCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GtMasterService } from "./gtMaster.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { GtMasterDomain } from "./gtMaster.domain";
import { MessageDialogBoxAngularService } from "../../messageDialogBoxAngular/messageDialogBoxAngular.service";
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateDetailedToDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';

@Component({
    selector: 'gt-master',
    templateUrl: './gtMaster.html'
})
export class GtMasterComponent extends GtMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    Scope: any;
    segmentScope: any;
    focusId: string;
    messageDialogBoxService: MessageDialogBoxAngularService;
    gtTypeDomain: any;
    creationDisabled: boolean;
    gtType: any;
    isFromGtMasterUIConfig: any;
    validData: boolean;
    savedDataWarningMsgs: any[];
    userAcceptedAllWarnings: boolean;
    lookUpUIElementById: any;
    recalStatusList: any[];
    scope: any;
    processReport: { reportOption: string; showSqlQueryOnReport: boolean; };
    customElementData: any;
    customElementMemoUpdating: any;
    hasCustomElement: any;
    isCustomElementUpdated: any;
    gttypedomain: any;
    currentScreenName: any;
    findFormLoaded: any;
    GTDrawerView: any;
    
    constructor(public gtMasterService: GtMasterService, 
        public domain: GtMasterDomain, 
        public notificationService: NotificationService,
        public tipSharedService: TipSharedService) {
        super('gtMaster', gtMasterService, domain, tipSharedService, notificationService);
    }

    ngOnInit(): void {
        super.onInit();
        // this.segmentScope = $scope; //TODO: 
        this.segmentScope = {};
        this.userData = this.tipSharedService.dataService.getUser().getUserData();
        this.vari = this.tipSharedService.dataService.returnLanguage();
        this.focusId = "";
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxAngularService;
        this.domain.enablePrintLable = false;
        // this.gtTypeDomain = gttypedomain; TODO:
        this.gtTypeDomain = {}; 
        this.domain.allAttachmentBarSettings = [];
        this.creationDisabled = !this.doesUserHaveEditAccessOnTab("GTtsFormView232"); // if identification is read-only then user should not have ability to create

        if (this.tipSharedService.stateInfoService.getCurrentState().includes("gtmasteridentification")) {
            this.domain.enablePrintLable = true;
        }

        if (!this.vari) {
            this.initLanguage();
        }


        this.domain.viewOnly = false;
        // TODO: 
        // if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
        //     this.domain.viewOnly = false;
        // } else if (!$stateParams) {
        //     this.domain.viewOnly = !(this.getUserHasEditAccess());
        // } else {
        //     this.domain.viewOnly = true;
        // }

        this.domain.userHasEditAccess = this.getUserHasEditAccess( this );
        this.domain.userHasViewAccess = this.getUserHasViewAccess(this);
        this.domain.userHasViewAccessGtType = this.gtTypeDomain && this.gtTypeDomain.accessType && this.gtTypeDomain.accessType == "V";

        this.getAssetStatusList();
        // this.watchGtData();
        this.getStockRoomLocationsList();

        this.tipSharedService.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.tipSharedService.dataService.returnLanguage();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
    }

    sortGtMasterDescription() {
        this.domain.gtDescriptionList.sort((a, b) => (a.toUpperCase() > b.toUpperCase()) ? 1 : -1);
        this.assignDescriptionListToGtMaster();
    }

    assignDescriptionListToGtMaster() {
        if (!this.domain.gtDescriptionList || this.domain.gtDescriptionList.length == 0) {
            this.domain.gtMaster.gtDescriptionList = [];
            this.domain.gtMaster.gtDescriptionList.push(" ");
        } else {
            this.domain.gtMaster.gtDescriptionList = lodash.cloneDeep(this.domain.gtDescriptionList);
        }
    }

    addToGtMasterDescription(description) {
        if (description == null || description == "") {
            return;
        }
        let gtMsterDescriptionExistIntheList = (this.domain.gtDescriptionList && this.domain.gtDescriptionList.indexOf(description) != -1) ? true : false;
        if (!gtMsterDescriptionExistIntheList) {
            this.domain.gtDescriptionList.push(description);
        }
    }

    populateGtMasterDescList() {
        this.domain.gtDescriptionList = [];
        this.domain.originalGridData.map((data) => {
            this.addToGtMasterDescription(data.toolNumDesc);
        });
        this.sortGtMasterDescription();
    }

    // watchGtData() {
    //     this.segmentScope.$watch(() => {
    //         return this.userData.gtData.gtype + '#' + this.userData.gtData.stockRoom;
    //     }, (newValue, oldValue) => {
    //         if (newValue != oldValue) {
    //             this.domain.initialize();
    //             this.domain.addCol.gtTypeStockroom.gtType = this.userData.gtData.gtype;
    //             this.domain.addCol.gtTypeStockroom.stockroom = this.userData.gtData.stockRoom;
    //             this.segmentScope.$on('SEND_QB_PREP', () => {
    //                 this.segmentScope.$boardcast("PREP_QUERYBUILDER", this.domain.queryArg);
    //             });
    //         }
    //     });
    // }

    getUserHasEditAccess( thisScope ) {
        return ( !thisScope.objectIsEmpty( thisScope.userData.menuAccessMap.GTfrmGtMaintBase231 ) && thisScope.userData.menuAccessMap.GTfrmGtMaintBase231.accessType == 'E' );
    }

    getUserHasViewAccess(thisScope) {
        return (!thisScope.objectIsEmpty(thisScope.userData.menuAccessMap.GTfrmGtMaintBase231) && thisScope.userData.menuAccessMap.GTfrmGtMaintBase231.accessType == 'V');
    }

    triggerSave() {
        // saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.dispatchEvent('SAVE_DATA');
        // });
    }

    doesUserHaveEditAccessOnTab(tabAccessKey) {
        return this.getUserHasEditAccess(this) && lodash.get(this.userData, "menuAccessMap." + tabAccessKey + ".accessType", "N") == 'E';
    }

    cancelData() {
        // cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.newRecord) {
                if (this.domain.currentSelectedRecord) {
                    this.domain.saveCancel();
                    this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                    this.domain.dispatchEvent('CANCEL_DATA');
                } else {
                    this.domain.saveCancel();
                    this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                    this.navToQueryTab();
                }
            } else {
                this.domain.saveCancel();
                this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                this.domain.dispatchEvent('CANCEL_DATA');
                this.unlockGtMaster(this.domain.gtMaster.toolNum);
            }
        // });
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab(true, { "creationInitiated": true });
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        showModal('#cmWarningDelete');
    }

    getGtType() {
        let params = {
            "gtType":       this.userData.gtData.gtype,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.gtMasterService.getGtType(params))
            .then(data => {
                $log.info("getGtType result: ", data);
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.userData.gtData.gtTypeObj = data.gtType;
                    this.gtType = this.userData.gtData.gtTypeObj;
                    this.domain.gtType = this.gtType;
                }
            });
    }

    getAssetClassificationList() {
        if (!this.domain.assetClassificationList) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterService.listAssetClassification( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        showModal('#warningMessGTMasterIdentification');
                    } else {
                        this.domain.assetClassificationList = data.gtToolClassList;
                        this.domain.gtMaster.assetClassificationList = data.gtToolClassList;
                    }
                } );
        } else {
            this.domain.gtMaster.assetClassificationList = this.domain.assetClassificationList;
            this.domain.gtMaster.assetClassificationList.sort((a, b) => (a.toolClass > b.toolClass) ? 1 : -1);
        }
    }

    getAssetStatusList() {
        if (!this.domain.assetStatusList) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterService.getAssetStatusList( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        showModal('#warningMessGTMasterIdentification');
                    } else {
                        this.domain.assetStatusList = data.statusList;
                        if (this.domain.gtMaster ) {
                            this.domain.gtMaster.assetStatusList = data.statusList;
                            this.domain.gtMaster.assetStatusList.sort((a, b) => (a.gtStatusCode > b.gtStatusCode) ? 1 : -1);
                        }

                        this.generateListStatusWithRecalDueDate();
                    }
                } );
        } else {
            if (this.domain.gtMaster ) {
                this.domain.gtMaster.assetStatusList = this.domain.assetStatusList;
                this.domain.gtMaster.assetStatusList.sort((a, b) => (a.gtStatusCode > b.gtStatusCode) ? 1 : -1);
            }
            this.generateListStatusWithRecalDueDate();
        }
    }

    getFedSupplyCodeList() {
        if (!this.domain.fedSupplyCodeList) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterService.listFederalSupplyCode( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        showModal('#warningMessGTMasterIdentification');
                    } else {
                        this.domain.fedSupplyCodeList = data.gtFedSupplyCodeList;
                        this.domain.gtMaster.fedSupplyCodeList = data.gtFedSupplyCodeList;
                        this.domain.gtMaster.fedSupplyCodeList.sort((a, b) => (a.fedSupplyCode > b.fedSupplyCode) ? 1 : -1);
                    }
                } );
        } else {
            this.domain.gtMaster.fedSupplyCodeList = this.domain.fedSupplyCodeList;
            this.domain.gtMaster.fedSupplyCodeList.sort((a, b) => (a.fedSupplyCode > b.fedSupplyCode) ? 1 : -1);
        }
    }

    getFedSupplyClassificationList() {
        if (!this.domain.fedSupplyClassificationList) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterService.listFederalSupplyClassification( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        showModal('#warningMessGTMasterIdentification');
                    } else {
                        this.domain.fedSupplyClassificationList = data.gtFedSupplyClassList;
                        this.domain.gtMaster.fedSupplyClassificationList = data.gtFedSupplyClassList;
                        this.domain.gtMaster.fedSupplyClassificationList.sort((a, b) => (a.fedSupplyClass > b.fedSupplyClass) ? 1 : -1);
                    }
                } );
        } else {
            this.domain.gtMaster.fedSupplyClassificationList = this.domain.fedSupplyClassificationList;
            this.domain.gtMaster.fedSupplyClassificationList.sort((a, b) => (a.fedSupplyClass > b.fedSupplyClass) ? 1 : -1);
        }
    }

    getSecurityClassificationList() {
        if (!this.domain.securityClassificationList) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterService.listIndustrialSecurityClassification( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        showModal('#warningMessGTMasterIdentification');
                    } else {
                        this.domain.securityClassificationList = data.gtIndustrialSecClassList;
                        this.domain.gtMaster.securityClassificationList = data.gtIndustrialSecClassList;
                        this.domain.gtMaster.securityClassificationList.sort((a, b) => (a.industrialSecClass > b.industrialSecClass) ? 1 : -1);
                    }
                } );
        } else {
            this.domain.gtMaster.securityClassificationList = this.domain.securityClassificationList;
            this.domain.gtMaster.securityClassificationList.sort((a, b) => (a.industrialSecClass > b.industrialSecClass) ? 1 : -1);
        }
    }

    getWarnMessageKeyForCheckedOut(warnDeletingCheckedOut, gtStatusCode) {
        let messageKey = '';
        if (warnDeletingCheckedOut === 'M') {
            switch (gtStatusCode) {
                case 'OC':
                    messageKey = 'DO_YOU_WISH_TO_CONTINUE_ASSET_NUMBER_IS_CURRENTLY_CHECKED_OUT_TO_CUSTOMER';
                    break;
                case 'OE':
                    messageKey = 'DO_YOU_WISH_TO_CONTINUE_ASSET_NUMBER_IS_CURRENTLY_CHECKED_OUT_BY_EMPLOYEE';
                    break;
                case 'OS':
                    messageKey = 'DO_YOU_WISH_TO_CONTINUE_ASSET_NUMBER_IS_CURRENTLY_CHECKED_OUT_TO_SUPPLIER';
                    break;
                case 'TO':
                    messageKey = 'DO_YOU_WISH_TO_CONTINUE_ASSET_NUMBER_IS_CURRENTLY_TRANSFERRED_OUT';
                    break;
                default:
                    break;
            }
        } else {
            switch (gtStatusCode) {
                case 'OC':
                    messageKey = 'CANNOT_DELETE_ASSET_NUMBER_IS_CURRENTLY_CHECKED_OUT_TO_CUSTOMER';
                    break;
                case 'OE':
                    messageKey = 'CANNOT_DELETE_ASSET_NUMBER_IS_CURRENTLY_CHECKED_OUT_BY_EMPLOYEE';
                    break;
                case 'OS':
                    messageKey = 'CANNOT_DELETE_ASSET_NUMBER_IS_CURRENTLY_CHECKED_OUT_TO_SUPPLIER';
                    break;
                case 'TO':
                    messageKey = 'CANNOT_DELETE_ASSET_NUMBER_IS_CURRENTLY_TRANSFERRED_OUT';
                    break;
                default:
                    break;
            }
        }
        return messageKey;
    }

    isStatusCheckedOut(gtStatusCode) {
        return [ 'OC', 'OE', 'OS', 'TO' ].includes(gtStatusCode);
    }

    showWarningBeforDeleting() {
        let warnDeletingCheckedOut = lodash.get(this.userData, 'gtData.gtTypeObj.warnDeletingCheckedOut');
        let gtStatusCode = lodash.get(this.domain, 'currentSelectedRecord.gtStatusCode');
        let outStatus = this.isStatusCheckedOut(gtStatusCode);

        if (warnDeletingCheckedOut === 'M' && outStatus) {
            let messageKey = this.getWarnMessageKeyForCheckedOut(warnDeletingCheckedOut, gtStatusCode);
            let message = this.getVariMessage(messageKey);
            message = message.replace('%1%', this.domain.currentSelectedRecord.toolNum);
            this.messageDialogBoxService
                .show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.deleteSegment();
                    }
                });
        } else if (warnDeletingCheckedOut === 'P' && outStatus) {
            let messageKey = this.getWarnMessageKeyForCheckedOut(warnDeletingCheckedOut, gtStatusCode);
            let message = this.getVariMessage(messageKey);
            message = message.replace('%1%', this.domain.currentSelectedRecord.toolNum);
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.deleteSegment();
        }
    }

    deleteSegment() {
        let toolNums = [ this.domain.currentSelectedRecord.toolNum ];
        if (this.tipSharedService.stateInfoService.getCurrentState() == 'app.gtmaster.gtmastergridview' && this.domain.multipleSelectedRecords && this.domain.multipleSelectedRecords.length > 0) {
            toolNums = this.domain.multipleSelectedRecords.map(gtMasterRecord => {
                return gtMasterRecord.toolNum;
            });
        }
        let params = {
            "businessUnit": this.userData.businessUnit,
            "toolNums":     toolNums,
            "isDeleting":   true
        };

        this.deleteReactiveGtMaster(params)
            .then(data => {
                $log.info('deleteReactiveGtMaster: ', data);
                if (data.message == "RECORD_NOT_FOUND") {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage += ' (' + data.toolNums.join(',') + ')';
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
                this.domain.multipleSelectedRecords = null;
                this.domain.originalGridData = this.domain.originalGridData.filter(gtMasterRecord => !toolNums.includes(gtMasterRecord.toolNum));
                this.domain.currentGridResults = this.domain.currentGridResults.filter(gtMasterRecord => !toolNums.includes(gtMasterRecord.toolNum));
                if (this.domain.currentGridResults.length > 0) {
                    if (this.domain.currentRecordIndex == 0) {
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    } else if (this.domain.currentRecordIndex >= this.domain.currentGridResults.length) {
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    } else {
                        this.domain.currentRecordIndex--;
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    }
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('DELETE_DATA');
                } else {
                    this.domain.currentSelectedRecord = {};
                    this.domain.saveCancel();
                    this.navToQueryTab();
                }
            });
    }

    reactivateSegment() {
        let toolNums = [ this.domain.currentSelectedRecord.toolNum ];
        if (this.tipSharedService.stateInfoService.getCurrentState() == 'app.gtmaster.gtmastergridview' && this.domain.multipleSelectedRecords && this.domain.multipleSelectedRecords.length > 0) {
            toolNums = this.domain.multipleSelectedRecords.map(gtMasterRecord => {
                return gtMasterRecord.toolNum;
            });
        }
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "toolNums":       toolNums,
            "isReactivating": true,
        };
        this.deleteReactiveGtMaster(params)
            .then(data => {
                $log.info('deleteReactiveGtMaster: ', data);
                if (data.message == "RECORD_NOT_FOUND") {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage += ' (' + data.toolNums.join(',') + ')';
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
                this.domain.multipleSelectedRecords = null;
                this.domain.originalGridData = this.domain.originalGridData.filter(gtMasterRecord => !toolNums.includes(gtMasterRecord.toolNum));
                this.domain.currentGridResults = this.domain.currentGridResults.filter(gtMasterRecord => !toolNums.includes(gtMasterRecord.toolNum));
                if (this.domain.currentGridResults.length > 0) {
                    if (this.domain.currentRecordIndex == 0) {
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    } else if (this.domain.currentRecordIndex >= this.domain.currentGridResults.length) {
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    } else {
                        this.domain.currentRecordIndex--;
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    }
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('DELETE_DATA');
                } else {
                    this.domain.currentSelectedRecord = {};
                    this.domain.saveCancel();
                    this.navToQueryTab();
                }
            });
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev() {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    navToListTab() {
        this.tipSharedService.uiRouter.stateService.go('app.gtmaster.gtmastergridview');
    }

    navToQueryTab() {
        this.tipSharedService.uiRouter.stateService.go('app.gtmaster.gtmastergridview');
    }

    navToFormViewTab( forceReload, params ) {
        let pagePath = 'app.gtmaster.gtmasteridentification';
        if (forceReload) {
            this.tipSharedService.uiRouter.stateService.go(pagePath, params, { "reload": pagePath } );
        } else {
            this.tipSharedService.uiRouter.stateService.go(pagePath, params);
        }
    }

    convertCheckbox(value) {
        if (value == true) {
            return 'T';
        } else if (value == false) {
            return 'F';
        } else {
            return null;
        }
    }

    saveUpdateGTMaster(params) {
        return firstValueFrom(this.gtMasterService.saveUpdateGTMaster(params)).then(result => result);
    }

    deleteReactiveGtMaster(params) {
        return firstValueFrom(this.gtMasterService.deleteReactiveGtMaster(params)).then(result => result);
    }

    isWebAdminAndFromUiConfig() {
        return (this.userData.isWebAdmin && this.isFromGtMasterUIConfig);
    }

    handleValidationErrors(message, isFromCopyWizard = false) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.warningMessage = message;
            showModal('#warningMessGTMasterIdentification');
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let str = "";
            let errorMsg = "";

            Object.keys(errors).forEach(key => {
                if (errors[key] == 'V' || errors[key] == 'N' || (errors[key] == 'L' && isFromCopyWizard)) {
                    this.validData = false;
                    // Have to handle FORCE_MATCHING_PART differently
                    if (key == 'chRcvrWoPn') {
                        errorMsg = this.vari[0].RCVR_WO_PN_ERROR;
                        this.focusId = 'workOrder';
                    } else {
                        let item = this.lookUpUIElementById ? this.lookUpUIElementById[key] : null;
                        if (item) {
                            item.drawRedBorder = true;
                            str = isFromCopyWizard
                                ? this.vari[0].MISSING_VALID_VARIABLE_IN_THE_ORIGINAL_RECORD
                                : this.vari[0].ENTER_VALID_VARIABLE;
                            let fieldLabelKey = key == "poNumber" ? "PO_NUMBER_PO_LINE_NUMBER_COMBINATION" : item.displayLabelID;
                            errorMsg += str.replace("%1%", this.vari[0][fieldLabelKey]) + '\n';
                            if (this.focusId == "") {
                                this.focusId = key;
                            }
                        } else {
                            let itemValidateElement = this.validateLookupElementbyId();
                            if (itemValidateElement[key]) {
                                key = itemValidateElement[key];
                                str = isFromCopyWizard
                                    ? this.vari[0].MISSING_VALID_VARIABLE_IN_THE_ORIGINAL_RECORD
                                    : this.vari[0].ENTER_VALID_VARIABLE;
                                if (errorMsg != "") {
                                    errorMsg += ', ' +  str.replace("%1%", key) ;
                                } else {
                                    errorMsg += str.replace("%1%", key);
                                }
                            } else {
                                str = isFromCopyWizard
                                    ? this.vari[0].MISSING_VALID_VARIABLE_IN_THE_ORIGINAL_RECORD
                                    : this.vari[0].ENTER_VALID_VARIABLE;
                                if (errorMsg != "") {
                                    errorMsg += ', ' +  str.replace("%1%", key) ;
                                } else {
                                    errorMsg += str.replace("%1%", key);
                                }
                            }
                        }
                        if (isFromCopyWizard) {
                            errorMsg = errorMsg.replace("%2%", this.vari[0].GT_MASTER);
                        }
                    }
                } else {
                    this.savedDataWarningMsgs.push(key);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                if (isFromCopyWizard) {
                    this.focusId = 'newAssetNumberInput';
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.doFocus();
                    });
                } else {
                    showModal('#warningMessGTMasterIdentification');
                }
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.savedDataWarningMsgs && this.savedDataWarningMsgs.length > 0) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    validateLookupElementbyId () {
        let elementDisplayId = {
            "fedSupplyCode":  this.vari[0].FEDERAL_SUPPLY_CODE,
            "fedSupplyClass": this.vari[0].FEDERAL_SUPPLY_CLASSIFICATION,
            "commRefNum":     this.vari[0].PROCEDURE_CODE,
            "partNumber":     this.vari[0].PART_NUMBER,
            "toolClass":      this.vari[0].ASSET_CLASSIFICATION,
            "poNumber":       this.vari[0].PO_NUMBER_PO_LINE_NUMBER_COMBINATION,
        };
        return elementDisplayId;
    }

    clickWarningYes() {
        let index = this.savedDataWarningMsgs.indexOf(this.focusId);
        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }

        hideModal('#warningMessYesNoGtIdent');
        this.showNextWarningMessage();
    }

    clickWarningNo() {
        hideModal('#warningMessYesNoGtIdent');
        this.doFocus();
    }

    showNextWarningMessage() {
        if (this.savedDataWarningMsgs.length) {
            let key = this.savedDataWarningMsgs[0];
            this.focusId = key;
            this.warningMessage = this.vari[0].YES_NO_VARIABLE;
            let displayId = key;
            let lookUpElement = this.lookUpUIElementById[key];
            if (lookUpElement) {
                let fieldLabelKey = key == "poNumber" ? "PO_NUMBER_PO_LINE_NUMBER_COMBINATION" : lookUpElement.displayLabelID;
                displayId = this.vari[0][fieldLabelKey];
            } else if ( this.vari[0][this.domain.lookUpField[displayId]]) {
                displayId = this.vari[0][this.domain.lookUpField[displayId]];
            }
            this.warningMessage = this.warningMessage.replace("%1%", displayId);
            showModal('#warningMessYesNoGtIdent');
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveGtMasterDataToDb();
            return true;
        }
    }

    gtStatusCodeUpdated() {
        this.domain.gtMaster.gtStatusCodeUpdated = true;
        var result = this.domain.gtMaster.assetStatusList.filter(obj => {
            return obj.gtStatusCode === this.domain.gtMaster.gtStatusCode;
        });
        let gtPwadmin = this.userData.gtData.gtPwadmin || {};
        if (result.length > 0 && (result[0].recalcCalDueChkOutEmp === "T" || result[0].recalcCalDueChkOutSup === "T" || result[0].recalcCalDueTransOut === "T")) {
            this.domain.gtMaster.recalcCalDue = "T";
            if (gtPwadmin && gtPwadmin.allowEditRecalcDueDate == 'F') {
                this.tipSharedService.angularDataService.getCurrentDBTime()
                    .subscribe(data => {
                        $log.info('Received: ', data);
                        let message = data.message;
                        if (message) {
                            this.handleValidationErrors(message);
                        } else {
                            this.domain.gtMaster.recalcCalStatusDate = frmtDateToDate(data.currentDate);
                        }
                    });
            } else {
                this.domain.gtMaster.recalcCalStatusDate = null;
            }
        } else {
            this.domain.gtMaster.recalcCalDue = "F";
            this.domain.gtMaster.recalcCalStatusDate = null;
        }
        // this.domain.gtMaster.recalcCalStatusDate
        //just default record to date no need to force user to put in date
        //this.setElementState("recalcCalStatusDate", gtPwadmin.allowEditRecalcDueDate == 'T' ? 'F' : 'T', "O", this.domain.gtMaster.recalcCalDue);
        // this.dataModified(); TODO: check it. fouond no dataModiified method
    }

    saveGtMasterDataToDb(cleanup?: boolean) {
        if ( this.domain.gtMaster && this.domain.gtMaster.gtStatusCode && this.domain.gtMaster.gtStatusCodeUpdated ) {
            let notAllowdedTransaction = [ 'OC', 'OE', 'OS', 'TO', 'IC', 'IE', 'IS', 'TI' ];
            if (notAllowdedTransaction.indexOf(this.domain.gtMaster.gtStatusCode) >= 0) {
                this.warningMessage = this.vari[0].ASSET_TRANSACTION_IS_NOT_ALLOWED_IN_THIS_SCREEN;
                this.focusId = 'gtStatusCode';
                showModal('#warningMessGTMasterIdentification');
                return;
            }
        }

        if (this.domain.newRecord || this.domain.recordEdited || cleanup) {
            let gtMasterParams = lodash.cloneDeep(this.domain.gtMaster);
            this.changeDateFormatForSaving(gtMasterParams);
            gtMasterParams.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
            gtMasterParams.isNew = this.domain.newRecord;
            if (!cleanup || !gtMasterParams.newRecord) {
                this.gtMasterService.saveUpdateGTMaster(gtMasterParams)
                    .subscribe(data => {
                        $log.info('Received: ', data);
                        let message = data.message;
                        if (message) {
                            if (!cleanup) {
                                if (message == "DUPLICATE_GTMASTER") {
                                    this.focusId = 'toolNum';
                                    this.warningMessage = this.vari[0].DUPLICATE_GTMASTER;
                                    showModal('#warningMessGTMasterIdentification');
                                } else {
                                    this.handleValidationErrors(message);
                                }
                            }
                        } else {
                            this.saveCustomElementsData().then(() => {
                                this.unlockGtMaster(this.domain.gtMaster.toolNum);
                                // this.domain.gtMaster = data.data; TODO: check
                                this.domain.gtMaster = data;
                                this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.gtMaster);
                                this.domain.gtMasterOrig = lodash.cloneDeep(this.domain.gtMaster);
                                if (!this.domain.gtDescriptionList) {
                                    this.domain.gtDescriptionList = [];
                                }
                                this.addToGtMasterDescription(this.domain.gtMaster.toolNumDesc);
                                this.sortGtMasterDescription();
                                if (this.domain.newRecord == true) {
                                    this.domain.originalGridData.push(this.domain.gtMaster);
                                    this.domain.currentGridResults.push(this.domain.gtMaster);
                                    this.domain.currentRecordIndex = (this.domain.currentGridResults.length - 1);
                                } else {
                                    let index = this.domain.originalGridData.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex]);
                                    if (index != -1) {
                                        this.domain.originalGridData[index] = this.domain.gtMaster;
                                    }
                                    this.domain.currentGridResults[this.domain.currentRecordIndex] = this.domain.gtMaster;
                                }
                                //Reset the flags
                                this.domain.saveCancel();
                                this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                                this.domain.dispatchEvent('RECORD_CHANGED');
                            });
                        }
                    });
            }
        }
    }

    lockGtMaster(toolNum) {
        if (toolNum) {
            if (this.domain.lockedToolNum != toolNum || this.domain.lockedByOther) {
                let params = {
                    "loginId":      this.userData.loginId,
                    "lockValue":    toolNum,
                    "businessUnit": this.userData.businessUnit
                };
                this.gtMasterService.lockGtMaster(params).subscribe( result => {
                    if ( result && result.lockStatus && result.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.lockStatus);
                        if (result.lockStatus.lockedInOtherSession === 'T') {
                            return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("GT", toolNum);
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                            });
                        } else {
                            this.updateLockStatus(toolNum, false);
                        }
                    } else {
                        this.updateLockStatus(0, true);
                    }
                });
            }
        }
    }

    unlockGtMaster(toolNum) {
        let params = {
            "loginId":      this.userData.loginId,
            "lockValue":    toolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.gtMasterService.unlockGtMaster(params).subscribe();
        this.updateLockStatus(0, false);
    }

    checkRecordLockStatus(toolNum) {
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockValue":    toolNum,
            "moduleCode":   "GT"
        };
        return firstValueFrom(this.gtMasterService.recordLockStatusWithValue(params)).then( data => {
            if (data) {
                if ( data.isLocked && data.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
                    this.updateLockStatus(0, true);
                } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
                    if (data.lockedInOtherSession === 'T') {
                        return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("GT", toolNum).then(() => {
                                    return data;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return data;
                        });
                    } else {
                        this.updateLockStatus(toolNum, false);
                    }
                } else {
                    this.updateLockStatus(0, false);
                }
                return data;
            }
            return null;
        });
    }

    checkEnableLock () {
        if (this.tipSharedService.stateInfoService.getCurrentState().includes("app.gtmaster.gtmastergridview") ||
            this.tipSharedService.stateInfoService.getCurrentState().includes('app.gtmaster.gtmastertoolusage') ||
            this.tipSharedService.stateInfoService.getCurrentState().includes('app.gtmaster.gtmasterviewtransaction') ||
            this.tipSharedService.stateInfoService.getCurrentState().includes("app.gtmaster.gtmasterrevisionhistory")) {
            return false;
        } else {
            return true;
        }
    }

    checkNotGoingToLockedState() {
        // TODO: 
        // if (this.domain.gtMaster && this.domain.gtMaster.toolNum &&
        //     (!super.getGoingToState().includes("app.gtmaster") ||
        //     super.getGoingToState().includes("app.gtmaster.gtmastergridview") ||
        //     super.getGoingToState().includes('app.gtmaster.gtmastertoolusage') ||
        //     super.getGoingToState().includes('app.gtmaster.gtmasterviewtransaction') ||
        //     super.getGoingToState().includes("app.gtmaster.gtmasterrevisionhistory"))) {
        //     this.unlockGtMaster(this.domain.gtMaster.toolNum);
        //     this.notificationService.unsubscribe("GT" + this.domain.gtMaster.toolNum + this.userData.businessUnit, this);
        // }
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly(true);
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage = lodash.cloneDeep(message);
            this.domain.lockedByOther = true;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            });
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.fetchRecordLockStatusWithValue(data.lockValue, "GT")
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.isLocked && data.lockedBy == this.userData.loginId && data.lockedInOtherSession === 'T') {
                            this.messageDialogBoxService.show(this.getVariMessage("LOCKED_BY_SAME_USER_IN_OTHER_SESSION"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.resetEditFlags();
                            });
                            this.setScreenViewOnly(true);
                            this.updateLockStatus(0, true);
                        } else {
                            this.updateLockStatus(data.lockValue, false);
                        }
                    }
                });
        }
    }

    resetEditFlags() {
        this.domain.newRecord = false;
        this.domain.recordEdited = false;
    }

    IsJsonString(str) {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    generateListStatusWithRecalDueDate() {
        this.recalStatusList = [];
        this.recalStatusList = this.domain.assetStatusList.filter(row => row.recalcCalDueChkOutEmp == 'T' || row.recalcCalDueChkOutSup == 'T' || row.recalcCalDueTransOut == 'T').map(ele => ele.gtStatusCode);
    }

    checkIfSelectedGtMasterHasReadOnlyToolStatus() {
        let readOnly = false;
        if (this.recalStatusList && this.recalStatusList.length > 0 && this.userData.gtData && this.domain.currentSelectedRecord && this.userData.gtData.gtPwadmin && this.userData.gtData.gtPwadmin.allowMaintainRecalcStatus == 'F') {
            if (this.recalStatusList.indexOf(this.domain.currentSelectedRecord.gtStatusCode) > -1) {
                readOnly = true;
                if (this.scope) {
                    // this.scope.$parent.$parent.vm.warningMessage = this.vari[0].YOU_ARE_NOT_ALLOWED_TO_EDIT_WITH_A_RECALCULATE_STATUS;
                    this.messageDialogBoxService.show(this.getVariMessage("YOU_ARE_NOT_ALLOWED_TO_EDIT_WITH_A_RECALCULATE_STATUS"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("YOU_ARE_NOT_ALLOWED_TO_EDIT_WITH_A_RECALCULATE_STATUS"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        }
        this.domain.isGtMasterRecReadOnly = readOnly;
    }

    triggerCopy() {
        showModal('#copyWizardFormView');
    }

    warningClickOk() {
        this.doFocus();
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            $('#' + this.focusId).trigger('focus');
            $('#newAssetNumberInput').trigger('focus');
            this.focusId = "";
        }
    }

    validNewGtMasterRecord() {
        let warningMessage = null;
        if (this.domain.copyWizardNewRecordAssetNumber.toUpperCase() === "") {
            warningMessage = this.vari[0].EMPTY_ASSET_NUMBER_WARNING_MESSAGE;
        }
        this.domain.originalGridData.forEach(element => {
            if (element.toolNum === this.domain.copyWizardNewRecordAssetNumber.toUpperCase()) {
                warningMessage = this.vari[0].DUPLICATE;
            }
        });
        this.domain.copyWizardNewRecordList.forEach(element => {
            if (element.toolNum === this.domain.copyWizardNewRecordAssetNumber.toUpperCase()) {
                warningMessage = this.vari[0].DUPLICATE;
            }
        });
        if (warningMessage) {
            this.focusId = 'newAssetNumberInput';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus();
            });
            return false;
        } else {
            return true;
        }
    }

    storeNewCopy() {
        if (this.validNewGtMasterRecord()) {
            let newGtMasterRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            newGtMasterRecord.toolNum = this.domain.copyWizardNewRecordAssetNumber.toUpperCase();
            newGtMasterRecord.isNew = true;
            newGtMasterRecord.calStatus = "N";
            newGtMasterRecord.fromCopyWizard = "T";
            newGtMasterRecord.sourceToolNum = this.domain.currentSelectedRecord.toolNum;
            newGtMasterRecord.gtMasterMtsn = 0;
            newGtMasterRecord.attachmentGrp = 0;
            newGtMasterRecord.catalogMtsn = 0;
            newGtMasterRecord.toolLimitationMtsn = 0;
            newGtMasterRecord.toolLimitationAttachGrp = 0;
            this.changeDateFormatForSaving(newGtMasterRecord);

            this.gtMasterService.validateGtMaster(newGtMasterRecord).subscribe(data => {
                $log.info('Received: ', data);
                let message = data.message;
                if (message) {
                    if (message == "DUPLICATE_GTMASTER") {
                        this.warningMessage = this.vari[0].DUPLICATE_GTMASTER;
                        showModal('#warningMessGTMasterIdentification');
                    } else {
                        let isFromCopyWizard = true;
                        this.handleValidationErrors(message, isFromCopyWizard);
                    }
                } else {
                    this.domain.copyWizardNewRecordList.push(newGtMasterRecord);
                    let warningMessage = this.vari[0].ASSET_HAS_BEEN_ADDED_IN_QUEUE_TO_BE_COPIED;
                    warningMessage = warningMessage.replace("%1%", this.domain.copyWizardNewRecordAssetNumber.toUpperCase());
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.domain.copyWizardNewRecordAssetNumber = "";
            });
        }
    }

    discardAllCopy() {
        let warningMessage = this.vari[0].CONFIRM_DISCARD_ASSET_RECORDS_TO_BE_COPIED;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clearAllCopy();
                    hideModal('#copyWizardFormView');
                }
            });
    }

    clearAllCopy() {
        this.domain.copyWizardNewRecordList = [];
        this.domain.copyWizardNewRecordAssetNumber = "";
    }

    saveAllNewCopy() {
        let params = {
            'copyWizardGtMasterRecordList': this.domain.copyWizardNewRecordList,
            'businessUnit':                 this.userData.businessUnit
        };
        let warningMessage = this.vari[0].GT_MASTER_COPY_WIZARD_END_SESSION_WARNING_MESSAGE;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                this.gtMasterService.saveCopyWizardGtMasterRecords(params).subscribe(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.message && data.message.length > 0) {
                            let message = this.vari[0].COPY_STATUS + "\n";
                            // TODO:
                            // data.message.forEach(response => {
                            //     message += "\n" + this.vari[0].TOOL_NUMBER;
                            //     message += ": " + response.toolNum;
                            //     message += "  Status: ";
                            //     message += response.message ? this.vari[0].FAIL : this.vari[0].PASS;
                            // });
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.clearAllCopy();
                            this.tipSharedService.uiRouter.stateService.go("app.gtmaster.gtmastergridview", { "refreshData": true }, { "reload": "app.gtmaster.gtmastergridview" } );
                        }
                    }
                });
            }
        });
    }

    openReportModal() {
        this.processReport = {
            'reportOption':         'currentRecord',
            'showSqlQueryOnReport': false
        };
        showModal('#GtMasterReportModal');
    }

    downloadReport() {
        if (this.validateRequestData()) {
            let params = this.prepParamsForReport();
            if (params && params.toolNumList && params.toolNumList.length) {
                // downloadFileFromServer('POST', 'gt/getGtMasterReport', params); TODO:
            }
        }
    }

    validateRequestData() {
        let isValid = true;
        if (!this.userData.businessUnit) {
            isValid = false;
        }
        if (this.processReport.reportOption == "currentRecord"
            && (this.objectIsEmpty(this.domain.currentSelectedRecord)
                || !this.domain.currentSelectedRecord.toolNum)) {
            isValid = false;
        }
        if (this.processReport.reportOption != "currentRecord" && this.objectIsEmpty(this.domain.originalGridData)) {
            isValid = false;
        }
        return isValid;
    }

    prepParamsForReport() {
        let params = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit,
            "toolNumList": []
        };
        if (this.processReport.reportOption == "currentRecord") {
            params.toolNumList = [];
            params.toolNumList.push(this.domain.currentSelectedRecord.toolNum);
        } else {
            params.toolNumList = this.domain.originalGridData.map(item => item.toolNum);
        }
        return params;
    }

    printLabel() {
        this.domain.dispatchEvent('GT_MASTER_PRINT_LABELS');
    }

    /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto() {
        let customElementDataDTO = [];
        if (this.customElementData) {
            //TODO: Time duration element for NC
            for (var key in this.customElementData) {
                if (key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if (key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            // eslint-disable-next-line no-redeclare
            for (var key in this.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {} as any;
                    data.elementId = key;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch (this.lookUpUIElementById[key].elementType) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != this.lookUpUIElementById[key].memoTextOriginal && !this.customElementMemoUpdating && (!this.lookUpUIElementById[key].textMtsn || 'memoTextOriginal' in this.lookUpUIElementById[key])) {
                                data.isMemoTextChanged = true;
                            }
                            if (this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(this.customElementData[key]);
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementData[key], true) : null;
                            break;
                        case 'timeControlled':
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push(data);
                }
            }
        }
        return customElementDataDTO;
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec = {} as any;
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          this.gttypedomain.gtType.gtTypePk,
                "moduleRev":         this.gttypedomain.gtType.typeRev,
                "moduleName":        "GT",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.currentScreenName,
                "businessUnit":      this.userData.businessUnit
            };
            this.gtMasterService.updateRecordsToElementsRelation(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    var warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    /**Called when user click on Add Data segment from GT Type setup */
    addDataSegment() {
        this.findFormLoaded.dataSegmentFindForm = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let findFormParams = {
                "appliesTo": "GT"
            };
            // openDataSegmentFindForm(this, false, findFormParams, this.timeout);
        }, 0);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if (duplicateElement) {
                    var warningMessage = this.vari[0].DUPLICATE_DATA_SEGMENT_IN_TAB;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElementToAdd = lodash.cloneDeep(selectedElements[i]);
                    // newElementToAdd.isRequired = 'T';
                    this.prepareElementToDisplay(newElementToAdd);
                    this.GTDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.updateGtType(this);
                }
            }
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(elementToView) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        if (this.isFromGtMasterUIConfig) {
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateGtType(this);
            };
        }
        elementToView.isRequiredIconVisible = true;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = false;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataModified";
        elementToView.zoomMemoEventName = "openZoomMemoForm";
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = () => {
                this[elementToView.ngChangeEventName]();
            };
        }
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          false,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    /**Load custom element in screen */
    loadCustomElements() {
        let gtType = this.isFromGtMasterUIConfig ? this.gttypedomain.gtType : this.domain.gtType;

        let params = {
            "moduleFk":     gtType.gtTypePk,
            "moduleRev":    gtType.typeRev,
            "businessUnit": gtType.businessUnit,
            "moduleName":   "GT",
            "screenName":   this.currentScreenName
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.gtMasterService.getAllCustomElements(params)).then(data => {
                let message = data.message;
                if (message) {
                    var warningMessage = this.vari[0][message] || message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i]);
                            this.GTDrawerView.push(data.elements[i]);
                        }
                    }
                }
            });
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData() {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById[key].elementId);
                }
            }
        }
        let businessUnit  = "";
        if (this.domain.gtMaster && this.domain.gtMaster.businessUnit) {
            businessUnit = this.domain.gtMaster.businessUnit;
        } else {
            businessUnit = this.userData.businessUnit;
        }

        //No need to call if there are no custom elements in screen
        if (this.domain.gtMaster.toolNum && elementIdList.length > 0) {
            let params = {
                "elementId":    elementIdList,
                "toolNum":      this.domain.gtMaster.toolNum,
                "screenName":   this.currentScreenName,
                "businessUnit": businessUnit
            };
            /** Clear the custom data element values before loading them from DB and setting them. */
            this.clearCustomDataElementValues(elementIdList);
            return this.gtMasterService.getSavedCustomElementDataForGt(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    var warningMessage = this.vari[0][message] || message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData);
                    }
                }
            });
        }
    }
    /** Clears the values for custom data elements */
    clearCustomDataElementValues(elementIdList) {
        for (let i = 0; i < elementIdList.length; i++) {
            for (let key in this.lookUpUIElementById) {
                if (elementIdList[i] == this.lookUpUIElementById[key].elementId) {
                    switch (this.lookUpUIElementById[key].elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            this.customElementData[elementIdList[i]] = '';
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':

                            this.customElementData[elementIdList[i]] = "";
                            if (this.lookUpUIElementById[key].attachmentSettings) {
                                this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = '';
                            }
                            break;
                        case 'number':
                            this.customElementData[elementIdList[i]] = "";
                            break;
                        case 'date':
                        case 'datetime':
                            this.customElementData[elementIdList[i]] = "";
                            break;
                        case 'timeControlled':
                            this.customElementData[elementIdList[i]] = "";
                            this.customElementData[elementIdList[i].elementId + 'ev2'] = "";
                            this.customElementData[elementIdList[i].elementId + 'ev3'] = "";
                            break;
                        default:
                            break;
                    }
                }
            }
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement ( dataFromDb ) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key in this.lookUpUIElementById ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId ) {
                        switch ( this.lookUpUIElementById[key].elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    this.getMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                        this.customElementData[ dataFromDb[i].elementId ] = data;
                                        this.lookUpUIElementById[key].memoTextOriginal = lodash.cloneDeep(this.customElementData[ dataFromDb[i].elementId ]);
                                    });
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                                this.customElementData[ dataFromDb[i].elementId ] = frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                this.customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[ dataFromDb[i].elementId + 'ev2'] = frmtDateToDate( dataFromDb[i].startTime, true );
                                this.customElementData[ dataFromDb[i].elementId + 'ev3'] = frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn( mtsn: number ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'GT',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.gtMasterService.getMemoText( params )).then( data => {
            if ( data.text ) {
                return data.text;
            }
        } );
    }

    /**Save custom element data in DB*/
    saveCustomElementsData() {
        let dataToSave = this.createCustomElemenetDataDto();
        return new Promise((resolve, reject) => {
            if (this.domain.gtMaster.toolNum && dataToSave && dataToSave.length > 0) {
                let params = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "toolNum":            this.domain.gtMaster.toolNum,
                    "screenName":         this.currentScreenName
                };
                this.gtMasterService.saveCustomElementDataForGt(params).subscribe(data => {
                    let message = data.message;
                    if (message) {
                        var warningMessage = this.vari[0][message] || message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    resolve([]);
                });
            } else {
                resolve([]);
            }
        });
    }

    updateCustomElementValidations(self) {
        if (self.lookUpUIElementById) {
            for (var key in self.lookUpUIElementById) {
                if (self.lookUpUIElementById[key].isCustomElement) {
                    if (self.lookUpUIElementById[key].isRequired != self.lookUpUIElementById[key].forceRequired) {
                        self.lookUpUIElementById[key].isRequired = self.lookUpUIElementById[key].forceRequired;
                        self.isCustomElementUpdated = true;
                    }
                }
            }
        }
    }

    updateLockStatus(lockSn, lockByOther) {
        this.domain.lockedToolNum = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    updateRecordLockWithNewSession(moduleCode, lockSn) {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockValue":    lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.gtMasterService.updateRecordLockWithNewSession(params)).then(data => {
            if (data) {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockValue, false);
                }
            }
        });
    }

    fetchRecordLockStatusWithValue(sn: string, moduleCode: string) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockValue":    sn,
            "moduleCode":   moduleCode
        };
        return firstValueFrom(this.gtMasterService.recordLockStatusWithValue(params));
    }

    changeDateFormatForSaving(newGtMasterRecord) {
        newGtMasterRecord.lastActivityDate = dateToFrmtDate(newGtMasterRecord.lastActivityDate);
        newGtMasterRecord.lastCalDate = dateToFrmtDate(newGtMasterRecord.lastCalDate);
        newGtMasterRecord.calDueDate = dateToFrmtDate(newGtMasterRecord.calDueDate);
        newGtMasterRecord.statusCodeDate = dateToFrmtDate(newGtMasterRecord.statusCodeDate);
        newGtMasterRecord.delinqNoticeDate = dateToFrmtDate(newGtMasterRecord.delinqNoticeDate);
        newGtMasterRecord.purchaseDate = dateToFrmtDate(newGtMasterRecord.purchaseDate);
        newGtMasterRecord.freqChangeDate = dateToFrmtDate(newGtMasterRecord.freqChangeDate);
        newGtMasterRecord.escCalibDate = dateToFrmtDate(newGtMasterRecord.escCalibDate);
        newGtMasterRecord.escTransDate = dateToFrmtDate(newGtMasterRecord.escTransDate);
        newGtMasterRecord.contractAuthDate = dateToFrmtDate(newGtMasterRecord.contractAuthDate);
        newGtMasterRecord.contractPostDate = dateToFrmtDate(newGtMasterRecord.contractPostDate);
        newGtMasterRecord.dueDate = dateToFrmtDate(newGtMasterRecord.dueDate);
        newGtMasterRecord.invDate = dateToFrmtDateDetailedWithoutAmPm(newGtMasterRecord.invDate, true);
        newGtMasterRecord.invRefDocDate = dateToFrmtDate(newGtMasterRecord.invRefDocDate);
        newGtMasterRecord.invPostDate = dateToFrmtDateDetailedWithoutAmPm(newGtMasterRecord.invPostDate, true);
        newGtMasterRecord.dateService = dateToFrmtDate(newGtMasterRecord.dateService);
        newGtMasterRecord.dateService = dateToFrmtDate(newGtMasterRecord.dateService);
        newGtMasterRecord.recalcCalStatusDate = dateToFrmtDate(newGtMasterRecord.recalcCalStatusDate);
        newGtMasterRecord.dateConfirmed = dateToFrmtDate(newGtMasterRecord.dateConfirmed);
        newGtMasterRecord.dateModified = dateToFrmtDate(newGtMasterRecord.dateModified);
    }

    getStockRoomLocationsList() {
        if (!this.domain.gtMaster.stockRoom) {
            this.domain.gtMaster.stockRoom = this.userData.gtData.stockRoom;
        }
        if (!this.domain.gtLocations || this.domain.gtLocations.length == 0 || this.domain.gtLocations[0].gtype != this.domain.gtMaster.gtype || this.domain.gtLocations[0].stockRoom != this.domain.gtMaster.stockRoom) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "status":       "A",
                "stockRoom":    this.domain.gtMaster.stockRoom,
                "gtype":        this.domain.gtMaster.gtype
            };
            this.gtMasterService.listStockRoomLocation(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#warningMessGTMasterIdentification');
                } else {
                    this.domain.gtLocations = data.gtLocationList;
                    this.domain.gtMaster.gtLocations = data.gtLocationList;
                    this.domain.gtMaster.gtLocations.sort((a, b) => (a.location > b.location) ? 1 : -1);
                    this.domain.gtMaster.gtLocations.unshift({});
                    if (this.domain.gtMaster.useAssetStockLocRel === "T") {
                        this.filterStockRoomLocation();
                    }
                }
            });
        } else {
            this.domain.gtMaster.gtLocations = this.domain.gtLocations;
            this.domain.gtMaster.gtLocations.sort((a, b) => (a.location > b.location) ? 1 : -1);
            this.domain.gtMaster.gtLocations.unshift({});
            if (this.domain.gtMaster.useAssetStockLocRel === "T") {
                this.filterStockRoomLocation();
            }
        }
    }

    filterStockRoomLocation() {
        if (this.domain.gtMaster && this.domain.gtMaster.toolNum) {
            let params = {
                "toolNum":      this.domain.gtMaster.toolNum,
                "gtype":        this.userData.gtData.gtype,
                "stockRoom":    this.userData.gtData.stockRoom,
                "businessUnit": this.userData.businessUnit,
            };
            this.gtMasterService.getAssetToStockRoomLocationRelList(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal( '#warningMessGTMasterIdentification' );
                    } else {
                        let locations = data.assetToStockRoomLocationList.map(row => row.location);
                        if (!locations.includes(this.domain.gtMaster.location)) {
                            this.domain.gtMaster.location = null;
                        }
                        this.domain.gtMaster.gtLocations = this.domain.gtLocations.filter(row => {
                            return locations.includes(row.location);
                        });
                        this.domain.gtMaster.gtLocations.unshift({});
                    }
                });
        }
    }

    updateGtType(self) {
        // placeholder method.
    }
}
