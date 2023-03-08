// LINT_TAG 3A905150AFC8E003075CC3CDA34C4C7CBAE9CE6C2C202C364AA404C25D0257D4
'use strict';
import { HttpResponse } from '@angular/common/http';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxoShowModule } from 'devextreme-angular/ui/nested';
import dxTreeList from 'devextreme/ui/tree_list';
import $log from 'hlog';
import lodash from 'lodash';
import { Observable } from 'rxjs';
import { GtMaster } from 'src/sm_client/app/common/dataservice/domain/gtMaster.model';
import { GtStatus } from 'src/sm_client/app/common/dataservice/domain/gtStatus.model';
import { GtType } from 'src/sm_client/app/common/dataservice/domain/gtType.model';
import { CheckOutToolDisplayMessageDTO } from 'src/sm_client/app/common/dataservice/dto/checkOutToolDisplayMessageDTO.model';
import { DateOfExpectedReturnForGtCheckOutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dateOfExpectedReturnForGtCheckOutRequestDTO.model';
import { FindFormAssetNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormAssetNumberRequestDTO.model';
import { FindFormAssetNumberResponseDTO } from 'src/sm_client/app/common/dataservice/dto/findFormAssetNumberResponseDTO.model';
import { FindFormLoginIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model';
import { GetAssetStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAssetStatusListRequestDTO.model';
import { GtCheckoutPreventValidInfo } from 'src/sm_client/app/common/dataservice/dto/gtCheckoutPreventValidInfo.model';
import { SaveGtTransactionOutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveGtTransactionOutRequestDTO.model';
import { ValidatePasswordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePasswordRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { MESSAGE_DIALOG_BOX, VALIDATION_TYPE } from 'src/sm_client/app/components/common/enums-angular';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { TipTreeListColumn, TipTreeListConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate, frmtDateToDateWithoutTime } from 'src/sm_client/app/utils/dateUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { CheckOutTransactionDomain, GtTransactionOutResponseDTO, GtTransactionOutResponseDTOType, OriginalTreeListDataInterface } from './checkOutTransaction.domain';
import { CheckOutTransactionService } from './checkOutTransaction.service';
import { CheckOutTransactionCommonController } from './checkOutTransactionCommon.controller';

@Component({
    selector: 'check-out-transaction',
    templateUrl: './checkOutTransaction.html',
})
export class CheckOutTransactionComponent extends CheckOutTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxAngularService;
    checkOutDataResponse: GtTransactionOutResponseDTO;
    warningToolFailedMsg: string;
    newcalDueDate: string;
    recalcList: string; /* TODO: type check (string / Date) */
    fieldLabels: any; /* TODO: type check */

    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }

    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.assetNumberFindFormComponent.componentSetter(element);
    }

    constructor(public checkOutTransactionService: CheckOutTransactionService, public domain: CheckOutTransactionDomain, public tipSharedService: TipSharedService) {
        super('checkOutTransaction', checkOutTransactionService, domain, tipSharedService);

        // if(this.userData.gtData.gtAccessMap.GTfrmCheckInCustomer233 && this.userData.gtData.gtAccessMap.GTfrmCheckInCustomer233.accessType == 'E'){
        //     this.customerTabIsDisabled = false;
        // } else{
        //     this.customerTabIsDisabled = true;
        // }
        // if(this.userData.gtData.gtAccessMap.GTfrmCheckInEmp233 && this.userData.gtData.gtAccessMap.GTfrmCheckInEmp233.accessType == 'E'){
        //     this.employeeTabIsDisabled = false;
        // } else{
        //     this.employeeTabIsDisabled = true;
        // }
        // if(this.userData.gtData.gtAccessMap.GTfrmCheckInSupplier233 && this.userData.gtData.gtAccessMap.GTfrmCheckInSupplier233.accessType == 'E'){
        //     this.supplierTabIsDisabled = false;
        // } else{
        //     this.supplierTabIsDisabled = true;
        // }
        // if(this.userData.gtData.gtAccessMap.GTfrmTransferInEmp233 && this.userData.gtData.gtAccessMap.GTfrmTransferInEmp233.accessType == 'E'){
        //     this.transferTabIsDisabled = false;
        // } else{
        //     this.transferTabIsDisabled = true;
        // }

        /* $scope.$on('tip:logout', () => {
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
        }); */
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.stateChanging = false;
        this.domain.invalidPassword = true;
        // this.preventDefaultGridContainer = PREVENT_DEFAULT_GRID_CONTAINER;
        // this.preventDefaultGridConfig = this.getPreventDefaultGridConfig();
        this.domain.clearTab();
        // this.focusId('gtTransactionOutAssetNumber'); // TODO: discuss. the input field is not caught. That's why, cannot be focused right now.
        if (this.name == 'checkOutTransaction' && !this.domain.transactionDate) {
            this.checkOutTransactionService.getCurrentDBTime().subscribe(data => {
                if (data.message) {
                    this.domain.transactionDate = new Date();
                } else {
                    this.domain.transactionDate = new Date(data.currentDate);
                }
                this.resetScreenData();
            });
        }
        if (this.userData.gtData) {
            this.domain.gtPwAdmin = this.userData.gtData.gtPwadmin;
        }
        if (!this.vari) {
            this.initLanguage();
        }
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

        if (this.name == 'checkOutTransaction') {
            this.getCurrentLoggedInUserData();
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.getGtType();

        this.getAssetStatusList();
        this.getDateOfExpectedReturn();
    }

    // getPreventDefaultGridConfig() {
    //     let self = this;
    //     let gridConfig = new GridController().getGridDefaultConfig();
    //     gridConfig['columns'] = this.checkOutTransactionService.getPreventDefaultColumns(this.vari[0]);
    //     gridConfig['columnAutoWidth'] = true;
    //     gridConfig['wordWrapEnabled'] = true;
    //     gridConfig['bindingOptions'] =  {
    //         dataSource: 'vm.results'
    //     };
    //     gridConfig['height'] = 200;
    //     gridConfig.onContentReady = (e) => {
    //         $log.info('onContentReady', e);
    //         if(self.domain.preventDefaultGridData.length > 0) {
    //             var keys = e.component.getSelectedRowKeys();
    //             if (keys.length == 0) {
    //                 $log.info("Selecting First Row");
    //                 e.component.selectRowsByIndexes(0);
    //             }
    //         }
    //     };

    //     return gridConfig;
    // }

    getGtType(): void {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "gtType":       this.userData.gtData.gtype
        };
        this.checkOutTransactionService.getGtType(params).subscribe(data => {
            this.domain.gtSetup = data.gtType;
        });
    }

    getDateOfExpectedReturn(): void {
        if (!this.domain.dateOfExpectedReturn) {
            let params: DateOfExpectedReturnForGtCheckOutRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "gtType":       this.userData.gtData.gtype
            };
            this.checkOutTransactionService.getDateOfExpectedReturnForCheckOut(params).subscribe(data => {
                this.domain.dateOfExpectedReturn = data.body.dateOfExpectedReturn ? new Date(data.body.dateOfExpectedReturn) : null;
                this.resetScreenData();
                this.domain.dispatchEvent('DATE_OF_EXPECTED_RETURN');
            });
        }
    }

    getCurrentLoggedInUserData(): void {
        let params: FindFormLoginIdRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.checkOutTransactionService.getLoginIdList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.currentUserData = data.loginIdList[0];
                if (this.name != 'checkOutTransaction' && this.name != 'OutByEmployee') {
                    this.domain.header = {
                        ...this.domain.currentUserData
                    };
                    this.domain.requestingEmployee = lodash.cloneDeep(this.domain.currentUserData);
                }
            }
        });
    }

    getRequestEmployee($event?): void {
        console.log($event);
        if (this.domain.header.loginId) {
            if (this.domain.stateChanging) {
                return;
            } else if (this.domain.header.loginId == null || this.domain.header.loginId == "") {
                this.domain.requestingEmployee = {};
                this.validateEmployee();
            } else if (this.domain.requestingEmployee.loginId == this.domain.header.loginId) {
                this.domain.header = {
                    ...this.domain.requestingEmployee
                };
                if (this.domain.invalidPassword) {
                    this.promptForPassword();
                }
            } else if (this.domain.gtSetup.employeeValidateTrans === 'T') {
                let params: FindFormLoginIdRequestDTO = {
                    "loginId":      this.domain.header.loginId,
                    "businessUnit": this.userData.businessUnit
                };
                this.checkOutTransactionService.getLoginIdList(params).subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else if (!data.loginIdList || data.loginIdList.length == 0) {
                        this.domain.requestingEmployee = {};
                        this.validateEmployee();
                    } else {
                        this.domain.requestingEmployee = data.loginIdList[0];
                        this.domain.header = {
                            ...this.domain.requestingEmployee
                        };
                        this.validateEmployee();

                        if (this.domain.requestingEmployee.loginId) {
                            this.promptForPassword();
                        }
                    }
                });
            }
        }
    }

    requestEmployeeChanged(): void {
        this.domain.requestingEmployee = {};
        this.domain.invalidPassword = true;
        this.domain.header = {
            ...this.domain.header,
            "firstName": '',
            "lastName":  '',
            "deptNum":   '',
            "workShift": ''
        };
    }

    invalidHeader(): void {
        this.domain.invalidHeader = true;
        this.domain.header = {};
        this.domain.requestingEmployee = {};
        // this.focusId('checkOutTransactionRequestEmployee');
        $('#' + 'checkOutTransactionRequestEmployee').focus();
    }

    validateEmployee(): void {
        if (this.domain.gtSetup.employeeValidateTrans == 'T' && objectIsEmpty(this.domain.requestingEmployee)) {
            this.showWarningMessage('ENTER_VALID_LOGINID').then(res => {
                this.invalidHeader();
            }).catch(err => {
                this.invalidHeader();
            });
        } else if (this.domain.gtSetup.employeeValidate == VALIDATION_TYPE.OFF) {
            this.domain.invalidHeader = false;
        } else if (this.domain.gtSetup.employeeValidate == VALIDATION_TYPE.NULL_ALLOW && (this.domain.header.loginId == null || this.domain.header.loginId == '')) {
            this.domain.invalidHeader = false;
        } else {
            if (objectIsEmpty(this.domain.requestingEmployee)) {
                if (this.domain.gtSetup.employeeValidate == VALIDATION_TYPE.VALIDATION) {
                    this.showWarningMessage('ENTER_VALID_LOGINID').then(res => {
                        this.invalidHeader();
                    }).catch(err => {
                        this.invalidHeader();
                    });
                } else {
                    this.messageDialogBoxService.show('THE_REQUESTING_EMPLOYEE_IS_NOT_A_VALID_LOGIN_ID_DO_YOU_WISH_TO_CONTINUE',
                        MESSAGE_DIALOG_BOX.YESNO).then(res => {
                        if (res == MESSAGE_DIALOG_BOX.YES) {
                            this.domain.invalidHeader = false;
                        } else {
                            this.invalidHeader();
                        }
                    }).catch(err => {
                        this.invalidHeader();
                    });
                }
            }
        }
    }

    promptForPassword(): void {
        if (this.domain.gtSetup.employeeValidateTrans == 'T' && this.domain.gtSetup.promptPasswd == 'T' && this.userData.loginId != this.domain.requestingEmployee.loginId) {
            showModal('#authenticationModal');
        }
    }

    validatePassword(): void {
        let params: ValidatePasswordRequestDTO = {
            "loginId":  this.domain.requestingEmployee.loginId,
            "password": this.domain.requestingEmployee.password
        };

        this.checkOutTransactionService.validatePassword(params).subscribe(data => {
            hideModal('#authenticationModal');
            let warningMessage = null;
            if (data.message) {
                warningMessage = this.getVariMessage(data.message);
            } else if (!data.isValid) {
                warningMessage = this.getVariMessage("PLEASE_ENTER_A_VALID_LOGIN_PASSWORD_COMBINATION");
            } else {
                this.domain.invalidPassword = false;
            }

            if (warningMessage) {
                this.domain.requestingEmployee.password = null;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(response => {
                    // this.focusId('checkOutTransactionRequestEmployee');
                    $('#' + 'checkOutTransactionRequestEmployee').focus();
                    
                });
            }
        });
    }

    closePasswordValidationModal(): void {
        hideModal('#authenticationModal');
        // this.focusId('checkOutTransactionRequestEmployee');
        $('#' + 'checkOutTransactionRequestEmployee').focus();
    }

    showLoginIdFindForm(): void {
        showModal('#loginIdQuery');
        this.loginIdFindFormComponent.loadComponent().then(component => {
            component.showFindForm(null, false);
        })
    }

    loginIdFindFormGridClickOK(selectedRows: LoginIdFindFormEvent): void {
        this.domain.header = {
            ...selectedRows[0]
        };
        hideModal('#loginIdQuery');
        this.getRequestEmployee();
    }

    recordIsEdited(): void {
        this.domain.recordEdited = true;
    }

    checkNavigationValidity(): boolean {
        if (lodash.size(this.domain.originalTreeListData) > 0) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.checkNavigationValidity()) {
                    doLogout = false;
                } else {
                    this.domain.stateChanging = true;
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            default:
                break;
        }
        return doLogout;
    }

    createRecord() {
        if (this.domain.header.toolNum != null && this.domain.header.toolNum != '') {
            let params: FindFormAssetNumberRequestDTO = {
                "toolNum":      this.domain.header.toolNum,
                "gtype":        this.userData.gtData.gtype,
                "stockRoom":    this.userData.gtData.stockRoom,
                "businessUnit": this.userData.businessUnit,
                "statusList":   this.domain.statusList
            };
            let transactionPromise = this.validateAssetNumberWithStatus(params);

            if (transactionPromise) {
                transactionPromise.subscribe(data => {
                    if (data.body.message) {
                        this.showWarningMessage(data.body.message);
                    } else if (lodash.size(data.body.gtMasterList) > 0) {
                        this.domain.transactionTreeData = data.body.gtMasterList ? data.body.gtMasterList[0] : [];
                        this.domain.dispatchEvent('GT_TRANSACTION_DATA_FETCHED');
                        this.setCheckOutCommentsAccessByScreen(true);
                    }
                });
            }
        }
    }

    validateAssetNumberWithStatus(params: FindFormAssetNumberRequestDTO): Observable<HttpResponse<FindFormAssetNumberResponseDTO>> {
        return this.checkOutTransactionService.validateAssetNumberWithStatus(params);
    }

    // updateCommentsWithHtml() {
    //     let commentsText = "";
    //     if (this.domain.screenName == "OutToSupplier") {
    //         commentsText = $("#checkOutSupplierComments").html();
    //         this.domain.outToSupplierInfo.commentsText = this.removeHeadAndBodyTagsFromHTML(commentsText);
    //     } else if (this.domain.screenName == "OutToTransfer") {
    //         commentsText = $("#checkOutTransferComments").html();
    //         this.domain.outToTransferInfo.commentsText = this.removeHeadAndBodyTagsFromHTML(commentsText);
    //     } else if (this.domain.screenName == "OutByEmployee") {
    //         // commentsText = this.domain.outByEmployeeInfo.commentsText;
    //         // this.domain.outByEmployeeInfo.commentsText = this.removeHeadAndBodyTagsFromHTML(commentsText);
    //     } else if (this.domain.screenName == "OutToCustomer") {
    //         commentsText = $("#checkOutCustomerComments").html();
    //         this.domain.outToCustomerInfo.commentsText = this.removeHeadAndBodyTagsFromHTML(commentsText);
    //     }
    // }

    checkOutTransactionData(warningAccepted: string[] = [], contDespiteFails: boolean = false, assetValidationAccepted: boolean = false): void {
        // TODO: Client side validation needed for requirement WR-VII-JW-0095.05 - 06
        // let commentsText = $('#checkInTransactionMemo2').html();
        // this.domain.selectedRows = this.domain.selectedRows.map(item => {
        //     item.commentInText = commentsText;
        //     item.inDate = this.transactionDate;
        //     return item;
        // })
        if (this.isScreenDataValid()) {
            // this.updateCommentsWithHtml();
            if (this.domain.screenName == "OutByEmployee" &&  this.domain.outByEmployeeInfo.workOrder) {
                this.dataService.addMRUEntry( "workOrderMRU", this.domain.outByEmployeeInfo.workOrder);
            }
            if (this.domain.screenName == "OutByEmployee" &&  this.domain.outByEmployeeInfo.workCenter) {
                this.dataService.addMRUEntry( "workCenterMRU", this.domain.outByEmployeeInfo.workCenter);
            }
            if (this.domain.screenName == "OutToSupplier" &&  this.domain.outToSupplierInfo.supplier) {
                this.dataService.addMRUEntry( "supplierMRU", this.domain.outToSupplierInfo.supplier);
            }
            if (this.domain.screenName == "OutToCustomer" &&  this.domain.outToCustomerInfo.customer) {
                this.dataService.addMRUEntry( "customerNumberMRU", this.domain.outToCustomerInfo.customer);
            }
            let params: SaveGtTransactionOutRequestDTO = {
                "transactionToolList":     this.domain.selectedRows.map(row => row.toolNum),
                "gtType":                  this.userData.gtData.gtype,
                "stockRoom":               this.userData.gtData.stockRoom,
                "employee":                this.domain.header.loginId,
                "warningAccepted":         warningAccepted,
                "businessUnit":            this.userData.businessUnit,
                "employeeScreenInfo":      this.domain.screenName == "OutByEmployee" ? this.domain.outByEmployeeInfo : null,
                "supplierScreenInfo":      this.domain.screenName == "OutToSupplier" ? this.domain.outToSupplierInfo : null,
                "customerScreenInfo":      this.domain.screenName == "OutToCustomer" ? this.domain.outToCustomerInfo : null,
                "transferScreenInfo":      this.domain.screenName == "OutToTransfer" ? this.domain.outToTransferInfo : null,
                "continueCheckOut":        contDespiteFails,
                "assetValidationAccepted": assetValidationAccepted
            };

            let response: Observable<HttpResponse<GtTransactionOutResponseDTO>> = this.checkOutTransactionDataResponse(params);
            if (response) {
                response.subscribe(data => {
                    if (data.body.message) {
                        this.showWarningMessage(data.body.message);
                    } else if (!objectIsEmpty(data.body.failsList)) {
                        this.validateCheckOutServerSide(data.body.failsList);
                    } else if (lodash.size(data.body.checkedOutToolMessageList) > 0 )  {
                        this.displayCheckoutToolMessage(data.body);
                    } else if (data.body.failedToolListForPreventValid && data.body.failedToolListForPreventValid.length > 0) {
                        this.handleFailedToolValidation(data.body.failedToolListForPreventValid);
                        this.removeCheckedOutTools(data.body.failedToolListForPreventValid);
                    } else {
                        if (this.domain.screenName == "OutByEmployee") {
                            let tools = this.domain.selectedRows.map(function(item) {
                                return item.toolNum;
                            });
                            this.domain.toolListForLabelPrinting.push(...tools);
                        }
                        this.removeTransactionFromCheckOut();
                        if (data.body.dateSent && data.body.dateOfExpectedReturn) {
                            this.domain.transactionDate = frmtDateToDate(data.body.dateSent);
                            this.domain.dateOfExpectedReturn = frmtDateToDateWithoutTime(data.body.dateOfExpectedReturn);
                        }
                        this.resetScreenData(lodash.size(this.domain.originalTreeListData) > 0);
                    }
                });
            }
        }
    }

    displayCheckoutToolMessage(data: GtTransactionOutResponseDTO): void {
        this.checkOutDataResponse = data;
        this.generateMessageAndDisplay(data.checkedOutToolMessageList, "message");
        showModal('#checkedOutToolMessageModal');
    }

    checkOutToolMessageClickOk(): void {
        if (lodash.size(this.checkOutDataResponse.failedToolListForPreventValid) > 0) {
            this.handleFailedToolValidation(this.checkOutDataResponse.failedToolListForPreventValid);
            this.removeCheckedOutTools(this.checkOutDataResponse.failedToolListForPreventValid);
        } else {
            this.removeTransactionFromCheckOut();
            this.resetScreenData();
        }
    }

    removeCheckedOutTools(failToolObjList: GtCheckoutPreventValidInfo[]): void {
        let toolsFailedList: string[] = failToolObjList.map(row => row.toolNum);
        if (this.domain.screenName == "OutByEmployee") {
            let checkedOutTools: string[] = this.domain.originalTreeListData
                .filter(row => !toolsFailedList.includes(row.toolNum))
                .map(function(row) {
                    return row.toolNum;
                });
            this.domain.toolListForLabelPrinting.push(...checkedOutTools);
        }
        this.domain.originalTreeListData = this.domain.originalTreeListData.filter(row => toolsFailedList.includes(row.toolNum));
        this.domain.selectedRows = lodash.cloneDeep(this.domain.originalTreeListData);
        this.currentSelectedKey = this.domain.selectedRows ? this.domain.selectedRows[0].toolNum : "";
        this.generateTree();
    }

    isScreenDataValid(): boolean {
        let isValid: boolean = true;
        if ( this.domain.screenName == "OutByEmployee") {
            isValid = this.validateEmployeeScreenInfo();
        } else if (this.domain.screenName == "OutToSupplier") {
            isValid = this.validateSupplierScreenInfo();
        } else if (this.domain.screenName == "OutToCustomer") {
            isValid = this.validateCustomerScreenInfo();
        } else if ( this.domain.screenName == 'OutToTransfer') {
            isValid = this.validateTransferScreenInfo();
        }
        return isValid;
    }

    validateEmployeeScreenInfo(): boolean {
        if (!this.validateLoginIdFieldWhenCheckingOut()) {
            return false;
        } else if (this.domain.gtSetup.allowNullDateOfReturn == 'F' && !this.domain.outByEmployeeInfo.dateOfExpectedReturn) {
            this.showWarningMessage(this.getVariMessage('PLEASE_ENTER_DATE_OF_EXPECTED_RETURN'));
            return false;
        }
        this.domain.outByEmployeeInfo.dateTaken = dateToFrmtDateDetailed(this.domain.outByEmployeeInfo.dateTaken);
        this.domain.outByEmployeeInfo.dateOfExpectedReturn = dateToFrmtDateDetailed(this.domain.outByEmployeeInfo.dateOfExpectedReturn);
        return true;
    }

    validateSupplierScreenInfo(): boolean {
        if (!this.validateLoginIdFieldWhenCheckingOut()) {
            return false;
        } else if (this.domain.gtSetup.allowNullDateOfReturn == 'F' && !this.domain.outToSupplierInfo.dateOfExpectedReturn) {
            this.showWarningMessage(this.getVariMessage('PLEASE_ENTER_DATE_OF_EXPECTED_RETURN'));
            return false;
        } else if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' && !this.domain.outToSupplierInfo.siteCode) {
            this.showWarningMessage(this.getVariMessage('PLEASE_ENTER_SITE_CODE'));
            return false;
        } else if ((this.domain.gtSetup.poValidate == 'V' || this.domain.gtSetup.poValidate == 'L') && (!this.domain.outToSupplierInfo.poNumber || !this.domain.outToSupplierInfo.poLineNumber)) {
            this.showWarningMessage(this.getVariMessage('PLEASE_ENTER_VALID_PO_NUMBER_AND_PO_LINE_NUMBER_COMBINATION'));
            return false;
        }
        this.domain.outToSupplierInfo.activateSuppBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode;
        this.domain.outToSupplierInfo.dateOfShipperDocument = dateToFrmtDateDetailedWithoutAmPm(this.domain.outToSupplierInfo.dateOfShipperDocument);
        this.domain.outToSupplierInfo.dateSent = dateToFrmtDateDetailedWithoutAmPm(this.domain.outToSupplierInfo.dateSent);
        this.domain.outToSupplierInfo.dateOfExpectedReturn = dateToFrmtDateDetailedWithoutAmPm(this.domain.outToSupplierInfo.dateOfExpectedReturn);
        return true;
    }

    validateCustomerScreenInfo(): boolean {
        if (!this.validateLoginIdFieldWhenCheckingOut()) {
            return false;
        } else if (!this.domain.outToCustomerInfo.customer) {
            this.showWarningMessage(this.vari[0].WARRING_PLEASE_ENTER_CUSTOMER);
            return false;
        } else if (this.domain.gtSetup.allowNullDateOfReturn === "F" && !this.domain.outToCustomerInfo.dateOfExpectedReturn) {
            this.showWarningMessage(this.getVariMessage("PLEASE_ENTER_DATE_OF_EXPECTED_RETURN")).then(()=>{
                this.focusId("dateOfExpectedReturnForUI");
            });
            return false;
        }
        this.domain.outToCustomerInfo.dateOfShipperDocument = dateToFrmtDateDetailedWithoutAmPm(this.domain.outToCustomerInfo.dateOfShipperDocument, true);
        this.domain.outToCustomerInfo.dateSent = dateToFrmtDateDetailedWithoutAmPm(this.domain.outToCustomerInfo.dateOfShipperDocument, true);
        this.domain.outToCustomerInfo.shipperAuthDate = frmtDateToDateWithoutTime(dateToFrmtDateDetailedWithoutAmPm(this.domain.outToCustomerInfo.shipperAuthDate, true));
        this.domain.outToCustomerInfo.dateOfExpectedReturn = dateToFrmtDateDetailedWithoutAmPm(this.domain.outToCustomerInfo.dateOfExpectedReturn, true);
        return true;
    }

    validateTransferScreenInfo(): boolean {
        if (!this.validateLoginIdFieldWhenCheckingOut()) {
            return false;
        } else if (!this.domain.outToTransferInfo.newToolType || !this.domain.outToTransferInfo.newStockRoom) {
            this.showWarningMessage(this.getVariMessage('PLEASE_SELECT_TOOL_TYPE_STOCK_ROOM'));
            return false;
        } else if (this.domain.outToTransferInfo.newStockRoom == this.userData.gtData.stockRoom && this.domain.outToTransferInfo.newToolType == this.userData.gtData.gtype ) {
            this.showWarningMessage(this.getVariMessage('PLEASE_SELECT_DIFFERENT_STOCK_ROOM'));
            return false;
        }
        this.domain.outToTransferInfo.dateTransferOut = dateToFrmtDateDetailedWithoutAmPm(this.domain.outToTransferInfo.dateTransferOut, true);
        return true;
    }

    validateLoginIdFieldWhenCheckingOut(): boolean {
        if (!this.domain.header.loginId) {
            if (this.domain.gtSetup.employeeValidateTrans == 'T' || this.domain.gtSetup.employeeValidate == VALIDATION_TYPE.VALIDATION || this.domain.gtSetup.employeeValidate == VALIDATION_TYPE.LOOKUP) {
                this.showWarningMessage('ENTER_VALID_LOGINID').then(res => {
                    this.invalidHeader();
                }).catch(err => {
                    this.invalidHeader();
                });

                return false;
            }
            return true;
        }
        return true;
    }

    validateCheckOutServerSide(fails: Map<String, String>): void {
        let mapFieldToTools: string[] = [];
        let preventList: string[] = [];
        let recalcDate: string[];
        this.newcalDueDate = null;
        this.recalcList = /* "" */ null;
        let preventToolList= [];
        this.fieldLabels = {
            "locationCode":        this.vari[0].LOCATION_CODE,
            "workOrder":           this.vari[0].WORK_ORDER,
            "project":             this.vari[0].PROJECT,
            "contract":            this.vari[0].CONTRACT,
            "programCode":         this.vari[0].PROJECT_TO_PROGRAM_RELATION, // since only validation for program code is relation with project
            "supplier":            this.vari[0].SUPPLIER,
            "supplierAndSiteCode": this.vari[0].SUPPLIER_SITE_COMBINATION,
            "supplierAndPoNum":    this.vari[0].SUPPLIER_PO_NUM_RELEASE_NUM_PO_LINE_NUM_COMBINATION,
            "supplierToolManf":    this.vari[0].SUPPLIER_LIMITED_TO_TOOL_MANF,
            "customer":            this.vari[0].CUSTOMER,
            "owningContract":      this.vari[0].OWNING_CONTRACT,
            "recalculate":         this.vari[0].GT_MASTER_NEXT_CALIBRATION_WILL_BE_RECALCULATED,
            "recalculateDate":     this.vari[0].GT_MASTER_NEXT_CALIBRATION_WILL_BE_RECALCULATED_TO_DATE
        };
        for (let field in fails) {
            if (fails[field] == VALIDATION_TYPE.VALIDATION || fails[field] == VALIDATION_TYPE.NULL_ALLOW) {
                if (!preventList.includes(field)) {
                    preventList.push(field);
                }
                continue;
            }
            mapFieldToTools.push(field);
            if (field == "recalculate") {
                if (fails[field].includes("%2")) {
                    recalcDate = fails[field].split('%2%');
                    this.recalcList = recalcDate[0];
                    this.newcalDueDate = recalcDate[1];
                } else {
                    this.recalcList = fails[field];
                }
            }
        }
        if (lodash.size(preventList) > 0) {
            let message: string = this.getVariMessage('ENTER_VALID_VARIABLE');
            message = message.replace('%1%', preventList.map(field => this.fieldLabels[field]).join(', '));
            this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
            this.focusId(preventList[0]);
        } else if (lodash.size(mapFieldToTools) > 0) {
            let failList: string[] = mapFieldToTools;
            this.showNextWarningMessage(0, failList);
        }
    }

    focusId (id: string): void {
        if ( id ) { //set focus for validation.
            this.doFocus("#" + id);
        }
    }

    showNextWarningMessage(index: number, failList: string[], acceptedWarnings: string[] = []): void {
        if (index == lodash.size(failList)) {
            this.checkOutTransactionData(acceptedWarnings, true);
            return;
        }
        let field: string = failList[index];
        let message: string = "";
        if (field == "recalculate") {
            if (this.newcalDueDate != null) {
                message = this.fieldLabels["recalculateDate"];
                message = message.replace('%1%', this.recalcList);
                message = message.replace('%2%', this.newcalDueDate);
            } else {
                message = this.fieldLabels[field];
                message = message.replace('%1%', this.recalcList);
            }
        } else {
            message = this.getVariMessage('YES_NO_VARIABLE');
            message = message.replace('%1%', this.fieldLabels[field]);
        }
        this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                acceptedWarnings.push(field);
                this.showNextWarningMessage(index + 1, failList,  acceptedWarnings);
            } else {
                this.focusId(failList[0]);
            }
        });
    }

    deSelectRowsByKeys(keys: string[] = []): void {
        let treeList: dxTreeList<OriginalTreeListDataInterface, string> = this.domain.treeListComponent.getTreeListInstance();
        treeList.deselectRows(keys);
    }

    checkOutTransactionDataResponse(params: SaveGtTransactionOutRequestDTO): Observable<HttpResponse<GtTransactionOutResponseDTOType>> {
        if (this.domain.screenName == "OutToSupplier") {
            return this.checkOutTransactionService.checkOutTransactionOutToSupplier(params);
        } else if (this.domain.screenName == "OutToTransfer") {
            return this.checkOutTransactionService.checkOutTransactionOutToTransfer(params);
        } else if (this.domain.screenName == "OutByEmployee") {
            return this.checkOutTransactionService.checkOutTransactionOutByEmployee(params);
        } else if (this.domain.screenName == "OutToCustomer") {
            return this.checkOutTransactionService.checkOutTransactionOutToCustomer(params);
        }
        return null;
    }

    findMultipleAsset() {
        // angular.element('#assetNumberQuery').modal('show');
        showModal('#assetNumberQuery');
        let statusList: string[] = this.domain.statusList;
        let gtData: GtType = {
            "gtype":     this.userData.gtData.gtype,
            "stockRoom": this.userData.gtData.stockRoom,
            "readOnly":  true
        };
        // openAssetNumberFindForm(this, true, gtData, {
        //     "statusList": [ ...statusList ]
        // });
        this.assetNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(true, gtData, {
                "statausList": [ ...statusList ]
            });
        });
    }

    openAssetNumberFindFormModal() {
        // angular.element('#assetNumberQuery').modal('show');
        showModal('#assetNumberQuery');
        let statusList: string[] = this.domain.statusList;
        let gtData: GtType = {
            "gtype":     this.userData.gtData.gtype,
            "stockRoom": this.userData.gtData.stockRoom,
            "readOnly":  true
        };
        // openAssetNumberFindForm(this, false, gtData, {
        //     "statusList": [ ...statusList ]
        // });
        this.assetNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false, gtData, {
                "statausList": [ ...statusList ]
            });
        });
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType): void {
        if (rows.multiSelect) {
            //TODO
            this.domain.transactionTreeData = rows.selectedRows ? rows.selectedRows : [];
            this.domain.dispatchEvent('GT_TRANSACTION_DATA_FETCHED');
            // let params = {
            //     "toolNumList":  dataList.map(row => row.toolNum),
            //     "gtype":        this.userData.gtData.gtype,
            //     "stockRoom":    this.userData.gtData.stockRoom,
            //     "businessUnit": this.userData.businessUnit
            // };
            // let transactionPromise = this.fetchTransactionData(params);

            // if (transactionPromise) {
            //     transactionPromise.then(data => {
            //         if (data.message) {
            //             this.showWarningMessage(data.message);
            //         } else {
            //             this.domain.transactionTreeData = data.transactionList ? data.transactionList : [];
            //             this.$scope.$broadcast('GT_TRANSACTION_DATA_FETCHED');
            //         }
            //     });
            // }
        } else {
            this.domain.transactionTreeData = rows.selectedRows ? rows.selectedRows : [];
            this.domain.dispatchEvent('GT_TRANSACTION_DATA_FETCHED');
        }
        this.setCheckOutCommentsAccessByScreen(true);
        hideModal('#assetNumberQuery');
        // this.focusId('gtTransactionOutAssetNumber'); // TODO: showing gtTransactionOutAssetNumber as undefined
    }

    setCheckOutCommentsAccessByScreen(accessType: boolean): void {
        if (this.domain.screenName == 'OutToSupplier') {
            this.domain.bySuppCommentEditable = accessType;
        } else if (this.domain.screenName == 'OutByEmployee') {
            this.domain.byEmpCommentEditable = accessType;
        } else if (this.domain.screenName == 'OutToCustomer') {
            this.domain.byCustCommentEditable = accessType;
        } else if (this.domain.screenName == 'OutToTransfer') {
            this.domain.byTransCommentEditable = accessType;
        }
    }

    // setCheckOutCommentDivAccess(id, accessType) {
    //     $("#" + id).attr('contenteditable', accessType);
    // }

    allowCreate(): boolean {
        return this.domain.header.toolNum && this.domain.header.toolNum.length;
    }

    allowCheckOut(): boolean {
        return !this.domain.recordEdited && lodash.size(this.domain.selectedRows) > 0;
    }

    allowCancelCheckOut(): boolean {
        return !this.domain.recordEdited && lodash.size(this.domain.originalTreeListData) > 0;
    }

    cancelCheckOutTransaction(): void {
        this.domain.checkOutCanceled = true;
        this.domain.dispatchEvent('GT_CANCEL_TRANSACTION_CHECK_OUT')
        this.resetScreenData();
    }

    resetScreenData(commentEditable: boolean = false): void {
        this.domain.byEmpCommentEditable = commentEditable;
        this.domain.bySuppCommentEditable = commentEditable;
        this.domain.byCustCommentEditable = commentEditable;
        this.domain.byTransCommentEditable = commentEditable;

        this.domain.outByEmployeeInfo = {};
        this.domain.outByEmployeeInfo.dateTaken = dateToFrmtDate(this.domain.transactionDate);
        this.domain.outByEmployeeInfo.commentsText = "";
        this.domain.outByEmployeeInfo.dateOfExpectedReturn = this.domain.dateOfExpectedReturn ? dateToFrmtDate(this.domain.dateOfExpectedReturn) : null;

        this.domain.outToSupplierInfo = {};
        this.domain.outToSupplierInfo.dateSent = dateToFrmtDate(this.domain.transactionDate);
        this.domain.outToSupplierInfo.commentsText = "";
        this.domain.outByEmployeeInfo.dateOfExpectedReturn = this.domain.dateOfExpectedReturn ? dateToFrmtDate(this.domain.dateOfExpectedReturn) : null;
        this.domain.outToSupplierInfo.poReleaseNum = 0;
        this.domain.supplierName = null;

        this.domain.outToCustomerInfo = {};
        this.domain.outToCustomerInfo.dateOfShipperDocument = dateToFrmtDate(this.domain.transactionDate);
        this.domain.outToCustomerInfo.commentsText = "";
        this.domain.outToCustomerInfo.dateOfExpectedReturn = this.domain.dateOfExpectedReturn ? dateToFrmtDate(this.domain.dateOfExpectedReturn) : null;
        this.domain.outToCustomerInfo.sendNotifToProgram = (this.domain.gtSetup && this.domain.gtSetup.sendProgramNotification == 'T') ? true : false;

        this.domain.outToTransferInfo = {};
        this.domain.outToTransferInfo.commentsText = "";
        this.domain.outToTransferInfo.dateTransferOut = dateToFrmtDate(this.domain.transactionDate);
        this.domain.dispatchEvent("GT_SCREEN_RESET");
    }

    getAssetStatusList(): void {
        if (lodash.size(this.domain.statusList) == 0) {
            let checkOutStatusList: string[] = [ 'OE', 'OS', 'OC', 'TO' ];
            let params: GetAssetStatusListRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.checkOutTransactionService.getAssetStatusList(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    let allStatusCodeList: GtStatus[] = data.statusList ? data.statusList : [];
                    if (lodash.size(allStatusCodeList) > 0) {
                        this.domain.statusObjList = allStatusCodeList.filter(row => !checkOutStatusList.includes(row.gtStatusCode) && row.preventTransChkOut == 'F');
                        this.domain.statusList = this.domain.statusObjList.map(row => row.gtStatusCode);
                    }
                }
            });
        }
    }

    // Check out Tool validation handling
    handleFailedToolValidation(failedToolList: GtCheckoutPreventValidInfo[]): void {
        let preventToolList: GtCheckoutPreventValidInfo[] = [];
        this.warningToolFailedMsg = "";
        preventToolList = failedToolList ? failedToolList.filter(row => row.failureType == 'P') : [];
        if (lodash.size(preventToolList) > 0) {
            this.generateMessageAndDisplay(preventToolList, "failureInfo");
            showModal('#preventToolModal');
        } else {
            preventToolList = failedToolList ? failedToolList.filter(row => row.failureType == 'M') : [];
            if (lodash.size(preventToolList) > 0) {
                this.generateMessageAndDisplay(preventToolList, "failureInfo");
                showModal('#yesNoToolModal');
            }
        }
    }

    generateMessageAndDisplay(preventToolList: GtCheckoutPreventValidInfo[], messageInfoProp: string): void {
        this.warningToolFailedMsg = "";
        for (let elem of preventToolList) {
            this.warningToolFailedMsg = this.warningToolFailedMsg.concat(this.generateMessageBasedOnFailureInfo(elem, messageInfoProp));
        }
    }

    generateMessageBasedOnFailureInfo(toolInfoObj: GtCheckoutPreventValidInfo, messageInfoProp: string): string {
        let message: string = "\n";
        switch (toolInfoObj[messageInfoProp]) {
            case "TOOL_DOES_NOT_EXIST":
                message = message.concat(this.getVariMessage('PLEASE_ENTER_VALID_ASSET_NUMBER').replace('%1%', toolInfoObj.toolNum));
                message = message.concat("\n ");
                break;
            case "CALIB_DUE_DATE_IS_PASS":
                message = message.concat(this.getVariMessage('ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_TRANSACT_ARE_DUE_FOR_CALIB_AND_OR_PM').replace('%1%', toolInfoObj.toolNum).replace("%2%", toolInfoObj.toolDesc || "").replace("%3%", toolInfoObj.calibDueDate ? dateToFrmtDate(toolInfoObj.calibDueDate) : '' ).replace("%4%", toolInfoObj.pmDueDate ? dateToFrmtDate(toolInfoObj.pmDueDate) : ''));
                message = message.concat("\n ");
                break;
            case "FAILED_CALIB_INSP_STATUS":
                message = message.concat(this.getVariMessage('ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_CHECK_OUT_CALIB_INSP_STATUS_FAILED').replace('%1%', toolInfoObj.toolNum).replace("%2%", toolInfoObj.toolDesc || ""));
                message = message.concat("\n ");
                break;
            case "DOES_NOT_HAVE_SKILL":
                message = message.concat(this.getVariMessage('SKILL_LEVEL_REQUIRED_FOR_THIS_ASSET_HAS_NOT_BEEN_OBTAINED_OR_HAVE_EXPIRED_FOR_REQUESTING_EMP').replace('%1%', toolInfoObj.toolNum).replace("%2%", toolInfoObj.toolDesc || "").replace("%3%", toolInfoObj.skillLevel));
                message = message.concat("\n ");
                break;
            case "TOOL_STATUS_PREVENT_CHECK_OUT":
                message = message.concat(this.getVariMessage('ASSET_ASSET_STATUS_IS_SET_TO_PREVENT_CHECKOUT').replace('%1%', toolInfoObj.toolNum).replace("%2%", toolInfoObj.assetStatus));
                message = message.concat("\n ");
                break;
            case "PART_OF_TEST_STATION":
                message = message.concat(this.getVariMessage('ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_CHECKOUT_ARE_PART_OF_A_TEST_STATION').replace('%1%', toolInfoObj.subToolNum).replace("%2%", toolInfoObj.subToolNumDesc || ""));
                message = message.concat("\n ");
                break;
            case "SUB_TOOLS_NOT_AT_SAME_STATUS":
                message = message.concat(this.getVariMessage('YOU_ARE_ATTEMPTING_TO_PROCESS_A_TRANSACTION_FOR_A_TEST_STATION_WHERE_ONE_OR_MORE_OF_TE_SUB_ASSETS_WILL_NOT_BE_INCLUDED_AS_THEY_ARE_NOT_AT_SAME_ASSET_STATUS').replace('%1%', toolInfoObj.toolNum).replace("%2%", toolInfoObj.toolDesc || "").replace("%3%", toolInfoObj.assetStatus).replace("%4%", toolInfoObj.subToolNum).replace("%5%", toolInfoObj.subToolNumDesc).replace("%6%", toolInfoObj.subToolStatus));
                message = message.concat("\n ");
                break;
            case "NEXT_DUE_DATE_RECALCULATED_MESSAGE":
                message = message.concat(this.getVariMessage('NEXT_DUE_DATE_RECALCULATED_MESSAGE').replace('%1%', toolInfoObj.toolNum).replace("%2%", toolInfoObj.toolDesc || "").replace("%3%", toolInfoObj.assetStatus).replace("%4%", toolInfoObj.calibDueDate ? dateToFrmtDate(toolInfoObj.calibDueDate) : '').replace("%5%", toolInfoObj.newCalibDueDate ? dateToFrmtDate(toolInfoObj.newCalibDueDate) : ''));
                message = message.concat("\n ");
                break;
            default:
                message =  message.concat("Asset Number: ").concat(toolInfoObj.toolNum).concat(" ").concat(toolInfoObj[messageInfoProp]);
                message = message.concat("\n ");
                break;
        }

        return message;
    }

    printLabel(): void {
        this.domain.dispatchEvent('GT_TRANSACTION_PRINT_LABELS');
    }

    keypressOnAssetNumber(keyEvent: any): void {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            this.createRecord();
            this.domain.header.toolNum = "";
            this.focusId('gtTransactionOutAssetNumber');
        }
    }
}
