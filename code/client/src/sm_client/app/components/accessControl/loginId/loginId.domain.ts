import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { AcIdAssociation } from "src/sm_client/app/common/dataservice/domain/acIdAssociation.model";
import { AcPwadmin } from "src/sm_client/app/common/dataservice/domain/acPwadmin.model";
import { GCountryCode } from "src/sm_client/app/common/dataservice/domain/gCountryCode.model";
import { GProgramCode } from "src/sm_client/app/common/dataservice/domain/gProgramCode.model";
import { AcIdsDTO } from "src/sm_client/app/common/dataservice/dto/acIdsDTO.model";
import { CurrentBusinessUnitDTO } from "src/sm_client/app/common/dataservice/dto/currentBusinessUnitDTO.model";
import { LoginIdDTO } from "src/sm_client/app/common/dataservice/dto/loginIdDTO.model";
import { LoginIdQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdQueryRequestDTO.model";
import { LoginIdSecurityGroupDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSecurityGroupDTO.model";
import { LoginIdSupplierAccessDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSupplierAccessDTO.model";
import { ProgramCodeAccessLoginIdDTO } from "src/sm_client/app/common/dataservice/dto/programCodeAccessLoginIdDTO.model";
import { ProjectAccessLoginIdDTO } from "src/sm_client/app/common/dataservice/dto/projectAccessLoginIdDTO.model";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { PaginatedGridDomain } from "src/sm_client/app/components/tipBasicComponents/grid/paginatedGrid.domain";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

const KEY_NAME = 'compositeKey';

export type loginIdEvent = "LOGIN_ID_SAVE_CHANGES" |
                     "REFRESH_SECURITY_GROUP_DATA" |
                     "LOGIN_ID_RECORD_CHANGED" |
                      "CANCEL_EDIT_MODE" |
                      "RECORD_CHANGED_OR_SAVED_OR_CANCELED" |
                      "RELOAD_LOGIN_ID_LIST" |
                      "MODIFY_PASSWORD" ;

type HeaderDataType = {
    loginid?: string,
    personelId?: string,
}
@Injectable({
    providedIn: 'root'
})
export class LoginIdDomain extends PaginatedGridDomain<LoginIdDTO, loginIdEvent> implements DomainInterface {

    acPwAdmin: AcPwadmin;
    savedQuery: LoginIdQueryRequestDTO;
    gridRefreshClicked: boolean;
    loginIdGridData: LoginIdDTO[];
    currentLoginIdGridResults: LoginIdDTO[];
    loginIdCountryCodeGridData: GCountryCode[];
    currentSelectedLoginIdRecord: LoginIdDTO;
    currentSelectedLoginIdDetail: AcIdsDTOMod;
    preserveCurrentSelectedLoginIdDetail: AcIdsDTOMod;
    preserveLoginIdCountryCodeGridData: any;
    currentBusinessUnitDetail: CurrentBusinessUnitDTOMod; 
    preserveCurrentBusinessUnitDetail: CurrentBusinessUnitDTO;
    addedCountryCodeList: GCountryCode[];  
    deletedCountryCodeList: GCountryCode[];
    digitalSignatureAttachmentSettings: TipAttachmentSettings;
    isEditMode: boolean;
    currentBusinessUnitDataModified: boolean;
    loginIdDataModified: boolean;
    countryCodeDataModified: boolean;
    isCreatingNew: boolean;
    showingInactiveRecords: boolean;
    currentRecordIndex: number;
    loginIdQuery: loginIdQueryType;
    loginIdAssociationGridData: AcIdAssociation[];
    preserveLoginIdAssociationGridData: AcIdAssociation[];
    addedAssociationList: AcIdAssociation[];
    deletedAssociationList: AcIdAssociation[];
    associationDataModified: boolean;
    personnelIdLocked: boolean;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    allAttachmentSettings: TipAttachmentSettings[];
    addOrDeleteProgramCodeAccessList: GProgramCode[];
    currentSelectedProgramCodeAccessRecordIndex: number;
    isScreenReadOnly: boolean;
    cantAddNewLoginId: boolean;
    disablePersonnelId: boolean;
    securityGroupGridData: LoginIdSecurityGroupDTO[];
    currentLoginIdRStatus: string;
    firstLoad: boolean;
    digitalSignatureImageSrc: any;
    defaultSupplier: any; 
    currentSelectedSupplierAccessRecord: LoginIdSupplierAccessDTO;
    loginIdSupplierAccessGridData: LoginIdSupplierAccessDTO[];
    newSupplierAccessList: LoginIdSupplierAccessDTO[];
    deletedSupplierAccessList: LoginIdSupplierAccessDTO[];
    defaultProject: any;
    currentSelectedProjectAccessRecord: ProjectAccessLoginIdDTO;
    deletedProjectAccessList: ProjectAccessLoginIdDTO[];
    newProjectAccessList: ProjectAccessLoginIdDTO[];
    currentSelectedProgramCodeAccessRecord: ProgramCodeAccessLoginIdDTO;
    userData: any;
    dataGrid: GridComponent;
    dataChanged: boolean;
    headerData: HeaderDataType;
    recordCreationInProcess: boolean;
    
    constructor() {
        super();
        this.userData = {};
        this.clear();
        this.headerData = {};
        this.recordCreationInProcess = false;
    }
    initGridStateInfo() {
        this.resetGridStateInfo(KEY_NAME);
    }

    getKeyName(): string {
        return KEY_NAME;
    }

    onBusinessUnitUpdated(userData: any): void {
        this.setUserData(userData);
    }

    setUserData(userData: any): void {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }
    
    clear () {
        this.acPwAdmin = null;
        this.savedQuery = null;
        this.gridRefreshClicked = false;
        this.clearNonSetupAttributes();
        this.initGridStateInfo();
        this.dataChanged = false;
    }

    clearNonSetupAttributes() {
        this.loginIdGridData = [];
        this.currentLoginIdGridResults = [];
        this.loginIdCountryCodeGridData = [];
        this.currentSelectedLoginIdRecord = {};
        this.currentSelectedLoginIdDetail = {};
        this.preserveCurrentSelectedLoginIdDetail = {};
        this.preserveLoginIdCountryCodeGridData = {};
        this.currentBusinessUnitDetail = {};
        this.preserveCurrentBusinessUnitDetail = {};
        this.addedCountryCodeList = [];
        this.deletedCountryCodeList = [];
        this.digitalSignatureAttachmentSettings = {
            businessUnit: "",
            moduleType: ""
        };
        this.isEditMode = false;
        this.currentBusinessUnitDataModified = false;
        this.loginIdDataModified = false;
        this.countryCodeDataModified = false;
        this.isCreatingNew = false;
        this.showingInactiveRecords = false;
        this.currentRecordIndex = 0;
        this.loginIdQuery = {
            "activeRecords": true
        };
        this.loginIdAssociationGridData = [];
        this.preserveLoginIdAssociationGridData = [];
        this.addedAssociationList = [];
        this.deletedAssociationList = [];
        this.associationDataModified = false;
        this.personnelIdLocked = true;
        this.allAttachmentBarComponents = [];
        this.allAttachmentSettings = [];
        this.addOrDeleteProgramCodeAccessList = [];
        this.currentSelectedProgramCodeAccessRecordIndex = -1;
    }

    validateAssociationRowData() {
        if (this.addedAssociationList.length < 1 || this.loginIdAssociationGridData.length < 1) {
            return null;
        }
        var lastRow = this.loginIdAssociationGridData[this.loginIdAssociationGridData.length - 1];
        if (!lastRow.association) {
            return "ENTER_ASSOCIATION";
        } else if (!lastRow.associationType) {
            return "ENTER_ASSOCIATION_TYPE";
        } else {
            return null;
        }
    }
    getCurrentSelectedRecord(): LoginIdDTO {
         return this.currentSelectedLoginIdRecord;
     }
    setCurrentSelectedRecord(currentSelectedRecord: LoginIdDTO) {
        this.currentSelectedLoginIdRecord = currentSelectedRecord;
        this.gridStateInfo.selectedHeaderRowIndex = this.currentRecordIndex;
    }

}

export interface AcIdsDTOMod extends AcIdsDTO {
        chgPwNextLoginValue?: boolean;
		receiveAmEmailValue?: boolean;
		receiveCaEmailValue?: boolean;
		receiveChEmailValue?: boolean;
		receiveDmEmailValue?: boolean;
		receiveNcEmailValue?: boolean;
		receiveRiEmailValue?: boolean;
		receiveSprEmailValue?: boolean;
		receiveTmEmailValue?: boolean;
		receiveGtEmailValue?: boolean;
		receiveFmeEmailValue?: boolean;
		receiveRskEmailValue?: boolean;
		receiveCmEmailValue?: boolean;
		receiveApqEmailValue?: boolean;
		receiveSfeEmailValue?: boolean;
        lastLoggedInDateText?: string;
        dateModifiedText?: string;
        rStatus?: string;
}

export interface CurrentBusinessUnitDTOMod extends CurrentBusinessUnitDTO {

        businessUnit?:          string;
        amTraceValue?:          boolean;
        caTraceValue?:          boolean;
        ipTraceValue?:          boolean;
        gtTraceValue?:          boolean;
        ncTraceValue?:          boolean;
        riTraceValue?:          boolean;
        snTraceValue?:          boolean;
        spcTraceValue?:         boolean;
        srTraceValue?:          boolean;
        chTraceValue?:          boolean;
        tmTraceValue?:          boolean;
        acTraceValue?:          boolean;
        dmTraceValue?:          boolean;
        psTraceValue?:          boolean;
        sprTraceValue?:         boolean;
        sfeTraceValue?:         boolean;
        showPartCostValue?:     boolean;
        printPartCostValue?:    boolean;
        allowBuAccessValue?:   boolean;
        webAdministratorValue?: boolean;
        mdAccessValue?:         boolean;
        tcmAccessValue?:        boolean;
        apqAccessValue?:        boolean;
        fmeAccessValue?:        boolean;
        dmViewerOnlyValue?:     boolean;
        rskAccessValue?:        boolean;
        programCodeAccess?:     string;
        cmAccessValue?: boolean;
        dateRevisedText?: string;
}

export interface loginIdQueryType extends LoginIdQueryRequestDTO {
    activeRecords?: boolean;
    contract?: string;
    priorityRating?: string;
}