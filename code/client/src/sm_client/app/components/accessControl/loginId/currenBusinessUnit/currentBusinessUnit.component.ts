import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, effect, signal, viewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { LoginIdDomain } from "../loginId.domain";
import { LoginIdService } from "../loginId.service";
import { LoginIdCommonController } from "../loginIdCommon.controller";
import { CurrentBusinessUnitService } from "./currentBusinessUnit.service";
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { PersonnelTitleFindFormComponent, PersonnelTitleFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/personnelTitleFindForm/personnelTitleFindForm.component";
import { WorkShiftFindFormComponent, WorkShiftFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workShiftFindForm/workShiftFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { AcIdsBumAudit } from "src/sm_client/app/common/dataservice/domain/acIdsBumAudit.model";
import { AcIdsBum } from "src/sm_client/app/common/dataservice/domain/acIdsBum.model";
import { LoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdRequestDTO.model";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { Router } from '@angular/router';

@Component({
    selector: 'current-business-unit',
    templateUrl: './currentBusinessUnit.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DxCheckBoxModule,
        WorkShiftFindFormComponent,
        DepartmentFindFormComponent,
        LoginIdFindFormComponent,
        PersonnelTitleFindFormComponent,
        CustomerFindFormComponent
    ],
})
export class CurrentBusinessUnitComponent extends LoginIdCommonController implements OnInit, AfterViewInit, OnDestroy {
    
    currentBusinessUnitAuditTrailListGridContainer: string;
    currentBusinessUnitAuditTrailListGenericName: string;
    currentBusinessUnitAuditTrailListGridConfig = signal<TipGridConfig<AcIdsBumAudit>>(null);
    currentBusinessUnitAuditTrailListGridHelper: GridHelper;

    currentBusinessUnitAuditTrailGridCanEdit: boolean;
    currentBusinessUnitAuditTrailGridData = signal<AcIdsBumAudit[]>([]);
    qyeryButton: boolean;
    allBusinessUnitListGridContainer: string;
    allBusinessUnitListGridGenericName: string;
    allBusinessUnitGridConfig = signal<TipGridConfig<AcIdsBum>>(null);
    allBusinessUnitGridHelper: GridHelper;

    allBusinessUnitGridData = signal<AcIdsBum[]>([]);
    allBusinessUnitGridCanEdit: boolean;
    customerNumberMRUValues = signal<string[]>([]);
    isScreenReadOnly: boolean;
    allowEditMode: boolean;
    firstCall: boolean;

    currentBusinessUnitAuditTrailDataGrid = viewChild.required<GridComponent>(GridComponent);
    allBusinessUnitDataGrid = viewChild.required<GridComponent>(GridComponent);

    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    departmentFindFormViewChild = viewChild(DepartmentFindFormComponent);

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    loginIdFindFormViewChild = viewChild(LoginIdFindFormComponent);

    personnelTitleFindForm = new LazyLoadedChildHelper<PersonnelTitleFindFormComponent>();
    personnelTitleFindFormViewChild = viewChild(PersonnelTitleFindFormComponent);

    workShiftFindForm = new LazyLoadedChildHelper<WorkShiftFindFormComponent>();
    workShiftFindFormViewChild = viewChild(WorkShiftFindFormComponent);

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    customerFindFormViewChild = viewChild(CustomerFindFormComponent);

    constructor(public currentBusinessUnitService: CurrentBusinessUnitService, public domain: LoginIdDomain, tipSharedService: TipSharedService, loginIdService: LoginIdService, router: Router) {
        super("currentBusinessUnit", loginIdService, domain, tipSharedService, router);

        super.activate();

        effect(() => {
            const component = this.departmentFindFormViewChild();
            if (component) this.departmentFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.loginIdFindFormViewChild();
            if (component) this.loginIdFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.personnelTitleFindFormViewChild();
            if (component) this.personnelTitleFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.workShiftFindFormViewChild();
            if (component) this.workShiftFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.customerFindFormViewChild();
            if (component) this.customerFindForm.componentSetter(component);
        });
    }
    ngOnInit(): void {
        super.onInit();
        this.initiate();

        this.subscribeToEventQueueService(this.domain, "CANCEL_EDIT_MODE", () => {
            const detail = this.domain.currentSelectedLoginIdDetail();
            const record = this.domain.currentSelectedLoginIdRecord();
            if (!detail.loginid || record.loginid != detail.loginid) {
                this.loadLoginIdDetails();
            }
        })

        this.subscribeToEventQueueService(this.domain, "LOGIN_ID_RECORD_CHANGED", () => {
            const detail = this.domain.currentSelectedLoginIdDetail();
            const record = this.domain.currentSelectedLoginIdRecord();
            if (!detail.loginid || record.loginid != detail.loginid) {
                this.loadLoginIdDetails();
                this.firstCall = true;
            }
        })
    }

    ngAfterViewInit(): void {

        this.currentBusinessUnitAuditTrailListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.currentBusinessUnitAuditTrailListGridContainer,
             this.currentBusinessUnitAuditTrailListGenericName, this.currentBusinessUnitAuditTrailDataGrid().getGridInstance());

        this.allBusinessUnitGridHelper = new GridHelper(this.tipSharedService.angularDataService,this.allBusinessUnitListGridContainer,
             this.allBusinessUnitListGridGenericName, this.allBusinessUnitDataGrid().getGridInstance());
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initiate() {
        this.firstCall = false;
        this.allowEditMode = true;
        this.currentBusinessUnitAuditTrailListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CURRENT_BUSINESS_UNIT_AUDIT_TRAIL_LIST_GRID_CONTAINER;
        this.currentBusinessUnitAuditTrailListGenericName = GRID_CONTAINERS_GENERIC_NAMES.CURRENT_BUSINESS_UNIT_AUDIT_TRAIL_LIST_GENERIC_NAME;
        this.setMenuItemAccess("ACtsAccessControlPrivileges319");
        if (this.userData.menuAccessMap.ACtsAccessControlPrivileges319.accessType == "E" && this.domain.acPwAdmin && this.domain.acPwAdmin.alwFullOrLimitedLoginEdit == 0) {
            this.isScreenReadOnly = false;
        } else {
            this.isScreenReadOnly = true;
        }
        this.customerNumberMRUValues.set(this.angularDataService.getMRUList("customerNumberMRU"));
        const detail = this.domain.currentSelectedLoginIdDetail();
        const record = this.domain.currentSelectedLoginIdRecord();
        if (!detail.loginid || record.loginid != detail.loginid) {
            this.loadLoginIdDetails();
        }

    }

    currentBusinessUnitAuditTrail() {
        const detail = this.domain.currentSelectedLoginIdDetail();
        if (detail.loginid) {
            this.currentBusinessUnitAuditTrailGridCanEdit = false;
            this.currentBusinessUnitAuditTrailGridData.set([]);
            this.qyeryButton = false;
            let params: LoginIdRequestDTO = {
                "loginid": detail.loginid
            };
            showModal("#currentBusinessUnitAuditTrailModal");
            this.currentBusinessUnitService.getCurrentBusinessUnitAuditTrail(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    hideModal("#currentBusinessUnitAuditTrailModal");
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.currentBusinessUnitAuditTrailListGridConfig.set(this.getCurrentBusinessUnitAuditTrailGridConfig());
                    if (data.acIdsBumAuditList) {
                        this.currentBusinessUnitAuditTrailGridData.set(data.acIdsBumAuditList);
                    } else {
                        this.currentBusinessUnitAuditTrailGridData.set([]);
                    }
                }
            });
        }
    }

    getCurrentBusinessUnitAuditTrailGridConfig (  ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.currentBusinessUnitAuditTrailListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.currentBusinessUnitService.getCurrentBusinessUnitAuditTrailGridColumns(this.lang());
       
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = this.currentBusinessUnitAuditTrailListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.currentBusinessUnitAuditTrailListGridHelper.getToolBarConfig(gridConfig.columns);

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
            if ( this.currentBusinessUnitAuditTrailGridData().length > 0 ) {
                e.component.selectRowsByIndexes( [0] );
            }
        };

        return gridConfig;
    }

    currentBusinessUnitDataChanged() {
        const currentDetail = this.domain.currentBusinessUnitDetail();
        if (!currentDetail.businessUnit) {
            let newCurrentBusinessUnit = this.createNewBusinessUnit();
            for (var property in currentDetail) {
                if (currentDetail.hasOwnProperty(property)) {
                    newCurrentBusinessUnit[property] = currentDetail[property];
                }
            }
            this.domain.currentBusinessUnitDetail.set(newCurrentBusinessUnit);
        }
        if(this.allowEditMode) {
            this.domain.currentBusinessUnitDataModified = true;
            this.dataModified();
        }
    }

    commentTextUpdated() {
        this.currentBusinessUnitDataChanged();
        this.domain.currentBusinessUnitDetail.update(detail => ({...detail, commentTextUpdated: true}));
    }

    allBusinessUnit() {
        this.allBusinessUnitGridCanEdit = false;
        this.allBusinessUnitListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ALL_BUSINESS_UNIT_LIST_GRID_CONTAINER;
        this.allBusinessUnitListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ALL_BUSINESS_UNIT_LIST_GRID_GENERIC_NAME;
        this.allBusinessUnitGridData.set([]);
        this.allBusinessUnitGridConfig.set(this.getAllBusinessUnitGridConfig());

        let params: LoginIdRequestDTO = {
            "loginid": this.domain.currentSelectedLoginIdDetail().loginid
        };
        showModal("#allBusinessUnitModal");
        this.currentBusinessUnitService.getAllBusinessUnits(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                hideModal("#allBusinessUnitModal");
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.allBusinessUnitGridData.set(data.businessUnitList ? data.businessUnitList : []);
            }
        });
    }

    getAllBusinessUnitGridConfig() {

        let gridConfig = GridComponent.getGridDefaultConfig(this.allBusinessUnitListGridContainer);
        gridConfig.columns = this.currentBusinessUnitService.getAllBusinessUnitGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
    
        return gridConfig;
    }

    openDepartmentFindForm() {
        this.departmentFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    departmentFindFormGridClickOK (selectedRow: DepartmentFindFormEvent) {

        if (selectedRow && selectedRow[0].deptNumber) {
            this.domain.currentBusinessUnitDetail.update(detail => ({
                ...detail,
                deptNum: selectedRow[0].deptNumber,
                deptNumDescription: selectedRow[0].deptName
            }));
            this.currentBusinessUnitDataChanged();
        }
    }

    openLoginIdForm() {

        this.loginIdFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    loginIdFindFormGridClickOK(selectedRows: LoginIdFindFormEvent) {

        if (selectedRows && selectedRows[0].loginId) {
            this.domain.currentBusinessUnitDetail.update(detail => ({
                ...detail,
                supervisor: selectedRows[0].loginId,
                supervisorFirstName: selectedRows[0].firstName,
                supervisroLastName: selectedRows[0].lastName
            }));
            this.currentBusinessUnitDataChanged();
        }
    }

    openPersonnelTitleFindForm() {

        this.personnelTitleFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    personnelTitleFindFormGridClickOK(selectedRows: PersonnelTitleFindFormEvent) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.currentBusinessUnitDetail.update(detail => ({
                ...detail,
                personnelTitle: selectedRows[0].personnelTitle,
                personnelTitleDescription: selectedRows[0].personnelTitleDesc
            }));
            this.currentBusinessUnitDataChanged();
        }
    }

    openWorkShiftForm() {
         this.workShiftFindForm.loadComponent().then(element => {
            element.showFindForm();
         })
    }

    workShiftFindFormGridClickOK(selectedRow: WorkShiftFindFormEvent) {

        if (selectedRow && selectedRow[0].workShift) {
            this.domain.currentBusinessUnitDetail.update(detail => ({
                ...detail,
                workShift: selectedRow[0].workShift,
                workShiftDescription: selectedRow[0].workShiftDesc
            }));
            this.currentBusinessUnitDataChanged();
        }
    }

    openCustomerFindForm() {

        this.customerFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent) {
        if (selectedRow && selectedRow[0].customer) {
            this.domain.currentBusinessUnitDetail.update(detail => ({
                ...detail,
                restrictCustomer: selectedRow[0].customer,
                restrictCustomerName: selectedRow[0].customerName
            }));
            this.currentBusinessUnitDataChanged();
        }
    }

    buAccessChange(e: any) {
        const record = this.domain.currentSelectedLoginIdRecord();
        const detail = this.domain.currentBusinessUnitDetail();
        if (record.dfltBusinessUnit == detail.businessUnit) {
            if(e.value === false && !this.firstCall) {
            let warningMessage = this.lang().CHANGE_DEFAULT_BU_FIRST;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.domain.currentBusinessUnitDetail.update(d => ({...d, allowBuAccessValue: true}));
            e.component.option("value", true);
        }
        } else {
            this.checkBoxValueChanged(e);
        }
        this.allowEditMode = true;
        this.firstCall = false;
    }

    textBoxValueChanged(e: any) {
       if(e.name === "value") {
            let key = e.element.id;
            const currentDetail = this.domain.currentBusinessUnitDetail();
            if(currentDetail[key] == e.value) {
                this.allowEditMode = false;
            }else{
                this.allowEditMode = true;
                this.domain.loginIdDataModified = true;
            }
        }
    }

    checkBoxValueChanged(e: any) {
        if(e.event) {
            this.currentBusinessUnitDataChanged();
        }
    }
}// Missing CommonModule export
