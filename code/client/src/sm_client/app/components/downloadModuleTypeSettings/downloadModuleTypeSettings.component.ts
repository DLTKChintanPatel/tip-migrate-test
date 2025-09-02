import { Component, ElementRef, Input, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { getVariMessage } from '../../utils/tipUtils';
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { ExportBuSettingsRequestDTO } from "src/sm_client/app/common/dataservice/dto/exportBuSettingsRequestDTO.model";
import { DownloadAttachmentHttpParams, TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { ReadableBuSettingsRequestDTO } from "src/sm_client/app/common/dataservice/dto/readableBuSettingsRequestDTO.model";
import { isNullOrEmptyString } from "src/sm_client/app/utils/objectUtils";
import { MenuItemAccessRequestDTO } from "src/sm_client/app/common/dataservice/dto/menuItemAccessRequestDTO.model";

type KeyValueType = {
    displayValue: string,
    displayKey: string
};

@Component({
	selector: 'download-module-type-settings', 
	templateUrl: './downloadModuleTypeSettings.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDownloadFileComponent
    ]
})
export class DownloadModuleTypeSettingsComponent implements OnInit {
    @Input() lang: any;
    type: string,
    module: string,
    recordBu: string;
    @ViewChild(TipDownloadFileComponent) tipDownloadFindComponent: TipDownloadFileComponent;

    exportOptions: KeyValueType[],
    selectedExportOption: string;

    tipSharedService: TipSharedService,
    menuItemAccessRequestDTO: MenuItemAccessRequestDTO;

    constructor(tipSharedService: TipSharedService) {
        this.tipSharedService = tipSharedService;
    }

    ngOnInit(): void {
        this.resetModal();
        this.exportOptions = this.getExportOptions();        
    }    

    resetModal() {
        this.selectedExportOption = 'C';
    }

    ModalOkClicked() {
        console.log(this.selectedExportOption, this.type, this.module);
        let exportReqDTO: ExportBuSettingsRequestDTO = this.getExportBuSettingsRequestDTO();
        let businessUnit = isNullOrEmptyString(this.recordBu)
            ? this.tipSharedService.angularDataService.getUser().getUserData().businessUnit
            : this.recordBu;

        let fields: ReadableBuSettingsRequestDTO = {
            exportReqDTO: exportReqDTO,
            businessUnit: businessUnit,
            module: this.module,
            type: this.type,
            selectedExportOption: this.selectedExportOption

        }

        let params: DownloadAttachmentHttpParams = {
            name: 'exportreadablesettings',
            method: 'PUT',
            fields: fields
        }

        this.tipDownloadFindComponent.downloadFileFromServer(params);
        this.resetModal();
        this.hidedownloadModuleTypeSettingsModal(); 
    }

    showDownloadModuleTypeSettingsModal(module: string, businessUnit?: string, type?: string,) {
        this.module = module;
        this.type = type;
        this.exportOptions = this.getExportOptions(); 
        this.recordBu = businessUnit;
        showModal("#downloadModuleTypeSettingsModal");
    }

    showDownloadModuleSettingsModalForMenuItemAccess(module: string, businessUnit?: string, menuItemParams?: MenuItemAccessRequestDTO) {
        this.menuItemAccessRequestDTO = menuItemParams;
        this.showDownloadModuleTypeSettingsModal(module, businessUnit, null);
    }
 
    hidedownloadModuleTypeSettingsModal() {
        this.resetModal();
        hideModal("#downloadModuleTypeSettingsModal");
    }
    
    getExportOptions(): KeyValueType[] {
        return [
            {
                "displayValue": getVariMessage([this.lang], 'CURRENT_BUSINESS_UNIT'),
                "displayKey": 'C'
            },
            {
                "displayValue": (this.module == "AC_BU" || this.module == "AC_GLOBAL") ? 
                    getVariMessage([this.lang], 'ALL_BUSINESS_UNITS') 
                    :getVariMessage([this.lang], 'ALL_MATCHING_BUSINESS_UNIT'),
                "displayKey": 'A'
            }
    ];
    }

    getExportBuSettingsRequestDTO(): ExportBuSettingsRequestDTO {
        let dto: ExportBuSettingsRequestDTO;
        
        switch(this.module) {
            case "AC_GLOBAL":;
                dto = {
                    exportAcParameters: "T",
                    acParamsList: [this.type]
                };
                break;
            case "AC_BU":;
                dto = {
                    exportAcBusinessUnits: "T",
                    acBusinessUnitList: [this.type]
                };
                break;
            case "APQ":;
                dto = {
                    exportApqType: "T",
                    apqTypeList: [this.type]
                };
                break;
            case "AM":;
                dto = {
                    exportAmType: "T",
                    amTypeList: [this.type]
                }
                break;
            case "CM":;
                dto = {
                    exportCmType: "T",
                    cmTypeList: [this.type]
                };
                break;
            case "DM":  ,
                dto = {
                    exportDmType: "T",
                    dmTypeList: [this.type]
                };
                break;
            case "GT":;
                dto = {
                    exportGtType: "T",
                    gtTypeList: [this.type]
                };
                break;
            case "CH":;
                dto = {
                    exportChType: "T",
                    chTypeList: [this.type]
                };
                break;
            case "CA":;
                dto = {
                    exportCaType: "T",
                    caTypeList: [this.type]
                };
                break;
            case "FME":;
                dto = {
                    exportFmeType: "T",
                    fmeTypeList: [this.type]
                };
                break;
            case "IP_GLOBAL":;
                dto = {
                    exportIpParameters: "T",
                    ipParamsList: [this.type]
                };
                break;
            case "IP_TYPE":;
                dto = {
                    exportIpType: "T",
                    ipTypeList: [this.type]
                };
                break;
            case "NC":;
                dto = {
                    exportNcType: "T",
                    ncTypeList: [this.type]
                };
                break;
            case "RI":;
                dto = {
                    exportRiParameters: "T",
                    riTypeList: [this.type]
                };
                break;
            case "RSK":;
                dto = {
                    exportRskType: "T",
                    rskTypeList: [this.type]
                };
                break;
            case "SN":;
                dto = {
                    exportSnParameters: "T",
                    snTypeList: [this.type]
                };
                break;
            case "SPC":;
                dto = {
                    exportSpcParameters: "T",
                    spcTypeList: [this.type]
                };
                break;
            case "SR":;
                dto = {
                    exportSrCategory: "T",
                    srCategoryList: [this.type]
                };
                break;
            case "TCM":;
                dto = {
                    exportTcmParameters: "T",
                    tcmParamsList: [this.type]
                };
                break;
            case "TM":;
                dto = {
                    exportTmParameters: "T",
                    tmParamsList: [this.type]
                };
                break;
            case "AC_APPR":  ,
                dto = {
                    approvalGroupList: [this.type]
                };
                break;
            case "SEC_GRP":  ,
                dto = {
                    securityGroupList: [this.type]
                };
                break;
            case "MENU_ITEM_ACCESS":  ,
                dto = {
                    menuItemAccessRequestDTO: this.menuItemAccessRequestDTO
                };
                break;
                
            default:;
                dto = {};
        }

        return dto;
    }
}// Missing CommonModule export
export class TipDownloadFileModule {}
