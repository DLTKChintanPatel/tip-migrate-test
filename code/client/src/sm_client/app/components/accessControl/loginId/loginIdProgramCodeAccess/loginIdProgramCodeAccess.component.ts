import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, effect, signal, viewChild } from "@angular/core";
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
import { LoginIdProgramCodeAccessService } from "./loginIdProgramCodeAccess.service";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import * as lodash from 'lodash';
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { ProgramFindFormComponent, ProgramFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { ProgramCodeAccessLoginIdDTO } from "src/sm_client/app/common/dataservice/dto/programCodeAccessLoginIdDTO.model";
import { ProgramCodeAccessHistoryDTO } from "src/sm_client/app/common/dataservice/dto/programCodeAccessHistoryDTO.model";
import { ProgramCodeAccessBusinessUnitDTO } from "src/sm_client/app/common/dataservice/dto/programCodeAccessBusinessUnitDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { BaseLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseLoginIdRequestDTO.model";
import { Router } from '@angular/router';

@Component({
    selector: 'login-id-program-code-access',
    templateUrl: './loginIdProgramCodeAccess.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        ProgramFindFormComponent
    ],
})
export class LoginIdProgramCodeAccessComponent extends LoginIdCommonController implements OnInit, AfterViewInit, OnDestroy {
    
    loginIdProgramCodeAccessGridContainer: string;
    loginIdProgramCodeAccessGenericName: string;
    loginIdProgramCodeAccessGridData = signal<ProgramCodeAccessLoginIdDTO[]>([]);
    programCodeHistoryGridContainer: string;
    programCodeHistoryGenericName : string
    programCodeHistoryData = signal<ProgramCodeAccessHistoryDTO[]>([]);
    allBusinessUnitsGridContainer: string;
    allBusinessUnitsGenericName: string;
    allBusinessUnitsData = signal<ProgramCodeAccessBusinessUnitDTO[]>([]);
    loginIdProgramCodeAccessGridCanEdit: boolean;
    mapSource: DataSource;
    loginIdProgramCodeAccessGridConfig = signal<TipGridConfig<ProgramCodeAccessLoginIdDTO>>(null);
    loginIdProgramCodeAccessGridHelper: GridHelper;
    programCodeHistoryGridHelper: GridHelper;
    programCodeHistoryGridConfig = signal<TipGridConfig<ProgramCodeAccessHistoryDTO>>(null);
    allBusinessUnitsGridHelper: GridHelper;
    allBusinessUnitsGridConfig = signal<TipGridConfig<ProgramCodeAccessBusinessUnitDTO>>(null);

    loginIdProgramCodeAccessDataGrid = viewChild.required<GridComponent>(GridComponent);
    programCodeHistoryDataGrid = viewChild.required<GridComponent>(GridComponent);
    allBusinessUnitsDataGrid = viewChild.required<GridComponent>(GridComponent);

    programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    programFindFormViewChild = viewChild(ProgramFindFormComponent);

    constructor(public loginIdProgramCodeAccessService: LoginIdProgramCodeAccessService, public domain: LoginIdDomain, tipSharedService: TipSharedService, loginIdService: LoginIdService, router: Router) {
        super("loginIdProgramCodeAccess", loginIdService, domain, tipSharedService, router);

        effect(() => {
            const component = this.programFindFormViewChild();
            if (component) {
                this.programFindForm.componentSetter(component);
            }
        });
    }
    ngOnInit(): void {
        super.onInit();
        this.initiate();
        this.subscribeToEventQueueService(this.domain, "LOGIN_ID_RECORD_CHANGED", () => {
            this.loadData();
        })
        this.subscribeToEventQueueService(this.domain, "LOGIN_ID_SAVE_CHANGES", () => {
            this.handleChanges();
        })
        this.subscribeToEventQueueService(this.domain, "CANCEL_EDIT_MODE", () => {
            this.cancelEditMode();
        })
    }

