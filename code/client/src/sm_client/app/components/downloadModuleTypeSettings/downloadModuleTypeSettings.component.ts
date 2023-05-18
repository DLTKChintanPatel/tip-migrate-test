import { Component, ElementRef, Input, OnInit, ViewChild } from "@angular/core";
import { getVariMessage } from '../../utils/tipUtils';
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { ExportBuSettingsRequestDTO } from "../../common/dataservice/dto/exportBuSettingsRequestDTO.model";
import { DownloadAttachmentHttpParams, TipDownloadFileComponent } from "../tipBasicComponents/tip-download-file/tip-download-file.component";
import { ReadableBuSettingsRequestDTO } from "../../common/dataservice/dto/readableBuSettingsRequestDTO.model";

type KeyValueType = {
    displayValue: string,
    displayKey: string
};

@Component({
	selector: 'download-module-type-settings', 
	templateUrl: './downloadModuleTypeSettings.html'
  })
export class DownloadModuleTypeSettingsComponent implements OnInit {
    @Input() lang: any;
    type: string;
    module: string;
    @ViewChild(TipDownloadFileComponent) tipDownloadFindComponent: TipDownloadFileComponent;

    exportOptions: KeyValueType[];
    selectedExportOption: string;

    tipSharedService: TipSharedService;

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
        let exportReqDTO: ExportBuSettingsRequestDTO = {
            "exportApqType":    "T",
            "apqTypeList":      [this.type],
        };

        let fields: ReadableBuSettingsRequestDTO = {
            exportReqDTO: exportReqDTO,
            businessUnit: this.tipSharedService.angularDataService.getUser().getUserData().businessUnit,
            module: this.module,
            type: this.type,
            selectedExportOption: this.selectedExportOption,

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

    showDownloadModuleTypeSettingsModal(module: string, type?: string) {
        this.module = module;
        this.type = type;
        showModal("#downloadModuleTypeSettingsModal");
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
                "displayValue": getVariMessage([this.lang], 'ALL_MATCHING_BUSINESS_UNIT'),
                "displayKey": 'A'
            },
        ];
    }

}