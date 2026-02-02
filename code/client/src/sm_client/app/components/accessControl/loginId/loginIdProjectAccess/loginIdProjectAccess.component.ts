import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, effect, signal, viewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import DataSource from "devextreme/data/data_source";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { LoginIdDomain } from "../loginId.domain";
import { LoginIdService } from "../loginId.service";
import { LoginIdCommonController } from "../loginIdCommon.controller";
import { LoginIdProjectAccessService } from "./loginIdProjectAccess.service";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import {  ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { ProjectAccessLoginIdDTO } from "src/sm_client/app/common/dataservice/dto/projectAccessLoginIdDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { BaseLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseLoginIdRequestDTO.model";
import { Router } from '@angular/router';

@Component({
    selector: 'login-id-project-access',
    templateUrl: './loginIdProjectAccess.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        ProjectFindFormComponent
    ],
})
export class LoginIdProjectAccessComponent extends LoginIdCommonController implements OnInit, AfterViewInit, OnDestroy {
    
    loginIdProjectAccessGridContainer: string;
    loginIdProjectAccessGenericName:  string;
    loginIdProjectAccessGridData = signal<ProjectAccessLoginIdDTO[]>([]);
    projectHistoryGridContainer:  string;
    projectHistoryGenericName:  string;
    projectHistoryData = signal<any[]>([]);
    allBusinessUnitsGridContainer:  string;
    allBusinessUnitsGenericName:  string;
    allBusinessUnitsData = signal<any[]>([]);
    globalConfigList:  {};
    loginIdProjectAccessGridCanEdit: boolean;
    mapSource: DataSource;
    loginIdProjectAccessGridConfig = signal<TipGridConfig<any>>(null);
    loginIdProjectAccessGridHelper: GridHelper;
    projectHistoryGridHelper: GridHelper;
    projectHistoryGridConfig = signal<TipGridConfig<any>>(null);
    allBusinessUnitsGridConfig = signal<TipGridConfig<any>>(null);
    allBusinessUnitsGridHelper: GridHelper;

    loginIdProjectAccessDataGrid = viewChild.required<GridComponent>(GridComponent);
    projectHistoryDataGrid = viewChild.required<GridComponent>(GridComponent);
    allBusinessUnitsDataGrid = viewChild.required<GridComponent>(GridComponent);

    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    projectFindFormViewChild = viewChild(ProjectFindFormComponent);

    constructor(public loginIdProjectAccessService: LoginIdProjectAccessService, public domain: LoginIdDomain, tipSharedService: TipSharedService, loginIdService: LoginIdService, router: Router, private cdr: ChangeDetectorRef) {
        super("loginIdProjectAccess", loginIdService, domain, tipSharedService, router);

        effect(() => {
            const component = this.projectFindFormViewChild();
            if (component) {
                this.projectFindForm.componentSetter(component);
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
        this.loginIdProjectAccessGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.loginIdProjectAccessGridContainer, this.loginIdProjectAccessGenericName,
            this.loginIdProjectAccessDataGrid().getGridInstance());

        this.loginIdProjectAccessGridConfig.set(this.listGetGridConfig());

        this.projectHistoryGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.projectHistoryGridContainer, this.projectHistoryGenericName,
            this.projectHistoryDataGrid().getGridInstance());

        this.allBusinessUnitsGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.allBusinessUnitsGridContainer, this.allBusinessUnitsGenericName,
            this.allBusinessUnitsDataGrid().getGridInstance());
        this.cdr.markForCheck();
    }
    ngOnDestroy(): void {
       super.onDestroy();
    }

    initiate() {

        this.loginIdProjectAccessGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_SUPPLIER_ACCESS_GRID_CONTAINER;
        this.loginIdProjectAccessGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_SUPPLIER_ACCESS_GENERIC_NAME;
        this.loginIdProjectAccessGridData.set([]);
        this.projectHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_SUPPLIER_HISTORY_GRID_CONTAINER;
        this.projectHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_SUPPLIER_HISTORY_GENERIC_NAME;
        this.projectHistoryData.set([]);
        this.domain.defaultProject = {};
        this.allBusinessUnitsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_PROJECT_ALL_BUSINESS_UNITS_GRID_CONTAINER;
        this.allBusinessUnitsGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_PROJECT_ALL_BUSINESS_UNITS_GENERIC_NAME;
        this.allBusinessUnitsData.set([]);
        this.globalConfigList = {};
        this.loadData();
        this.setMenuItemAccess("ACtsProjAccess319");
        this.loginIdProjectAccessGridCanEdit = false;

        this.mapSource = new DataSource({
            "store":    this.loginIdProjectAccessGridData().slice(),
            "paginate": false
        });

    }

