'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, viewChild, signal, effect, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {RiSpecificCriteriaCopyWizardData, RiSpecificCriteriaDomain} from './riSpecificCriteria.domain';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { RiSpecificCriteriaService } from './riSpecificCriteria.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import lodash from 'lodash';
import { RiSpecificCriteriaCommonController } from './riSpecificCriteriaCommon.controller';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { hideModal, openTabFunction, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import $log from 'hlog';
import { isNullOrEmpty, isNullOrUndefinedOrOnlySpaces } from 'src/sm_client/app/utils/objectUtils';
import { QIFUploadDTO } from 'src/sm_client/app/common/dataservice/dto/qIFUploadDTO.model';
import { RiCriteria } from 'src/sm_client/app/common/dataservice/domain/riCriteria.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ValidatePermissionToDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePermissionToDeleteRequestDTO.model';
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { SaveDeleteRiSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveDeleteRiSpecCritRequestDTO.model';
import { RiSpecCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSpecCriteriaRequestDTO.model';
import { ValidateRiSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateRiSpecCritRequestDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
let inputElem = null;
@Component({
	selector: 'specific-criteria',
    templateUrl: './riSpecificCriteria.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        FormsModule,
        CommonModule,
        RouterModule,
        GridComponent,
        PartNumberFindFormComponent,
        CustomerFindFormComponent,
        SupplierFindFormComponent,
        ManufacturerFindFormComponent
    ]
  })
export class RiSpecificCriteria extends RiSpecificCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit{
    angularDataService: AngularDataService;
    domain: RiSpecificCriteriaDomain;
    riSpecificCriteriaService: RiSpecificCriteriaService;
    navigationService: NavigationService;
    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    copyWizSiteCodeList = signal<string[]>([]);
    newHeaderSiteCodeList = signal<string[]>([]);

    // Signal-based ViewChild references
    manufacturerFindFormRef = viewChild(ManufacturerFindFormComponent);
    supplierFindFormRef = viewChild(SupplierFindFormComponent);
    customerFindFormRef = viewChild(CustomerFindFormComponent);
    partNumberFindFormRef = viewChild(PartNumberFindFormComponent);
    headerButtonRowComponent = viewChild(GenericCodeMaintenanceHeaderButtonRowComponent);
    specCritWizDataGrid = viewChild<GridComponent>('specCritWizDataGrid');
    newSpecCritWizDataGrid = viewChild<GridComponent>('newSpecCritWizDataGrid');
    prevSpecCritWizDataGrid = viewChild<GridComponent>('prevSpecCritWizDataGrid');
    findFormTarget: string;
    specCritWizListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    specCritWizListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    newSpecCritGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    newSpecCritGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    prevSpecCritGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    prevSpecCritGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    specCritWizList: RiCriteria[];
    specCritWizListGridConfig: TipGridConfig<RiCriteria>;
    specCritWizDataGridHelper: GridHelper;
    newSpecCritWizDataGridHelper: GridHelper;
    prevSpecCritWizDataGridHelper: GridHelper;
    newSpecCritGridConfig: TipGridConfig<RiCriteria>;
    prevSpecCritGridConfig: TipGridConfig<RiCriteria>;
    selectedCritCopyFromList: RiCriteria[];
    prevSpecCritList: RiCriteria[];
    showError: boolean;
    uploadedCritRecord: RiCriteria;

    constructor(riSpecificCriteriaService: RiSpecificCriteriaService, riSpecificCriteriaDomain: RiSpecificCriteriaDomain, tipSharedService: TipSharedService, router: Router) {
        super("riSpecificCriteria", riSpecificCriteriaDomain, tipSharedService, riSpecificCriteriaService, router);
        this.domain = riSpecificCriteriaDomain;
        this.riSpecificCriteriaService = riSpecificCriteriaService;
        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        // Removed UI-Router reference - replaced with NavigationService
        this.domain.partNumberMRUValues.set(this.angularDataService.getMRUList("partNumberMRU"));
        this.domain.customerNumberMRUValues.set(this.angularDataService.getMRUList("customerNumberMRU"));
        this.domain.supplierMRUValues.set(this.angularDataService.getMRUList("supplierMRU"));
        this.specCritWizListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER;
        this.specCritWizListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_SPEC_CRIT_WIZ_LIST_GENERIC_NAME;
        this.newSpecCritGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_NEW_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER;
        this.newSpecCritGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_NEW_SPEC_CRIT_WIZ_LIST_GENERIC_NAME;
        this.prevSpecCritGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_PREV_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER;
        this.prevSpecCritGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_PREV_SPEC_CRIT_WIZ_LIST_GENERIC_NAME;

        // Effects to sync viewChild signals with LazyLoadedChildHelper
        effect(() => {
            const component = this.manufacturerFindFormRef();
            if (component) this.manufacturerFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.supplierFindFormRef();
            if (component) this.supplierFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.customerFindFormRef();
            if (component) this.customerFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.partNumberFindFormRef();
            if (component) this.partNumberFindForm.componentSetter(component);
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.prevSpecCritList = [];
        this.domain.newSpecCritList.set([]);
        this.specCritWizList = [];
        this.domain.isCritCreated.set(false);
        this.domain.disableCopyHeader.set(true);
        this.showError = false;
        if (this.userData.restrictCustomer) {
            this.domain.record.update(r => ({
                ...r,
                customerNumber: this.userData.restrictCustomer
            }));
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.getRiPwAdmin();
        this.getRiSetup();
        this.specCritWizDataGridHelper = new GridHelper(this.angularDataService, this.specCritWizListGridContainer,
            this.specCritWizListGenericName, this.specCritWizDataGrid()!.getGridInstance());
        this.newSpecCritWizDataGridHelper = new GridHelper(this.angularDataService, this.newSpecCritGridContainer,
            this.newSpecCritGenericName, this.newSpecCritWizDataGrid()!.getGridInstance());
        this.prevSpecCritWizDataGridHelper = new GridHelper(this.angularDataService, this.prevSpecCritGridContainer,
            this.prevSpecCritGenericName, this.prevSpecCritWizDataGrid()!.getGridInstance());
        this.specCritWizListGridConfig = this.getSpecCritWizListGridConfig();
        this.newSpecCritGridConfig = this.getNewSpecCritWizListGridConfig();
        this.prevSpecCritGridConfig = this.getPrevSpecCritWizListGridConfig();
    }

    getRiSetup () {
        if ( !this.domain.riSetup() || !this.domain.riSetup().risetupSn ) {
            let params: BusinessUnitOnlyRequestDTO = {
                businessUnit: this.userData.businessUnit,
            };
            this.riSpecificCriteriaService.getRiSetup(params).subscribe( data => {
                if (!isNullOrUndefinedOrOnlySpaces(data.message)) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.handleFocus(warningMessage);
                    });
                } else {
                    this.domain.riSetup.set(data.riSetup);
                }
            } );
        }
    }

    getRiPwAdmin () {
        if (!this.domain.riPwadmin() || !this.domain.riPwadmin().riPwadminPk) {
            let params: pwAdminRequestDTO = {
                loginId:      this.userData.loginId,
                businessUnit: this.userData.businessUnit,
            };
            this.riSpecificCriteriaService.getRiPwAdmin(params).subscribe( data => {
                if (!isNullOrUndefinedOrOnlySpaces(data.message)) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.handleFocus(warningMessage);
                    });
                } else {
                    this.domain.riPwadmin.set(data.riPwadmin);
                }
            } );
        }
    }

    copyHeader() {
        let copyRecord: RiCriteria = lodash.cloneDeep(this.domain.getCurrentSelectedRecord());
        this.domain.setNewRecord(true);
        this.domain.setRecordEdited(true);
        this.changeRecordTo(this.domain.getNewRecord(this.userData));
        this.copyHeaderFromCurrentRecord(copyRecord);
        this.domain.dispatchEvent("COPY_HEADER");
    }

    copyHeaderFromCurrentRecord(prevRecord: RiCriteria) {
        this.domain.record.update(r => ({
            ...r,
            partNumber: prevRecord.partNumber,
            partRevision: prevRecord.partRevision,
            customerNumber: prevRecord.customerNumber,
            supplier: prevRecord.supplier,
            siteCode: prevRecord.siteCode
        }));
    }

    reactivateSelectedRecord() {
        let warningMessage = this.lang().REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.lang().SPECIFIC_CRITERIA);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.validateDeletePermission();
    }

    validateDeletePermission () {
        let validateDeleteParams: ValidatePermissionToDeleteRequestDTO = {
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "moduleName":         null,
            "validApprovalGroup": this.domain.riSetup().approvalGroup
        };
        this.riSpecificCriteriaService.validatePermissionToDelete(validateDeleteParams).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (this.domain.riSetup().reqCritApproval != 'T' || data.isValid === true) {
                this.deleteRecord(false);
            } else {
                let warningMessage = this.lang().USER_NOT_ALLOWED_TO_DELETE_CRITERIA;
                warningMessage = warningMessage.replace("%1%", this.domain.riSetup().approvalGroup);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    deleteRecord(isReactivating: boolean) {
        let recordCopy = lodash.cloneDeep(this.domain.getCurrentSelectedRecord());
        this.convertDataForServer(recordCopy);
        let params: SaveDeleteRiSpecCritRequestDTO = {
            critRecord:         recordCopy,
            businessUnit:       this.userData.businessUnit,
            isDeleting:         !isReactivating,
            isReactivating:     isReactivating,
        };
        this.riSpecificCriteriaService.saveRiCriteriaRecord(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
            } else {
                this.headerButtonRowComponent()?.removeFromGrid();
            }
        });
    }

    // Copy Wizard
    openCopyWizard() {
        this.domain.copyWizQuery.set({});
        showModal('#copyWizardModal');
        this.initializeWizardObjs();
    }

    initializeWizardObjs() {
        this.domain.copyWizQuery.set({});
        this.specCritWizList = [];
        this.clearNewHeader();
        this.selectedCritCopyFromList = [];
        this.domain.isCritCreated.set(false);
        this.prevSpecCritList = [];
        this.domain.newSpecCritList.set([]);
        document.getElementById('critQueryResultTab')!.style.display = 'none';
        document.getElementById('newHeaderTab')!.style.display = 'none';
        document.getElementById('copyCriteriaResultTab')!.style.display = 'none';
        setTimeout(() => {
            let element:HTMLElement = document.getElementById('fndContQuery') as HTMLElement;
            element.click();
        }, 100);
    }

    queryCriteria() {
        if (this.domain.copyWizQuery().partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.copyWizQuery().partNumber);
        }
        if (this.domain.copyWizQuery().supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.copyWizQuery().supplier);
        }
        let params: RiSpecCriteriaRequestDTO = {
            "critCode":     this.domain.copyWizQuery().critCode ? this.domain.copyWizQuery().critCode.toUpperCase() : "",
            "partNumber":   this.domain.copyWizQuery().partNumber ? this.domain.copyWizQuery().partNumber.toUpperCase() : "",
            "partRevision": this.domain.copyWizQuery().partRevision ? this.domain.copyWizQuery().partRevision.toUpperCase() : "",
            "supplier":     this.domain.copyWizQuery().supplier ? this.domain.copyWizQuery().supplier.toUpperCase() : "",
            "siteCode":     this.domain.copyWizQuery().siteCode ? this.domain.copyWizQuery().siteCode.toUpperCase() : "",
            "manufacturer": this.domain.copyWizQuery().manufacturer ? this.domain.copyWizQuery().manufacturer.toUpperCase() : "",
            "poNumber":     this.domain.copyWizQuery().poNumber ? this.domain.copyWizQuery().poNumber.toUpperCase() : "",
            "poLine":       this.domain.copyWizQuery().poLine,
            "businessUnit": this.userData.businessUnit,
            "rstatus":      "A"
        };
        this.riSpecificCriteriaService.getRiSpecCriteriaList(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
            } else {
                $("#critQueryResultTab").show();
                this.specCritWizList = [];
                this.clearNewHeader();
                this.selectedCritCopyFromList = [];
                this.domain.isCritCreated.set(false);
                this.specCritWizList = data.riCriteriaRecords ?  data.riCriteriaRecords : [];
                let element:HTMLElement = document.getElementById('fndContResultCopyFrom') as HTMLElement;
                element.click();
                this.refreshQueryResultGrid();
            }
        });
    }

    refreshQueryResultGrid() {
        setTimeout(() => {
            this.specCritWizDataGrid()?.getGridInstance().refresh();
            setTimeout(() => {
                this.specCritWizDataGrid()?.getGridInstance().updateDimensions();
            }, 100);
        }, 50);
    }

    getSpecCritWizListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.specCritWizListGridContainer);
        gridConfig.columns = this.riSpecificCriteriaService.getListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = {
            "mode":               'multiple',
            "showCheckBoxesMode": 'none'
        };
        gridConfig.height = window.innerHeight - 205;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.selectedCritCopyFromList = e.selectedRowsData;
            this.prevSpecCritList = lodash.cloneDeep(e.selectedRowsData);
        };
        gridConfig.stateStoring = this.specCritWizDataGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.specCritWizDataGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getNewSpecCritWizListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.newSpecCritGridContainer);
        gridConfig.columns = this.riSpecificCriteriaService.getListGridColumns(this.lang(), this.showError, true);
        gridConfig.height = 400;
        gridConfig.editing = {
            mode: 'batch',
            allowUpdating: true,
            selectTextOnEditStart: true,
            startEditAction: 'click'
        };
        gridConfig.stateStoring = this.newSpecCritWizDataGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.newSpecCritWizDataGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getPrevSpecCritWizListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.prevSpecCritGridContainer);
        gridConfig.columns = this.riSpecificCriteriaService.getListGridColumns( this.lang() );
        gridConfig.height = 400;
        gridConfig.stateStoring = this.prevSpecCritWizDataGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.prevSpecCritWizDataGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    openNewHeader() {
        if (this.selectedCritCopyFromList && this.selectedCritCopyFromList.length > 0) {
            $("#newHeaderTab").show();
            let element:HTMLElement = document.getElementById('fndContNewCopyTo') as HTMLElement;
            element.click();
        } else {
            let warningMessage = this.lang().SELECT_ATLEAST_ONE_CRITERIA_TO_PROCEED;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.handleFocus(warningMessage);
            });
        }
    }

    clearWizQuery () {
        this.domain.copyWizQuery.set({});
    }

    clearNewHeader() {
        this.domain.newHeaderObj.set({});
    }

    openCopyCritResult() {
        if (!this.validateNewHeaderEntry()) {
            let warningMessage = this.lang().AT_LEAST_ONE_SPEC_CRIT_HEADER_VALUE_NEEDS_TO_BE_PROVIDED;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.handleFocus(warningMessage);
            });
        } else {
            document.getElementById('copyCriteriaResultTab')?.click();
            if (this.domain.newHeaderObj().partNumber) {
                this.angularDataService.addMRUEntry('partNumberMRU', this.domain.newHeaderObj().partNumber);
            }
            if (this.domain.newHeaderObj().supplier) {
                this.angularDataService.addMRUEntry('supplierMRU', this.domain.newHeaderObj().supplier);
            }
            this.validateNewCritEntries();
        }
    }

    validateNewHeaderEntry() {
        const newHeaderObj = this.domain.newHeaderObj();
        if (!newHeaderObj || (isNullOrEmpty(newHeaderObj.partNumber) && isNullOrEmpty(newHeaderObj.supplier)
            && isNullOrEmpty(newHeaderObj.partRevision) &&
            isNullOrEmpty(newHeaderObj.siteCode) && isNullOrEmpty(newHeaderObj.manufacturer) &&
            isNullOrEmpty(newHeaderObj.poLine) && isNullOrEmpty(newHeaderObj.poNumber))) {
            return false;
        }
        return true;
    }

    validateNewCritEntries() {
        this.mergeNewHeaderWithSelectedCritRows();
        let params: ValidateRiSpecCritRequestDTO = {
            riCritList:   this.selectedCritCopyFromList,
            businessUnit: this.userData.businessUnit
        };
        this.riSpecificCriteriaService.validateRiSpecCritList(params).subscribe(data =>{
            if (data.message && data.message != "IP_CRIT_EXIST") {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
            } else {
                if (data.message == "RI_CRIT_EXIST") {
                    this.showError = true;
                } else if (!data.message) {
                    this.showError = false;
                }
                this.domain.newSpecCritList.set(data.riCritList);
                this.newSpecCritGridConfig = this.getNewSpecCritWizListGridConfig();
                let element:HTMLElement = document.getElementById('fndContResults') as HTMLElement;
                element.click();
                // setTimeout(() => {
                //     angular.element("#fndContResults").trigger('click');
                // }, 100);
                this.refreshCopyCritResultGrids();
            }
        });
    }

    refreshCopyCritResultGrids() {
        setTimeout(() => {
            this.newSpecCritWizDataGrid()?.getGridInstance().refresh();
            this.prevSpecCritWizDataGrid()?.getGridInstance().refresh();
            setTimeout(() => {
                this.newSpecCritWizDataGrid()?.getGridInstance().updateDimensions();
                this.prevSpecCritWizDataGrid()?.getGridInstance().updateDimensions();
            }, 100);
        }, 50);
    }

    mergeNewHeaderWithSelectedCritRows() {
        if (this.selectedCritCopyFromList) {
            const newHeaderObj = this.domain.newHeaderObj();
            const riSetup = this.domain.riSetup();
            for (let i = 0; i < this.selectedCritCopyFromList.length; i++) {
                this.selectedCritCopyFromList[i].partNumber = newHeaderObj.partNumber ? newHeaderObj.partNumber : null;
                this.selectedCritCopyFromList[i].partRevision = newHeaderObj.partRevision ? newHeaderObj.partRevision : null;
                this.selectedCritCopyFromList[i].supplier = newHeaderObj.supplier ? newHeaderObj.supplier : null;
                this.selectedCritCopyFromList[i].siteCode = newHeaderObj.siteCode ? newHeaderObj.siteCode : null;
                this.selectedCritCopyFromList[i].manufacturer = newHeaderObj.manufacturer ? newHeaderObj.manufacturer : null;
                this.selectedCritCopyFromList[i].poNumber = newHeaderObj.poNumber ? newHeaderObj.poNumber : null;
                this.selectedCritCopyFromList[i].poLine = newHeaderObj.poLine ? newHeaderObj.poLine : null;
                this.selectedCritCopyFromList[i].critRev = 1;
                this.selectedCritCopyFromList[i].dateApproved = null;
                this.selectedCritCopyFromList[i].critDate = null;
                this.selectedCritCopyFromList[i].approvedBy = riSetup.reqCritApproval == 'T' ? null : this.userData.loginId;
                this.selectedCritCopyFromList[i].whoModified = this.userData.loginId;
                this.selectedCritCopyFromList[i].critStatus = riSetup.reqCritApproval == 'T' ? "W" : "A";
            }
        }
    }

    //closes modal after successful criteria creation
    doneFunction() {
        // If criteria was already created (via Again button), just close the modal
        if (this.domain.isCritCreated()) {
            hideModal('#copyWizardModal');
            return;
        }

        // Otherwise, create criteria first then close the modal on success
        this.createCritFromWizard();
        setTimeout(() => {
            if (this.domain.isCritCreated()) {
                hideModal('#copyWizardModal');
            }
        }, 100);
    }

    againFunction() {
        if (!this.domain.isCritCreated()) {
            let warningMessage = this.lang().DO_YOU_WANT_TO_SAVE_THIS_NEW_SET_CRITERIA;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.createCritFromWizard();
                        // After saving, restart the wizard
                        setTimeout(() => {
                            this.initializeWizardObjs();
                        }, 100);
                    } else {
                        this.initializeWizardObjs();
                    }
                });
        } else {
            this.initializeWizardObjs();
        }
    }

    copyCritCancelClick() {
        if (!this.domain.isCritCreated()) {
            let warningMessage = this.lang().ARE_YOU_SURE_YOU_WANT_TO_CLOSE_WITHOUT_SAVING_THE_NEW_CRITERIA;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        hideModal('#copyWizardModal');
                    }
                });
        } else {
            hideModal('#copyWizardModal');
        }
    }

    navBackTab(backToTabName: string) {
        $("#" + backToTabName).hide();
        if (backToTabName == "critQueryResultTab") {
            this.initializeWizardObjs();
        }
    }

    importRiCriteria() {
        if ( inputElem == null ) {
            inputElem = document.createElement( "INPUT" );
            inputElem.setAttribute( "type", "file" );
            inputElem.setAttribute( "ngModel", "file" );
            inputElem.setAttribute( "ngModelChange", "uploadCriteriaFile()" );
            inputElem.setAttribute( "accept", ".qif, .xml" );

            inputElem.addEventListener( 'change', (evt: { target: { files: Blob; value: any; }; }) => {
                let selectedFiles = evt.target.files;
                let fileRef = selectedFiles[0];
                this.uploadCriteriaFile(fileRef);
                evt.target.value = null;
            }, false );
        }
        inputElem.click();
    }

    uploadCriteriaFile(file: Blob) {
        if ( !file ) {
            return;
        }
        let reader = new FileReader();
        reader.onload = (e) => {
            let xmlData = e.target.result;
            let params: QIFUploadDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "xmlString":    xmlData as string,
            };
            this.riSpecificCriteriaService.uploadRiCriteria(params).subscribe( data => {
                if ( data.message ) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", file.text());
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.handleFocus(warningMessage);
                    });
                } else {
                    let savedCriteriaRecords: SaveDeleteRiSpecCritRequestDTO[] = data.riCriteriaList ? data.riCriteriaList : [];
                    savedCriteriaRecords.forEach(criteria => {
                        this.domain.currentGridResults.update(results => [...results, criteria.critRecord]);
                        this.uploadedCritRecord = criteria.critRecord;
                    });
                    this.domain.currentRecordIndex.set(this.domain.currentGridResults().length - 1);
                    this.domain.setCurrentSelectedRecord(this.uploadedCritRecord);
                }
            });
        };
        reader.readAsText(file);
    }

    validateSupplierAndGetSiteCodes(target?: string) {
        let supplier: string = "";
        if (target == 'main') {
            supplier = this.domain.record().supplier;
        } else if (target == 'copyCriteria') {
            supplier = this.domain.copyWizQuery().supplier;
        } else {
            supplier = this.domain.newHeaderObj().supplier;
        }
        let params: SupplierNameRequestDTO = {
            businessUnit:   this.userData.businessUnit,
            supplier:       supplier,
        }
        this.riSpecificCriteriaService.getSupplierName(params).subscribe(data => {
            if (data.siteCodeList) {
                data.siteCodeList.sort();
            }
            if (target == 'main') {
                this.domain.siteCodeList.set(data.siteCodeList ?? []);
            } else if (target == 'copyCriteria') {
                this.copyWizSiteCodeList.set(data.siteCodeList ?? []);
            } else {
                this.newHeaderSiteCodeList.set(data.siteCodeList ?? []);
            }
        });
    }

    openManufacturerFindForm(target: string) {
        this.findFormTarget = target;
        this.manufacturerFindForm.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }

    manufacturerFindFormGridClickOK(rows: ManufacturerFindFormEvent) {
        if (rows && rows.length > 0 && rows[0]?.manufacturer) {
            if (this.findFormTarget == 'main') {
                this.domain.record.update(r => ({
                    ...r,
                    manufacturer: rows[0].manufacturer
                }));
            } else if (this.findFormTarget == 'copyCriteria') {
                this.domain.copyWizQuery.update(q => ({
                    ...q,
                    manufacturer: rows[0].manufacturer
                }));
            } else if (this.findFormTarget == 'newHeader') {
                this.domain.newHeaderObj.update(h => ({
                    ...h,
                    manufacturer: rows[0].manufacturer
                }));
            }
        }
    }

    openSupplierFindForm(target: string) {
        this.findFormTarget = target;
        this.supplierFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    supplierFindFormGridClickOK(rows: SupplierFindFormEvent) {
        if (rows && rows.length > 0 && rows[0]?.supplierNumber) {
            if (this.findFormTarget == 'main') {
                this.domain.record.update(r => ({
                    ...r,
                    supplier: rows[0].supplierNumber
                }));
            } else if (this.findFormTarget == 'copyCriteria') {
                this.domain.copyWizQuery.update(q => ({
                    ...q,
                    supplier: rows[0].supplierNumber
                }));
            } else if (this.findFormTarget == 'newHeader') {
                this.domain.newHeaderObj.update(h => ({
                    ...h,
                    supplier: rows[0].supplierNumber
                }));
            }
        }
    }

    openPartNumberFindForm(target: string) {
        this.findFormTarget = target;
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(rows: PartNumberFindFormEvent) {
        if (this.findFormTarget == 'main') {
            this.domain.record.update(r => ({
                ...r,
                partNumber: rows[0].partNumber,
                partRevision: this.getPartRevision(rows[0].partRevision)
            }));
        } else if (this.findFormTarget == 'copyCriteria') {
            this.domain.copyWizQuery.update(q => ({
                ...q,
                partNumber: rows[0].partNumber
            }));
        } else if (this.findFormTarget == 'newHeader') {
            this.domain.newHeaderObj.update(h => ({
                ...h,
                partNumber: rows[0].partNumber,
                partRevision: this.getPartRevision(rows[0].partRevision)
            }));
        }
    }

    getPartRevision(partRevision: string): string {
        const riSetup = this.domain.riSetup();
        return riSetup.ignorePartRev == "T" || !partRevision?.trim()
            ? riSetup.substPartRev
            : partRevision;
    }

    getPartRevisionOnExit(critRecord: RiCriteria | RiSpecificCriteriaCopyWizardData): void {
        if (critRecord.partNumber && !critRecord.partRevision  && this.domain.riSetup().substPartRev) {
            critRecord.partRevision = this.domain.riSetup().substPartRev;            
        }
    }

    getPartDetail(critRecord: RiCriteria | RiSpecificCriteriaCopyWizardData): void {
        if (!critRecord.partNumber) {
            critRecord.partRevision = null;
            return;
        }
        const riSetup = this.domain.riSetup();
        if (riSetup.ignorePartRev == "T") {
            critRecord.partRevision = riSetup.substPartRev;
            return;
        }
        const params: ItemMasterRequestDTO = {
            "partNumber":   critRecord.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.riSpecificCriteriaService.getItemMaster(params).subscribe(data => {
            critRecord.partRevision = this.getPartRevision(data.itemMaster?.partRevision);
        });
    }

    openCustomerFindForm () {
        this.customerFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    customerFindFormGridClickOK (rows: CustomerFindFormEvent) {
        this.domain.record.update(r => ({
            ...r,
            customerNumber: rows[0].customer
        }));
    }

    openTab(event: ValueChangedEvent, id: string, specificTab?: string) {
        openTabFunction(event, id, specificTab);
    }

    createCritFromWizard() {
        // Capture edited values from the grid before saving
        this.captureEditedGridData();
        // Call the parent method to save
        super.createCritFromWizard();
    }

    captureEditedGridData() {
        const gridComponent = this.newSpecCritWizDataGrid();
        if (gridComponent && gridComponent.getGridInstance()) {
            const gridInstance = gridComponent.getGridInstance();
            // Save any pending edits in the grid
            gridInstance.saveEditData();
            // Get the current data source which includes all edits
            const editedData = gridInstance.getDataSource().items();
            if (editedData && editedData.length > 0) {
                // Update the domain with edited data
                this.domain.newSpecCritList.set(editedData);
            }
        }
    }

    // Helper functions for signal updates
    onRecordChange(property: string, value: any): void {
        this.domain.record.update(r => ({
            ...r,
            [property]: value
        }));
    }

    onCopyWizQueryChange(property: string, value: any): void {
        this.domain.copyWizQuery.update(q => ({
            ...q,
            [property]: value
        }));
    }

    onNewHeaderObjChange(property: string, value: any): void {
        this.domain.newHeaderObj.update(h => ({
            ...h,
            [property]: value
        }));
    }
}
