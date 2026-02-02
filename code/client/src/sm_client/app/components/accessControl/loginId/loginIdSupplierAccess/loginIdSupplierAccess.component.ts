import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, effect, signal, viewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import DataSource from "devextreme/data/data_source";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { LoginIdDomain } from "../loginId.domain";
import { LoginIdCommonController } from "../loginIdCommon.controller";
import { LoginIdSupplierAccessService } from "./loginIdSupplierAccess.service";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { LoginIdSupplierAccessDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSupplierAccessDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LoginIdService } from "../loginId.service";
import { LoginIdSupplierAccessHistoryDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSupplierAccessHistoryDTO.model";
import { LoginIdSupplierAccessBusinessUnitDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSupplierAccessBusinessUnitDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import * as lodash from 'lodash';
import { BaseLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseLoginIdRequestDTO.model";

@Component({
    selector: 'login-id-supplier-access',
    templateUrl: './loginIdSupplierAccess.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        SupplierFindFormComponent
    ],
})
export class loginIdSupplierAccessComponent extends LoginIdCommonController implements OnInit, AfterViewInit, OnDestroy {

    loginIdSupplierAccessGridContainer: string;
    loginIdSupplierAccessGenericName: string;
    supplierHistoryGridContainer: string;
    supplierHistoryGenericName : string;
    supplierHistoryData = signal<LoginIdSupplierAccessHistoryDTO[]>([]);
    allBusinessUnitsGridContainer: string
    allBusinessUnitsGenericName: string;
    allBusinessUnitsData = signal<LoginIdSupplierAccessBusinessUnitDTO[]>([]);
    activateBySiteCode: boolean;
    loginIdSupplierAccessGridCanEdit: boolean;
    mapSource: DataSource;
    loginIdSupplierAccessGridConfig = signal<TipGridConfig<any>>(null);
    supplierAccessRowData: LoginIdSupplierAccessDTO;
    loginIdSupplierAccessGridHelper: GridHelper;
    loginIdSupplierAccessGridData = signal<LoginIdSupplierAccessDTO[]>([]);
    supplierHistoryGridHelper: GridHelper;
    supplierHistoryGridConfig = signal<TipGridConfig<any>>(null);
    allBusinessUnitsGridHelper: GridHelper;
    allBusinessUnitsGridConfig = signal<TipGridConfig<any>>(null);

    loginIdSupplierAccessDataGrid = viewChild.required<GridComponent>(GridComponent);
    supplierHistoryGridData = viewChild.required<GridComponent>(GridComponent);
    allBusinessUnitsDataGrid = viewChild.required<GridComponent>(GridComponent);

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    supplierFindFormViewChild = viewChild(SupplierFindFormComponent);

    constructor(public loginIdSupplierAccessService: LoginIdSupplierAccessService, public domain: LoginIdDomain, tipSharedService: TipSharedService, loginIdService: LoginIdService, router: Router, private cdr: ChangeDetectorRef) {
        super("loginIdSupplierAccess", loginIdService, domain, tipSharedService, router);

        super.activate();

        effect(() => {
            const component = this.supplierFindFormViewChild();
            if (component) {
                this.supplierFindForm.componentSetter(component);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.initiate();
        this.subscribeToEventQueueService(this.domain, "LOGIN_ID_RECORD_CHANGED", () => {
            this.loadData();
            this.cdr.markForCheck();
        })

        this.subscribeToEventQueueService(this.domain, "LOGIN_ID_SAVE_CHANGES", () => {
            this.handleChanges();
            this.cdr.markForCheck();
        })

        this.subscribeToEventQueueService(this.domain, "CANCEL_EDIT_MODE", () => {
            this.cancelEditMode();
            this.cdr.markForCheck();
        })
        this.cdr.markForCheck();
    }

    ngAfterViewInit(): void {
        this.loginIdSupplierAccessGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.loginIdSupplierAccessGridContainer,
            this.loginIdSupplierAccessGenericName, this.loginIdSupplierAccessDataGrid().getGridInstance());
        this.loginIdSupplierAccessGridConfig.set(this.listGetGridConfig());

         this.supplierHistoryGridHelper = new GridHelper(this.tipSharedService.angularDataService,this.supplierHistoryGridContainer,
            this.allBusinessUnitsGenericName, this.supplierHistoryGridData().getGridInstance());

        this.allBusinessUnitsGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.allBusinessUnitsGridContainer,
            this.allBusinessUnitsGenericName, this.allBusinessUnitsDataGrid().getGridInstance());
        this.cdr.markForCheck();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initiate() {

        this.loginIdSupplierAccessGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_SUPPLIER_ACCESS_GRID_CONTAINER;
        this.loginIdSupplierAccessGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_SUPPLIER_ACCESS_GENERIC_NAME;
        this.loginIdSupplierAccessGridData.set([]);
        this.supplierHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_SUPPLIER_HISTORY_GRID_CONTAINER;
        this.supplierHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_SUPPLIER_HISTORY_GENERIC_NAME;
        this.supplierHistoryData.set([]);
        this.domain.defaultSupplier = {};
        this.allBusinessUnitsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_ALL_BUSINESS_UNITS_GRID_CONTAINER;
        this.allBusinessUnitsGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_ALL_BUSINESS_UNITS_GENERIC_NAME;
        this.allBusinessUnitsData.set([]);
        this.userData = this.loginIdService.getUser().getUserData();
        this.setMenuItemAccess("ACtsSupplierAccess319");
        this.activateBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T';
        this.loadData();
        this.loginIdSupplierAccessGridCanEdit = !(this.domain.isScreenReadOnly);
        this.mapSource = new DataSource({
            "store":    this.loginIdSupplierAccessGridData().slice(),
            "paginate": false
        });

    }

    loadData() {
        this.loadLoginIdSupplierAccess();
    }

    listGetGridConfig() {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdSupplierAccessGridContainer);
        gridConfig.columns = this.loginIdSupplierAccessService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.editing = {
            "mode": 'cell'
        };

        gridConfig.height = 500;
      
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.loginIdSupplierAccessDataGrid().getGridInstance();

            if (this.activateBySiteCode) {
                if (!dataGrid.columnOption('siteCode')) {
                    dataGrid.addColumn({
                        "alignment":    'center',
                        "dataField":    'siteCode',
                        "caption":      this.lang().SITE_CODE,
                        "visibleIndex": 3,
                        "allowEditing": false
                    });
                } else {
                    dataGrid.columnOption('siteCode', 'allowEditing', false);
                }
            }else{
                if(dataGrid.columnOption('siteCode')){
                    dataGrid.columnOption('siteCode', 'visible', false);
                    dataGrid.columnOption('siteCode', 'showInColumnChooser', false)
                }
                
            }

            if (this.loginIdSupplierAccessGridData().length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = this.domain.currentSelectedSupplierAccessRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 || !lastSelectedRow) {
                    e.component.selectRowsByIndexes([0]);
                    this.supplierAccessRowData = e.component.getSelectedRowsData()[0];
                    if (this.supplierAccessRowData) {
                        this.domain.currentSelectedSupplierAccessRecord = this.supplierAccessRowData;
                    }
                } else {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.loginIdSupplierAccessGridData  = this.mapSource.store() ? (this.mapSource.store() as any)._array : [];

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            this.domain.loginIdSupplierAccessGridData = items;
                            if (!this.domain.firstLoad) {
                                this.domain.currentSelectedSupplierAccessRecord = this.loginIdSupplierAccessGridData()[0];
                                this.changeSelectedRow();
                            } else {
                                this.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedSupplierAccessRecord = e.data;
                this.changeSelectedRow();
            }
        };

        gridConfig.onCellClick = (e) => {
            if (e.column && e.column.dataField === "isDefault" && e.data.isDefault === "F" && !this.domain.isScreenReadOnly) {
                // Set the other items to false as there can only be one default
                this.loginIdSupplierAccessGridData().forEach(row => {
                    row.isDefault = 'F';
                });
                e.data.isDefault = 'T';

                // Save the data in domain for use when "Save" is pressed
                this.domain.defaultSupplier.current = e.data;
                this.domain.defaultSupplier.requestData = {
                    "acIdSupplierRelPk": e.data.acIdSupplierRelPk,
                    "loginId":           this.domain.currentSelectedLoginIdRecord.loginid,
                    "businessUnit":      this.domain.currentSelectedLoginIdRecord.businessUnit
                };
                this.dataModified();

                // Select the clicked row
                this.domain.currentSelectedSupplierAccessRecord = e.data;
                this.changeSelectedRow();
            }
        };

        gridConfig.onRowUpdated = (e) => {
            this.dataModified();
        };

        gridConfig.stateStoring = this.loginIdSupplierAccessGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.loginIdSupplierAccessGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    loadLoginIdSupplierAccess() {
        if (this.domain.currentSelectedLoginIdRecord && this.domain.currentSelectedLoginIdRecord.loginid) {
            const params: BaseLoginIdRequestDTO = {
                "loginId":      this.domain.currentSelectedLoginIdRecord.loginid,
                "businessUnit": this.domain.currentSelectedLoginIdRecord.businessUnit
            };

          return  firstValueFrom(this.loginIdSupplierAccessService.getLoginIdSupplierAccess(params))
                .then(data => {
                    if (data.message) {
                        let warningMessage = data.message;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.loginIdSupplierAccessList) {
                            this.loginIdSupplierAccessGridData.set(data.loginIdSupplierAccessList);

                            if (data.loginIdSupplierAccessList.length) {
                                this.domain.defaultSupplier.original = data.loginIdSupplierAccessList
                                    .find(supplier => supplier.isDefault === 'T');
                            }
                        } else {
                            this.loginIdSupplierAccessGridData.set([]);
                        }
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    changeSelectedRow() {
        let dataGrid =this.loginIdSupplierAccessDataGrid().getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedSupplierAccessRecord], false);
    }

    addSupplierAccess() {
        // Show the supplier find form
        this.supplierFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    deleteSupplierAccess() {
        const deletedSupplierAccess = this.domain.currentSelectedSupplierAccessRecord;

        if (deletedSupplierAccess.isDefault === "T") {
            if (this.loginIdSupplierAccessGridData() && this.loginIdSupplierAccessGridData().length > 1) {
                let warningMessage = this.lang().DEFAULT_SUPPLIER_DELETE_WARNING_WHEN_MULTIPLE_SUPPLIER_EXIST;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }

        if (!lodash.get(deletedSupplierAccess, "new", null)) {
            if (Array.isArray(this.domain.deletedSupplierAccessList)) {
                this.domain.deletedSupplierAccessList.push(deletedSupplierAccess);
            } else {
                this.domain.deletedSupplierAccessList = [ deletedSupplierAccess ];
            }
        }

        const deletedRowIndex = this.loginIdSupplierAccessGridData().indexOf(deletedSupplierAccess);
        this.loginIdSupplierAccessGridData.update(data => {
            data.splice(deletedRowIndex, 1);
            return [...data];
        });

        if (Array.isArray(this.domain.newSupplierAccessList)) {
            const deletedNewSupplierIndex = this.domain.newSupplierAccessList.indexOf(deletedSupplierAccess);
            if (deletedNewSupplierIndex !== -1) {
                this.domain.newSupplierAccessList.splice(deletedNewSupplierIndex, 1);
            }
        }

        if (this.loginIdSupplierAccessGridData().length) {
            this.domain.currentSelectedSupplierAccessRecord = this.loginIdSupplierAccessGridData()[0];
            this.changeSelectedRow();
        }

        this.dataModified();
    }

    supplierFindFormGridClickOK(rows: SupplierFindFormEvent) {
        let data = rows[0];
        this.loginIdSupplierAccessService.getCurrentDBTime().subscribe(result => {
            const isDuplicate = this.loginIdSupplierAccessGridData() &&
                this.loginIdSupplierAccessGridData().some(row => (row.supplier === data.supplierNumber && row.siteCode === data.siteCode));
            const isFirst = this.loginIdSupplierAccessGridData() && this.loginIdSupplierAccessGridData().length;

            if (isDuplicate) {
                let warningMessage = this.lang().DUPLICATE_SUPPLIER_FOR_LOGIN;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data && data.supplierNumber) {
                    const newSupplierAccess: any = {
                        "isDefault":    isFirst ? 'F' : 'T',
                        "supplier":     data.supplierNumber,
                        "supplierName": data.vName,
                        "whoModified":  this.loginIdService.getUser().getUserData().loginId,
                        "dateModified": result.currentDate,
                        "siteCode":     data.siteCode,
                        "new":          true,
                        "loginId":      this.domain.currentSelectedLoginIdRecord.loginid,
                        "businessUnit": this.domain.currentSelectedLoginIdRecord.businessUnit
                    };

                    if (Array.isArray(this.domain.newSupplierAccessList)) {
                        this.domain.newSupplierAccessList.push(newSupplierAccess);
                    } else {
                        this.domain.newSupplierAccessList = [ newSupplierAccess ];
                    }

                    this.loginIdSupplierAccessGridData.update(data => [...data, newSupplierAccess]);

                    if (isFirst) {
                        this.domain.currentSelectedSupplierAccessRecord = newSupplierAccess;
                        this.changeSelectedRow();
                    }

                    this.dataModified();
                    this.loginIdSupplierAccessDataGrid().getGridInstance().refresh();
                }
            }
        });
    }

    getAuditTrailGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.supplierHistoryGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.loginIdSupplierAccessService.getHistoryGridColumns(this.lang());
        gridConfig.height = 350;
        gridConfig.stateStoring = this.supplierHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.supplierHistoryGridHelper.getToolBarConfig(gridConfig.columns);
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig['onContentReady'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.supplierHistoryGridData().getGridInstance();

            if (this.activateBySiteCode && !dataGrid.columnOption('siteCode')) {
                dataGrid.addColumn({
                    "alignment":    'center',
                    "dataField":    'siteCode',
                    "caption":      this.lang().SITE_CODE,
                    "visibleIndex": 4
                });
            }
        };

        return gridConfig;
    }

    openAuditTrailModal() {
        this.supplierHistoryGridConfig.set(this.getAuditTrailGridConfig());
        const params: BaseLoginIdRequestDTO = {
            "loginId":      this.domain.currentSelectedLoginIdRecord.loginid,
            "businessUnit": this.domain.currentSelectedLoginIdRecord.businessUnit
        };
        this.supplierHistoryData.set([]);
        this.loginIdSupplierAccessService.getLoginIdSupplierAccessAuditTrail(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.loginIdSupplierAccessHistoryList) {
                    this.supplierHistoryData.set(data.loginIdSupplierAccessHistoryList);
                }
            }
        });
        showModal("#supplierAccessAuditTrail")
    }

    getAllBusinessUnitsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.allBusinessUnitsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.loginIdSupplierAccessService.getAllBusinessUnitsGridColumns(this.lang());
        gridConfig.height = 350;
        gridConfig.stateStoring = this.allBusinessUnitsGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.allBusinessUnitsGridHelper.getToolBarConfig(gridConfig.columns);
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig['onContentReady'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.allBusinessUnitsDataGrid().getGridInstance();

            if (this.activateBySiteCode && !dataGrid.columnOption('siteCode')) {
                dataGrid.addColumn({
                    "alignment":    'center',
                    "dataField":    'siteCode',
                    "caption":      this.lang().SITE_CODE,
                    "visibleIndex": 4
                });
            }
        };

        return gridConfig;
    }

    openAllBusinessUnitsModal() {
        this.allBusinessUnitsGridConfig.set(this.getAllBusinessUnitsGridConfig());
        const params: BaseLoginIdRequestDTO = {
            "loginId": this.domain.currentSelectedLoginIdRecord.loginid
        };
        this.allBusinessUnitsData.set([]);
        this.loginIdSupplierAccessService.getLoginIdSupplierAccessAllBusinessUnits(params).subscribe(data => {
            let message = data.message;
            if (message) {
                message = this.lang()[message] ? this.lang()[message] : message;
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.loginIdSupplierAccessBusinessUnitList) {
                    this.allBusinessUnitsData.set(data.loginIdSupplierAccessBusinessUnitList);
                }
            }
        });
        showModal("#supplierAccessAllBusinessUnits");
    }

    handleChanges() {
        const supplierAccessPromises = [];

        if (this.domain.newSupplierAccessList && this.domain.newSupplierAccessList.length) {
            const { areAllNewItems, defaultItem } = this.loginIdSupplierAccessGridData().reduce((result: any, item: any) => {
                result.areAllNewItems = result.areAllNewItems && item.new;
                if (item.isDefault === 'T') {
                    result.defaultItem = item;
                }
                return result;
            }, { "areAllNewItems": true });

            let supplierAccessSavePromise;

            if (this.domain.newSupplierAccessList.length && areAllNewItems) {
                supplierAccessSavePromise = this.loginIdSupplierAccessService
                    .addSupplierAccess([ defaultItem ], this.domain.currentSelectedLoginIdDetail.loginid)
                    .then(() => this.loginIdSupplierAccessService
                        .addSupplierAccess(this.domain.newSupplierAccessList.filter(item => {
                            return item.isDefault !== 'T';
                        }), this.domain.currentSelectedLoginIdDetail.loginid))
                    .catch(error => {
                        // TODO: Fix hlog usage - $log.info(error);
                        return Promise.reject(error);
                    });
            } else {
                supplierAccessSavePromise = this.loginIdSupplierAccessService.addSupplierAccess(this.domain.newSupplierAccessList, this.domain.currentSelectedLoginIdDetail.loginid);
            }
            supplierAccessPromises.push(supplierAccessSavePromise);
        }

        if (this.domain.deletedSupplierAccessList && this.domain.deletedSupplierAccessList.length) {
            const supplierAccessDeletePromise = this.loginIdSupplierAccessService.deleteSupplierAccess(this.domain.deletedSupplierAccessList);
            supplierAccessPromises.push(supplierAccessDeletePromise);
        }

        return Promise
            .all(supplierAccessPromises)
            .then(() => {
                const needUpdateDefault = this.domain.defaultSupplier.original &&
                    this.domain.defaultSupplier.current &&
                    this.domain.defaultSupplier.original.acIdSupplierRelPk !== this.domain.defaultSupplier.current.acIdSupplierRelPk &&
                    !this.domain.defaultSupplier.current.new;

                if (needUpdateDefault) {
                    return firstValueFrom(this.loginIdSupplierAccessService.setDefaultLoginIdSupplierAccess(this.domain.defaultSupplier.requestData));
                }
            })
            .then(() => {
                this.domain.isEditMode = false;
                this.domain.newSupplierAccessList = [];
                this.domain.deletedSupplierAccessList = [];
                this.loadLoginIdSupplierAccess();
            });
    }

    cancelEditMode() {
        this.domain.newSupplierAccessList = [];
        this.domain.deletedSupplierAccessList = [];
        this.domain.isEditMode = false;

        this.loadLoginIdSupplierAccess().then(() => {
            this.loginIdSupplierAccessDataGrid().getGridInstance().refresh();
        });

    }
}// Missing CommonModule export