    ngAfterViewInit(): void {
        this.loginIdProgramCodeAccessGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.loginIdProgramCodeAccessGridContainer, this.loginIdProgramCodeAccessGenericName,
            this.loginIdProgramCodeAccessDataGrid().getGridInstance());

        this.loginIdProgramCodeAccessGridConfig.set(this.listGetGridConfig());

        this.programCodeHistoryGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.programCodeHistoryGridContainer, this.programCodeHistoryGenericName,
                this.programCodeHistoryDataGrid().getGridInstance());

        this.allBusinessUnitsGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.allBusinessUnitsGridContainer, this.allBusinessUnitsGenericName,
            this.allBusinessUnitsDataGrid().getGridInstance());
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initiate() {

        this.loginIdProgramCodeAccessGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_PROGRAM_CODE_ACCESS_GRID_CONTAINER;
        this.loginIdProgramCodeAccessGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_PROGRAM_CODE_ACCESS_GENERIC_NAME;
        this.loginIdProgramCodeAccessGridData.set([]);
        this.programCodeHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_PROGRAM_CODE_HISTORY_GRID_CONTAINER;
        this.programCodeHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_PROGRAM_CODE_HISTORY_GENERIC_NAME;
        this.programCodeHistoryData.set([]);
        this.allBusinessUnitsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_PROGRAM_CODE_ALL_BUSINESS_UNITS_GRID_CONTAINER;
        this.allBusinessUnitsGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_PROGRAM_CODE_ALL_BUSINESS_UNITS_GENERIC_NAME;
        this.allBusinessUnitsData.set([]);
        this.loadData();
        this.setMenuItemAccess("ACtsProgAccess319");
        this.loginIdProgramCodeAccessGridCanEdit = false;

        this.mapSource = new DataSource({
            "store":    this.loginIdProgramCodeAccessGridData().slice(),
            "paginate": false
        });
    }

    loadData() {
        this.loadLoginIdProgramCodeAccess();
        
    }

    listGetGridConfig() {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdProgramCodeAccessGridContainer);
        gridConfig.columns = this.loginIdProgramCodeAccessService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };

        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.loginIdProgramCodeAccessDataGrid().getGridInstance();

            if (this.loginIdProgramCodeAccessGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = this.domain.currentSelectedProgramCodeAccessRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 || !lastSelectedRow) {
                    e.component.selectRowsByIndexes([0]);
                    let programCodeAccessRowData = e.component.getSelectedRowsData()[0];
                    if (programCodeAccessRowData) {
                        this.domain.currentSelectedProgramCodeAccessRecord = programCodeAccessRowData;
                        this.domain.currentSelectedProgramCodeAccessRecordIndex = 0;
                    }
                } else {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.loginIdSupplierAccessGridData.set(this.mapSource.store() ? (this.mapSource.store() as any)._array : []);

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            this.domain.loginIdSupplierAccessGridData.set(items);
                            if (!this.domain.firstLoad) {
                                this.domain.currentSelectedProgramCodeAccessRecord = this.loginIdProgramCodeAccessGridData[0];
                                this.domain.currentSelectedProgramCodeAccessRecordIndex = 0;
                                this.changeSelectedRow();
                            } else {
                                this.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedProgramCodeAccessRecord = e.data;
                this.domain.currentSelectedProgramCodeAccessRecordIndex =
                this.loginIdProgramCodeAccessGridData().findIndex(element => element.programCode === this.domain.currentSelectedProgramCodeAccessRecord.programCode);
                this.changeSelectedRow();
            }
        };

        gridConfig.stateStoring = this.loginIdProgramCodeAccessGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.loginIdProgramCodeAccessGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    loadLoginIdProgramCodeAccess() {
        const currentRecord = this.domain.currentSelectedLoginIdRecord();
        if (currentRecord?.loginid) {
            const params: BaseLoginIdRequestDTO = {
                "loginId":      currentRecord.loginid,
                "businessUnit": currentRecord.businessUnit
            };

            return firstValueFrom(this.loginIdProgramCodeAccessService.getLoginIdProgramCodeAccess(params))
                .then(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (lodash.get(data, "programCodeAccessLoginIdList.length", 0) > 0) {
                            this.loginIdProgramCodeAccessGridData.set(data.programCodeAccessLoginIdList);
                            if (this.domain.currentSelectedProgramCodeAccessRecordIndex == -1 || this.domain.currentSelectedProgramCodeAccessRecordIndex >= this.loginIdProgramCodeAccessGridData().length) {
                                this.domain.currentSelectedProgramCodeAccessRecordIndex = 0;
                                this.domain.currentSelectedProgramCodeAccessRecord = this.loginIdProgramCodeAccessGridData()[0];
                            } else {
                                this.domain.currentSelectedProgramCodeAccessRecord = this.loginIdProgramCodeAccessGridData()[this.domain.currentSelectedProgramCodeAccessRecordIndex];
                            }
                        } else {
                            this.loginIdProgramCodeAccessGridData.set([]);
                        }
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    changeSelectedRow() {
        let dataGrid = this.loginIdProgramCodeAccessDataGrid().getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedProgramCodeAccessRecord], false);
    }

    addProgramCodeAccess() {
        
        this.programFindForm.loadComponent().then(element => {
            element.showFindForm(null, true);
        })
    }

    programFindFormGridClickOK(data: ProgramFindFormEvent) {
        this.loginIdProgramCodeAccessService.getCurrentDBTime().subscribe(result => {
            let isDuplicate = false;
            lodash.forEach(data, (element) => {
                let record = this.loginIdProgramCodeAccessGridData() && this.loginIdProgramCodeAccessGridData().find(row => row.programCode === element.programCode)
                isDuplicate = isDuplicate || record?.programCode === element.programCode;
            });
            if (isDuplicate) {
                let warningMessage = this.getVariMessage("DUPLICATE_PROGRAM_CODE_FOR_LOGIN");
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                const currentRecord = this.domain.currentSelectedLoginIdRecord();
                lodash.forEach(data, (element) => {
                    let newElement: ProgramCodeAccessLoginIdDTO = {
                        "programCode":         element.programCode,
                        "programDesc":         element.programDesc,
                        "appliesToFracas":     Number(element.appliesToFracas).toString(),
                        "useAutogenTraceInRi": element.useAutogenTraceInRi,
                        "useProgramMrbAppr":   element.useProgramMrbAppr,
                        "revisedBy":           this.loginIdService.getUser().getUserData().loginId,
                        "dateRevised":         dateToFrmtDateDetailed(result.currentDate)
                    };
                    this.loginIdProgramCodeAccessGridData.update(data => [...data, newElement]);
                    this.domain.currentSelectedProgramCodeAccessRecordIndex = this.loginIdProgramCodeAccessGridData().length - 1;
                    this.domain.currentSelectedProgramCodeAccessRecord = newElement;
                    let newProgramCodeAccess = {
                        "programCode":       element.programCode,
                        "loginId":           currentRecord.loginid,
                        "gProgramCodeRelPk": 0,
                        "businessUnit":      currentRecord.businessUnit
                    };
                    this.domain.addOrDeleteProgramCodeAccessList.push(newProgramCodeAccess);
                });
                this.dataModified();
            }
        });
    }

    deleteProgramCodeAccess() {
        const currentRecord = this.domain.currentSelectedLoginIdRecord();
        let warningMessage = this.getVariMessage("DELETE_REC_YES_NO");
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let deletedProgramCodeAccess = {
                        "programCode":       this.domain.currentSelectedProgramCodeAccessRecord.programCode,
                        "loginId":           currentRecord.loginid,
                        "gProgramCodeRelPk": this.domain.currentSelectedProgramCodeAccessRecord.gProgramCodeRelPk,
                        "businessUnit":      currentRecord.businessUnit
                    };
                    this.domain.addOrDeleteProgramCodeAccessList.push(deletedProgramCodeAccess);
                    this.loginIdProgramCodeAccessGridData.update(data => {
                        data.splice(this.domain.currentSelectedProgramCodeAccessRecordIndex, 1);
                        return [...data];
                    });
                    if (this.domain.currentSelectedProgramCodeAccessRecordIndex === this.loginIdProgramCodeAccessGridData().length) {
                        this.domain.currentSelectedProgramCodeAccessRecordIndex--;
                    }
                    this.domain.currentSelectedProgramCodeAccessRecord = (this.domain.currentSelectedProgramCodeAccessRecordIndex >= 0)
                        ? this.loginIdProgramCodeAccessGridData()[this.domain.currentSelectedProgramCodeAccessRecordIndex]
                        : null;
                    this.dataModified();
                }
            });
    }

    getAuditTrailGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.programCodeHistoryGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.loginIdProgramCodeAccessService.getHistoryGridColumns(this.lang());
        gridConfig.height = 350;
        gridConfig.stateStoring = this.programCodeHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.programCodeHistoryGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    openAuditTrailModal() {
        const currentRecord = this.domain.currentSelectedLoginIdRecord();
        this.programCodeHistoryGridConfig.set(this.getAuditTrailGridConfig());
        const params: BaseLoginIdRequestDTO = {
            "loginId":      currentRecord.loginid,
            "businessUnit": currentRecord.businessUnit
        };
        this.programCodeHistoryData.set([]);
        this.loginIdProgramCodeAccessService.getLoginIdProgramCodeAccessAuditTrail(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.programCodeAccessHistoryData) {
                    this.programCodeHistoryData.set(data.programCodeAccessHistoryData);
                }
                showModal("#programCodeAccessAuditTrail");
            }
        });
    }

    getAllBusinessUnitsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.allBusinessUnitsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.loginIdProgramCodeAccessService.getAllBusinessUnitsGridColumns(this.lang());
        gridConfig.height = 350;
        gridConfig.stateStoring = this.allBusinessUnitsGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.allBusinessUnitsGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    openAllBusinessUnitsModal() {
        const currentRecord = this.domain.currentSelectedLoginIdRecord();
        this.allBusinessUnitsGridConfig.set(this.getAllBusinessUnitsGridConfig());
        const params: BaseLoginIdRequestDTO = {
            "loginId":      currentRecord.loginid,
            "businessUnit": currentRecord.businessUnit
        };
        this.allBusinessUnitsData.set([]);
        this.loginIdProgramCodeAccessService.getLoginIdProgramCodeAccessAllBusinessUnits(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.programCodeAccessBusinessUnitList) {
                    this.allBusinessUnitsData.set(data.programCodeAccessBusinessUnitList);
                }
                showModal("#programCodeAccessAllBusinessUnits");
            }
        });
    }

    handleChanges() {
        if (lodash.size(this.domain.addOrDeleteProgramCodeAccessList) > 0) {
            const currentRecord = this.domain.currentSelectedLoginIdRecord();
            let params = {
                "programCodeList": this.domain.addOrDeleteProgramCodeAccessList,
                "businessUnit":    currentRecord.businessUnit
            };
            this.domain.addOrDeleteProgramCodeAccessList = [];
            this.loginIdProgramCodeAccessService
                .saveOrUpdateLoginIdProgramCodeAccess(params)
                .subscribe(data => {
                    let message = data.message;
                    if (message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.isEditMode.set(false);
                        this.loadLoginIdProgramCodeAccess();
                    }
                });
        }
    }

    cancelEditMode() {
        this.domain.addOrDeleteProgramCodeAccessList = [];
        this.domain.isEditMode.set(false);
        this.loadLoginIdProgramCodeAccess().then(() => {
            this.loginIdProgramCodeAccessDataGrid().getGridInstance().refresh();
        });
    }

    programCodeAccessChanged() {
        this.domain.currentBusinessUnitDataModified = true;
        this.dataModified();
    }
}// Missing CommonModule export
