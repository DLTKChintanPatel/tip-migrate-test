import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, viewChild, effect } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmAssociatedSubtiersService } from "./smAssociatedSubtiers.service";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { SubtierSupplierListItemDTO } from 'src/sm_client/app/common/dataservice/dto/subtierSupplierListItemDTO.model';
import { SubtierSupplierDeleteDTO } from 'src/sm_client/app/common/dataservice/dto/subtierSupplierDeleteDTO.model';
import { SubtierSupplierAddDTO } from 'src/sm_client/app/common/dataservice/dto/subtierSupplierAddDTO.model';
import { SupplierListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierListRequestDTO.model';
import dxDataGrid, { ContentReadyEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';

@Component({
    selector: 'sm-associated-subtiers',
    templateUrl: './smAssociatedSubtiers.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        SupplierFindFormComponent
    ],
})
export class SmAssociatedSubtiersComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smAssociatedSubtiersGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smAssociatedSubtiersGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smAssociatedSubtiersGridConfig = signal<TipGridConfig<SubtierSupplierListItemDTO>>(null);
    smAssociatedSubtiersGridHelper: GridHelper;
    smAssociatedSubtiersGridData = signal<SubtierSupplierListItemDTO[]>([]);
    stateName: string;
    performClickOk: any;
    gridCanEdit: boolean;
    userCanEdit: boolean;
    isSmAssocSubViewOnly = signal<boolean>(false);
    subtAdd = signal<boolean>(true);
    subtDel = signal<boolean>(false);
    selectedSubtierSiteCode: string;
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    supplierFindFormViewChild = viewChild<SupplierFindFormComponent>(SupplierFindFormComponent);
    smAssociatedSubtiersGrid = viewChild.required<GridComponent>('smAssociatedSubtiersGrid');

    constructor(public smAssociatedSubtiersService: SmAssociatedSubtiersService, domain: SupplierMasterDomainNew, tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService, router: Router) {
        super("smAssociatedSubtiers", domain, tipSharedService, notificationService, supplierMasterService, router);

        // Effect for LazyLoadedChildHelper initialization
        effect(() => {
            const element = this.supplierFindFormViewChild();
            if (element) {
                this.supplierFindForm.componentSetter(element);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.stateName =this.tipSharedService.stateInfoService.getCurrentState();
        this.smAssociatedSubtiersGridContainer =  GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_ASSOCIATED_SUBTIERS_GRID_CONTAINER;
        this.smAssociatedSubtiersGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_ASSOCIATED_SUBTIERS_GENERIC_NAME;
        this.smAssociatedSubtiersGridData.set([]);
        this.gridCanEdit = false;
        this.currentSiteCode = this.domain.currentSiteCode ? this.domain.currentSiteCode : this.userData.businessUnitObj.defaultSiteCode;

        if (!this.domain.accessMap.tsSubtierlist7) {
            this.userCanEdit = false;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.navigate(['/error'], { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsSubtierlist7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmAssocSubViewOnly.set(this.domain.getSupplierReadOnly() || !this.userCanEdit || !this.currentSiteCode);
        this.gridCanEdit = !this.isSmAssocSubViewOnly();

        this.subtAdd.set(true);
        this.subtDel.set(false);

        this.loadSMAssociatedSubtiersGrid();
        this.applyMenuItemAccess();

        this.subscribeToEventQueueService(this.domain, 'SITE_CODE_CHANGED', () => {
            this.currentSiteCode = this.domain.currentSiteCode ? this.domain.currentSiteCode : this.userData.businessUnitObj.defaultSiteCode;
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState());
                }
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmAssocSubViewOnly.set(!this.userCanEdit || !this.domain.currentSiteCode);
                if (this.isSmAssocSubViewOnly()) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState());
                }
            }

            this.loadSMAssociatedSubtiersGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'SUPPLIER_CHANGED', () => {
            this.currentSiteCode = this.domain.currentSiteCode ? this.domain.currentSiteCode : this.userData.businessUnitObj.defaultSiteCode;
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState());
                }
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmAssocSubViewOnly.set(!this.userCanEdit || !this.domain.currentSiteCode);
                if (this.isSmAssocSubViewOnly()) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState());
                }
            }

            this.loadSMAssociatedSubtiersGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_SAVE', () => {
            this.clickSave();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_CANCEL', () => {
            this.cancelSubtierClick();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smAssociatedSubtiersGridHelper = new GridHelper(this.angularDataService, this.smAssociatedSubtiersGridContainer, this.smAssociatedSubtiersGenericName, this.smAssociatedSubtiersGrid().getGridInstance());
        this.smAssociatedSubtiersGridConfig.set(this.getListGridConfig());
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.domain.accessMap.tsSubtierlist7 == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly(): void {
        this.isSmAssocSubViewOnly.set(true);
        this.gridCanEdit = false;
    }

    cancelSubtierClick(): void {
        this.selectedSubtierSiteCode = null; // Clear on cancel
        window.location.reload();
        this.navigateWithReload("/app/suppliermaster/smassociatedsubtiers")
    }

    isGridEditable(): boolean {
        return this.gridCanEdit;
    }

    loadSMAssociatedSubtiersGrid(): void {
        let associatedSubtiersRequestDTO: SupplierListRequestDTO = {
            "businessUnit":   this.domain.supplierBusinessUnit,
            "supplierNumber": this.domain.currentSupplierNumber,
            "siteCode":       this.domain.getCurrentSiteCode()
        };
        this.smAssociatedSubtiersService.getSupplierSubtiersList(associatedSubtiersRequestDTO).subscribe(data => {
            if (data.message) {
                if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                    this.warningMessage =this.lang()[data.message];
                    this.performClickOk = this.navToAddressTab;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.clickedOk();
                    });
                } else {
                    this.navigate(['/error'], { "data": data.message });
                }
            } else {
                this.smAssociatedSubtiersGridData.set(data.subtiers);
                if (this.isSmAssocSubViewOnly()) {
                    this.setScreenViewOnly();
                }
            }
        });
    }

    clickedOk(): void {
        if (this.performClickOk) {
            this.performClickOk();
        }
    }

    getListGridConfig(): TipGridConfig<SubtierSupplierListItemDTO> {
        let gridConfig: TipGridConfig<SubtierSupplierListItemDTO> = GridComponent.getGridDefaultConfig(this.smAssociatedSubtiersGridContainer);
        gridConfig.columns = this.smAssociatedSubtiersService.getListGridColumns(this.lang());
        gridConfig.selection =  { "mode": 'single' };
        gridConfig.editing = { "mode": 'row' };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent<SubtierSupplierListItemDTO, SubtierSupplierListItemDTO>) => {
            superOnContentReady(e);
            e.component.selectRowsByIndexes([0]);
            let keys: SubtierSupplierListItemDTO[] = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onSelectionChanged = (e: SelectionChangedEvent<SubtierSupplierListItemDTO, SubtierSupplierListItemDTO>) => {
            if (e.selectedRowsData.length) {
                if ((Number)(e.selectedRowsData[0].tier) == 1) {
                    this.subtDel.set(true);
                } else {
                    this.subtDel.set(false);
                }
            }
        };
        gridConfig.stateStoring = this.smAssociatedSubtiersGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.smAssociatedSubtiersGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    clickAdd(): void {
        this.supplierFindForm.loadComponent().then(element => {
            element.showFindForm(this);
        });
    }

    supplierFindFormGridClickOK(selectedRows: SupplierFindFormEvent): void {
        if (selectedRows?.length > 0) {
            // Capture the site code from the selected row
            this.selectedSubtierSiteCode = selectedRows[0].siteCode;

            let supplierRowData: SubtierSupplierListItemDTO = {
                "businessUnit":   selectedRows[0].businessUnit,
                "parentNumber":   selectedRows[0].parentVNumber,
                "srCategory":     selectedRows[0].srCategory,
                "supplierNumber": selectedRows[0].supplierNumber,
                "supplierStatus": selectedRows[0].supplierStatus,
                "supplierName":   selectedRows[0].vName,
                "subTierType":    selectedRows[0].subtierType,
                "supplierType":   selectedRows[0].vType,
                "siteCode":       selectedRows[0].siteCode
            };
            this.smAssociatedSubtiersGridData.update(data => [supplierRowData, ...data]);
            this.subtAdd.set(false);
            this.subtDel.set(false);
            this.clickSave();
        }
    }

    clickSave(): void {
        let dataGrid: dxDataGrid = this.smAssociatedSubtiersGrid().getGridInstance();
        // Validate that a supplier number was provided
        let newNum: string = this.smAssociatedSubtiersGridData().length > 0 ? this.smAssociatedSubtiersGridData()[0].supplierNumber : null;
        if (!newNum) {
            this.showMessageBox('SUPPLIER_NUMBER_REQUIRED', MESSAGE_DIALOG_BOX.OK);
            this.subtAdd.set(false);
            this.subtDel.set(false);
            return;
        }
        if (!this.currentSiteCode) {
            this.showMessageBox('SUBTIER_PRIMARY_SITE', MESSAGE_DIALOG_BOX.OK);
            dataGrid.cancelEditData();
            this.subtAdd.set(false);
            this.subtDel.set(false);
            return;
        }

        let tierNumber: string = this.smAssociatedSubtiersGridData().length > 0 ? this.smAssociatedSubtiersGridData()[0].tier : null;
        if (tierNumber) {
            return;
        }

        let SubtierSupplierAddDTO: SubtierSupplierAddDTO = {
            "supplierNumber":      this.domain.currentSupplierNumber,
            "businessUnit":        this.userData.businessUnit,
            "siteCode":            this.currentSiteCode,
            "newSubtierNumber":    newNum,
            "newSubtierSiteCode":  this.selectedSubtierSiteCode
        };
        // call to create
        this.smAssociatedSubtiersService.addSupplierSubtier(SubtierSupplierAddDTO).subscribe(data => {
            if (data.message) {
                let tmp: string = data.message;
                this.warningMessage = this.lang()[tmp];
                if (!this.warningMessage) {
                    this.warningMessage = tmp;
                    dataGrid.cancelEditData();
                    this.subtAdd.set(true);
                    this.subtDel.set(false);
                } else {
                    this.subtAdd.set(false);
                    this.subtDel.set(false);
                }
                // Remove the temporary row that was added optimistically
                this.smAssociatedSubtiersGridData.update(data => data.slice(1));
                this.selectedSubtierSiteCode = null; // Clear the selected site code
                this.subtAdd.set(true); // Enable the Add button again after a validation warning
                this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                return;
            } else {
                dataGrid.cancelEditData();
                this.smAssociatedSubtiersGridData.set(data.subtiers);
                this.domain.dataEdited = false;
                this.selectedSubtierSiteCode = null; // Clear after successful save
            }
        });
        this.subtAdd.set(true);
        this.subtDel.set(false);
    }

    clickDelete(deleteConfirmed: boolean): void {
        let dataGrid: dxDataGrid = this.smAssociatedSubtiersGrid().getGridInstance();
        let rdata: SubtierSupplierListItemDTO[] = dataGrid.getSelectedRowsData();
        if (rdata.length == 1) {
            // Check that tier == 1, if not error
            if ((Number)(rdata[0].tier) > 1) {
                this.showMessageBox('SUBTIER_LEVEL_FAILURE', MESSAGE_DIALOG_BOX.OK);
                return;
            }
            if (!deleteConfirmed) {
                this.showMessageBox('SUBTIER_DELETE_WARN', MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        this.clickDelete(true);
                    }
                });
                return;
            }
            let SubtierSupplierDeleteDTO: SubtierSupplierDeleteDTO = {
                "supplierNumber":      this.domain.currentSupplierNumber,
                "businessUnit":        this.userData.businessUnit,
                "siteCode":            this.currentSiteCode,
                "delSubtierNumber":    rdata[0].supplierNumber,
                "delSubtierSiteCode":  rdata[0].siteCode
            };
            this.smAssociatedSubtiersService.delSupplierSubtier(SubtierSupplierDeleteDTO).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    return;
                } else {
                    this.smAssociatedSubtiersGridData.set(data.subtiers);
                }
            });
            this.subtAdd.set(true);
            this.subtDel.set(false);
        }
    }
}
