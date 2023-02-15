'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CommonCalibrationService } from './commonCalibration.svc';
import { CommonCalibrationDomain } from './commonCalibration.domain';
import { CommonCalibrationCommonController } from './commonCalibrationCommon.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { GtCommCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritRequestDTO.model';
import { DefaultListsForCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defaultListsForCriteriaRequestDTO.model';
import { removeHeadAndBodyTagsFromHTML } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';

@Component({
    selector: 'common-calibration',
    templateUrl: './commonCalibration.html'
})
export class CommonCalibrationComponent extends CommonCalibrationCommonController  implements OnInit, OnDestroy {
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    
    constructor(commonCalibrationService: CommonCalibrationService, domain: CommonCalibrationDomain, tipSharedService: TipSharedService) {
        super('commonCalibration', domain, commonCalibrationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.loadDescriptionListsData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadDescriptionListsData(): void {
        this.domain.skillLevelList = [];
        this.domain.classCodeList = [];
        let params: DefaultListsForCriteriaRequestDTO = {
            "appliesToModule": "GT"
        };
        this.commonCalibrationService.getDescriptionListsData(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.classCodeList = data.classCodeList;
                this.domain.skillLevelList = data.skillLevelList;
            }
        });
    }

    deleteSelectedRecord() {
        let params: GtCommCritRequestDTO = {
            "critCode":     this.domain.currentSelectedRecord.critCode,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.commonCalibrationService.deleteCommonCalibration(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.headerButtonRowComponent.removeFromGrid();
            }
        });
    }
}