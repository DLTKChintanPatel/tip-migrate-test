import { Component, viewChild, ChangeDetectionStrategy, signal} from '@angular/core';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CaEscalationQueryService } from './caEscalationQuery.service';
import {CaEscalationDomain} from '../caEscalation.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CaType } from 'src/sm_client/app/common/dataservice/domain/caType.model';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { CorrectiveActionFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';

@Component({
	selector: 'ca-escalation-query',
	templateUrl: './caEscalationQuery.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        TipDateFieldComponent,
        FormsModule,
        CommonModule,
        GenericCodeMaintenanceQueryComponent,
        CorrectiveActionFindFormComponent,
        GenericCodeMaintenanceQueryButtonRowComponent
    ]
})
export class CaEscalationQuery extends BaseComponentController {
    domain: CaEscalationDomain;
    caNumberMRUValues = signal<any>(null);
    queryComponent = viewChild(GenericCodeMaintenanceQueryComponent);
    correctiveActionFindFormComponent = viewChild(CorrectiveActionFindFormComponent);

    constructor(private caEscalationQueryService: CaEscalationQueryService,
        caEscalationDomain: CaEscalationDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("caEscalationQuery",  tipSharedService.angularDataService, navigationService, caEscalationDomain, tipSharedService, router);

        this.angularDataService = tipSharedService.angularDataService;
        this.domain = caEscalationDomain;
        this.domain.queryData.selectedStatus = [ "NEW", "WCA", "WA", "WFL", "WCL" ];
    }

    ngOnInit(): void {
        super.onInit();
        this.getCaTypeList();
        this.caNumberMRUValues.set(this.angularDataService.getMRUList("caNumberMRU"));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getfullDescription(item: CaType) {
        return item.type + (item.typeDesc ? ' - ' + item.typeDesc : "");
    }

    getCaTypeList() {
        if (!this.domain.caTypeList().length) {
            let request = {
                "businessUnit": this.userData.businessUnit
            };
            this.caEscalationQueryService.getCaTypeCurrentList(request)
                .subscribe(data => {
                    if (data.message) {
                        let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.caTypeList.set(data.caTypeList ? data.caTypeList : []);
                    }
                });
        }
    }

    queryDataClicked(){
        const queryData = this.domain.queryData;
        if (!queryData.selectedStatus) {
            let warningMessage = this.lang().SELECT_AT_LEAST_ONE_STATUS;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if (queryData.canumber) {
            this.angularDataService.addMRUEntry('caNumberMRU', queryData.canumber);
        }
        let params = {
            "selectedCaType":      queryData.caType ? queryData.caType : null,
            "canumber":            queryData.canumber ? queryData.canumber : null,
            "nextEscDate":         queryData.nextEscDate ? dateToFrmtDate(queryData.nextEscDate) : null,
            "businessUnit":        this.userData.businessUnit,
            "selectedNcStatus":    queryData.selectedStatus,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };
        this.caEscalationQueryService.getCaListForEsca(params)
            .subscribe( data => {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.caList;
                    this.domain.setCurrentGridResults(data.caList);
                    this.prepareDateFieldsForUi();
                    this.domain.setCurrentRecordIndex(0);
                    this.domain.setCurrentSelectedRecord({});
                    this.queryComponent()?.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    prepareDateFieldsForUi() {
        const gridData = this.domain.originalGridData;
        gridData.forEach(record => {
            this.domain.dateFields.forEach(dateField => {
                record[dateField] = dateToFrmtDateYyyyMmDd(record[dateField]);
            });
        });
        this.domain.originalGridData = gridData;
    }

    selectAllOpenStatus() {
        if (!this.domain.allOpenStatusSelected()) {
            this.domain.queryData.selectedStatus = [ "NEW", "WCA", "WA", "WFL", "WCL" ];
            this.domain.allOpenStatusSelected.set(true);
        } else {
            this.domain.queryData.selectedStatus = [];
            this.domain.allOpenStatusSelected.set(false);
        }
    }

    openCaFindForm() {
        this.correctiveActionFindFormComponent()?.showFindForm();
    }

    findFormOkClicked(rows) {
        this.domain.queryData.canumber = rows[0].canumber;
    }

    // Generic update function for query data
    onQueryDataChange(property: string, event: any): void {
        this.domain.queryData[property] = event;
    }

    // Update for date field value changes
    onDateValueChange(property: string, event: any): void {
        this.domain.queryData[property] = event;
    }
}
