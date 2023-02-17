// LINT_TAG 2FE204B118260DCDECF3FFAC59C43BEA4FC8FF14AB7309CC3846176B710CB56
'use strict';
import $log from 'hlog';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openAssetNumberFindForm } from '../../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { getGridInstance } from './../../../../grid/grid.controller';
import MaintenanceDetailsController, { openMaintenanceDetails } from './../../../common/maintenanceDetails/maintenanceDetails.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CheckInTransactionCommonController } from './checkInTransactionCommon.controller';
import { CheckInTransactionService } from './checkInTransaction.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ArrayObject, CheckInTransactionDomain, FieldLabels, GtAssetToStockRoomSaveUpdateDeleteRequestDTOExt, ListRequestDTO, ListResponseDTO, MapObject, TransactionInRequestDTO, TransactionInResponseDTO } from './checkInTransaction.domain';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import angular from 'angular';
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
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { TipTreeListHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list-helper';
import { TipTreeListConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types';
import dxTreeList from 'devextreme/ui/tree_list';
import { GtType } from 'src/sm_client/app/common/dataservice/domain/gtType.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { Observable, Subscription } from 'rxjs';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { FindFormAssetNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormAssetNumberRequestDTO.model';
import { GtPreventMaintenanceRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtPreventMaintenanceRequestDTO.model';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GtLocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model';
import { GtMaster } from 'src/sm_client/app/common/dataservice/domain/gtMaster.model';
import { GtAssetToStockRoomDTO } from 'src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomDTO.model';
import { GtLocationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AssetNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GtAssetToStockRoomSaveUpdateDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomSaveUpdateDeleteRequestDTO.model';

@Component({
    selector: 'check-in-trnasaction',
    templateUrl: 'checkInTransaction.html'
})
export class CheckInTransactionComponent extends CheckInTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxService;
    preventDefaultGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    preventDefaultGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    preventDefaultGridConfig: TipGridConfig<any>;
    transactionDate: Date;
    customerTabIsDisabled: boolean;
    employeeTabIsDisabled: boolean;
    supplierTabIsDisabled: boolean;
    transferTabIsDisabled: boolean;
    selectAll: boolean;
    currentSelectedRecord: GtType;
    gridHelper: TipPivotGridHelper;
    @ViewChild(GridComponent) preventDefaultGridComponent: GridComponent;
    toolNumbers: string[];
    treeNodesByToolNum: {};
    childList: {};
    parentIdExpr: any;
    currentSelectedKey: any;
    @ViewChild(TipTreeListComponent) treeComponent: TipTreeListComponent;
    treeHelper: TipTreeListHelper;
    treeConfig: TipTreeListConfig<any>;
    commentsOutMemoText: string;
    commentsInMemoText: string;
    visited: any;
    fieldLabels: FieldLabels;
    @ViewChild("checkOutTransactionMemoContainer") checkOutTransactionMemoContainerComponent: DxHtmlEditorComponent;
    @ViewChild("checkInTransactionMemoContainer") checkInTransactionMemoContainerComponent: DxHtmlEditorComponent;
    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    // maintenanceDetailsComponent = new LazyLoadedChildHelper<MaintenanceDetailsController>();
    

    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.assetNumberFindFormComponent.componentSetter(element);
    }
    constructor(public checkInTransactionService: CheckInTransactionService, public domain: CheckInTransactionDomain, public tipSharedService: TipSharedService) {
        super('checkInTransaction', checkInTransactionService, domain, tipSharedService);
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.stateChanging = false;
        this.domain.invalidPassword = true;
        this.preventDefaultGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PREVENT_DEFAULT_GRID_CONTAINER;
        this.preventDefaultGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PREVENT_DEFAULT_GRID_GENERIC_NAME;
        this.domain.clearTab();
        this.focusId('gtTransactionInAssetNumber');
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
        let self = this;

        if (this.userData.gtData.gtAccessMap.GTfrmCheckInCustomer233 && this.userData.gtData.gtAccessMap.GTfrmCheckInCustomer233.accessType == 'E') {
            this.customerTabIsDisabled = false;
        } else {
            this.customerTabIsDisabled = true;
        }
        if (this.userData.gtData.gtAccessMap.GTfrmCheckInEmp233 && this.userData.gtData.gtAccessMap.GTfrmCheckInEmp233.accessType == 'E') {
            this.employeeTabIsDisabled = false;
        } else {
            this.employeeTabIsDisabled = true;
        }
        if (this.userData.gtData.gtAccessMap.GTfrmCheckInSupplier233 && this.userData.gtData.gtAccessMap.GTfrmCheckInSupplier233.accessType == 'E') {
            this.supplierTabIsDisabled = false;
        } else {
            this.supplierTabIsDisabled = true;
        }
        if (this.userData.gtData.gtAccessMap.GTfrmTransferInEmp233 && this.userData.gtData.gtAccessMap.GTfrmTransferInEmp233.accessType == 'E') {
            this.transferTabIsDisabled = false;
        } else {
            this.transferTabIsDisabled = true;
        }
        this.loadGtLocationList();

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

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

        this.subscribeToEventQueueService(this.domain, 'GT_TRANSACTION_DATA_FETCHED', () =>{
            if (this.name != 'checkInTransaction') {
                this.selectAll = true;
                this.domain.transactionTreeData = this.domain.transactionTreeData.map(item => {
                    item.maintenanceDetailsNeeded = item.usesCount && item.usesCount > 0 && self.domain.gtSetup.calculateToolUsage != 'I';
                    item.maintenanceDetailsUpdated = false;
                    return item;
                });
                this.domain.originalTreeListData = this.domain.originalTreeListData.concat(this.domain.transactionTreeData);
                let size: number = this.domain.originalTreeListData.length;
                this.domain.originalTreeListData = this.sanitizeSelectedList(this.domain.originalTreeListData);
                if (size > this.domain.originalTreeListData.length) {
                    this.showWarningMessage('A_DUPLICATE_ASSET_NUMBER_ALREADY_EXISTS_IN_THE_TRANSACTION_LISTING');
                }
                this.loadTreeList();
            }
        });

        this.subscribeToEventQueueService(this.domain, 'GT_CANCEL_TRANSACTION_CHECK_IN', () => {
            if (this.name != 'checkInTransaction') {
                this.domain.originalTreeListData = [];
                this.currentSelectedRecord = {};
                this.loadTreeList();
            }
        });

        if (this.name == 'checkInTransaction') {
            this.getCurrentLoggedInUserData();
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.tipSharedService.dataService, this.preventDefaultGridContainer, this.preventDefaultGridGenericName, this.preventDefaultGridComponent.getGridInstance());
        this.preventDefaultGridConfig = this.getPreventDefaultGridConfig();
        this.treeHelper = new TipTreeListHelper(this.tipSharedService.dataService, this.preventDefaultGridContainer, this.preventDefaultGridGenericName, this.treeComponent.getTreeListInstance());
        this.treeConfig = this.getTreeListConfig(/* this.preventDefaultGridConfig.columns */);
        this.setEditorConfigCheckOut();
        this.setEditorConfigCheckIn();
    }

    loadTreeList(): void {
        // TODO: Placeholder function.
    }

    getPreventDefaultGridConfig(): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig(this.preventDefaultGridContainer);
        gridConfig['columns'] = this.checkInTransactionService.getPreventDefaultColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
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

    generateTree(): void {
        this.toolNumbers = this.domain.originalTreeListData.map(row => row.toolNum);
        this.treeNodesByToolNum = {};
        this.childList = {};
        this.domain.originalTreeListData.forEach(row => {
            row.parentIdExpr = this.toolNumbers.includes(row[this.parentIdExpr]) ? row[this.parentIdExpr] : null;
            this.treeNodesByToolNum[row.toolNum] = row;
            this.childList[row.toolNum] = [];
        });

        this.domain.originalTreeListData.forEach(row => {
            if (row.parentIdExpr) {
                this.childList[row.parentIdExpr].push(row);
            }
        });
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    cancelChanges() {
        this.domain.recordEdited = false;
        let treeList: dxTreeList = this.treeComponent.getTreeListInstance();
        this.currentSelectedRecord = angular.copy(treeList.getNodeByKey(this.currentSelectedKey).data);
    }

    getTreeListConfig(/* columns: Array<TipGridColumn> */): TipTreeListConfig<any> {
        let treeListConfig: TipTreeListConfig<any> = TipTreeListComponent.getTreeListDefaultConfig();
        treeListConfig.keyExpr = 'toolNum';
        // treeListConfig.columns = columns;
        treeListConfig.parentIdExpr = 'parentIdExpr';
        treeListConfig.selection = {
            "mode":               'multiple',
            // "allowSelectAll":     false,
            // "selectAllMode":      'allPages',
            // "showCheckBoxesMode": 'none'
        };
        let superContentReady = treeListConfig.onContentReady;
        treeListConfig.onContentReady = (e) => {
            superContentReady(e);
            if (this.selectAll) {
                this.selectAll = false;
                let treeList: dxTreeList = this.treeComponent.getTreeListInstance();
                treeList.selectAll();
            }
        };
        treeListConfig.onSelectionChanged = (event) => {
            let selectedRowKeys = event.selectedRowKeys;
            let selectedRows: GtType[] = [];
            if (this.canCheckInPartialTransaction() && (lodash.size(event.currentSelectedRowKeys) == 0)) {
                this.domain.selectedRows = event.selectedRowsData;
                return;
            }
            if (this.checkSameSelectedRows(selectedRowKeys)) {
                return;
            }
            if (this.domain.recordEdited) {
                this.selectTreeListRows(this.domain.selectedRows);
                return;
            }
            this.clearVisitedList();
            selectedRowKeys.forEach(node => {
                this.selectRowsRecursively(node, selectedRows);
            });
            this.domain.selectedRows = this.sanitizeSelectedList(selectedRows);
            this.clearVisitedList();
            if (selectedRowKeys.length != this.domain.selectedRows.length) {
                this.selectTreeListRows(this.domain.selectedRows);
            }
            if (lodash.size(selectedRowKeys) > 0) {
                this.currentSelectedKey = selectedRowKeys[0];
                this.currentSelectedRecord = angular.copy(this.domain.selectedRows[0]);
            }
            if (event.currentDeselectedRowKeys.length == 0 && event.selectedRowsData.length > 0) {
                this.loadCheckOutComment(event.selectedRowsData[0]);
            }
        };
        treeListConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.domain.recordEdited) {
                this.currentSelectedKey = e.data.toolNum;
                this.currentSelectedRecord = angular.copy(e.data);
                // this.parentScope.scope.vm.commentsOutMemoText = "";
                this.commentsOutMemoText = "";
                if (this.currentSelectedRecord && this.currentSelectedRecord.outMtsn) {
                    this.loadCheckOutComment(this.currentSelectedRecord);
                }
            }
        };
        return treeListConfig;
    }

    loadCheckOutComment(record: GtType): void {
        // this.parentScope.scope.vm.commentsOutMemoText = "";
        this.commentsOutMemoText = "";
        if (record && record.outMtsn) {
            let getOutMtsnParams: MemoRequestDTO = {
                "moduleType":   "GT",
                "rStatus":      "A",
                "mtsn":         record.outMtsn,
                "businessUnit": record.businessUnit
            };

            this.checkInTransactionService.getMemoText(getOutMtsnParams).subscribe( data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    // this.parentScope.scope.vm.commentsOutMemoText = data.memoHtml;
                    this.commentsOutMemoText = data.memoHtml;
                }
            });
        }
    }

    checkSameSelectedRows(gridSelectedRows) {
        return lodash.isEqual(gridSelectedRows.sort(), this.domain.selectedRows.map(row => row.toolNum).sort());
    }

    selectTreeListRows(list: GtType[]) {
        let treeList: dxTreeList<string, boolean> = this.treeComponent.getTreeListInstance();
        treeList.selectRows(list.map(row => row.toolNum), false);
    }

    clearVisitedList() {
        this.visited = {};
    }

    selectRowsRecursively(node: any, list: GtType[]) {
        if (!this.visited[node]) {
            this.visited[node] = true;
            list.push(this.treeNodesByToolNum[node]);
            this.childList[node].forEach(child => {
                this.selectRowsRecursively(child.toolNum, list);
            });
        }
    }

    sanitizeSelectedList(nodeList: GtType[]): GtType[] {
        let visited: any = {};
        let selectedList: GtType[] = [];
        nodeList.forEach(node => {
            if (!visited[node.toolNum]) {
                selectedList.push(node);
                visited[node.toolNum] = true;
            }
        });
        return selectedList;
    }

    navigateGrid(index: number) {
        let treeList = this.treeComponent.getTreeListInstance();
        treeList.selectRowsByIndexes([index]);
        this.currentSelectedKey = treeList.getKeyByRowIndex(index);
        this.currentSelectedRecord = lodash.cloneDeep(treeList.getNodeByKey(this.currentSelectedKey).data);
    }

    firstRecord(): void {
        this.navigateGrid(0);
    }

    lastRecord(): void {
        let treeList: dxTreeList = this.treeComponent.getTreeListInstance();
        let index: number = treeList.columnCount() - 1; // TODO: check if columnCount() is alternative of totalCount()
        this.navigateGrid(index);
    }

    nextRecord(): void {
        let treeList: dxTreeList = this.treeComponent.getTreeListInstance();
        let index: number = treeList.getRowIndexByKey(this.currentSelectedKey) + 1;
        this.navigateGrid(index);
    }

    prevRecord(): void {
        let treeList: dxTreeList = this.treeComponent.getTreeListInstance();
        let index: number = treeList.getRowIndexByKey(this.currentSelectedKey) - 1;
        this.navigateGrid(index);
    }

    allowSaveOrCancel(): boolean {
        return this.domain.recordEdited;
    }

    allowNext(): boolean {
        if (this.domain.recordEdited) {
            return false;
        } else if (this.currentSelectedKey) {
            let treeList: dxTreeList = this.treeComponent.getTreeListInstance();
            let index: number = treeList.getRowIndexByKey(this.currentSelectedKey);
            if (index == -1) {
                return false;
            } else if (treeList.columnCount() == (index + 1)) { // TODO: check if columnCount() is alternative of totalCount()
                return false;
            } else {
                return true;
            }
        } else {
            return false;
        }
    }

    allowPrev(): boolean {
        if (this.domain.recordEdited) {
            return false;
        } else if (this.currentSelectedKey) {
            let treeList: dxTreeList = this.treeComponent.getTreeListInstance();
            let index: number = treeList.getRowIndexByKey(this.currentSelectedKey);
            if (index == -1) {
                return false;
            } else if (index == 0) {
                return false;
            } else {
                return true;
            }
        } else {
            return false;
        }
    }

    canDeleteTransaction(): boolean {
        if (this.domain.recordEdited) {
            return false;
        } else if (lodash.size(this.domain.selectedRows) == 0) {
            return false;
        } else if (this.canCheckInPartialTransaction()) {
            return true;
        } else {
            let toolList: string[] = this.domain.selectedRows.map(row => row.toolNum);
            let flag: boolean = true;
            this.domain.selectedRows.forEach(row => {
                if (row.parentIdExpr) {
                    // flag = flag & toolList.includes(row.parentIdExpr); // TODO: discuss about '&'
                    flag = flag && toolList.includes(row.parentIdExpr);
                }
            });
            return flag;
        }
    }

    canCheckInPartialTransaction(): boolean {
        return !this.objectIsEmpty(this.domain.gtPwAdmin) && this.domain.gtPwAdmin.allowSubToolDeletion == 'T';
    }

    removeTransaction(): void {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_SELECTED_ASSET_NUMBERS_FROM_LIST'), MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                this.removeTransactionFromCheckIn();
            }
        });
    }

    removeTransactionFromCheckIn(): void {
        let toolList: string[] = this.domain.selectedRows.map(row => row.toolNum);
        this.domain.originalTreeListData = this.domain.originalTreeListData.filter(row => !toolList.includes(row.toolNum));
        this.domain.selectedRows = [];
        this.currentSelectedKey = null;
        this.generateTree();
        if (this.domain.originalTreeListData.length == 0) {
            this.resetScreenData();
        }
    }

    showLoginIdFindForm(): void {
        // openLoginIdFindForm(this, false);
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

    showWarningMessage(message: string): any {
        return this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
    }

    openSaveCancelWarningModal(): void {
        if (this.name != 'checkInTransaction') {
            this.showWarningMessage('SAVE_DATA_WARNING');
        }
    }

    fieldReadOnly(): boolean {
        return this.objectIsEmpty(this.currentSelectedKey);
    }

    // TODO: check if below two functions are needed or not.
    /* showModal(id) {
        if (!id) return;
        if (!id.includes('#')) {
            id = '#' + id;
        }
        angular.element(id).modal('show');
    }

    hideModal(id) {
        if (!id) return;
        if (!id.includes('#')) {
            id = '#' + id;
        }
        angular.element(id).modal('hide');
    } */

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                $log.info("goingtostate=", /* super.getGoingToState() */ transitionInfo.goingToState);
                if (this.checkNavigationValidity()) {
                    // event.preventDefault(); // TODO: discussion with Chinmoy vai
                } else {
                    this.domain.stateChanging = true;
                }
                // doLogout = false; // make it always false in stateChange events TODO: discuss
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

    focusId(id): void {
        this.doFocus("#" + id);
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
                            // this.$scope.$broadcast('GT_TRANSACTION_DATA_FETCHED');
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

    checkInTransactionData(warningAccepted: string[] = []): void {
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
            // TODO: Client side validation needed for requirement WR-VII-JW-0095.05 - 06
            let commentsText: string = this.commentsInMemoText;
            this.domain.selectedRows = this.domain.selectedRows.map(item => {
                item.commentInText = commentsText;
                item.inDate = this.transactionDate;
                return item;
            });
            let params: TransactionInRequestDTO = {
                "transactionList": [ ...this.domain.selectedRows ],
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
        this.commentsInMemoText = "";
        this.commentsOutMemoText = "";
        // this.$scope.$broadcast('CLEAR_IN_FROM_SUPPLIER_ITEM_SPECIFIC_DATA');
        this.domain.dispatchEvent('CLEAR_IN_FROM_SUPPLIER_ITEM_SPECIFIC_DATA');
        // this.domain.header = {};
    }

    validateCheckInServerSide(failsList: Map<String, Map<String, String>>): void {
        let mapFieldToTools: ArrayObject = {}; // TODO: discuss with senior
        let preventList: string[] = [];
        let preventToolList: string[] = [];
        this.fieldLabels = {
            "location":       this.getVariMessage('STOCK_ROOM_LOCATION'),
            "calDueDate":     this.getVariMessage('DATE_NEXT_CALIBRATION_DUE'),
            "certificateNum": this.getVariMessage('CERTIFICATE_NUMBER'),
            "customerNumber": this.getVariMessage('CUSTOMER'),
            "owningContract": this.getVariMessage('CONTRACT'),
        };
        // TODO: discuss with Chinmoy vai about below code
        for (let tool in failsList) {
        // failsList.forEach((topValue: Map<String, String>, topKey: string) => {
            let fails: Map<String, String> = failsList[tool];
            // let fails: Map<String, String> = topValue;
            for (let field in fails) {
            // fails.forEach((value: string, key: string) => {
                // if(value == VALIDATION_TYPE.VALIDATION) {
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
        } // TODO: discuss below cases with senior
        if (lodash.size(Object.keys(calDueDate)) > 0 || lodash.size(Object.keys(pmDueDate)) > 0) {
            let message: string = '' + this.getVariMessage('ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_TRANSACT_ARE_DUE_FOR_CALIB_AND_OR_PM_BASE') + "\n\n";
            for (const [ key, value ] of Object.entries(calDueDate)) {
                message = message + this.getVariMessage('ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_TRANSACT_ARE_DUE_FOR_CALIB_END') + '\n\n';
                message = message.replace('%1%', key).replace("%2%", value['calDueDate']['toolNumDesc'] || "").replace("%3%", value['calDueDate']['calDueDate'] ? dateToFrmtDate(value['calDueDate']['calDueDate']) : '' );
            }
            for (const [ key, value ] of Object.entries(pmDueDate)) {
                for (let i = 0; i < lodash.size(value.pmDueDate['pmList']); i++) {
                    message = message + this.getVariMessage('ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_TRANSACT_ARE_DUE_FOR_PM_END') + '\n\n';
                    message = message.replace('%1%', key).replace("%2%", value['pmDueDate']['toolNumDesc'] || "").replace("%3%", value.pmDueDate['pmList'][i].pmType || "" ).replace("%4%", value.pmDueDate['pmList'][i].pmDueDate ? dateToFrmtDate(value.pmDueDate['pmList'][i].pmDueDate) : '' );
                }
            }
            this.showWarningMessage(message);
        }
    }

    checkInTransactionDataResponse(params: TransactionInRequestDTO): Observable<TransactionInResponseDTO> {
        if (this.domain.screenName == "FromSupplier") {
            return this.checkInTransactionService.saveGtTransactionInFromSupplier(params);
        } else if (this.domain.screenName == "TransferIn") {
            return this.checkInTransactionService.saveGtTransactionInTransferIn(params);
        } else if (this.domain.screenName == "ByEmployee") {
            return this.checkInTransactionService.checkInTransactionInByEmployee(params);
        } else if (this.domain.screenName == "FromCustomer") {
            return this.checkInTransactionService.saveGtTransactionInFromCustomer(params);
        }
        return null;
    }

    convertStringToDateForListData(dateFields: string[] /* TODO: check with senior */): void {
        this.domain.originalTreeListData.forEach(row => {
            dateFields.forEach(field => {
                row[field] = row[field] ? new Date(row[field]) : null;
            });
        });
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
            // gtData.readOnly = false;
        }
        return gtData;
    }

    findMultipleAsset(): void {
        showModal('#assetNumberQuery');
        let statusList: any[] = this.domain.statusList;
        let gtData = this.getGtData();
        openAssetNumberFindForm(this, true, gtData, {
            "statusList": [ ...statusList ]
        });
        this.assetNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(true, gtData);
        });
    }

    openAssetNumberFindForm(): void {
        showModal('#assetNumberQuery');
        let statusList: any[] = this.domain.statusList;
        let gtData = this.getGtData();
        openAssetNumberFindForm(this, false, gtData, {
            "statusList": [ ...statusList ]
        });
        this.assetNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false, gtData);
        });
    }

    assetNumberFindFormGridClickOK(dataList: GtMaster[], multiple: boolean): void {
        //if (multiple) {
        if (dataList && dataList.length > 0) {
            let params: ListRequestDTO = {
                "toolNumList":  dataList.map(row => row.toolNum),
                "gtype":        dataList[0].gtype,
                "stockRoom":    dataList[0].stockRoom,
                "businessUnit": this.userData.businessUnit
            };
            let transactionPromise: Observable<ListResponseDTO> = this.fetchTransactionData(params);
            if (transactionPromise) {
                transactionPromise.subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        return this.filterStockRoomLocationDropDownList(dataList[0]).then(result => {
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
                                row.gtLocationList.unshift({});
                            });
                            setTimeout(()=> {
                                // this.$scope.$broadcast('GT_TRANSACTION_DATA_FETCHED');
                                this.domain.dispatchEvent('GT_TRANSACTION_DATA_FETCHED');
                            }, 1000);
                        });
                    }
                });
            }
        }
        // } else {
        //     this.domain.transactionTreeData = dataList ? dataList : [];
        //     this.$scope.$broadcast('GT_TRANSACTION_DATA_FETCHED');
        // }
        hideModal('#assetNumberQuery');
        this.focusId('gtTransactionInAssetNumber');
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
        // this.$scope.$broadcast('GT_CANCEL_TRANSACTION_CHECK_IN');
        this.domain.dispatchEvent('GT_CANCEL_TRANSACTION_CHECK_IN');
        this.resetScreenData();
    }

    allowMaintenanceDetails(): boolean {
        return !lodash.isNull(this.currentSelectedRecord) && !lodash.isNull(this.currentSelectedRecord.toolNum) && !lodash.isNull(this.currentSelectedRecord.intervalCount);
    }

    maintenanceDetails(): void {
        let params: GtPreventMaintenanceRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "toolNum":      this.currentSelectedRecord.toolNum
        };
        this.checkInTransactionService.getgtMasterPreventiveMaintenance(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.preventDefaultGridData = data.gtPreventMaintenanceList.filter(item => item.pmType == 'Interval');
                if (this.domain.preventDefaultGridData.length == 1) {
                    openMaintenanceDetails(this, this.domain.preventDefaultGridData[0]); // TODO: this function is from a js controller. not migrated yet.
                } else {
                    showModal('preventDefaultModal');
                }
            }
        });
    }

    openMaintenanceDetails(): void {
        let dataGrid = getGridInstance(this.preventDefaultGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows && selectedRows[0]) {
            openMaintenanceDetails(this, selectedRows[0]); // TODO: this function is from a js controller
        }
    }

    maintenanceDetailCallback(newInterval): void {
    }

    setEditorConfigCheckOut(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        // editorConfig.readOnly = true;
        editorConfig.bindingOptions = {
            "value":    'commentsOutMemoText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        setHtmlConfigToComponent(this.checkOutTransactionMemoContainerComponent, editorConfig);
    }

    setEditorConfigCheckIn(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        // editorConfig.readOnly = false;
        editorConfig.bindingOptions = {
            "value":    'commentsInMemoText',
            "readOnly": 'false',
            "disabled": 'false'
        };
        setHtmlConfigToComponent(this.checkInTransactionMemoContainerComponent, editorConfig);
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
                // data = data.data;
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
                // data = data.data;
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

    getGtMaster(toolNumber) {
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
}
