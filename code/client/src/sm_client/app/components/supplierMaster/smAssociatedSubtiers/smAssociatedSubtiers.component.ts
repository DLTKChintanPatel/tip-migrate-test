import $log from 'hlog';
import lodash from "lodash";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmAssociatedSubtiersService } from "./smAssociatedSubtiers.service";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { SupplierFindFormComponent, SupplierFindFormEvent } from '../../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { SubtierSupplierListItemDTO } from 'src/sm_client/app/common/dataservice/dto/subtierSupplierListItemDTO.model';
import { SubtierSupplierDeleteDTO } from 'src/sm_client/app/common/dataservice/dto/subtierSupplierDeleteDTO.model';
import { SubtierSupplierAddDTO } from 'src/sm_client/app/common/dataservice/dto/subtierSupplierAddDTO.model';
import { SupplierListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierListRequestDTO.model';
import dxDataGrid from 'devextreme/ui/data_grid';

@Component({
    selector: 'sm-associated-subtiers',
    templateUrl: './smAssociatedSubtiers.html'
})
export class SmAssociatedSubtiersComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smAssociatedSubtiersGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smAssociatedSubtiersGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smAssociatedSubtiersGridConfig: TipGridConfig<SubtierSupplierListItemDTO>;
    smAssociatedSubtiersGridHelper: GridHelper;
    smAssociatedSubtiersGridData: SubtierSupplierListItemDTO[];
    stateName: string;
    gridCanEdit: boolean;
    userCanEdit: boolean;
    isSmAssocSubViewOnly: boolean;
    subtAdd: boolean;
    subtDel: boolean;
    subtSave: boolean;
    subtCancel: boolean;
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }
    @ViewChild('smAssociatedSubtiersGrid') smAssociatedSubtiersGrid: GridComponent;
    
    constructor(public smAssociatedSubtiersService: SmAssociatedSubtiersService, domain: SupplierMasterDomainNew,
        tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService) {
        super("smAssociatedSubtiers", domain, tipSharedService, notificationService, supplierMasterService);
    }

    ngOnInit(): void {
        super.onInit();
        this.name = "smAssociatedSubtiers";
        this.stateName =this.tipSharedService.stateInfoService.getCurrentState();
        this.smAssociatedSubtiersGridContainer =  GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_ASSOCIATED_SUBTIERS_GRID_CONTAINER;
        this.smAssociatedSubtiersGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_ASSOCIATED_SUBTIERS_GENERIC_NAME;
        this.smAssociatedSubtiersGridData = [];
        this.gridCanEdit = false;
        this.currentSiteCode = this.domain.currentSiteCode ? this.domain.currentSiteCode : this.userData.businessUnitObj.defaultSiteCode;

        if (!this.domain.accessMap.tsSubtierlist7) {
            this.userCanEdit = false;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.uiRouter.stateService.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsSubtierlist7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmAssocSubViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit || !this.currentSiteCode);
        this.gridCanEdit = !this.isSmAssocSubViewOnly;

        this.subtAdd = true;
        this.subtDel = false;
        this.subtSave = false;
        this.subtCancel = false;
        this.checkPrerequisites();

        this.loadSMAssociatedSubtiersGrid();
        this.applyMenuItemAccess();

        this.subscribeToEventQueueService(this.domain, 'SITE_CODE_CHANGED',() => {
            //this variable is a workaround to access scope variable in events
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rstatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmAssocSubViewOnly = (!this.userCanEdit || !this.domain.currentSiteCode);
                if (this.isSmAssocSubViewOnly) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            }

            this.loadSMAssociatedSubtiersGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'SUPPLIER_CHANGED',() => {
            //this variable is a workaround to access scope variable in events
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rstatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmAssocSubViewOnly = (!this.userCanEdit || !this.domain.currentSiteCode);
                if (this.isSmAssocSubViewOnly) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            }

            this.loadSMAssociatedSubtiersGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_SAVE',() => {
            this.clickSave();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_CANCEL',() => {
            this.cancelSubtierClick();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smAssociatedSubtiersGridHelper = new GridHelper(this.dataService, this.smAssociatedSubtiersGridContainer, this.smAssociatedSubtiersGenericName, this.smAssociatedSubtiersGrid.getGridInstance());
        this.smAssociatedSubtiersGridConfig = this.getListGridConfig();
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
        this.isSmAssocSubViewOnly = true;
        this.gridCanEdit = false;
    }

    isGridEditable(): boolean {
        return this.gridCanEdit;
    }

    getListGridConfig(): TipGridConfig<SubtierSupplierListItemDTO> {
        let gridConfig: TipGridConfig<SubtierSupplierListItemDTO> = GridComponent.getGridDefaultConfig(this.smAssociatedSubtiersGridContainer);   //Load default config from Grid Component
        gridConfig.columns = this.smAssociatedSubtiersService.getListGridColumns(this.vari[0]);
        gridConfig.selection =  { "mode": 'single' };
        gridConfig.editing = {
            "mode":        'row',
            "allowUpdating": this.isGridEditable.bind(this),
            "allowDeleting": this.isGridEditable.bind(this),
            "allowAdding": this.isGridEditable.bind(this),
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            e.component.selectRowsByIndexes([0]);
            let keys: SubtierSupplierListItemDTO[] = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                let rowData: SubtierSupplierListItemDTO = e.component.getSelectedRowsData()[0];
                if (rowData) {
                    super.setHeaderInfo(rowData);
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length) {
                if (e.selectedRowsData[0].tier == 1) {
                    this.subtDel = true;
                } else {
                    this.subtDel = false;
                }
            }
        };
        gridConfig.stateStoring = this.smAssociatedSubtiersGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.smAssociatedSubtiersGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadSMAssociatedSubtiersGrid(): void {
        let associatedSubtiersRequestDTO: SupplierListRequestDTO = {
            "businessUnit":   this.domain.supplierBusinessUnit,
            "supplierNumber": this.domain.currentSupplierNumber,
            "siteCode":       this.currentSiteCode
        };
        this.smAssociatedSubtiersService.getSupplierSubtiersList(associatedSubtiersRequestDTO).subscribe(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.uiRouter.stateService.go('error', { "data": data.message });
            } else {
                this.smAssociatedSubtiersGridData = data.subtiers;
                if (this.isSmAssocSubViewOnly) {
                    this.setScreenViewOnly();
                }
            }
        });
    }

    clickAdd(): void {
        $log.info('clickAdd');
        this.supplierFindForm.loadComponent().then(element => {
            element.showFindForm(this);
        });
    }

    supplierFindFormGridClickOK(selectedRows: SupplierFindFormEvent): void {
        if (selectedRows?.length > 0) {
            let supplierRowData: SubtierSupplierListItemDTO = {
                "businessUnit":   selectedRows[0].businessUnit,
                "parentNumber":   selectedRows[0].parentVNumber,
                "srCategory":     selectedRows[0].srCategory,
                "supplierNumber": selectedRows[0].supplierNumber,
                "supplierStatus": selectedRows[0].supplierStatus,
                "supplierName":   selectedRows[0].vName,
                "subTierType":    selectedRows[0].subtierType,
                "supplierType":   selectedRows[0].vType
            };
            this.smAssociatedSubtiersGridData.unshift(supplierRowData);
            this.subtAdd = false;
            this.subtDel = false;
            this.subtSave = true;
            this.subtCancel = true;
            this.clickSave();
        }
    }

    cancelSubtierClick(): void {
        this.uiRouter.stateService.reload();
    }

    clickDelete(deleteConfirmed: boolean): void {
        let dataGrid: dxDataGrid = this.smAssociatedSubtiersGrid.getGridInstance();
        let rdata: SubtierSupplierListItemDTO[] = dataGrid.getSelectedRowsData();
        $log.info('rdata length: ' + rdata.length);
        if (rdata.length == 1) {
            // Check that tier == 1, if not error
            if ((Number)(rdata[0].tier) > 1) {
                this.showMessageBox('SUBTIER_LEVEL_FAILURE', MESSAGE_DIALOG_BOX.OK);
                return;
            }
            // Confirm the delete
            if (!deleteConfirmed) {
                this.showMessageBox('SUBTIER_DELETE_WARN', MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        this.clickDelete(true);
                    }
                });
                return;
            }
            let SubtierSupplierDeleteDTO: SubtierSupplierDeleteDTO = {
                "supplierNumber":   this.domain.currentSupplierNumber,
                "businessUnit":     this.userData.businessUnit,
                "siteCode":         this.currentSiteCode,
                "delSubtierNumber": rdata[0].supplierNumber
            };
            // make call to delete the subtier relationship
            this.smAssociatedSubtiersService.delSupplierSubtier(SubtierSupplierDeleteDTO).subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    return;
                } else {
                    this.smAssociatedSubtiersGridData = data.subtiers;
                }
            });
            this.subtAdd = true;
            this.subtDel = false;
            this.subtSave = false;
            this.subtCancel = false;
        }
    }

    clickSave(): void {
        let dataGrid: dxDataGrid = this.smAssociatedSubtiersGrid.getGridInstance();
        $log.info('saveSubtier');
        // Validate that a supplier number was provided
        let newNum: string = this.smAssociatedSubtiersGridData.length > 0 ? this.smAssociatedSubtiersGridData[0].supplierNumber : null;
        if (!newNum) {
            this.showMessageBox('SUPPLIER_NUMBER_REQUIRED', MESSAGE_DIALOG_BOX.OK);
            this.subtAdd = false;
            this.subtDel = false;
            this.subtSave = true;
            this.subtCancel = true;
            return;
        }
        if (!this.currentSiteCode) {
            this.showMessageBox('SUBTIER_PRIMARY_SITE', MESSAGE_DIALOG_BOX.OK);
            dataGrid.cancelEditData();
            this.subtAdd = false;
            this.subtDel = false;
            this.subtSave = false;
            this.subtCancel = false;
            return;
        }

        let tierNumber: string = this.smAssociatedSubtiersGridData.length > 0 ? this.smAssociatedSubtiersGridData[0].tier : null;
        if (tierNumber) {
            return;
        }

        let SubtierSupplierAddDTO: SubtierSupplierAddDTO = {
            "supplierNumber":   this.domain.currentSupplierNumber,
            "businessUnit":     this.userData.businessUnit,
            "siteCode":         this.currentSiteCode,
            "newSubtierNumber": newNum
        };
        // call to create
        this.smAssociatedSubtiersService.addSupplierSubtier(SubtierSupplierAddDTO).subscribe(data => {
            $log.info('Received: ', data);
            if (data.message) {
                let tmp: string = data.message;
                $log.info('message: ' + tmp);
                this.warningMessage = this.vari[0][tmp];
                if (!this.warningMessage) {
                    this.warningMessage = tmp;
                    dataGrid.cancelEditData();
                    this.subtAdd = true;
                    this.subtDel = false;
                    this.subtSave = false;
                    this.subtCancel = false;
                } else {
                    this.subtAdd = false;
                    this.subtDel = false;
                    this.subtSave = true;
                    this.subtCancel = true;
                }
                this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                return;
            } else {
                dataGrid.cancelEditData();
                this.smAssociatedSubtiersGridData = data.subtiers;
                this.domain.dataEdited = false;
            }
        });
        this.subtAdd = true;
        this.subtDel = false;
        this.subtSave = false;
        this.subtCancel = false;
    }

    clickCancel(): void {
        let dataGrid: dxDataGrid = this.smAssociatedSubtiersGrid.getGridInstance();
        $log.info('cancelAddSubtier');
        dataGrid.cancelEditData();
        this.subtAdd = true;
        this.subtDel = true;
        this.subtSave = false;
        this.subtCancel = false;
    }

    checkPrerequisites(): void {
        if (lodash.isObject(this.currentSiteCode)) {
            this.subtAdd = true;
            this.uiRouter.stateService.go('error', { "data": "SITE_CODE not set" });
            // angular.element('#warnMess').modal('show');
        }
        if (lodash.isObject(this.domain.currentSupplierNumber)) {
            this.uiRouter.stateService.go('error', { "data": "SUPPLIER not set" });
            // lodash.element('#warnMess').modal('show');
        }
    }
}