    loadData() {
        this.loadLoginIdProjectAccess();
    }

    listGetGridConfig() {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdProjectAccessGridContainer);
        gridConfig.columns = this.loginIdProjectAccessService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };

        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.loginIdProjectAccessDataGrid().getGridInstance();

            if (this.loginIdProjectAccessGridData().length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = this.domain.currentSelectedProjectAccessRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 || !lastSelectedRow) {
                    e.component.selectRowsByIndexes([0]);
                    let projectAccessRowData = e.component.getSelectedRowsData()[0];
                    if (projectAccessRowData) {
                        this.domain.currentSelectedProjectAccessRecord = projectAccessRowData;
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
                                this.domain.currentSelectedProjectAccessRecord = this.loginIdProjectAccessGridData()[0];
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

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedProjectAccessRecord = e.data;
                this.changeSelectedRow();
            }
        };

        gridConfig.stateStoring = this.loginIdProjectAccessGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.loginIdProjectAccessGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    loadLoginIdProjectAccess() {
        if (this.domain.currentSelectedLoginIdRecord && this.domain.currentSelectedLoginIdRecord.loginid) {
            const params: BaseLoginIdRequestDTO = {
                "loginId":      this.domain.currentSelectedLoginIdRecord.loginid,
                "businessUnit": this.domain.currentSelectedLoginIdRecord.businessUnit
            };

            return firstValueFrom(this.loginIdProjectAccessService.getLoginIdProjectAccess(params))
                .then(data => {
                    if (data.message) {
                        let warningMessage = data.message;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.projectAccessLoginIdList && data.projectAccessLoginIdList.length) {
                            this.loginIdProjectAccessGridData.set(data.projectAccessLoginIdList);

                        } else {
                            this.loginIdProjectAccessGridData.set([]);
                        }
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    changeSelectedRow() {
        let dataGrid = this.loginIdProjectAccessDataGrid().getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedProjectAccessRecord], false);
    }

    addProjectAccess() {

        this.projectFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    deleteProjectAccess() {
        const deletedProjectAccess: any = this.domain.currentSelectedProjectAccessRecord;

        if (deletedProjectAccess.isDefault) { 
            return;
        }

        if (!deletedProjectAccess.new) {
            if (Array.isArray(this.domain.deletedProjectAccessList)) {
                this.domain.deletedProjectAccessList.push(deletedProjectAccess);
            } else {
                this.domain.deletedProjectAccessList = [ deletedProjectAccess ];
            }
        }

        const deletedRowIndex = this.loginIdProjectAccessGridData().indexOf(deletedProjectAccess);
        this.loginIdProjectAccessGridData.update(data => {
            data.splice(deletedRowIndex, 1);
            return [...data];
        });

        if (Array.isArray(this.domain.newProjectAccessList)) {
            const deletedNewProjectIndex = this.domain.newProjectAccessList.indexOf(deletedProjectAccess);
            if (deletedNewProjectIndex !== -1) {
                this.domain.newProjectAccessList.splice(deletedNewProjectIndex, 1);
            }
        }

        if (this.loginIdProjectAccessGridData().length) {
            this.domain.currentSelectedProjectAccessRecord = this.loginIdProjectAccessGridData()[0];
            this.changeSelectedRow();
        }

        this.dataModified();
    }

    projectFindFormGridClickOK(rows: ProjectFindFormEvent) {
        let data = rows[0];
        this.loginIdProjectAccessService.getCurrentDBTime().subscribe(result => {
            const isDuplicate = this.loginIdProjectAccessGridData() &&
                this.loginIdProjectAccessGridData().some(row => row.project === data.project);
            const isFirst = this.loginIdProjectAccessGridData() && this.loginIdProjectAccessGridData().length;

            if (isDuplicate) {
                let warningMessage = this.lang().DUPLICATE_PROJECT_FOR_LOGIN ? this.lang().DUPLICATE_PROJECT_FOR_LOGIN : 'DUPLICATE_PROJECT_FOR_LOGIN';
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                const newProjectAccess = {
                    "project":        data.project,
                    "contract":       data.contract,
                    "whoModified":    this.angularDataService.getUser().getUserData().loginId,
                    "dateModified":   dateToFrmtDateDetailed(result.currentDate),
                    "priorityRating": data.priorityRating,
                    "new":            true,
                    "rStatus":        this.domain.currentBusinessUnitDetail.projectAccess == "D" ? "I" : "A",
                    "loginId":        this.domain.currentSelectedLoginIdRecord.loginid,
                    "businessUnit":   this.domain.currentSelectedLoginIdRecord.businessUnit
                };

                if (Array.isArray(this.domain.newProjectAccessList)) {
                    this.domain.newProjectAccessList.push(newProjectAccess);
                } else {
                    this.domain.newProjectAccessList = [ newProjectAccess ];
                }

                this.loginIdProjectAccessGridData.update(data => [...data, newProjectAccess]);

                if (isFirst) {
                    this.changeSelectedRow();
                }

                this.dataModified();
            }
        });
    }

    getAuditTrailGridConfig() {

        let gridConfig = GridComponent.getGridDefaultConfig(this.projectHistoryGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.loginIdProjectAccessService.getHistoryGridColumns(this.lang());
        gridConfig.height = 350;
        gridConfig.stateStoring = this.projectHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.projectHistoryGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    openAuditTrailModal() {
        this.projectHistoryGridConfig.set(this.getAuditTrailGridConfig());
        const params: BaseLoginIdRequestDTO = {
            "loginId":      this.domain.currentSelectedLoginIdRecord.loginid,
            "businessUnit": this.domain.currentSelectedLoginIdRecord.businessUnit
        };
        this.projectHistoryData.set([]);
        this.loginIdProjectAccessService.getLoginIdProjectAccessAuditTrail(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.gProjectIdRelAuditList) {
                    this.projectHistoryData.set(data.gProjectIdRelAuditList);
                }
            }
        });
        showModal("#projectAccessAuditTrail");
    }

    getAllBusinessUnitsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.allBusinessUnitsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.loginIdProjectAccessService.getAllBusinessUnitsGridColumns(this.lang());
        gridConfig.height = 350;
        gridConfig.stateStoring = this.allBusinessUnitsGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.allBusinessUnitsGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    openAllBusinessUnitsModal() {
        this.allBusinessUnitsGridConfig.set(this.getAllBusinessUnitsGridConfig());
        const params: BaseLoginIdRequestDTO = {
            "loginId": this.domain.currentSelectedLoginIdRecord.loginid
        };
        this.allBusinessUnitsData.set([]);
        this.loginIdProjectAccessService.getLoginIdProjectAccessAllBusinessUnits(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.projectAccessBusinessUnitList) {
                    this.allBusinessUnitsData.set(data.projectAccessBusinessUnitList);
                }
            }
        });
        showModal("#projectAccessAllBusinessUnits");
    }

    handleChanges() {
        const projectAccessPromises = [];

        if (this.domain.newProjectAccessList && this.domain.newProjectAccessList.length) {
            const projectAccessSavePromise = this.loginIdProjectAccessService.addProjectAccess(this.domain.newProjectAccessList, this.domain.currentSelectedLoginIdDetail.loginid);
            projectAccessPromises.push(projectAccessSavePromise);
        }

        if (this.domain.deletedProjectAccessList && this.domain.deletedProjectAccessList.length) {
            const projectAccessDeletePromise = this.loginIdProjectAccessService.deleteProjectAccess(this.domain.deletedProjectAccessList);
            projectAccessPromises.push(projectAccessDeletePromise);
        }

        this.domain.newProjectAccessList = [];
        this.domain.deletedProjectAccessList = [];

        return Promise
            .all(projectAccessPromises)
            .then(() => {
                this.domain.isEditMode = false;
                this.loadLoginIdProjectAccess();
            });
    }

    cancelEditMode() {
        this.domain.newProjectAccessList = [];
        this.domain.deletedProjectAccessList = [];
        this.domain.isEditMode = false;

        this.loadLoginIdProjectAccess().then(() => {
            this.loginIdProjectAccessDataGrid().getGridInstance().refresh();
        });
    }

    projectAccessChanged() {
        this.domain.currentBusinessUnitDataModified = true;
        this.dataModified();
    }
    
}// Missing CommonModule export
