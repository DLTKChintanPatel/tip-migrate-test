import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, effect, signal, viewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import DataSource from "devextreme/data/data_source";
import * as lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { frmtDateDetailedToDate } from "src/sm_client/app/utils/dateUtils";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { LoginIdDomain } from "../loginId.domain";
import { LoginIdService } from "../loginId.service";
import { LoginIdCommonController } from "../loginIdCommon.controller";
import { SecurityGroupListService } from "./securityGroupList.service";
import { SecurityGroupFindFormComponent, SecurityGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/securityGroupFindForm/securityGroupFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { LoginIdSecurityGroupDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSecurityGroupDTO.model";
import { SecurityGroupAllBusinessUnitsDTO } from "src/sm_client/app/common/dataservice/dto/securityGroupAllBusinessUnitsDTO.model";
import { SecurityGroupAuditTrailDTO } from "src/sm_client/app/common/dataservice/dto/securityGroupAuditTrailDTO.model";
import { SaveLoginIdSecurityGroupRequest } from "src/sm_client/app/common/dataservice/dto/saveLoginIdSecurityGroupRequest.model";
import { LoginIdSecurityGroupListRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSecurityGroupListRequestDTO.model";
import { SecurityGroupAllBusinessUnitsRequestDTO } from "src/sm_client/app/common/dataservice/dto/securityGroupAllBusinessUnitsRequestDTO.model";

@Component({
    selector: 'security-group-list',
    templateUrl: './securityGroupList.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        SecurityGroupFindFormComponent
    ],
})
export class SecurityGroupListComponent extends LoginIdCommonController implements OnInit, AfterViewInit, OnDestroy {
    
    securityGroupListGridContainer:string;
    securityGroupListGenericName: string;
    auditTrailGridContainer: string;
    auditTrailGenericName: string;
    securityGroupListGridCanEdit: boolean;
    unChangedSecurityGroupList: LoginIdSecurityGroupDTO[];
    deletedSecurityGroups: LoginIdSecurityGroupDTO[];
    securityGroupGridData: LoginIdSecurityGroupDTO[];
    isLoading: boolean;
    mapSource: DataSource;
    securityGroupListGridConfig = signal<TipGridConfig<LoginIdSecurityGroupDTO>>(null);
    currentRecordIndex: number;
    allBusinessUnitsGridConfig = signal<TipGridConfig<SecurityGroupAllBusinessUnitsDTO>>(null);
    allBusinessUnitsData = signal<SecurityGroupAllBusinessUnitsDTO[]>([]);
    auditTrailGridConfig = signal<TipGridConfig<SecurityGroupAuditTrailDTO>>(null);
    auditTrailData = signal<SecurityGroupAuditTrailDTO[]>([]);
    currentSelectedSecurityGroupRecord: LoginIdSecurityGroupDTO;
    securityGroupListGridHelper: GridHelper;
    auditTrailGridHelper: GridHelper;
    allBusinessUnitsGridHelper: GridHelper;
    allBusinessUnitsGridContainer: string;
    allBusinessUnitsGridGenericName: string;
    securityGroupRowData: LoginIdSecurityGroupDTO;
    currentSecurityGroupListResults: LoginIdSecurityGroupDTO[];
    firstLoad: boolean;

    securityGroupListDataGrid = viewChild.required<GridComponent>(GridComponent);
    auditTrailDataGrid = viewChild.required<GridComponent>(GridComponent);
    allBusinessUnitsDataGrid = viewChild.required<GridComponent>(GridComponent);

    securityGroupFindForm = new LazyLoadedChildHelper<SecurityGroupFindFormComponent>();
    securityGroupFindFormViewChild = viewChild(SecurityGroupFindFormComponent);

    constructor(public securityGroupListService: SecurityGroupListService, public domain: LoginIdDomain, tipSharedService: TipSharedService, loginIdService: LoginIdService, router: Router) {
        super("securitGroupList", loginIdService, domain, tipSharedService, router);
        this.initiate();

        effect(() => {
            const component = this.securityGroupFindFormViewChild();
            if (component) {
                this.securityGroupFindForm.componentSetter(component);
            }
        });
    }
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "LOGIN_ID_RECORD_CHANGED", () => {
            this.loadData();
        })

        this.subscribeToEventQueueService(this.domain, "LOGIN_ID_SAVE_CHANGES", () => {
            this.saveSecurityGroupList();
        })

        this.subscribeToEventQueueService(this.domain, "CANCEL_EDIT_MODE", () => {
            this.cancelChanges();
        })

        this.subscribeToEventQueueService(this.domain, "REFRESH_SECURITY_GROUP_DATA", () => {
            this.unChangedSecurityGroupList = [];
            this.deletedSecurityGroups = [];
            this.domain.securityGroupGridData.set([]);
            this.loadData();
        })
    }
    ngAfterViewInit(): void {
        this.securityGroupListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.securityGroupListGridContainer, this.securityGroupListGenericName,
            this.securityGroupListDataGrid().getGridInstance());

        this.securityGroupListGridConfig.set(this.listGetGridConfig());

        this.auditTrailGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.auditTrailGridContainer, this.auditTrailGenericName,
            this.auditTrailDataGrid().getGridInstance());

        this.allBusinessUnitsGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.allBusinessUnitsGridContainer, this.allBusinessUnitsGridGenericName,
            this.allBusinessUnitsDataGrid().getGridInstance());
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initiate() {

        this.securityGroupListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_SECURITY_GROUP_LIST_GRID_CONTAINER;
        this.securityGroupListGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_SECURITY_GROUP_LIST_GENERIC_NAME;
        this.auditTrailGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SECURITY_GROUP_AUDIT_TRAIL_GRID_CONTAINER;
        this.auditTrailGenericName = GRID_CONTAINERS_GENERIC_NAMES.SECURITY_GROUP_AUDIT_TRAIL_GENERIC_NAME;
        this.securityGroupListGridCanEdit = true;
        this.unChangedSecurityGroupList = [];
        this.deletedSecurityGroups = [];
        this.securityGroupGridData = [];
        this.isLoading = true;
        this.setMenuItemAccess("ACtsSecurityGroups319");
        this.securityGroupListGridCanEdit = !(this.domain.isScreenReadOnly());
        this.loadData();

        const gridData = this.domain.securityGroupGridData();
        this.mapSource = new DataSource({
            "store":    gridData ? gridData.slice() : [],
            "paginate": false
        });

    }

    cancelChanges() {
        this.deletedSecurityGroups = [];
        this.domain.securityGroupGridData.set(lodash.cloneDeep(this.unChangedSecurityGroupList));
    }

    loadData() {
        if (this.domain.isCreatingNew()) {
            const currentData = this.domain.securityGroupGridData();
            if (!currentData || currentData.length === 0) {
                this.domain.securityGroupGridData.set([]);
            }
        } else {
            const record = this.domain.currentSelectedLoginIdRecord();
            if (this.domain && record && record.loginid) {
                let params: LoginIdSecurityGroupListRequestDTO = {
                    "loginId": record.loginid
                };
                this.securityGroupListService.getSecurityGroupListData(params).subscribe(data => {
                    if (data.securityGroupList) {
                        data.securityGroupList = data.securityGroupList.map((row:any) => {
                            row.securityDesc = this.lang()[row.securityDesc] ? this.lang()[row.securityDesc] : row.securityDesc;
                            row.allowMaintainPublicGrids = (row.allowMaintainPublicGrids == 'T') ? true : false;

                            return row;
                        });
                        this.domain.securityGroupGridData.set(data.securityGroupList);
                        this.unChangedSecurityGroupList = lodash.cloneDeep(this.domain.securityGroupGridData());
                        this.mapSource = new DataSource({
                            "store":    this.domain.securityGroupGridData().slice(),
                            "paginate": false
                        });
                    } else {
                        this.domain.securityGroupGridData.set([]);
                    }
                });
            } else {
                this.domain.securityGroupGridData.set([]);
            }
        }

    }

    saveSecurityGroupList() {
        let params: SaveLoginIdSecurityGroupRequest = {
            "deletedSecurityGroups":  this.deletedSecurityGroups,
            "insertedSecurityGroups": [],
            "updatedSecurityGroups":  []
        };
        let processedSecurityGroups = lodash.cloneDeep(this.domain.securityGroupGridData());
        let unchangedSecGroupById = {};

        for (let group of this.unChangedSecurityGroupList) {
            unchangedSecGroupById[group.acIdSecgrpRelPk] = lodash.cloneDeep(group);
        }

        const currentRecord = this.domain.currentSelectedLoginIdRecord();
        for (let group of processedSecurityGroups) {
            if (group.acIdSecgrpRelPk && ((group.allowMaintainPublicGrids != unchangedSecGroupById[group.acIdSecgrpRelPk].allowMaintainPublicGrids)
                                          || (group.primarySecGroup != unchangedSecGroupById[group.acIdSecgrpRelPk].primarySecGroup))) {
                group.allowMaintainPublicGrids = group.allowMaintainPublicGrids ? 'T' : 'F';
                group.dateModified = frmtDateDetailedToDate(group.dateModified, true);
                params.updatedSecurityGroups.push(group);
            } else if (!group.acIdSecgrpRelPk) {
                group.loginid = currentRecord.loginid;
                group.allowMaintainPublicGrids = group.allowMaintainPublicGrids ? 'T' : 'F';
                params.insertedSecurityGroups.push(group);
            }
        }

        this.securityGroupListService.saveLoginIdSecurityGroupList(params).subscribe(data=>{
            let message = data.message;
            if (message) {
                message = this.lang()[message] ? this.lang()[message] : message;
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.isEditMode.set(false);
                this.deletedSecurityGroups = [];

                // Since security group find form does not exist yet,
                //we load the grid to obtain the security group description for the inserted security group relation
                this.loadData();
            }
        });
    }

    listGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.securityGroupListGridContainer);
        gridConfig.columns = this.securityGroupListService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        if (this.securityGroupListGridCanEdit) {
            gridConfig.editing = {
                "mode": 'cell',
                "allowUpdating": true,
            };
        }
        gridConfig.height = 500;
       
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.securityGroupListDataGrid().getGridInstance();

            const gridData = this.domain.securityGroupGridData();
            if (gridData && gridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = this.currentSelectedSecurityGroupRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    this.securityGroupRowData = e.component.getSelectedRowsData()[0];
                    if (this.securityGroupRowData) {
                        this.currentSelectedSecurityGroupRecord = this.securityGroupRowData;
                        this.currentRecordIndex = gridData.indexOf(this.currentSelectedSecurityGroupRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.currentSecurityGroupListResults = this.mapSource.store() ? (this.mapSource.store() as any)._array : [];

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            this.currentSecurityGroupListResults = items;
                            if (!this.firstLoad) {
                                this.currentRecordIndex = 0;
                                this.setRecord((this.currentSecurityGroupListResults[this.currentRecordIndex]));
                            } else {
                                this.firstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.stateStoring = this.securityGroupListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.securityGroupListGridHelper.getToolBarConfig(gridConfig.columns);
   
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns) => {
            superCustomizeColumns(columns);
            columns.forEach((column) => {
                column.allowEditing = false;
                if (column.dataField === 'allowMaintainPublicGrids' || column.dataField == 'primarySecGroup') {
                    column.allowEditing = true;
                }
            });
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType == 'data') {
                this.currentSelectedSecurityGroupRecord = e.data;
                this.currentRecordIndex = this.domain.securityGroupGridData().indexOf(e.data);
            }
        };

        gridConfig.onCellClick = (e) => {
            this.currentSelectedSecurityGroupRecord = e.data;
            this.currentRecordIndex = this.domain.securityGroupGridData().indexOf(e.data);
        }

        gridConfig.onEditingStart = (e) => {
            if (e.column.dataField == 'primarySecGroup' && e.data.primarySecGroup == 'T') {
                e.cancel = true;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if (e.row && e.row.rowType == 'data') {
                e.editorOptions.onValueChanged = (args) => {
                    if (e.dataField == "primarySecGroup") {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        const gridData = this.domain.securityGroupGridData();
                        for (let row of gridData) {
                            row.primarySecGroup = 'F';
                        }
                        e.row.data.primarySecGroup = 'T';
                        this.domain.isEditMode.set(true);
                    } else if (e.dataField == 'allowMaintainPublicGrids') {
                        e.row.data.allowMaintainPublicGrids = args.value;
                        this.domain.isEditMode.set(true);
                    }
                };
            }
        };

        gridConfig.onRowUpdated = (e) => {
            this.domain.isEditMode.set(true);
        };

        return gridConfig;
    }

    createNewSecurityGroup() {

        this.securityGroupFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    securityGroupFindFormGridClickOK(selectedRows: SecurityGroupFindFormEvent) {
        if (selectedRows != null && selectedRows[0] != null) {
            const gridData = this.domain.securityGroupGridData();
            const isDuplicate = gridData.some(item => item.securityGroup === selectedRows[0].securityGroup &&
                    item.businessUnit === selectedRows[0].businessUnit);

            if (isDuplicate) {
                let message = 'DUPLICATE_SECURITY_GROUP_EXISTS';
                message = this.lang()[message] ? this.lang()[message] : message;
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                const deletedIndex = this.deletedSecurityGroups.findIndex(group => group.securityGroup === selectedRows[0].securityGroup);
                if (deletedIndex !== -1) {
                    this.domain.securityGroupGridData.update(data => [...data, {
                        ...this.deletedSecurityGroups[deletedIndex],
                        "allowMaintainPublicGrids": this.deletedSecurityGroups[deletedIndex].allowMaintainPublicGrids  // string to boolean
                    }]);
                    this.deletedSecurityGroups.splice(deletedIndex, 1);
                } else {
                    let securityGroup: any = {};
                    securityGroup.securityGroup = selectedRows[0].securityGroup;
                    securityGroup.allowMaintainPublicGrids = false;
                    securityGroup.businessUnit = selectedRows[0].businessUnit;
                    securityGroup.securityDesc = this.lang()[selectedRows[0].securityDesc] ? this.lang()[selectedRows[0].securityDesc] : selectedRows[0].securityDesc;
                    securityGroup.primarySecGroup = gridData.length == 0 ? 'T' : 'F';
                    this.domain.securityGroupGridData.update(data => [...data, securityGroup]);
                    this.domain.isEditMode.set(true);
                }
            }
        }

    }

    deleteSecurityGroup() {
        const gridData = this.domain.securityGroupGridData();
        if (gridData.length == 0 || (!gridData[this.currentRecordIndex])) {
            return;
        }

        const group = gridData[this.currentRecordIndex];
        this.domain.securityGroupGridData.update(data => {
            data.splice(this.currentRecordIndex, 1);
            return [...data];
        });

        if (group.acIdSecgrpRelPk) {
            group.dateModified = frmtDateDetailedToDate(group.dateModified, true);
            group.allowMaintainPublicGrids = group.allowMaintainPublicGrids ? 'T' : 'F';
            this.deletedSecurityGroups.push(group);
        }
        this.currentRecordIndex = 0;
        this.domain.isEditMode.set(true);
    }

    openAllBusinessUnits() {
        this.allBusinessUnitsGridConfig.set(this.getGridConfigForAllBusinessUnits());
        const currentRecord = this.domain.currentSelectedLoginIdRecord();
        let params: SecurityGroupAllBusinessUnitsRequestDTO = {
            "loginid": currentRecord.loginid
        };
        this.allBusinessUnitsData.set([]);
        this.securityGroupListService.getAllBusinessUnitsData(params).subscribe(data => {
            let message = data.message;
            if (message) {
                message = this.lang()[message] ? this.lang()[message] : message;
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.allBusinessUnitsData) {
                    this.allBusinessUnitsData.set(data.allBusinessUnitsData.map(row => {
                        row.securityDesc = this.lang()[row.securityDesc] ? this.lang()[row.securityDesc] : row.securityDesc;
                        return row;
                    }));
                } else {
                    this.allBusinessUnitsData.set([]);
                }
            }
        });
        showModal("#customElementAllBusinessUnits");
    }

    getGridConfigForAllBusinessUnits() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.allBusinessUnitsGridContainer);
        gridConfig.columns = this.securityGroupListService.getAllBusinessUnitsGridColumns(this.lang());
        gridConfig.height = 350;
        gridConfig.columnChooser = {
            "enabled": false,
        };
        return gridConfig;
    }

    openAuditTrails() {
        this.auditTrailGridConfig.set(this.getGridConfigForAuditTrail());
        const currentRecord = this.domain.currentSelectedLoginIdRecord();
        let params: LoginIdSecurityGroupListRequestDTO = {
            "loginId": currentRecord.loginid
        };
        this.auditTrailData.set([]);
        this.securityGroupListService.getAuditTrailData(params).subscribe(data => {
            let message = data.message;
            if (message) {
                message = this.lang()[message] ? this.lang()[message] : message;
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.auditTrail) {
                    data.auditTrail = data.auditTrail.map((row:any) => {
                        row.securityDesc = this.lang()[row.securityDesc];
                        row.managePublicGridSettings = (row.managePublicGridSettings == 'T') ? true : false;
                        return row;
                    });
                    this.auditTrailData.set(data.auditTrail);
                } else {
                    this.auditTrailData.set([]);
                }
               showModal("#customElementAuditTrail");
            }
        });
    }

    getGridConfigForAuditTrail() {

        let gridConfig = GridComponent.getGridDefaultConfig(this.auditTrailGridContainer);
        gridConfig.columns = this.securityGroupListService.getAuditTrailGridColumns(this.lang());
        gridConfig.height = 350;
        gridConfig.stateStoring = this.auditTrailGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.auditTrailGridHelper.getToolBarConfig(gridConfig.columns);
       
        return gridConfig;
    }

    setRecord(record) {
        this.currentSelectedSecurityGroupRecord = record;
        this.changeSelectedRow();
    }

    changeSelectedRow() {
        let dataGrid = this.securityGroupListDataGrid().getGridInstance();
        dataGrid.selectRows([this.currentSelectedSecurityGroupRecord], false);
    }

    canAddDeleteSecurityGroup() {
        const currentRecord = this.domain.currentSelectedLoginIdRecord();
        const currentDetail = this.domain.currentSelectedLoginIdDetail();
        return currentRecord.loginid || currentDetail.loginid;
    }
}// Missing CommonModule export
