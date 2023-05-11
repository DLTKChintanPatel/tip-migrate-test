import { Component, ElementRef, Input, OnInit, ViewChild } from "@angular/core";
import { getVariMessage } from '../../utils/tipUtils';
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';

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

    type?: string;
    module: string;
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
        this.type = null;
    }

    ModalOkClicked() {
        console.log(this.selectedExportOption, this.type, this.module);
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