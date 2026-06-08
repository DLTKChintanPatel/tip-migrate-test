'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DocumentViewerQueryService } from './documentViewerQuery.service';
import {DocumentViewerDomain} from '../documentViewer.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import BaseComponentController from '../../baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { DMDocumentQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentQueryRequestDTO.model';
import * as lodash from 'lodash';
import moment from 'moment';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DmPwadmin } from 'src/sm_client/app/common/dataservice/domain/dmPwadmin.model';
import { BusinessUnitDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitDTO.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { DmTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeListRequestDTO.model';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { DmTypeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dmTypeFindForm/dmTypeFindForm.component';
import { DmCategoryFindFormComponent, DmCategoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.component';
import { KeywordFindFormComponent, KeywordFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/keywordFindForm/keywordFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { DmType } from 'src/sm_client/app/common/dataservice/domain/dmType.model';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { CodeMaintenanceDepartmentListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeMaintenanceDepartmentListRequestDTO.model';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

@Component({
	selector: 'document-viewer-query',
	templateUrl: './documentViewerQuery.html',
    standalone: true,
    imports: [
        LoginIdFindFormComponent,
        TipDateFieldComponent,
        FormsModule,
        CommonModule,
        TipDateFieldModule,
        DxCheckBoxModule,
        GridComponent,
        PartNumberFindFormComponent,
        CustomerFindFormComponent,
        SupplierFindFormComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        ProgramFindFormComponent,
        LocationFindFormComponent,
        DepartmentFindFormComponent,
        FactoryFindFormComponent,
        DmTypeFindFormComponent,
        DmCategoryFindFormComponent,
        KeywordFindFormComponent,
        GenericCodeMaintenanceQueryComponent,
        CapitalizeDirective,
        ValidateNumber
    ]
})
export class DocumentViewerQuery extends BaseComponentController implements OnInit, OnDestroy {
    documentViewerQueryService: DocumentViewerQueryService;
    angularDataService: AngularDataService;
    domain: DocumentViewerDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    currentSelectedBusinessUnits: any[] = [];
    dmViewerBusinessUnitListGridContainer: string;
    partNumberMRUValues: string[];
    dmNumberMRUValues: string[];
    customerNumberMRUValues: string[];
    dmPwadmin: DmPwadmin;
    dmViewerBusinessUnitListGridConfig: TipGridConfig<BusinessUnitDTO>;
    idSwitch: string;
    dmType: DmType;
    @ViewChild('dmViewerBuGrid') dmViewerBuGrid: GridComponent;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(element);
    }
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }
    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(element);
    }
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindForm.componentSetter(element);
    }
    programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    @ViewChild(ProgramFindFormComponent) set programFindFormInit(element: ProgramFindFormComponent) {
        this.programFindForm.componentSetter(element);
    }
    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    @ViewChild(DepartmentFindFormComponent) set departmentFindFormInit(element: DepartmentFindFormComponent) {
        this.departmentFindForm.componentSetter(element);
    }
    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        this.factoryFindForm.componentSetter(element);
    }
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(element);
    }
    dmTypeFindForm = new LazyLoadedChildHelper<DmTypeFindFormComponent>();
    @ViewChild(DmTypeFindFormComponent) set dmTypeFindFormInit(element: DmTypeFindFormComponent) {
        this.dmTypeFindForm.componentSetter(element);
    }
    dmCategoryFindForm = new LazyLoadedChildHelper<DmCategoryFindFormComponent>();
    @ViewChild(DmCategoryFindFormComponent) set dmCategoryFindFormInit(element: DmCategoryFindFormComponent) {
        this.dmCategoryFindForm.componentSetter(element);
    }
    keywordFindForm = new LazyLoadedChildHelper<KeywordFindFormComponent>();
    @ViewChild(KeywordFindFormComponent) set keywordFindFormInit(element: KeywordFindFormComponent) {
        this.keywordFindForm.componentSetter(element);
    }
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    constructor(documentViewerQueryService: DocumentViewerQueryService, documentViewerDomain: DocumentViewerDomain, tipSharedService: TipSharedService, router: Router) {
        super("documentViewerQuery", tipSharedService.angularDataService, tipSharedService.navigationService, documentViewerDomain, tipSharedService, router);

        this.documentViewerQueryService = documentViewerQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = documentViewerDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
        this.dmViewerBusinessUnitListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_VIEWR_BUSINESS_UNIT_GRID_CONTAINER;

    }

    ngOnInit(): void {
        super.onInit();
        this.domain.clear(objectIsEmpty(this.userData));
        this.initMiscProperties();
        this.activate();
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        if (this.userData) {
            this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
            this.dmNumberMRUValues = this.angularDataService.getMRUList("dmNumberMRU");
            this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        }
        this.getDmTypeListForDMViewerQuery();
        this.getDepartmentNumberListForDMViewerQuery();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initMiscProperties(): void {
        this.domain.queryData = {};
        this.userData = {};
    }

    activate(): void {
        super.activate();
        this.userData = this.angularDataService.getUser() ? this.angularDataService.getUser().getUserData() :  null;
        if (this.domain.getDmPwadmin()) {
            this.dmPwadmin = this.domain.getDmPwadmin();
        } else {
            this.getPwadmin();
        }
    }

    queryButtonClick(): void {
        if (this.userData) {
            this.queryApply();
        } else {
            this.openBusinessUnitModal();
        }
    }

    openBusinessUnitModal(): void {
        this.dmViewerBusinessUnitListGridConfig = this.getBusinessUnitGridConfig();
        this.getBusinessUnitList();
    }

    businessUnitModalClickOk(): void {
        if (!this.currentSelectedBusinessUnits || this.currentSelectedBusinessUnits.length == 0) {
            this.messageDialogBoxService.show("PLEASE_SELECT_AT_LEAST_ONE_BUSINESS_UNIT", MESSAGE_DIALOG_BOX.OK);
        } else {
            hideModal('#dmViewerBusinessUnitModal');
            this.queryApply();
        }
    }

    queryApply(): void {
        if (this.userData) {
            if (this.domain.queryData.partNumber) {
                this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
            }
            if (this.domain.queryData.dmDocumentNumber) {
                this.angularDataService.addMRUEntry('dmNumberMRU', this.domain.queryData.dmDocumentNumber);
            }
            if (this.domain.queryData.customer) {
                this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.queryData.customer);
            }
        }
        let params = this.setBaseParams();
        this.documentViewerQueryService.retriveDMDocuments(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.resultList;
                this.navigate([this.userData ? "/app/documentviewer/documentviewerlist" : "/app/unauthorizeddocumentviewer/unauthorizeddocumentviewerlist"]);
            }
        });
    }

    insertPartNumber(): void {
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent): void {
        this.domain.queryData.partNumber = selectedRow[0].partNumber;
    }

    openCustomerFindForm(): void {
        this.customerFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent): void {
        this.domain.queryData.customer = selectedRow[0].customer;
    }

    openCaSupplierFindForm(): void {
        this.supplierFindForm.loadComponent().then(element => {
            element.showFindForm(this);
        });
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent): void {
        //To differentiate incase of mutiple supplier fields, set a flag and then assign the value
        this.domain.queryData.supplier = supplierRowData[0].supplierNumber;
    }

    openProjectFindForm(): void {
        let findFormParams: any = {};
        findFormParams.useProgramToProject = 'F'; // Need to discuss for this param //this.ncType.useProgramToProject;
        findFormParams.programCode = this.domain.queryData.programCode;
        this.projectFindForm.loadComponent().then(element => {
            element.showFindForm(findFormParams);
        });
    }

    projectFindFormGridClickOK(selectedRow: ProjectFindFormEvent): void {
        this.domain.queryData.project = selectedRow[0].project;
        this.domain.queryData.contract = selectedRow[0].contract;
        this.domain.queryData.priorityRating = selectedRow[0].priorityRating;
    }

    openContractFindForm(): void {
        this.contractFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    contractFindFormGridClickOK(selectedRows: ContractFindFormEvent): void {
        this.domain.queryData.contract = selectedRows[0].contract;
    }

    openProgramFindForm(): void {
        let findFormParams: any = {};
        findFormParams.moduleType = "";
        findFormParams.useContractToProgram = 'F'; // Need to discuss for this param //this.ncType.useContractToProgram;
        findFormParams.contract = this.domain.queryData.contract;
        findFormParams.useProjectToProgram = 'F'; // Need to discuss for this param //this.ncType.useProjectToProgram;
        findFormParams.project = this.domain.queryData.project;

        this.programFindForm.loadComponent().then(element => {
            element.showFindForm(findFormParams);
        });
    }

    programFindFormGridClickOK(selectedRow: ProgramFindFormEvent): void {
        this.domain.queryData.programCode = selectedRow[0].programCode;
    }

    openKeywordFindForm(): void {
        this.keywordFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    keywordFindFormGridClickOK(selectedRows: KeywordFindFormEvent): void {
        this.domain.queryData.keyword = selectedRows[0].keyword;
    }

    openLocationForm(): void {
        this.locationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    locationFindFormGridClickOK(selectedRow: LocationFindFormEvent): void {
        this.domain.queryData.locationCode = selectedRow[0].locateCode;
    }

    openFactoryFindForm(): void {
        this.factoryFindForm.loadComponent().then(element => {
            element.showFindForm("");
        });
    }

    factoryFindFormGridClickOK(selectedRows: FactoryFindFormEvent): void {
        this.domain.queryData.factoryCode = selectedRows[0].factoryCode;
    }

    openDepartmentFindForm(): void {
        this.departmentFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    departmentFindFormGridClickOK(selectedRows: DepartmentFindFormEvent): void {
        this.domain.queryData.departmentNumber = selectedRows[0].deptNumber;
    }

    openAuthorFindForm(): void {
        this.idSwitch = 'author';
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    openAssignedToFindForm(): void {
        this.idSwitch = 'assignedTo';
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    openOwnerFindForm(): void {
        this.idSwitch = 'owner';
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(rowData: LoginIdFindFormEvent): void {
        switch (this.idSwitch) {
            case 'author':
                this.domain.queryData.author = rowData[0].loginId;
                break;
            case 'owner':
                this.domain.queryData.owner = rowData[0].loginId;
                break;
            case 'assignedTo':
                this.domain.queryData.assignedTo = rowData[0].loginId;
                break;
            default:
        }
    }

    openDmTypeFindForm(): void {
        this.dmTypeFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    dmTypeFindFormGridClickOK(selectedRow: DmType[]): void {
        this.domain.queryData.dmType = selectedRow[0].dmTypeCode;
        this.dmType = selectedRow[0];
    }

    openDMCategoryFindForm(): void {
        this.dmCategoryFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    dmCategoryFindFormGridClickOK(selectedRow: DmCategoryFindFormEvent): void {
        this.domain.queryData.dmCategoryCode = selectedRow[0].dmCategory;
    }

    getPwadmin(): void {
        if (this.userData) {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };

            this.documentViewerQueryService.getDmPwAdmin(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('get pwadmin: ', data);
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.setDmPwadmin(data.dmPwadmin);
                        this.dmPwadmin = data.dmPwadmin;
                    }
                });
        }
    }

    setBaseParams(): DMDocumentQueryRequestDTO {
        let dateCreateFrom = lodash.clone(this.domain.queryData.dateCreatedFrom);
        let dateCreateTo = lodash.clone(this.domain.queryData.dateCreatedTo);
        let dateReleasedFrom = lodash.clone(this.domain.queryData.dateReleasedFrom);
        let dateReleasedTo = lodash.clone(this.domain.queryData.dateReleasedTo);
        let docReviewDateFrom = lodash.clone(this.domain.queryData.docReviewDateFrom);
        let docReviewDateTo = lodash.clone(this.domain.queryData.docReviewDateTo);

        if (dateCreateFrom && !dateCreateTo) {
            dateCreateTo = dateCreateFrom;
        } else if (!dateCreateFrom && dateCreateTo) {
            dateCreateFrom = dateCreateTo;
        }

        if (dateReleasedFrom && !dateReleasedTo) {
            dateReleasedTo = dateReleasedFrom;
        } else if (!dateReleasedFrom && dateReleasedTo) {
            dateReleasedFrom = dateReleasedTo;
        }

        if (docReviewDateFrom && !docReviewDateTo) {
            docReviewDateTo = docReviewDateFrom;
        } else if (!docReviewDateFrom && docReviewDateTo) {
            docReviewDateFrom = docReviewDateTo;
        }

        dateCreateTo = dateToFrmtDateDetailedWithoutAmPm(dateCreateTo ? moment(new Date(dateCreateTo)).add(1, 'days').subtract(1, 'second').toDate() : null);
        dateReleasedTo = dateToFrmtDateDetailedWithoutAmPm(dateReleasedTo ? moment(new Date(dateReleasedTo)).add(1, 'days').subtract(1, 'second').toDate() : null);
        docReviewDateTo = dateToFrmtDateDetailedWithoutAmPm(docReviewDateTo ? moment(new Date(docReviewDateTo)).add(1, 'days').subtract(1, 'second').toDate() : null);
        dateCreateFrom = dateToFrmtDateDetailedWithoutAmPm(dateCreateFrom);
        dateReleasedFrom = dateToFrmtDateDetailedWithoutAmPm(dateReleasedFrom);
        docReviewDateFrom = dateToFrmtDateDetailedWithoutAmPm(docReviewDateFrom);
        return {
            "loginId":             this.userData ? this.userData.loginId : null,
            "businessUnit":        this.userData ? this.userData.businessUnit : null,
            "dmsn":                this.domain.queryData.dmDocumentNumber ? this.domain.queryData.dmDocumentNumber : null,
            "documentIdentifier":  this.domain.queryData.identifier ? this.domain.queryData.identifier : null,
            "docTitle":            this.domain.queryData.title ? this.domain.queryData.title : null,
            "dmReferenceDoc":      this.domain.queryData.referenceDocument ? this.domain.queryData.referenceDocument : null,
            "dmTypeCode":          this.domain.queryData.dmType,
            "dmCategory":          this.domain.queryData.dmCategoryCode ? this.domain.queryData.dmCategoryCode : null,
            "deptNumber":          this.domain.queryData.departmentNumber ? this.domain.queryData.departmentNumber : null,
            "customerNumber":      this.domain.queryData.customer ? this.domain.queryData.customer : null,
            "docAuthor":           this.domain.queryData.author ? this.domain.queryData.author : null,
            "owner":               this.domain.queryData.owner ? this.domain.queryData.owner : null,
            "dateCreateTo":        dateCreateTo || null,
            "dateCreateFrom":      dateCreateFrom || null,
            "dateReleasedTo":      dateReleasedTo || null,
            "dateReleasedFrom":    dateReleasedFrom || null,
            "docReviewDateTo":     docReviewDateTo || null,
            "docReviewDateFrom":   docReviewDateFrom || null,
            "factoryCode":         this.domain.queryData.factoryCode ? this.domain.queryData.factoryCode : null,
            "location":            this.domain.queryData.locationCode ? this.domain.queryData.locationCode : null,
            "programCode":         this.domain.queryData.programCode ? this.domain.queryData.programCode : null,
            "keyword":             this.domain.queryData.keyword ? this.domain.queryData.keyword : null,
            "contract":            this.domain.queryData.contract ? this.domain.queryData.contract : null,
            "project":             this.domain.queryData.project ? this.domain.queryData.project : null,
            "priorityRating":      this.domain.queryData.priorityRating ? this.domain.queryData.priorityRating : null,
            "isDocSuperseded":     this.domain.queryData.docSuperseded == true ? 'T' : 'F',
            "isObsoleteDocument":  this.domain.queryData.showObsoleteDoc == true ? 'T' : 'F',
            "isFillInTemplate":    this.domain.queryData.docUsedAsTemplates == true ? 'T' : (this.domain.queryData.docUsedAsTemplates == false ? 'F' : this.domain.queryData.docUsedAsTemplates),
            "partNumber":          this.domain.queryData.partNumber ? this.domain.queryData.partNumber : null,
            "supplier":            this.domain.queryData.supplier ? this.domain.queryData.supplier : null,
            "siteCode":            this.domain.queryData.siteCode ? this.domain.queryData.siteCode : null,
            // "showWhereUsed":       this.domain.queryData.showWhereUsed == true ? 'T' : 'F', // Commented as could not find usage in server side
            "isParentDocument":    this.domain.queryData.parentDoc == true ? 'T' : (this.domain.queryData.parentDoc == false ? 'F' : this.domain.queryData.parentDoc),
            "isOwnedByParent":     this.domain.queryData.isOwnedByparent == true ? 'T' : (this.domain.queryData.isOwnedByparent == false ? 'F' : this.domain.queryData.isOwnedByparent),
            "assignedTo":          this.domain.queryData.assignedTo ? this.domain.queryData.assignedTo : null,
            "authenticated":       !!this.userData,
            "businessUnits":       this.currentSelectedBusinessUnits,
            "supplierSiteCodeMap": this.userData ? this.userData.supplierSiteCodeMap : null,
            "fromDmViewer":        true
        };
    }

    clearAllFields(): void {
        this.domain.clearQueryData();
    }

    getBusinessUnitList(): void {
        let params: DMDocumentQueryRequestDTO = this.setBaseParams();
        this.documentViewerQueryService.getDmViewerBusinessUnitObjList(params)
            .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.businessUnitList = data.businessUnitList;
                    if (data.businessUnitList.length == 1) {
                        this.domain.originalGridData = data.resultList;
                        this.navigate([this.userData ? "/app/documentviewer/documentviewerlist" : "/app/unauthorizeddocumentviewer/unauthorizeddocumentviewerlist"]);
                    } else {
                        // Bug 2686844: the BU grid is rendered while the modal is still hidden
                        // (display:none), so DevExtreme lays it out at zero size and no rows are
                        // visible. Repaint once the modal is fully shown so the grid renders and the
                        // user can select a business unit. Register before showModal so the handler
                        // is in place before the shown event fires. Same pattern as Bug 2674600.
                        this.repaintBusinessUnitGridOnModalShown();
                        showModal('#dmViewerBusinessUnitModal');
                    }
                }
            });
    }

    repaintBusinessUnitGridOnModalShown(): void {
        // Wait for the Bootstrap "shown" event so the modal (and thus the grid container) is
        // fully visible before asking DevExtreme to recalculate its layout.
        ($('#dmViewerBusinessUnitModal') as any).one('shown.bs.modal', () => {
            let dataGrid = this.dmViewerBuGrid ? this.dmViewerBuGrid.getGridInstance() : null;
            if (dataGrid) {
                dataGrid.updateDimensions();
                dataGrid.repaint();
            }
        });
    }

    getBusinessUnitGridConfig(): TipGridConfig<BusinessUnitDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dmViewerBusinessUnitListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.documentViewerQueryService.getBusinessUnitListGridColumns(this.lang());
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let businessUnitGridData = e.component.getVisibleRows().map(row => row.data);
            if (businessUnitGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    let indexes = [ 0 ];
                    if (this.domain.queryData.dmType) {
                        let idx = e.component.getVisibleRows().findIndex(row => row.data.businessUnit == this.dmType.businessUnit);
                        if (idx != -1) {
                            indexes.push(idx);
                        }
                    }
                    e.component.selectRowsByIndexes(indexes);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData &&  e.selectedRowsData.length > 0) {
                this.currentSelectedBusinessUnits = e.selectedRowsData.map(businessUnitObj => businessUnitObj.businessUnit);
            } else {
                this.currentSelectedBusinessUnits = [];
            }
        };
        return gridConfig;
    }

    getDmTypeListForDMViewerQuery(): void {
        if (!this.userData && lodash.isEmpty(this.domain.dmTypes)) {
            let params: DmTypeListRequestDTO = {
                "forDmViewerQuery": true
            };
            this.documentViewerQueryService.getDmTypeList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.dmTypes = lodash.map(data.dmTypeList, (row) => {
                        return {
                            "id": {
                                "code":         row.dmTypeCode,
                                "businessUnit": row.businessUnit
                            },
                            "name": row.dmTypeCode + " - " + row.businessUnit
                        };
                    });
                }
            });
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    getDepartmentNumberListForDMViewerQuery(): void{
        if(!this.userData && lodash.isEmpty(this.domain.departmentNumbers)){
            let params: CodeMaintenanceDepartmentListRequestDTO = {
                "deptCode": "",
                "deptName": "",
                "deptNumber": "",
                "rStatus": "A",
                "businessUnit": "",
                "includeChild": false,
                "fromDmViewer" : true
            };
            this.documentViewerQueryService.getDepartmentNumberList(params).subscribe(data => {
                if(data.message){
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                }else{
                    if(data.departmentList){
                        this.domain.departmentNumbers = data.departmentList.filter(row => row.appliesToDmViewer === "T");
                    }
                    if(this.domain.departmentNumbers){
                        this.domain.departmentNumbersBu = lodash.map(this.domain.departmentNumbers, (row) => {
                            return {
                                "deptNumber" : row.deptNumber,
                                "name": row.deptNumber + " - " + row.businessUnit
                            };
                        });
                    }
                }
            });
        }
    }

}
