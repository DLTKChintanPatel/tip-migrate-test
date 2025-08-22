// LINT_TAG A115B87E2FE1B6C8945C12202E2B718AF5E912C43E33BB1C3EB0E609C8EB10C1
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { OnInit, OnDestroy, Component, ViewChild } from '@angular/core';
import { SaveOrUpdateSrLetterDistributionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOrUpdateSrLetterDistributionRequestDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { LetterDistributionDomain, LetterDistributionGridDataType } from './letterDistribution.domain';
import { LetterDistributionService } from './letterDistribution.svc';
import { LetterDistributionCommonController } from './letterDistributionCommon.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
    selector: 'letter-distribution',
    templateUrl: './letterDistribution.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
})
export class LetterDistributionComponent extends LetterDistributionCommonController implements OnInit, OnDestroy {
    letterDistributionService: LetterDistributionService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    constructor(letterDistributionDomain: LetterDistributionDomain, letterDistributionService: LetterDistributionService, tipSharedService: TipSharedService) {
        super("letterdistribution", letterDistributionDomain, letterDistributionService, tipSharedService);
        this.letterDistributionService = letterDistributionService;
    }

    ngOnInit(): void {
        super.onInit();
        this.getSetupData();
        if (this.userData.restrictSupplier) {
            this.domain.setViewOnly(true);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getSetupData() {
        let params = this.getParamBase();
        this.letterDistributionService.getLetterSetupTypes(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    this.navigationService.goToState('error', { "data": data.message });
                }
                this.domain.letterSetupTypeList = data.letterSetupList;
                // TODO: Fix hlog usage - $log.info('RESULTS: ', this.domain.letterSetupTypeList);
                this.domain.letterSetupTypeList.sort((a, b) => (a.configName > b.configName) ? 1 : -1);
            });

        this.letterDistributionService.getSupplierTypeList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    this.navigationService.goToState('error', { "data": data.message });
                }
                this.domain.supplierTypeList = data.srVendorTypeList;
                // TODO: Fix hlog usage - $log.info('RESULTS: ', this.domain.supplierTypeList);

                let blankSupplierType = this.domain.supplierTypeList.find(item => item.vendorType == "" && item.vendorTypeDesc == "");
                if (this.objectIsEmpty(blankSupplierType)) {
                    this.domain.supplierTypeList.push({ "vendorType": "", "vendorTypeDesc": "" });
                }

                this.domain.supplierTypeList.sort((a, b) => (a.vendorTypeDesc > b.vendorTypeDesc) ? 1 : -1);
                this.domain.queryData.supplierType = this.domain.supplierTypeList[0];
            });

        this.letterDistributionService.getsrCategoryList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    this.navigationService.goToState('error', { "data": data.message });
                }
                this.domain.srCategoryList = data.srCategoryList;
                // TODO: Fix hlog usage - $log.info('RESULTS: ', this.domain.srCategoryList);
                this.domain.srCategoryList.push({ "srCategory": "" });
                this.domain.srCategoryList.sort((a, b) => (a.srCategory > b.srCategory) ? 1 : -1);
            });
    }

    getParamBase() {
        return {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "moduleType":   "SR"
        };
    }

    reactivateSelectedRecord() {
        let warningMessage = this.getVariMessage('REACTIVATE_CONFIRMATION_MESSAGE');
        warningMessage = warningMessage.replace("%1%", this.getVariMessage('LETTER_DISTRIBUTION'));
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    let params: SaveOrUpdateSrLetterDistributionRequestDTO = {
                        "srLetterDistributionRecord": {
                            ...this.domain.currentSelectedRecord,
                            "rStatus": "A"
                        },
                        "isNew": false
                    };

                    this.letterDistributionService.deleteOrReactivateLetterDistributionRecord(params).subscribe(data => {
                        if (data.message) {
                            let warningMessage = this.getVariMessage(data.message);
                            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.headerButtonRowComponent.removeFromGrid();
                        }
                    });
                }
            });
    }

    deleteSelectedRecord() {
        let deletedRecord = this.domain.currentSelectedRecord;
        deletedRecord = this.checkRecordDropdowns(deletedRecord);

        let params: SaveOrUpdateSrLetterDistributionRequestDTO = {
            "srLetterDistributionRecord": {
                ...deletedRecord,
                "rStatus": "I"
            },
            "isNew": false
        };

        this.letterDistributionService.deleteOrReactivateLetterDistributionRecord(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.headerButtonRowComponent.removeFromGrid();
            }
        });
    }

    checkRecordDropdowns(deletedRecord: LetterDistributionGridDataType) {
        if (deletedRecord.srCategory === null) {
            deletedRecord.srCategory = "";
        } else {
            deletedRecord.srCategory = deletedRecord.srCategoryObj ? deletedRecord.srCategoryObj.srCategory : deletedRecord.srCategory;
        }

        if (deletedRecord.setupType === null) {
            deletedRecord.setupType = "";
        } else {
            deletedRecord.setupType = deletedRecord.srCategoryObj ? deletedRecord.setupTypeObj.configName : deletedRecord.setupType;
        }

        if (deletedRecord.supplierType === null) {
            deletedRecord.supplierType = "";
        } else {
            deletedRecord.supplierType = deletedRecord.srCategoryObj ? deletedRecord.supplierTypeObj.vendorType : deletedRecord.supplierType;
        }

        return deletedRecord;
    }
}
