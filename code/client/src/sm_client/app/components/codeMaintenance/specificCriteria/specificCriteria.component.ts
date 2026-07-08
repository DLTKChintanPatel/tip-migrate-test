'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, computed, viewChild, effect } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {SpecificCriteriaDomain} from './specificCriteria.domain';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { SpecificCriteriaService } from './specificCriteria.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';
import { WorkInstructionDomain } from '../../workInstruction/workInstruction.domain';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import * as lodash from 'lodash';
import { SpecificCriteriaCommonController } from './specificCriteriaCommon.controller';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { ProcessFindFormComponent, ProcessFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { hideModal, openTabFunction, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { IpSpecificCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSpecificCriteriaRequestDTO.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { SaveMultipleIpSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveMultipleIpSpecCritRequestDTO.model';
import { QIFUploadDTO } from 'src/sm_client/app/common/dataservice/dto/qIFUploadDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { IpCriteria } from 'src/sm_client/app/common/dataservice/domain/ipCriteria.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ValidatePermissionToDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePermissionToDeleteRequestDTO.model';
import { IpCriteriaBaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCriteriaBaseRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';
let inputElem = null;
@Component({
	selector: 'specific-criteria',
    templateUrl: './specificCriteria.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        FormsModule,
        CommonModule,
        GridComponent,
        RouterLink,
        OperationFindFormComponent,
        ProcessFindFormComponent,
        CustomerFindFormComponent,
        PartNumberFindFormComponent,
        CapitalizeDirective,
        ValidateNumber
    ]
})
export class SpecificCriteria extends SpecificCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit{
    angularDataService: AngularDataService;
    domain: SpecificCriteriaDomain;
    specificCriteriaService: SpecificCriteriaService;
    navigationService: NavigationService;
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    processFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    headerButtonRowComponent = viewChild.required(GenericCodeMaintenanceHeaderButtonRowComponent);
    private operationFindFormRef = viewChild(OperationFindFormComponent);
    private processFindFormRef = viewChild(ProcessFindFormComponent);
    private customerFindFormRef = viewChild(CustomerFindFormComponent);
    private partNumberFindFormRef = viewChild(PartNumberFindFormComponent);
    specCritWizDataGrid = viewChild.required<GridComponent>('specCritWizDataGrid');
    newSpecCritWizDataGrid = viewChild.required<GridComponent>('newSpecCritWizDataGrid');
    prevSpecCritWizDataGrid = viewChild.required<GridComponent>('prevSpecCritWizDataGrid');
    findFormTarget = signal<string>('');
    specCritWizListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    specCritWizListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    newSpecCritGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    newSpecCritGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    prevSpecCritGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    prevSpecCritGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    specCritWizList = signal<IpCriteria[]>([]);
    specCritWizListGridConfig = signal<TipGridConfig<IpCriteria>>(null);
    specCritWizDataGridHelper: GridHelper;
    newSpecCritWizDataGridHelper: GridHelper;
    prevSpecCritWizDataGridHelper: GridHelper;
    newSpecCritGridConfig = signal<TipGridConfig<IpCriteria>>(null);
    prevSpecCritGridConfig = signal<TipGridConfig<IpCriteria>>(null);
    selectedCritCopyFromList: IpCriteria[];
    prevSpecCritList = signal<IpCriteria[]>([]);
    // BUG 2653403: show the Criteria Code field on the copy-from query only when the flag is ON. Remove after GA.
    showCritCodeCopyField = false;
    showError = signal<boolean>(false);
    uploadedCritRecord: IpCriteria;
    tabUrlMap: Map<string, string> = new Map();

    constructor(specificCriteriaService: SpecificCriteriaService,
        specificCriteriaDomain: SpecificCriteriaDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("specificCriteria", specificCriteriaDomain, tipSharedService, specificCriteriaService, router);
        this.domain = specificCriteriaDomain;
        this.specificCriteriaService = specificCriteriaService;
        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.showCritCodeCopyField = tipSharedService.injector.get(FeatureFlagService).isEnabled(FeatureFlagKeys.IP_2653403);
        // Removed UI-Router reference - replaced with NavigationService
        this.specCritWizListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPEC_CRIT_WIZ_LIST_GRID_CONTAINER;
        this.specCritWizListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPEC_CRIT_WIZ_LIST_GENERIC_NAME;
        this.newSpecCritGridContainer = GRID_CONTAINERS_GENERIC_NAMES.NEW_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER;
        this.newSpecCritGenericName = GRID_CONTAINERS_GENERIC_NAMES.NEW_SPEC_CRIT_WIZ_LIST_GENERIC_NAME;
        this.prevSpecCritGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PREV_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER;
        this.prevSpecCritGenericName = GRID_CONTAINERS_GENERIC_NAMES.PREV_SPEC_CRIT_WIZ_LIST_GENERIC_NAME;

        // Setup effects to call componentSetter when viewChild signals change
        effect(() => {
            const component = this.operationFindFormRef();
            if (component) this.operationFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.processFindFormRef();
            if (component) this.processFindForm.componentSetter(component);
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
        this.domain.clear();
        this.domain.fromWorkInstruction.set(this.tipSharedService.stateInfoService.getCurrentState().includes('workinstruction'));
        this.domain.fromWorkInstructionRouting.set(this.tipSharedService.stateInfoService.getCurrentState().includes("/app/workinstruction/workinstructionsteprelation"));
        this.domain.updateTabInfo();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.prevSpecCritList.set([]);
        this.domain.newSpecCritList.set([]);
        this.specCritWizList.set([]);
        this.domain.isCritCreated.set(false);
        this.domain.disableCopyHeader.set(true);
        this.showError.set(false);
        if (this.userData.restrictCustomer) {
            this.domain.record.update(r => ({...r, customerNumber: this.userData.restrictCustomer}));
        }
        if(this.domain.fromWorkInstruction()){
            this.domain.menuAccessKey = 'SFEfrmSfeWorkInstructions822';
        }else{
            this.domain.menuAccessKey = 'IPfrmIpCriteria121';
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/specificcriteria")
            && !this.tipSharedService.stateInfoService.getPreviousState().includes("/app/workinstruction")) {
            this.domain.ipSetup.set(null);
        }
        this.getIpPwAdmin();
        this.getIpSetup();
        this.specCritWizDataGridHelper = new GridHelper(this.angularDataService, this.specCritWizListGridContainer,
            this.specCritWizListGenericName, this.specCritWizDataGrid().getGridInstance());
        this.newSpecCritWizDataGridHelper = new GridHelper(this.angularDataService, this.newSpecCritGridContainer,
            this.newSpecCritGenericName, this.newSpecCritWizDataGrid().getGridInstance());
        this.prevSpecCritWizDataGridHelper = new GridHelper(this.angularDataService, this.prevSpecCritGridContainer,
            this.prevSpecCritGenericName, this.prevSpecCritWizDataGrid().getGridInstance());
        this.specCritWizListGridConfig.set(this.getSpecCritWizListGridConfig());
        this.newSpecCritGridConfig.set(this.getNewSpecCritWizListGridConfig());
        this.prevSpecCritGridConfig.set(this.getPrevSpecCritWizListGridConfig());
    }

    getIpSetup () {
        if ( !this.domain.ipSetup() ||  !this.domain.ipSetup()?.ipsetupSn ) {
            this.specificCriteriaService.getIpSetup().subscribe( data => {
                if ( data.message ) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.handleFocus(warningMessage);
                    });
                } else {
                    this.domain.ipSetup.set(data.ipSetup);
                }
            } );
        }
    }

    getIpPwAdmin () {
        if ( !this.domain.ipPwadmin() || !this.domain.ipPwadmin()?.ipPwadminPk) {
            this.specificCriteriaService.getIPPwAdmin().subscribe( data => {
                // TODO: Fix hlog usage - $log.info( "getIpPwAdmin: ", data );
                if ( data.message ) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.handleFocus(warningMessage);
                    });
                } else {
                    this.domain.ipPwadmin.set(data.ipPwadmin);
                }
            } );
        }
    }

    populatePartRevForPartNumber (newHeader?: boolean) {
        let record = newHeader ? this.domain.record() : this.domain.record();
        if (this.domain.ipSetup()?.ignorePartRev != 'T') {
            let params: ItemMasterRequestDTO = {
                "partNumber":   record.partNumber,
                "businessUnit": this.userData.businessUnit,
            };
            this.specificCriteriaService.getItemMaster(params).subscribe(data => {
                if (!data.message && data.itemMaster) {
                    record.partRevision = data.itemMaster.partRevision;
                    this.domain.record.set(record);
                }
            });
        }
    }

    copyHeader() {
        let copyRecord: IpCriteria = lodash.cloneDeep(this.domain.getCurrentSelectedRecord());
        this.domain.setNewRecord(true);
        this.domain.setRecordEdited(true);
        this.changeRecordTo(this.domain.getNewRecord(this.userData));
        this.copyHeaderFromCurrentRecord(copyRecord);
        this.domain.dispatchEvent("COPY_HEADER");
    }

    deleteSelectedRecord() {
        this.validateDeletePermission();
    }

    validateDeletePermission () {
        let validateDeleteParams: ValidatePermissionToDeleteRequestDTO = {
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "moduleName":         'IP',
            "validApprovalGroup": this.domain.ipSetup()?.approvalGroup
        };
        this.specificCriteriaService.validatePermissionToDelete(validateDeleteParams).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (this.domain.ipSetup()?.reqCritApproval != 'T' || data.isValid === true) {
                this.deleteRecord();
            } else {
                let warningMessage = this.lang().USER_NOT_ALLOWED_TO_DELETE_CRITERIA;
                warningMessage = warningMessage.replace("%1%", this.domain.ipSetup()?.approvalGroup);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    deleteRecord() {
        let params: IpCriteriaBaseRequestDTO = {
            "critSn":       this.domain.currentSelectedRecord().critSn,
            "businessUnit": this.domain.currentSelectedRecord().businessUnit
        };
        this.specificCriteriaService.deleteIpCriteria(params).subscribe(data => {
            if (data && data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
            } else {
                this.headerButtonRowComponent().removeFromGrid();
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
        this.specCritWizList.set([]);
        this.domain.newHeaderObj.set({});
        this.selectedCritCopyFromList = [];
        this.domain.isCritCreated.set(false);
        this.prevSpecCritList.set([]);
        this.domain.newSpecCritList.set([]);
        document.getElementById('critQueryResultTab').style.display = 'none';
        document.getElementById('newHeaderTab').style.display = 'none';
        document.getElementById('copyCriteriaResultTab').style.display = 'none';
        setTimeout(() => {
            let element:HTMLElement = document.getElementById('fndContQuery') as HTMLElement;
            element.click();
        }, 100);
    }

    queryCriteria() {
        if (this.domain.copyWizQuery().partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.copyWizQuery().partNumber);
        }
        let params: IpSpecificCriteriaRequestDTO = {
            "critCode":      this.domain.copyWizQuery().critCode ? this.domain.copyWizQuery().critCode.toUpperCase() : "",
            "operationCode": this.domain.copyWizQuery().operationCode ? this.domain.copyWizQuery().operationCode.toUpperCase() : "",
            "stepOrderSub":  this.domain.copyWizQuery().stepOrderSub,
            "partNumber":    this.domain.copyWizQuery().partNumber ? this.domain.copyWizQuery().partNumber.toUpperCase() : "",
            "stepOrder":     this.domain.copyWizQuery().stepOrder,
            "processCode":   this.domain.copyWizQuery().processCode ? this.domain.copyWizQuery().processCode.toUpperCase() : "",
            "partRevision":  this.domain.copyWizQuery().partRevision ? this.domain.copyWizQuery().partRevision.toUpperCase() : "",
            "businessUnit":  this.userData.businessUnit
        };
        this.specificCriteriaService.getSpecificCriteriaList(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
            } else {
                $("#critQueryResultTab").show();
                this.specCritWizList.set([]);
                this.domain.newHeaderObj.set({});
                this.selectedCritCopyFromList = [];
                this.domain.isCritCreated.set(false);
                this.specCritWizList.set(data.ipCriteriaList ?  data.ipCriteriaList : []);
                let element:HTMLElement = document.getElementById('fndContResultCopyFrom') as HTMLElement;
                element.click();
                // setTimeout(() => {
                //     angular.element("#fndContResultCopyFrom").trigger('click');
                // }, 100);
                this.refreshQueryResultGrid();
            }
        });
    }

    refreshQueryResultGrid() {
        setTimeout(() => {
            this.specCritWizDataGrid().getGridInstance().refresh();
            setTimeout(() => {
                this.specCritWizDataGrid().getGridInstance().updateDimensions();
            }, 100);
        }, 50);
    }

    getSpecCritWizListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.specCritWizListGridContainer);
        gridConfig.columns = this.specificCriteriaService.getListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = {
            "mode":               'multiple',
            "showCheckBoxesMode": 'none'
        };
        gridConfig.height = window.innerHeight - 205;
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            this.selectedCritCopyFromList = e.selectedRowsData;
            this.prevSpecCritList.set(lodash.cloneDeep(e.selectedRowsData));
        };
        gridConfig.stateStoring = this.specCritWizDataGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.specCritWizDataGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getNewSpecCritWizListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.newSpecCritGridContainer);
        gridConfig.columns = this.specificCriteriaService.getListGridColumns(this.lang(), this.showError(), true);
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
        gridConfig.columns = this.specificCriteriaService.getListGridColumns( this.lang() );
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
            // setTimeout(() => {
            //     angular.element("#fndContNewCopyTo").trigger('click');
            // }, 100);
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
            if (this.domain.newHeaderObj().partNumber) {
                this.angularDataService.addMRUEntry('partNumberMRU', this.domain.newHeaderObj().partNumber);
            }
            this.validateNewCritEntries();
        }
    }

    validateNewHeaderEntry() {
        if ( !this.domain.newHeaderObj() || ( isNullOrEmpty( this.domain.newHeaderObj().partNumber ) && isNullOrEmpty( this.domain.newHeaderObj().operationCode )
            && isNullOrEmpty( this.domain.newHeaderObj().partRevision ) &&
            isNullOrEmpty( this.domain.newHeaderObj().processCode ) && isNullOrEmpty( this.domain.newHeaderObj().stepOrder ) &&
            isNullOrEmpty( this.domain.newHeaderObj().stepOrderSub ) ) ) {
            return false;
        }
        return true;
    }

    validateNewCritEntries(){
        this.mergeNewHeaderWithSelectedCritRows();
        let params: SaveMultipleIpSpecCritRequestDTO = {
            "ipCritList":   this.selectedCritCopyFromList,
            "businessUnit": this.userData.businessUnit,
            "userAcceptedWarnings": this.domain.userAcceptedWarnings,

        };
        this.specificCriteriaService.validateIpSpecCritList(params).subscribe(data =>{
            if (data.message && data.message != "IP_CRIT_EXIST") {
                this.handleValidationErrors(data.message, this.validateNewCritEntries);
            } else {
                if (data.message == "IP_CRIT_EXIST") {
                    this.showError.set(true);
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.handleFocus(warningMessage);
                    });
                } else if (!data.message) {
                    this.showError.set(false);
                    this.domain.newSpecCritList.set(data.ipCritList);
                    this.newSpecCritGridConfig.set(this.getNewSpecCritWizListGridConfig());
                    $("#copyCriteriaResultTab").show();
                    let element: HTMLElement = document.getElementById('fndContResults') as HTMLElement;
                    element.click();
                    // setTimeout(() => {
                    //     angular.element("#fndContResults").trigger('click');
                    // }, 100);
                    this.refreshCopyCritResultGrids();
                }
            }
        });
    }

    refreshCopyCritResultGrids() {
        setTimeout(() => {
            this.newSpecCritWizDataGrid().getGridInstance().refresh();
            this.prevSpecCritWizDataGrid().getGridInstance().refresh();
            setTimeout(() => {
                this.newSpecCritWizDataGrid().getGridInstance().updateDimensions();
                this.prevSpecCritWizDataGrid().getGridInstance().updateDimensions();
            }, 100);
        }, 50);
    }

    mergeNewHeaderWithSelectedCritRows() {
        if (this.selectedCritCopyFromList) {
            for (let i = 0;i < this.selectedCritCopyFromList.length;i++) {
                this.selectedCritCopyFromList[i].partNumber = this.domain.newHeaderObj().partNumber ? this.domain.newHeaderObj().partNumber : this.selectedCritCopyFromList[i].partNumber;
                this.selectedCritCopyFromList[i].operationCode = this.domain.newHeaderObj().operationCode ? this.domain.newHeaderObj().operationCode : this.selectedCritCopyFromList[i].operationCode;
                this.selectedCritCopyFromList[i].partRevision = this.domain.newHeaderObj().partRevision ? this.domain.newHeaderObj().partRevision : this.selectedCritCopyFromList[i].partRevision;
                this.selectedCritCopyFromList[i].stepOrder = this.domain.newHeaderObj().stepOrder ? this.domain.newHeaderObj().stepOrder : this.selectedCritCopyFromList[i].stepOrder;
                this.selectedCritCopyFromList[i].stepOrderSub = this.domain.newHeaderObj().stepOrderSub ? this.domain.newHeaderObj().stepOrderSub : this.selectedCritCopyFromList[i].stepOrderSub;
                this.selectedCritCopyFromList[i].processCode = this.domain.newHeaderObj().processCode ? this.domain.newHeaderObj().processCode : this.selectedCritCopyFromList[i].processCode;
                this.selectedCritCopyFromList[i].critRev = 1;
                this.selectedCritCopyFromList[i].dateApproved = null;
                this.selectedCritCopyFromList[i].dateCompleted = null;
                this.selectedCritCopyFromList[i].critDate = null;
                this.selectedCritCopyFromList[i].approvedBy = null;
                this.selectedCritCopyFromList[i].completedBy = null;
                this.selectedCritCopyFromList[i].whoModified = this.userData.loginId;
            }
        }
    }

    againFunction() {
        if (!this.domain.isCritCreated()) {
            let warningMessage = this.lang().DO_YOU_WANT_TO_SAVE_THIS_NEW_SET_CRITERIA;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
                this.handleFocus(warningMessage, response == this.enums.MESSAGE_DIALOG_BOX.YES);
            });
        } else {
            this.initializeWizardObjs();
        }
    }

    copyCritCancelClick() {
        if (!this.domain.isCritCreated()) {
            let warningMessage = this.lang().ARE_YOU_SURE_YOU_WANT_TO_CLOSE_WITHOUT_SAVING_THE_NEW_CRITERIA;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.handleFocus(warningMessage);
            });
        } else {
            hideModal('#copyWizardModal');
        }
    }

    copyCritDoneClick() {
        // Capture edited values from the grid before saving
        this.captureEditedGridData();
        this.createCritFromWizard();
        hideModal('#copyWizardModal');
    }

    captureEditedGridData() {
        if (this.newSpecCritWizDataGrid() && this.newSpecCritWizDataGrid().getGridInstance()) {
            const gridInstance = this.newSpecCritWizDataGrid().getGridInstance();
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

    navBackTab(backToTabName: string) {
        $("#" + backToTabName).hide();
        if (backToTabName == "critQueryResultTab") {
            this.initializeWizardObjs();
        }
    }

    importIpCriteria() {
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
            this.specificCriteriaService.uploadIpCriteria(params).subscribe( data => {
                if ( data.message ) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", file.text());
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.handleFocus(warningMessage);
                    });
                } else {
                    let savedCriteriaRecords = data.ipCriteriaList ? data.ipCriteriaList : [];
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

    openOperationFindForm(target: string) {
        this.findFormTarget.set(target);
        this.operationFindForm.loadComponent().then(component => {
            component.setAppliesToTrue('APPLIES_TO_IP');
            component.setOperationMethod('I');
            component.showFindForm(false);
        });
    }

    operationFindFormGridClickOK(rows: OperationFindFormEvent) {
        if (rows && rows.length > 0 && rows[0] && rows[0].operationCode) {
            if (this.findFormTarget() == 'main') {
                this.domain.record.update(r => ({...r, operationCode: rows[0].operationCode}));
            } else if (this.findFormTarget() == 'copyCriteria') {
                this.domain.copyWizQuery.update(q => ({...q, operationCode: rows[0].operationCode}));
            } else if (this.findFormTarget() == 'newHeader') {
                this.domain.newHeaderObj.update(h => ({...h, operationCode: rows[0].operationCode}));
            }
        }
    }

    openProcessFindForm(target: string) {
        if (this.userData.consolidatedSecurityGroup.itarAllowFindProcessForm == 'T') {
            this.findFormTarget.set(target);
            this.processFindForm.loadComponent().then(component => {
                component.showFindForm({name: 'ipInspect'});
            });
        } else {
            this.messageDialogBoxService.show(this.lang().SECURITY_GROUP_PREVILEGES_ITAR_RESTRICTED, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    processFindFormGridClickOK(rows: ProcessFindFormEvent) {
        if (rows && rows.length > 0 && rows[0] && rows[0].processCode) {
            if (this.findFormTarget() == 'main') {
                this.domain.record.update(r => ({...r, processCode: rows[0].processCode}));
            } else if (this.findFormTarget() == 'copyCriteria') {
                this.domain.copyWizQuery.update(q => ({...q, processCode: rows[0].processCode}));
            } else if (this.findFormTarget() == 'newHeader') {
                this.domain.newHeaderObj.update(h => ({...h, processCode: rows[0].processCode}));
            }
        }
    }

    openPartNumberFindForm(target: string) {
        this.findFormTarget.set(target);
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(rows: PartNumberFindFormEvent) {
        if (rows && rows.length > 0 && rows[0] && rows[0].partNumber) {
            if (this.findFormTarget() == 'main') {
                this.domain.record.update(r => ({
                    ...r,
                    partNumber: rows[0].partNumber,
                    ...(this.domain.ipSetup()?.ignorePartRev != 'T' && {partRevision: rows[0].partRevision})
                }));
            } else if (this.findFormTarget() == 'copyCriteria') {
                this.domain.copyWizQuery.update(q => ({...q, partNumber: rows[0].partNumber}));
            } else if (this.findFormTarget() == 'newHeader') {
                this.domain.newHeaderObj.update(h => ({
                    ...h,
                    partNumber: rows[0].partNumber,
                    ...(this.domain.ipSetup()?.ignorePartRev != 'T' && {partRevision: rows[0].partRevision})
                }));
            }
        }
    }

    openCustomerFindForm () {
        this.customerFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    customerFindFormGridClickOK (rows: CustomerFindFormEvent) {
        this.domain.record.update(r => ({...r, customerNumber: rows[0].customer}));
    }

    openTab(event: ValueChangedEvent, id: string, specificTab?: string) {
        openTabFunction(event, id, specificTab);
    }

    updateNcTabUrls(fromSfe: boolean = false): void {
        this.tabUrlMap.set("ncList", fromSfe ? "/app/shopfloorexecution/sfenonconformance/sfenclist" : "/app/nonconformance/nclist");
        this.tabUrlMap.set("ncIdentification", fromSfe ? "/app/shopfloorexecution/sfenonconformance/sfencidentification" : "/app/nonconformance/ncidentification");
        this.tabUrlMap.set("ncDiscrepancy", fromSfe ? "/app/shopfloorexecution/sfenonconformance/sfencdiscrepancy" : "/app/nonconformance/ncdiscrepancy");
        this.tabUrlMap.set("ncCauseCorrectiveAction", fromSfe ? "/app/shopfloorexecution/sfenonconformance/sfenccausecorrectiveaction" : "/app/nonconformance/nccausecorrectiveaction");
        this.tabUrlMap.set("ncDisposition", fromSfe ? "/app/shopfloorexecution/sfenonconformance/sfencdisposition" : "/app/nonconformance/ncdisposition");
        this.tabUrlMap.set("ncApprovals", fromSfe ? "/app/shopfloorexecution/sfenonconformance/sfencapprovals" : "/app/nonconformance/ncapprovals");
        this.tabUrlMap.set("ncClosure", fromSfe ? "/app/shopfloorexecution/sfenonconformance/sfencclosure" : "/app/nonconformance/ncclosure");
        this.tabUrlMap.set("ncActionHistory", fromSfe ? "/app/shopfloorexecution/sfenonconformance/sfencactionhistory" : "/app/nonconformance/ncactionhistory");
    }

    // Helper methods for updating signal object properties
    updateRecordProperty(property: string, value: any): void {
        this.domain.record.update(r => ({...r, [property]: value}));
    }

    updateCopyWizQueryProperty(property: string, value: any): void {
        this.domain.copyWizQuery.update(q => ({...q, [property]: value}));
    }

    updateNewHeaderProperty(property: string, value: any): void {
        this.domain.newHeaderObj.update(h => ({...h, [property]: value}));
    }

	reactivateSelectedRecord() {
        let warningMessage = this.lang().REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.lang().SPECIFIC_CRITERIA);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.saveData(this.domain.record(), true).then((isSaved) => {
						if (isSaved) {
							this.headerButtonRowComponent().removeFromGrid();
						}
					});
                }
            });
    }

    getWorkInstructionLockedByOther(): boolean | undefined {
        if (!this.domain.fromWorkInstruction) {
            return undefined;
        }

        // Try to access WorkInstructionDomain directly through the injector
        try {
            const workInstructionDomain = this.tipSharedService.injector?.get(WorkInstructionDomain);
            if (workInstructionDomain && workInstructionDomain.wiLockState.lockedByOther !== undefined) {
                return workInstructionDomain.wiLockState.lockedByOther;
            }
        } catch (e) {
            // WorkInstructionDomain not accessible
        }

        return undefined;
    }
}// Missing CommonModule export
