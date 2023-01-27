import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.component";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";
import { LoginIdDomain } from "../loginId.domain";
import { LoginIdCommonController } from "../loginIdCommon.controller";
import $log from 'hlog';
import { LoginIdListService } from "./loginIdList.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../../common/enums-angular";
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import { TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import lodash from "lodash";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { TipPivotGridConfig } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types";
import { TipPivotGridHelper } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import { TipPivotGridComponent } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { LoginIdService } from "../loginId.service";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import { LoginIdDTO } from "src/sm_client/app/common/dataservice/dto/loginIdDTO.model";



@Component({
    selector: 'login-id-list',
    templateUrl: './loginIdList.html'
})
export class LoginIdListComponent extends LoginIdCommonController implements OnInit, AfterViewInit, OnDestroy  {
    loginIdListGridContainer: string;
    loginIdListGenericName: string;
    mapSource: DataSource;
    gridHelper: GridHelper;
    loginIdListGridConfig: TipGridConfig<LoginIdDTO>;
    loginIdGridData: LoginIdDTO[];
    loginIdRowData: LoginIdDTO;
    selectedLoginids: LoginIdDTO[];
    doubleClickDelay: boolean;
    massUpdateDepartmentNumber: string;
    massUpdateSupervisor: string;
    massUpdateWhenViewingScreen: boolean;
    massUpdateWhenPrintingReport: boolean;
    loginIdListGridCanEdit: boolean;


    pivotGridContainer: string;
    pivotGridGenericName: string;
    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;



    @ViewChild(GridComponent) dataGrid: GridComponent;

    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    @ViewChild(DepartmentFindFormComponent) set departmentFindFormInit(element: DepartmentFindFormComponent) {
    this.departmentFindForm.componentSetter(element);
    }

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
    this.loginIdFindForm.componentSetter(element);
    }

    constructor(public loginIdListService: LoginIdListService, public domain: LoginIdDomain, tipSharedService: TipSharedService, loginIdService: LoginIdService) {
        super("loginIdList", loginIdService, domain, tipSharedService);
        this.initiate();
    }
   

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'LOGIN_ID_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });
    
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.tipSharedService.dataService, this.loginIdListGridContainer, this.loginIdListGenericName, this.dataGrid.getGridInstance());
        this.loginIdListGridConfig = this.listGetGridConfig();

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.dataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        this.pivotGridConfig = this.setPivotGridConfig();
    
    }

    setPivotGridConfig() {
        let columns = this.loginIdListService.getListGridColumns(this.vari[0]);
        let pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.loginIdGridData, columns);

        return pivotGridConfig;
    }


    ngOnDestroy(): void {
        super.onDestroy();
    }

    initiate() {

        this.loginIdListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ACCESS_CONTROL_LOGIN_ID_LIST_GRID_CONTAINER;
        this.loginIdListGenericName = GRID_CONTAINERS_GENERIC_NAMES.ACCESS_CONTROL_LOGIN_ID_LIST_GENERIC_NAME;
        this.loginIdListGridCanEdit = false; //This grid cannot be edited now since there is no save code.
        this.pivotGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ACCESS_CONTROL_LOGIN_ID_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ACCESS_CONTROL_LOGIN_ID_LIST_PIVOT_GENERIC_NAME;
        this.loadData();

        this.setMenuItemAccess("ACfrmLoginIdSetup318");


        this.mapSource = new DataSource({
            "store":    this.domain.loginIdGridData.slice(),
            "paginate": false
        });
    }

    
    loadData() {
        if (this.domain.loginIdGridData) {
            this.loginIdGridData = this.domain.loginIdGridData;
        } else {
            this.loginIdGridData = [];
        }
        setTimeout(() => {
            this.setPivotGridConfig();
        }, 100);
    }


    listGetGridConfig() {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdListGridContainer);
        gridConfig.columns = this.loginIdListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
     
        gridConfig.selection = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();

            if (this.domain.loginIdGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = this.domain.currentSelectedLoginIdRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {})) ) {
                    e.component.selectRowsByIndexes([0]);
                    this.loginIdRowData = e.component.getSelectedRowsData()[0];
                    if (this.loginIdRowData) {
                        this.domain.currentSelectedLoginIdRecord = this.loginIdRowData;
                        this.loadLoginIdDetails();
                    }
                } else if ( lodash.size(this.selectedLoginids) == 0 && lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.currentLoginIdGridResults = this.mapSource.store() ? (this.mapSource.store() as any)._array : [];


                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            $log.info('My filtered datasource', items);
                            this.domain.currentLoginIdGridResults = items;
                            if (!this.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(this.domain.currentSelectedLoginIdRecord);
                                if (newCurrentRecordIndex === -1) {
                                    this.domain.currentRecordIndex = 0;
                                    this.setRecord(( this.domain.currentLoginIdGridResults[this.domain.currentRecordIndex]));
                                    this.changeSelectedRow();
                                } else {
                                    this.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                this.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.selectedLoginids = e.selectedRowsData;
            GridHelper.scrollToSelectedListRowStandard(this.dataGrid.getGridInstance(), this.domain.currentSelectedLoginIdRecord);            
         };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                if (this.doubleClickDelay) {
                    this.doubleClickDelay = false;
                    if (this.userCanViewPage('ACtsFormView319')) {
                        this.domain.currentSelectedLoginIdRecord = e.data;
                        this.domain.currentRecordIndex = this.domain.currentLoginIdGridResults.indexOf(e.data);
                        this.changeSelectedRow();
                        this.loadLoginIdDetails();
                        setTimeout(() => {
                            this.tipSharedService.uiRouter.stateService.go("app.accesscontrol.loginid.loginiddetails");
                        }, 300);
                    }
                } else {
                    if (!this.doubleClickDelay) {
                        this.doubleClickDelay = true;
                        setTimeout(() => {
                            if (this.doubleClickDelay) {
                                this.doubleClickDelay = false;
                                this.domain.currentSelectedLoginIdRecord = e.data;
                                this.domain.currentRecordIndex = this.domain.currentLoginIdGridResults.indexOf(e.data);
                                this.changeSelectedRow();
                                this.loadLoginIdDetails();
                            }
                        }, 305);
                    }
                
                }
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        // let mr: any = {
        //     "location": "after",
        //     "widget":   "dxButton",
        //     "options":  {
        //         "hint":    this.vari[0].REFRESH,
        //         "icon":    "refresh",
        //         "onClick": () => {
        //             this.refreshList();
        //         }
        //     }
        // };
                // gridConfig.toolbar.items.push(mr);
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshList.bind(this)));

        
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, this, this.loginIdListGridContainer, this.loginIdListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);

        //     let mr = {
        //         "location": "after",
        //         "widget":   "dxButton",
        //         "options":  {
        //             "hint":    this.vari[0].REFRESH,
        //             "icon":    "refresh",
        //             "onClick": () => {
        //                 this.refreshList();
        //             }
        //         }
        //     };
        //     e.toolbarOptions.items.push(mr);

        //     // Add pivot grid button
        //     this.findFormLoaded = {};
        //     activatePivotGrid(e, this.vari[0], this.findFormLoaded, this.pivotGridContainer);

        //     this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.loginIdGridData,[])

        // };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedLoginIdRecord], false);
    }

    openMassUpdateModal() {
        if (this.selectedLoginids && this.selectedLoginids.length) {
            showModal("#loginIdMassUpdateModal");
        }
    }

    openDepartmentFindFormModal() {

        this.departmentFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }


    openLoginIdFindFormModal() {
        this.loginIdFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    departmentFindFormGridClickOK(departments: DepartmentFindFormEvent) {
        
        let department = departments[0];
        if (department) {
            this.massUpdateDepartmentNumber = department.deptNumber;
        }
    }


    loginIdFindFormGridClickOK(logins: LoginIdFindFormEvent) {
        let login = logins[0];
        if (login) {
            this.massUpdateSupervisor = login.loginId;
        }
    }

 
    clearMassUpdate() {
        
        this.massUpdateSupervisor = null;
        this.massUpdateDepartmentNumber = null;
        this.massUpdateWhenViewingScreen = null;
        this.massUpdateWhenPrintingReport = null;
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            dataGrid.deselectRows(this.selectedLoginids);
        }
        this.selectedLoginids = [];
    }

    massUpdateClickOk() {
        let params = {
            "selectedLoginids": this.selectedLoginids ? this.selectedLoginids.map(logins => {
                return {
                    "loginid":      logins.loginid,
                    "businessUnit": logins.businessUnit
                };
            }) : [],
    
            "supervisor":         this.massUpdateSupervisor,
            "departmentNumber":   this.massUpdateDepartmentNumber,
            "whenViewingScreen":  this.massUpdateWhenViewingScreen ? 'T' : 'F',
            "whenPrintingReport": this.massUpdateWhenPrintingReport ? 'T' : 'F'
        };

        firstValueFrom(this.loginIdListService.massUpdateAcIdBum(params)).then(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let mapByLoginBU = {};
                for (let login of this.loginIdGridData) {
                    mapByLoginBU[login.loginid] = {};
                    mapByLoginBU[login.loginid][login.businessUnit] = login;
                }
                for (let login of this.selectedLoginids) {
                    if (mapByLoginBU[login.loginid] && mapByLoginBU[login.loginid][login.businessUnit]) {
                        let updatedLogin = mapByLoginBU[login.loginid][login.businessUnit];
                        updatedLogin.supervisor = lodash.isEmpty(this.massUpdateSupervisor) ? updatedLogin.supervisor
                            : this.massUpdateSupervisor;

                        updatedLogin.departmentNum = lodash.isEmpty(this.massUpdateDepartmentNumber) ? updatedLogin.departmentNum
                            : this.massUpdateDepartmentNumber;
                    }
                }
                this.clearMassUpdate();
            }
        }).catch(err => {
            this.clearMassUpdate();
        });
    }

   
    refreshList() {
        if (this.domain.savedQuery) {
            this.domain.gridRefreshClicked = true;
            this.performQuery(this.domain.savedQuery);
        }
    }


    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}