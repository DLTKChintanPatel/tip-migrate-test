// LINT_TAG 2FE204B118260DCDECF3FFAC59C43BEA4FC8FF14AB7309CC3846176B710CB56
'use strict';
import $log from 'hlog';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CheckInTransactionCommonController } from './checkInTransactionCommon.controller';
import { CheckInTransactionService } from './checkInTransaction.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ArrayObject, CheckInTransactionDomain, FieldLabels, GridRecordInterface, GtAssetToStockRoomSaveUpdateDeleteRequestDTOExt, ListRequestDTO, ListResponseDTO, MapObject, TransactionInRequestDTO, TransactionInResponseDTO } from './checkInTransaction.domain';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX, VALIDATION_TYPE } from 'src/sm_client/app/components/common/enums-angular';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import lodash from 'lodash';
import { TipPivotGridHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GtTypeGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeGetRequestDTO.model';
import { FindFormLoginIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { ValidatePasswordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePasswordRequestDTO.model';
import { GtType } from 'src/sm_client/app/common/dataservice/domain/gtType.model';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { Observable } from 'rxjs';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { FindFormAssetNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormAssetNumberRequestDTO.model';
import { GtPreventMaintenanceRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtPreventMaintenanceRequestDTO.model';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GtLocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model';
import { GtMaster } from 'src/sm_client/app/common/dataservice/domain/gtMaster.model';
import { GtAssetToStockRoomDTO } from 'src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomDTO.model';
import { GtLocationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { SaveGtTransactionInFromSupplierRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveGtTransactionInFromSupplierRequestDTO.model';
import { SaveGtTransactionInTransferInRequestDTO } from 'src/sm_client/app/common/dataservice/service/saveGtTransactionInTransferInRequestDTO.model';
import { SaveGtTransactionInByEmployeeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveGtTransactionInByEmployeeRequestDTO.model';
import { SaveGtTransactionInFromCustomerRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveGtTransactionInFromCustomerRequestDTO.model';
import dxDataGrid from 'devextreme/ui/data_grid';
import { MaintenanceDetailsComponent } from '../../../common/maintenanceDetails-angular/maintenanceDetails.component';

@Component({
    selector: 'check-in-trnasaction',
    templateUrl: './checkInTransaction.html'
})
export class CheckInTransactionComponent extends CheckInTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxService;
    preventDefaultGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    preventDefaultGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    preventDefaultGridConfig: TipGridConfig<GtType>;
    transactionDate: Date;
    customerTabIsDisabled: boolean;
    employeeTabIsDisabled: boolean;
    supplierTabIsDisabled: boolean;
    transferTabIsDisabled: boolean;
    gridHelper: TipPivotGridHelper;
    @ViewChild(GridComponent) preventDefaultGridComponent: GridComponent;
    fieldLabels: FieldLabels;
    @ViewChild("checkOutTransactionMemoContainer") checkOutTransactionMemoContainerComponent: DxHtmlEditorComponent;
    @ViewChild("checkInTransactionMemoContainer") checkInTransactionMemoContainerComponent: DxHtmlEditorComponent;
    checkOutTransactionMemoAttachmentSettings: TipAttachmentSettings;
    checkInTransactionMemoAttachmentSettings: TipAttachmentSettings;
    @ViewChild("checkOutTransactionMemoAttachment") checkOutTransactionMemoAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("checkInTransactionMemoAttachment") checkInTransactionMemoAttachmentComponent: TipAttachmentBarComponent;
    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();


    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.assetNumberFindFormComponent.componentSetter(element);
    }

    maintenanceDetailsComponent = new LazyLoadedChildHelper<MaintenanceDetailsComponent>();
    @ViewChild(MaintenanceDetailsComponent) set maintenanceDetailsInit(element: MaintenanceDetailsComponent) {
        this.maintenanceDetailsComponent.componentSetter(element);
    }

    constructor(public checkInTransactionService: CheckInTransactionService, public domain: CheckInTransactionDomain, public tipSharedService: TipSharedService) {
        super('checkInTransaction', checkInTransactionService, domain, tipSharedService);
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.stateChanging = false;
        this.domain.invalidPassword = true;
        this.preventDefaultGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PREVENT_DEFAULT_GRID_CONTAINER;
        this.preventDefaultGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PREVENT_DEFAULT_GRID_GENERIC_NAME;
        this.domain.clearTab();
        this.domain.currentName = 'checkInTransaction';
        if (this.name == 'checkInTransaction' && !this.transactionDate) {
            this.checkInTransactionService.getCurrentDBTime().subscribe(data => {
                if (data.message) {
                    this.transactionDate = new Date();
                } else {
                    this.transactionDate = new Date(data.currentDate);
                }
            });
        }
        if (this.userData.gtData) {
            this.domain.gtPwAdmin = this.userData.gtData.gtPwadmin;
        }
        if (!this.vari) {
            this.initLanguage();
        }
        this.getGtType();

        let checkInCustomerAccessType: string = lodash.get(this, "userData.gtData.gtAccessMap.GTfrmCheckInCustomer233.accessType", "");
        if (checkInCustomerAccessType == "E") {
            this.customerTabIsDisabled = false;
        } else {
            this.customerTabIsDisabled = true;
        }
        let frmCheckInEmployeeAccessType: string = lodash.get(this, "userData.gtData.gtAccessMap.GTfrmCheckInEmp233.accessType", "");
        if (lodash.isEqual(frmCheckInEmployeeAccessType, 'E')) {
            this.employeeTabIsDisabled = false;
        } else {
            this.employeeTabIsDisabled = true;
        }
        let gtFromCheckInSupplier: string = lodash.get(this, "userData.gtData.gtAccessMap.GTfrmCheckInSupplier233.accessType", "");
        if (lodash.isEqual(gtFromCheckInSupplier, 'E')) {
            this.supplierTabIsDisabled = false;
        } else {
            this.supplierTabIsDisabled = true;
        }
        let gtFromTransferInEmployeeAccessType: string = lodash.get(this, "userData.gtData.gtAccessMap.GTfrmTransferInEmp233.accessType", "");
        if (lodash.isEqual(gtFromTransferInEmployeeAccessType, 'E')) {
            this.transferTabIsDisabled = false;
        } else {
            this.transferTabIsDisabled = true;
        }
        this.loadGtLocationList();

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "CLEAR_IN_FROM_SUPPLIER_ITEM_SPECIFIC_DATA", () => {
            this.domain.currentSelectedRecord = {};
        });

        this.subscribeToEventQueueService(this.domain, 'SHOW_MAINTENANCE_DETAIL', () => {
            this.maintenanceDetails();
        })

        if (this.name == 'checkInTransaction') {
            this.getCurrentLoggedInUserData();
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.preventDefaultGridContainer, this.preventDefaultGridGenericName, this.preventDefaultGridComponent.getGridInstance());
        this.preventDefaultGridConfig = this.getPreventDefaultGridConfig();
        this.setEditorConfigCheckOut();
        this.setEditorConfigCheckIn();
        this.initializeCheckOutTransactionAttachmentBar();
        this.initializeCheckInTransactionAttachmentBar();
    }

    getPreventDefaultGridConfig(): TipGridConfig<GtType> {
        let gridConfig: TipGridConfig<GtType> = GridComponent.getGridDefaultConfig(this.preventDefaultGridContainer);
        gridConfig['columns'] = this.checkInTransactionService.getPreventDefaultColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['height'] = 200;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            if (lodash.size(this.domain.preventDefaultGridData) > 0) {
                let keys: any = e.component.getSelectedRowKeys();
                if (lodash.size(keys) == 0) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getGtType(): void {
        let params: GtTypeGetRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "gtType":       this.userData.gtData.gtype
        };
        this.checkInTransactionService.getGtType(params).subscribe(data => {
            this.domain.gtSetup = data.gtType;
        });
    }

    getCurrentLoggedInUserData(): void {
        let params: FindFormLoginIdRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.checkInTransactionService.getLoginIdList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.currentUserData = data.loginIdList[0];
                this.domain.header = {
                    ...this.domain.currentUserData
                };
                this.domain.requestingEmployee = lodash.cloneDeep(this.domain.currentUserData);
            }
        });
    }

    getRequestEmployee(): void {
        if (this.domain.stateChanging) {
            return;
        } else if (this.domain.header.loginId == null || this.domain.header.loginId == "" || this.domain.header.loginId == undefined) {
            //nothing user should beable to nav if no login id exists and should bebale to use screen
            // this.domain.requestingEmployee = {};
            // this.validateEmployee();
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
            this.checkInTransactionService.getLoginIdList(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (!data.loginIdList || lodash.size(data.loginIdList) == 0) {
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
        this.focusId('CheckInTransactionRequestEmployee');
    }

    validateEmployee(): void {
        if (this.domain.gtSetup.employeeValidateTrans == 'T' && this.objectIsEmpty(this.domain.requestingEmployee)) {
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
            if (this.objectIsEmpty(this.domain.requestingEmployee)) {
                if (this.domain.gtSetup.employeeValidate != VALIDATION_TYPE.LOOKUP) {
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

        this.checkInTransactionService.validatePassword(params).subscribe(data => {
            hideModal('#authenticationModal');
            let warningMessage: string = null;
            if (data.message) {
                warningMessage = this.getVariMessage(data.message);
            } else if (!data.isValid) {
                warningMessage = this.getVariMessage("PLEASE_ENTER_A_VALID_LOGIN_PASSWORD_COMBINATION");
            } else {
                this.domain.invalidPassword = false;
            }

            if (!lodash.isNull(warningMessage)) {
                this.domain.requestingEmployee.password = null;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(response => {
                    this.focusId('CheckInTransactionRequestEmployee');
                });
            }
        });
    }

    closePasswordValidationModal() {
        hideModal('#authenticationModal');
        this.focusId('CheckInTransactionRequestEmployee');
    }

    // common tree list functions

    showLoginIdFindForm(): void {
        this.loginIdFindFormComponent.loadComponent().then(component => {
            component.showFindForm(null, false);
        });
        showModal('#loginIdQuery');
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
        if (this.domain.originalTreeListData.length) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        let doLogout: boolean = true;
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

    focusId(id: string): void {
        // this.doFocus("#" + id);
        $('#' + id).focus();
    }

    createRecord(): void {
        if (!isNullOrEmpty(this.domain.header.toolNum)) {
            let params: ListRequestDTO = {
                "toolNumList":  [ this.domain.header.toolNum ],
                "gtype":        this.userData.gtData.gtype,
                "stockRoom":    this.userData.gtData.stockRoom,
                "businessUnit": this.userData.businessUnit
            };
            let transactionPromise: Observable<ListResponseDTO> = this.fetchTransactionData(params);

            if (transactionPromise) {
                transactionPromise.subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else if (lodash.size(data.transactionList) == 0) {
                        this.showWarningMessage(this.getVariMessage('PLEASE_ENTER_A_VALID_ASSET_NUMBER_1_BEFORE_CONTINUING').replace('%1%', this.domain.header.toolNum));
                    } else {
                        this.getGtMaster(this.domain.header.toolNum).then(result => {
                            if (result.message) {
                                this.showWarningMessage(this.getVariMessage(result.message));
                            }
                            this.domain.transactionTreeData = data.transactionList ? data.transactionList : [];
                            this.domain.transactionTreeData.forEach(row => {
                                row.gtLocationList = result.locations;
                                if (result.locations.length === 1) {
                                    row.location = result.locations[0].location;
                                }
                                row.gtLocationList.unshift({});
                            });
                            this.domain.dispatchEvent('GT_TRANSACTION_DATA_FETCHED');
                        });
                    }
                });
            }
        }
    }

    fetchTransactionData(params: ListRequestDTO): Observable<ListResponseDTO> {
        if (this.domain.screenName == "FromSupplier") {
            return this.checkInTransactionService.getTransactionInFromSupplierList(params);
        } else if (this.domain.screenName == "TransferIn") {
            return this.checkInTransactionService.getTransactionInFromTransferList(params);
        } else if (this.domain.screenName == "ByEmployee") {
            return this.checkInTransactionService.getTransactionInByEmployeeList(params);
        } else if (this.domain.screenName == "FromCustomer") {
            return this.checkInTransactionService.getTransactionInFromCustomerList(params);
        }
        return null;
    }

    async validateCheckInTransactionDueDate(): Promise<boolean> {
        return new Promise((resolve, reject) => {
            let message: string = "";
             let hasInvalidData: boolean = false;
    
            for(let i = 0; i < this.domain.selectedRows.length; i++) {
                if((this.domain.gtSetup.calDueReq == 'P' || this.domain.gtSetup.calDueReq == 'M') && !this.domain.selectedRows[i].calDueDate) {
                    message += '\n' + this.domain.selectedRows[i].toolNum + ' - ' + this.domain.selectedRows[i].toolNumDesc + '\n';
                    hasInvalidData = true;
                }
            }
    
            if(this.domain.gtSetup.calDueReq == 'P' && hasInvalidData) {
                let warningMessage = this.getVariMessage('DATE_NEXT_CALIBRATION_DUE_MISSING_PREVENT_WARNING');
                
                this.messageDialogBoxService.show(warningMessage.replace('%1%', message), MESSAGE_DIALOG_BOX.OK).then(res => {
                    resolve(false);
                });
            } else if(this.domain.gtSetup.calDueReq == 'M' && hasInvalidData) {
                let warningMessage = this.getVariMessage('DATE_NEXT_CALIBRATION_DUE_MISSING_SOFT_WARNING');
    
                this.messageDialogBoxService.show(warningMessage.replace('%1%', message), MESSAGE_DIALOG_BOX.YESNO).then(res => {
                    if(res == MESSAGE_DIALOG_BOX.NO) {
                        resolve(false);
                    } else {
                        resolve(true);
                    }
                })
            } else {
                resolve(true);
            }
        });
    }

    async validateCheckInTransactionCertificate(): Promise<boolean> {
        return new Promise((resolve, reject) => {
            let message: string = "";
            let hasInvalidData: boolean = false;
    
            for(let i = 0; i < this.domain.selectedRows.length; i++) {
                if((this.domain.gtSetup.certificateReq == 'P' || this.domain.gtSetup.certificateReq == 'M') && !this.domain.selectedRows[i].certificateNum) {
                    message += '\n' + this.domain.selectedRows[i].toolNum + ' - ' + this.domain.selectedRows[i].toolNumDesc + '\n';
                    hasInvalidData = true;
                }
            }
    
            if(this.domain.gtSetup.certificateReq == 'P' && hasInvalidData) {
                let warningMessage = this.getVariMessage('CERTIFICATE_NUMBER_MISSING_PREVENT_WARNING');
                
                this.messageDialogBoxService.show(warningMessage.replace('%1%', message), MESSAGE_DIALOG_BOX.OK).then(res => {
                    resolve(false);
                });
            } else if(this.domain.gtSetup.certificateReq == 'M' && hasInvalidData) {
                let warningMessage = this.getVariMessage('CERTIFICATE_NUMBER_MISSING_SOFT_WARNING');
    
                this.messageDialogBoxService.show(warningMessage.replace('%1%', message), MESSAGE_DIALOG_BOX.YESNO).then(res => {
                    if(res == MESSAGE_DIALOG_BOX.NO) {
                        resolve(false);
                    } else {
                        resolve(true);
                    }
                })
            } else {
                resolve(true);
            }
        });
    }

    async checkInTransactionData(warningAccepted: string[] = []): Promise<void> {
        if (this.domain.header.loginId == null || this.domain.header.loginId == undefined) {
            this.showWarningMessage('ENTER_VALID_LOGINID').then(res => {
                this.invalidHeader();
            }).catch(err => {
                this.invalidHeader();
            });
        } else {
            if (this.domain.screenName == "FromCustomer") {
                this.domain.selectedRows.forEach(row => {
                    if (row.customerNumber) {
                        this.tipSharedService.angularDataService.addMRUEntry( "customerNumberMRU", row.customerNumber);
                    }
                });
            }
            
            let dueDatesOk: boolean = await this.validateCheckInTransactionDueDate();
            let certificatesOk:boolean = true;
            if (this.domain.screenName === "FromSupplier") {
                certificatesOk = await this.validateCheckInTransactionCertificate();
            }

            if(!dueDatesOk || !certificatesOk) {
                this.resetScreenData();
                this.domain.dispatchEvent('CLEAR_GRID_SELECTIONS');
                return;
            }

            let commentsText: string = this.domain.commentsInMemoText;
            this.domain.selectedRows = this.domain.selectedRows.map(item => {
                item.commentInText = commentsText;
                item.inDate = this.transactionDate;
                return item;
            });
            let params: TransactionInRequestDTO = {
                "transactionList": [ ...this.domain.selectedRows as GridRecordInterface[] ],
                "gtType":          this.userData.gtData.gtype,
                "stockRoom":       this.userData.gtData.stockRoom,
                "employee":        this.domain.header.loginId,
                "warningAccepted": warningAccepted,
                "businessUnit":    this.userData.businessUnit
            };

            let response: Observable<TransactionInResponseDTO> = this.checkInTransactionDataResponse(params);
            if (response) {
                response.subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else if (!this.objectIsEmpty(data.failsList)) {
                        this.validateCheckInServerSide(data.failsList);
                    } else {
                        if (!this.objectIsEmpty(data.advisoryList)) {
                            this.advisoryMessageDisplay(data.advisoryList);
                        }
                        this.removeTransactionFromCheckIn();
                        this.resetScreenData();
                    }
                });
            }
        }
    }

    resetScreenData(): void {
        this.domain.commentsInMemoText = "";
        this.domain.commentsOutMemoText = "";
        this.domain.dispatchEvent('CLEAR_IN_FROM_SUPPLIER_ITEM_SPECIFIC_DATA');
    }

    validateCheckInServerSide(failsList: Map<String, Map<String, String>>): void {
        let mapFieldToTools: ArrayObject = {};
        let preventList: string[] = [];
        let preventToolList: string[] = [];
        this.fieldLabels = {
            "location":       this.getVariMessage('STOCK_ROOM_LOCATION'),
            "calDueDate":     this.getVariMessage('DATE_NEXT_CALIBRATION_DUE'),
            "certificateNum": this.getVariMessage('CERTIFICATE_NUMBER'),
            "customerNumber": this.getVariMessage('CUSTOMER'),
            "owningContract": this.getVariMessage('CONTRACT'),
        };

        for (let tool in failsList) {
            let fails: Map<String, String> = failsList[tool];
            for (let field in fails) {
                if (fails[field] == VALIDATION_TYPE.VALIDATION) {
                    if (!preventList.includes(field)) {
                        preventList.push(field);
                    }
                    if (!preventToolList.includes(tool)) {
                        preventToolList.push(tool);
                    }
                    continue;
                }
                if (!mapFieldToTools[field]) {
                    mapFieldToTools[field] = [];
                }
                mapFieldToTools[field].push(tool);
            }
        }
        if (lodash.size(preventList) > 0) {
            let message: string = this.getVariMessage('ENTER_VALID_VARIABLE').replace('%1%', preventList.map(field => this.fieldLabels[field]).join(', '));
            this.showWarningMessage(message);
        } else if (lodash.size(Object.keys(mapFieldToTools)) > 0) {
            let failList: string[] = Object.keys(mapFieldToTools);
            this.showNextWarningMessage(0, failList, mapFieldToTools);
        }
    }

    showNextWarningMessage(index: number, failList: string[], mapFieldToTools: ArrayObject, acceptedWarnings: string[] = []): void {
        if (index == lodash.size(failList)) {
            this.checkInTransactionData(acceptedWarnings);
            return;
        }
        let field: string = failList[index];
        let message: string = this.getVariMessage('YES_NO_VARIABLE').replace('%1%', this.fieldLabels[field]);
        this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                acceptedWarnings.push(field);
                this.showNextWarningMessage(index + 1, failList, mapFieldToTools, acceptedWarnings);
            }
        });
    }
    advisoryMessageDisplay(advisoryList: Map<String, Map<String, String>>): void {
        let calDueDate: MapObject[] = [];
        let pmDueDate: MapObject[] = [];
        for (let tool in advisoryList) {
            let fails: Map<string, string> = advisoryList[tool];
            for (let field in fails) {
                if (field == "calDueDate") {
                    if (!calDueDate[tool]) {
                        calDueDate[tool] = fails;
                    }
                    continue;
                } else if (field == "pmDueDate") {
                    if (!pmDueDate[tool]) {
                        pmDueDate[tool] = fails;
                    }
                    continue;
                }
            }
        }
        if (lodash.size(Object.keys(calDueDate)) > 0 || lodash.size(Object.keys(pmDueDate)) > 0) {
            let message: string = '' + this.getVariMessage('ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_TRANSACT_ARE_DUE_FOR_CALIB_AND_OR_PM_BASE') + "\n\n";
            for (const [ key, value ] of Object.entries(calDueDate)) {
                message = message + this.getVariMessage('ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_TRANSACT_ARE_DUE_FOR_CALIB_END') + '\n\n';
                message = message.replace('%1%', key).replace("%2%", value['calDueDate']['toolNumDesc'] || "").replace("%3%", value['calDueDate']['calDueDate'] ? dateToFrmtDate(value['calDueDate']['calDueDate']) : '' );
            }
            for (const [ key, value ] of Object.entries(pmDueDate)) {
                for (let i: number = 0; i < lodash.size(value.pmDueDate['pmList']); i++) {
                    message = message + this.getVariMessage('ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_TRANSACT_ARE_DUE_FOR_PM_END') + '\n\n';
                    message = message.replace('%1%', key).replace("%2%", value['pmDueDate']['toolNumDesc'] || "").replace("%3%", value.pmDueDate['pmList'][i].pmType || "" ).replace("%4%", value.pmDueDate['pmList'][i].pmDueDate ? dateToFrmtDate(value.pmDueDate['pmList'][i].pmDueDate) : '' );
                }
            }
            this.showWarningMessage(message);
        }
    }

    checkInTransactionDataResponse(params: TransactionInRequestDTO): Observable<TransactionInResponseDTO> {
        if (this.domain.screenName == "FromSupplier") {
            let dateFields: string[] = ["shipperDate", "lastCalDate", "dueDate", "outDate", "contractAuthDate", "supplierAuthDate", "calDueDate", "inDateCompleted","inDate"];
            params.transactionList.forEach(transactRecord => {
                this.convertStringToDateFieldForSpecificFields(transactRecord, dateFields);
            });
            return this.checkInTransactionService.saveGtTransactionInFromSupplier(params as SaveGtTransactionInFromSupplierRequestDTO);
        } else if (this.domain.screenName == "TransferIn") {
            let dateFields: string[] = ["calDueDate", "inDate"];
            params.transactionList.forEach(transactRecord => {
                this.convertStringToDateFieldForSpecificFields(transactRecord, dateFields);
            });
            return this.checkInTransactionService.saveGtTransactionInTransferIn(params as SaveGtTransactionInTransferInRequestDTO);
        } else if (this.domain.screenName == "ByEmployee") {
            let dateFields: string[] = ["outDate", "dueDate", "calDueDate", "inDate"];
            params.transactionList.forEach(transactRecord => {
                this.convertStringToDateFieldForSpecificFields(transactRecord, dateFields);
            })
            return this.checkInTransactionService.checkInTransactionInByEmployee(params as SaveGtTransactionInByEmployeeRequestDTO);
        } else if (this.domain.screenName == "FromCustomer") {
            let dateFields: string[] = ["statusCodeDate", "recalcCalStatusDate", "contractAuthDate", "contractPostDate", "calDueDate", "inDate"];
            params.transactionList.forEach(transactRecord => {
                this.convertStringToDateFieldForSpecificFields(transactRecord, dateFields);
            });
            return this.checkInTransactionService.saveGtTransactionInFromCustomer(params as SaveGtTransactionInFromCustomerRequestDTO);
        }
        return null;
    }

    convertStringToDateFieldForSpecificFields(object: any, dateFieldList: string[]) {
        dateFieldList.forEach(dateFieldKey => {
            if(!lodash.isUndefined(object[dateFieldKey])) {
                object[dateFieldKey] = frmtDateToDate(object[dateFieldKey]); 
            }
        })
    }

    getGtData(): any {
        let gtData: any = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "readOnly":      true
        };
        if (this.domain.screenName == "TransferIn") {
            gtData.isForTransfer = true;
        }
        return gtData;
    }

    findMultipleAsset(): void {
        showModal('#assetNumberQuery');
        let statusList: string[] = this.domain.statusList;
        let gtData: any = this.getGtData();
        this.assetNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(true, gtData, {
                "statusList": [ ...statusList ]
            });
        });
    }

    openAssetNumberFindForm(): void {
        showModal('#assetNumberQuery');
        let statusList: string[] = this.domain.statusList;
        let gtData: any = this.getGtData();
        this.assetNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false, gtData, {
                "statusList": [ ...statusList ]
            });
        });
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType): void {
            if(lodash.size(rows.selectedRows) > 0) {
                let params: ListRequestDTO = {
                    "toolNumList":  rows.selectedRows.map(row => row.toolNum),
                    "gtype":        rows.selectedRows[0].gtype,
                    "stockRoom":    rows.selectedRows[0].stockRoom,
                    "businessUnit": this.userData.businessUnit
                };
                let transactionPromise: Observable<ListResponseDTO> = this.fetchTransactionData(params);
                if (transactionPromise) {
                    transactionPromise.subscribe(data => {
                        if (data.message) {
                            this.showWarningMessage(data.message);
                        } else {
                            return this.filterStockRoomLocationDropDownList(rows.selectedRows[0]).then(result => {
                                if (result.message) {
                                    this.warningMessage = this.getVariMessage(result.message);
                                    showModal('#warningMess');
                                    return;
                                }
                                this.domain.transactionTreeData = data.transactionList ? data.transactionList : [];
                                this.domain.transactionTreeData.forEach(row => {
                                    row.gtLocationList = result.locations;
                                    if (result.locations.length === 1) {
                                        row.location = result.locations[0].location;
                                    }
                                    row.gtLocationList.unshift({}); row.gtLocationList[0].location = "";
                                });
                                setTimeout(()=> {
                                    this.domain.dispatchEvent('GT_TRANSACTION_DATA_FETCHED');
                                }, 1000);
                            });
                        }
                    });
                }
            }
    }

    allowCreate(): boolean {
        return this.domain.header.toolNum && lodash.size(this.domain.header.toolNum) > 0;
    }

    allowCheckIn(): boolean {
        return !this.domain.recordEdited && lodash.size(this.domain.selectedRows) > 0;
    }

    allowCancelCheckIn(): boolean {
        return !this.domain.recordEdited && lodash.size(this.domain.originalTreeListData) > 0;
    }

    cancelCheckInTransaction(): void {
        this.domain.dispatchEvent('GT_CANCEL_TRANSACTION_CHECK_IN');
        this.resetScreenData();
    }

    maintenanceDetails(): void {
        let params: GtPreventMaintenanceRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "toolNum":      this.domain.currentSelectedRecord.toolNum
        };
        this.checkInTransactionService.getgtMasterPreventiveMaintenance(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.preventDefaultGridData = data.gtPreventMaintenanceList.filter(item => item.pmType == 'Interval');
                if (this.domain.preventDefaultGridData.length == 1) {
                    this.maintenanceDetailsComponent.loadComponent().then(component => {
                        component.showMaintenanceDetails(this.domain.preventDefaultGridData[0], true);
                    });
                } else {
                    showModal('preventDefaultModal');
                }
            }
        });
    }

    openMaintenanceDetails(): void {
        let dataGrid: dxDataGrid = this.preventDefaultGridComponent.getGridInstance();
        let selectedRows: GtType[] = dataGrid.getSelectedRowsData();
        if (selectedRows && selectedRows[0]) {
            this.maintenanceDetailsComponent.loadComponent().then(component => {
                component.showMaintenanceDetails(this.domain.preventDefaultGridData[0], true);
            });
        }
    }

    maintenanceDetailCallback(newInterval): void {
    }

    

    keypressOnAssetNumber(keyEvent): void {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            this.createRecord();
            this.domain.header.toolNum = "";
            this.focusId('gtTransactionInAssetNumber');
        }
    }

    loadGtLocationList(): void {
        if (!this.domain.gtLocationList || this.domain.gtLocationList.length === 0) {
            let params: GtLocationRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "rstatus":       "A",
            };
            this.checkInTransactionService.listStockRoomLocation(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal('#warningMess');
                } else {
                    this.domain.gtLocationList = data.gtLocationList;
                    this.domain.gtLocationList.unshift({});
                }
            });
        }
    }

    filterStockRoomLocationDropDownList(gtMaster: GtMaster): Promise<GtAssetToStockRoomSaveUpdateDeleteRequestDTOExt> {
        if (gtMaster && gtMaster.useAssetStockLocRel === "T") {
            let params: GtAssetToStockRoomDTO = {
                "toolNum":      gtMaster.toolNum,
                "businessUnit": this.userData.businessUnit,
            };
            return firstValueFrom(this.checkInTransactionService.getAssetToStockRoomLocationRelList(params)).then(data => {
                if (data.message) {
                    return  { 'message': data.message };
                } else {
                    let locations: string[] = data.assetToStockRoomLocationList.map(row => row.location + "#" + row.gtype + "#" + row.stockRoom) ;
                    let filteredLocations: GtLocationResponseDTO[] = this.domain.gtLocationList.filter(row => {
                        return locations.includes(row.location + "#" + row.gtype + "#" + row.stockRoom);
                    });
                    return { 'locations': filteredLocations };
                }
            });
        } else {
            return new Promise((resolve) => {
                let locations: GtLocationResponseDTO[] = this.domain.gtLocationList.filter(row => row.gtype === gtMaster.gtype && row.stockRoom === gtMaster.stockRoom);
                resolve( { 'locations': locations });
            });
        }
    }

    getGtMaster(toolNumber: string): Promise<GtAssetToStockRoomSaveUpdateDeleteRequestDTOExt> {
        let params: FindFormAssetNumberRequestDTO = {
            "toolNum":      toolNumber,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.checkInTransactionService.findAssetNumberList(params)).then(data => {
            if (data.message) {
                return { 'message': data.message };
            }
            return this.filterStockRoomLocationDropDownList(data.gtMasterList[0]);
        });
    }

    setEditorConfigCheckOut(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.bindingOptions = {
            "value":    'domain.commentsOutMemoText',
            "readOnly": 'true',
            "disabled": 'false'
        };

        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.checkOutTransactionMemoContainerComponent, editorConfig);
    }

    setEditorConfigCheckIn(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.bindingOptions = {
            "value":    'commentsInMemoText',
            "readOnly": 'false',
            "disabled": 'false'
        };

        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.checkInTransactionMemoContainerComponent, editorConfig);
    }

    initializeCheckOutTransactionAttachmentBar(): void {
        this.checkOutTransactionMemoAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "GT",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.currentSelectedRecord.businessUnit,
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.checkOutTransactionMemoAttachmentSettings);
        this.domain.allAttachmentBarComponents = [ this.checkOutTransactionMemoAttachmentComponent ];
    }

    initializeCheckInTransactionAttachmentBar(): void {
        this.checkInTransactionMemoAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.currentSelectedRecord.businessUnit,
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.checkInTransactionMemoAttachmentSettings);
        this.domain.allAttachmentBarComponents = [ this.checkInTransactionMemoAttachmentComponent ];
    }

    saveCheckInTransactionAttachment(attachmentGrp: number): void {
        this.valueChanged();
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }
}
