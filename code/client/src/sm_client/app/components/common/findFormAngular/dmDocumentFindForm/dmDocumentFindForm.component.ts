import { Component, EventEmitter, Input, OnInit, Output, ViewChild, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { KeywordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/keywordRequestDTO.model';
import { DMCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmCategoryRequestDTO.model';
import { PartNumberFindFormComponent } from '../partNumberFindForm/partNumberFindForm.component';
import { LocationFindFormComponent } from '../locationFindForm/locationFindForm.component';
import { DepartmentFindFormComponent } from '../departmentFindForm/departmentFindForm.component';
import { LoginIdFindFormComponent } from '../loginIdFindForm/loginIdFindForm.component';
import { CustomerFindFormComponent } from '../customerFindForm/customerFindForm.component';
import { ProjectFindFormComponent } from '../projectFindForm/projectFindForm.component';
import { FactoryFindFormComponent } from '../factoryFindForm/factoryFindForm.component';
import { ProgramFindFormComponent } from '../programFindForm/programFindForm.component';
import { ContractFindFormComponent } from '../contractFindForm/contractFindForm.component';
import { ListDMDocumentsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/listDmDocumentsRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { UserData } from 'src/sm_client/app/common/user/user';
import { DmTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeListRequestDTO.model';
import { firstValueFrom, map } from 'rxjs';
import { DmType } from 'src/sm_client/app/common/dataservice/domain/dmType.model';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
  selector: 'tip-dm-document-find-form',
  templateUrl: './dmDocumentFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        TipDateFieldModule,
        FindFormButtonRowComponent,
        FormsModule
    ]
})

export class DmDocumentFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() findFillInTemplates: boolean = false;
    @Input() moduleType: string = "";
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: UserData;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element)
    }
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(element)
    }
    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    @ViewChild(DepartmentFindFormComponent) set departmentFindFormInit(element: DepartmentFindFormComponent) {
        this.departmentFindForm.componentSetter(element)
    }
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element)
    }
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(element)
    }
    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(element)
    }
    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        this.factoryFindForm.componentSetter(element)
    }
    programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    @ViewChild(ProgramFindFormComponent) set programFindFormInit(element: ProgramFindFormComponent) {
        this.programFindForm.componentSetter(element)
    }
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindForm.componentSetter(element)
    }
    
    modalTitle: string;
    loginIdFind: string;
    partNumberMRUValues: string[];
    dmNumberMRUValues: string[];
    dmTypeList: DmType[];
    filteredDmTypeCodes: string[];
    keywordList: string[];
    dmCategoryList: string[];
    showDmDocumentFindForm: boolean;
    findDmDocumentQuery: boolean;
    findDmDocumentQueryResult: boolean;
    additionalInfo?: { useCase?: any };
    auxillaryDataLoaded: boolean = false;
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
    }

    ngOnInit(): void {
        this.prepareGridInfo()
	    this.showDmDocumentFindForm = false;
        this.findDmDocumentQuery = true;
        this.findDmDocumentQueryResult = false;     
    }

    async loadAuxiliaryData() {
        if(!this.auxillaryDataLoaded) {
            this.auxillaryDataLoaded = true;
            this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
            this.dmNumberMRUValues = this.angularDataService.getMRUList("dmNumberMRU");
            await this.populateDMTypeList();
            this.populateKeywordList();
            this.populateDMCategoryList();
        }
        const useAsFillInTemplate = this.findFillInTemplates ? "T" : "F";
        this.filteredDmTypeCodes = this.dmTypeList
            ? this.dmTypeList
                .filter(dmType => dmType.useAsFillInTemplate == useAsFillInTemplate)
                .map(dmType =>  dmType.dmTypeCode)
            : [];
    }

    prepareGridInfo() {
		let gridContainer = 'dmDocumentFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'dmsn',
                caption:   this.lang()?.DM_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'docTitle',
                caption:   this.lang()?.TITLE
            },
            {
                alignment: 'center',
                dataField: 'documentIdentifier',
                caption:   this.lang()?.IDENTIFIER
            },
            {
                alignment: 'center',
                dataField: 'releasedFileName',
                caption:   this.lang()?.DOCUMENT
            },
            {
                alignment: 'center',
                dataField: 'parentDocument',
                caption:   this.lang()?.PARENT_DOCUMENT
            },
            {
                alignment: 'center',
                dataField: 'documentRevision',
                caption:   this.lang()?.DOCUMENT_REVISION
            },
            {
                alignment: 'center',
                dataField: 'dmTypeCode',
                caption:   this.lang()?.DM_TYPE
            },
            {
                alignment: 'center',
                dataField: 'dmCategory',
                caption:   this.lang()?.DM_CATEGORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'dmReferenceDoc',
                caption:   this.lang()?.REFERENCE_DOCUMENT
            },
            {
                alignment: 'center',
                dataField: 'whoResp',
                caption:   this.lang()?.ASSIGNED_TO
            },
            {
                alignment: 'center',
                dataField: 'docAuthor',
                caption:   this.lang()?.AUTHOR
            },
            {
                alignment: 'center',
                dataField: 'owner',
                caption:   this.lang()?.OWNER
            },
            {
                alignment: 'center',
                dataField: 'deptNumber',
                caption:   this.lang()?.DEPARTMENT_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'dmStatus',
                caption:   this.lang()?.STATUS
            },
            {
                alignment: 'center',
                dataField: 'docSuperseded',
                caption:   this.lang()?.DOC_SUPERESED
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'docReviewDate',
                caption:   this.lang()?.DOC_REVIEW_DATE
            },
            {
                alignment: 'center',
                dataField: 'dateCreate',
                caption:   this.lang()?.DATE_CREATED
            },
            {
                alignment: 'center',
                dataField: 'contract',
                caption:   this.lang()?.CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption:   this.lang()?.PROJECT
            },
            {
                alignment: 'center',
                dataField: 'priorityRating',
                caption:   this.lang()?.PRIORITY_RATING
            },
            {
                alignment: 'center',
                dataField: 'dateReleased',
                caption:   this.lang()?.DATE_RELEASED
            },
            {
                alignment: 'center',
                dataField: 'documentStoredAs',
                caption:   this.lang()?.DOCUMENT_RELEASED
            },
            {
                alignment: 'center',
                dataField: 'factoryCode',
                caption:   this.lang()?.FACTORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption:   this.lang()?.LOCATION
            },
            {
                alignment: 'center',
                dataField: 'programCode',
                caption:   this.lang()?.PROGRAM_CODE
            }
        ];

        return columns;
    }

    queryFindFormData() {
        // Add query method here
        this.showDmDocumentFindForm = true;
        this.findDmDocumentQuery = false;
        this.findDmDocumentQueryResult = true;

        this.gridInfo.gridData = [];
        if (this.findFormData.partNumber) {
            this.angularDataService.addMRUEntry("partNumberMRU", this.findFormData.partNumber);
        }
        if (this.findFormData.dmsn) {
            this.angularDataService.addMRUEntry('dmNumberMRU', this.findFormData.dmsn);
        }

        if (this.findFormData.dateCreatedFrom && !this.findFormData.dateCreatedTo) {
            this.findFormData.dateCreatedTo = this.findFormData.dateCreatedFrom;
        }
        if (this.findFormData.datePeriodicReviewFrom && !this.findFormData.datePeriodicReviewTo) {
            this.findFormData.datePeriodicReviewTo = this.findFormData.datePeriodicReviewFrom;
        }
        if (this.findFormData.dateReleasedFrom && !this.findFormData.dateReleasedTo) {
            this.findFormData.dateReleasedTo = this.findFormData.dateReleasedFrom;
        }

        let params : ListDMDocumentsRequestDTO= {
            businessUnit:           this.angularDataService.getUser().getUserData().businessUnit,
            loginId:                this.angularDataService.getUser().getUserData().loginId,
            dmsn:                   this.findFormData.dmsn ? this.findFormData.dmsn : undefined,
            title:                  this.findFormData.title ? this.findFormData.title : undefined,
            dmType:                 this.findFormData.dmType ? this.findFormData.dmType : undefined,
            dmCategoryCode:         this.findFormData.dmCategoryCode ? this.findFormData.dmCategoryCode : undefined,
            referenceDocument:      this.findFormData.referenceDocument ? this.findFormData.referenceDocument : undefined,
            factoryCode:            this.findFormData.factoryCode ? this.findFormData.factoryCode : undefined,
            locationCode:           this.findFormData.locationCode ? this.findFormData.locationCode : undefined,
            keyword:                this.findFormData.keyword ? this.findFormData.keyword : undefined,
            findFillInTemplates:    this.findFillInTemplates,
            identifier:             this.findFormData.identifier ? this.findFormData.identifier : undefined,
            departmentNumber:       this.findFormData.departmentNumber ? this.findFormData.departmentNumber : undefined,
            programCode:            this.findFormData.programCode ? this.findFormData.programCode : undefined,
            customer:               this.findFormData.customer ? this.findFormData.customer : undefined,
            partNumber:             this.findFormData.partNumber ? this.findFormData.partNumber : undefined,
            assignedTo:             this.findFormData.assignedTo ? this.findFormData.assignedTo : undefined,
            owner:                  this.findFormData.owner ? this.findFormData.owner : undefined,
            author:                 this.findFormData.author ? this.findFormData.author : undefined,
            contract:               this.findFormData.contract ? this.findFormData.contract : undefined,
            project:                this.findFormData.project ? this.findFormData.project : undefined,
            priorityRating:         this.findFormData.priorityRating ? this.findFormData.priorityRating : undefined,
            dateCreatedFrom:        this.findFormData.dateCreatedFrom ? this.angularDataService.dateToFrmtDate(this.findFormData.dateCreatedFrom) : undefined,
            dateCreatedTo:          this.findFormData.dateCreatedTo ? this.angularDataService.dateToFrmtDate(this.findFormData.dateCreatedTo) : undefined,
            datePeriodicReviewFrom: this.findFormData.datePeriodicReviewFrom ? this.angularDataService.dateToFrmtDate(this.findFormData.datePeriodicReviewFrom) : undefined,
            datePeriodicReviewTo:   this.findFormData.datePeriodicReviewTo ? this.angularDataService.dateToFrmtDate(this.findFormData.datePeriodicReviewTo) : undefined,
            dateReleasedFrom:       this.findFormData.dateReleasedFrom ? this.angularDataService.dateToFrmtDate(this.findFormData.dateReleasedFrom) : undefined,
            dateReleasedTo:         this.findFormData.dateReleasedTo ? this.angularDataService.dateToFrmtDate(this.findFormData.dateReleasedTo) : undefined,
            useCase:                this.additionalInfo?.useCase
        };

        this.angularDataService.findDmDocumentList( params ).subscribe( data => {
            if ( data?.message ) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                this.showDmDocumentFindForm = false;
                this.findDmDocumentQuery = true;
                this.findDmDocumentQueryResult = false;
            } else {
                this.gridInfo.gridData = data.dmDocumentList;
                this.findFormComponent.navigateToListTab();
            }
        } );
    }

    clickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    cancel () {
        this.showDmDocumentFindForm = false;
        this.findDmDocumentQuery = true;
        this.findDmDocumentQueryResult = false;
    }

    childFindFormClickCancel(data?: any) : void {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    openDepartmentFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.departmentFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    openAssignedToFindForm() : void {
        this.loginIdFind = "assignedTo";
        this.findFormComponent.hideFindForm();
        this.loginIdFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    openOwnerFindForm() : void {
        this.loginIdFind = "owner";
        this.findFormComponent.hideFindForm();
        this.loginIdFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    openAuthorFindForm() : void {
        this.loginIdFind = "author";
        this.findFormComponent.hideFindForm();
        this.loginIdFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    openContractFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.contractFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    openProjectFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.projectFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    openCustomerFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.customerFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    openPartNumberFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.partNumberFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    openFactoryFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.factoryFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    openLocationFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.locationFindForm.loadComponent()
            .then(element => {
                element.showFindForm({ moduleType: this.moduleType });
            })
    }

    openProgramFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.programFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    departmentFindFormClickOk(data?: any) : void {
        this.findFormData.departmentNumber = data[0].deptNumber;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    loginIdFindFormClickOk(data?: any) : void {
        switch(this.loginIdFind) {
            case "assignedTo":
                this.findFormData.assignedTo = data[0].loginId;
                break;
            case "owner":
                this.findFormData.owner = data[0].loginId;
                break;
            case "author":
                this.findFormData.author = data[0].loginId;
                break;
            default:
                console.log(this.loginIdFind + 'is not a valid value for loginIdFind');
                break;
        }
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    contractFindFormClickOk(data?: any) : void {
        this.findFormData.contract = data[0].contract;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    projectFindFormClickOk(data?: any) : void {
        this.findFormData.project = data[0].project;
        this.findFormData.contract = data[0].contract;
        this.findFormData.priorityRating = data[0].priorityRating;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    customerFindFormClickOk(data?: any) : void {
        this.findFormData.customer = data[0].customer;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    partNumberFindFormClickOk(data?: any) : void {
        this.findFormData.partNumber = data[0].partNumber;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    factoryFindFormClickOk(data?: any) : void {
        this.findFormData.factoryCode = data[0].factoryCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    locationFindFormClickOk(data?: any) : void {
        this.findFormData.locationCode = data[0].locateCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    programFindFormClickOk(data?: any) : void {
        this.findFormData.programCode = data[0].programCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    async populateDMTypeList() {
        let params: DmTypeListRequestDTO = {
            businessUnit:        this.userData.businessUnit,
            forDmFindForm:       true
        };
        try {
            const data = await firstValueFrom(this.angularDataService.getDmTypeList(params).pipe(map(response => response.body)));
            if (data.message) {
                this.messageDialogBoxService.show(data.message, new Enums().MESSAGE_DIALOG_BOX.OK);
                this.dmTypeList = [];
            } else {
                this.dmTypeList = data.dmTypeList || [];
            }
        } catch (error) {
            this.dmTypeList = [];
            const errorMessage = error?.error?.message || error?.message || 'Error loading DM Type list';
            this.messageDialogBoxService.show(errorMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
        }
    }

    populateKeywordList () {
        this.keywordList = [ "" ];

        let params : KeywordRequestDTO = {
            rStatus:      "A",
            businessUnit: this.userData.businessUnit
        };
        this.angularDataService.getKeywordList(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                let keywordListData = data.gKeywordList;
                for (var i = 0; i < keywordListData.length; i++) {
                    this.keywordList.push(keywordListData[i].keyword);
                }
            }
        });
    }

    populateDMCategoryList () {
        this.dmCategoryList = [ "" ];

        let params : DMCategoryRequestDTO = {
            businessUnit: this.userData.businessUnit,
            rStatus:      "A"
        };

        this.angularDataService.getDmCategoryList(params).subscribe(data =>{
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                let dmCategoryListData = data.dmCategoryList;
                for (var i = 0; i < dmCategoryListData.length; i++) {
                    this.dmCategoryList.push(dmCategoryListData[i].dmCategory);
                }
            }
        });
    }

    showFindForm(additionalInfo?: {}, multiSelect?: boolean, findFillInTemplates?: boolean) {
        this.clearFields();
        this.additionalInfo = additionalInfo;
        this.findFillInTemplates = findFillInTemplates;
        this.loadAuxiliaryData();
        if(findFillInTemplates) this.modalTitle = this.lang()?.FIND_DM_TEMPLATE;
        else this.modalTitle = this.lang()?.FIND_DM_DOCUMENT;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    dmsn?: number;
    title?: string;
    dmType?: string;
    dmCategoryCode?: string;
    referenceDocument?: string;
    factoryCode?: string;
    locationCode?: string;
    keyword?: string;
    identifier?: string;
    departmentNumber?: string;
    programCode?: string;
    customer?: string;
    partNumber?: string;
    assignedTo?: string;
    owner?: string;
    author?: string;
    contract?: string;
    project?: string;
    priorityRating?: string;
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    datePeriodicReviewFrom?: Date;
    datePeriodicReviewTo?: Date;
    dateReleasedFrom?: Date;
    dateReleasedTo?: Date;
}// Missing CommonModule export
