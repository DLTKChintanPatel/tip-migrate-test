'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TransactionLogQueryService } from './transactionLogQuery.service';
import {TransactionLogDomain} from '../transactionLog.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS } from '../../../../../../components/common/enums-angular';
import BaseComponentController from '../../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { GTransactLogRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTransactLogRequestDTO.model';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
	selector: 'transaction-log-query',
	templateUrl: './transactionLogQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    LoginIdFindFormModule,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    TipDateFieldComponent,
    LoginIdFindFormComponent
  ],
    
  })
export class TransactionLogQuery extends BaseComponentController implements OnInit, OnDestroy {
    transactionLogQueryService: TransactionLogQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TransactionLogDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    transactionType: string[];

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindForm: LoginIdFindFormComponent;

    constructor(transactionLogQueryService: TransactionLogQueryService, angularDataService: AngularDataService, 
        transactionLogDomain: TransactionLogDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("transactionLogQuery", angularDataService, navigationService, transactionLogDomain, tipSharedService);
        
        this.transactionLogQueryService = transactionLogQueryService;
        this.angularDataService = angularDataService;
        this.domain = transactionLogDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.transactionType = ["", "Internal", "Supplier"];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        fillUpFromToDatesIfNull(this.domain.queryData, "fromDate", "toDate");
        if (this.validateDates(this.domain.queryData.fromDate, this.domain.queryData.toDate, '#transactionLogQuery1')) {
            let params : GTransactLogRequestDTO = {
                loginId: this.domain.queryData.loginId,
                businessUnit: this.userData.businessUnit,
                fromDate: this.domain.queryData.fromDate,
                toDate: this.domain.queryData.toDate,
                //fromDate: this.dateTimeConvertion(this.domain.queryData.fromDate),
                //toDate: this.dateTimeConvertion(this.domain.queryData.toDate),
                userType: this.domain.queryData.userType
            };
            this.transactionLogQueryService.getGTransactLog(params).subscribe(data => {
                if(data.message) {
                    // ADD A WARNING MESSAGE
                } else {
                    this.domain.originalGridData = data.gtransactLogList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
        }
    }

    dateTimeConvertion(dateObj) {
        if (dateObj) {
            var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
            let d = dateObj;
            let year = d.getFullYear();
            let mnth = months[d.getMonth() + 1];
            let dat = d.getDate();
            let date = String(dat + '-' + mnth + '-' + year);
            return date;
        } else {
            return null;
        }
    }

    lookupAssignedTo() {
        this.loginIdFindForm.showFindForm();
    }

    loginIdFindFormGridClickOK(data) {
        this.domain.queryData.loginId = data[0].loginId;
    }

    validateDates(dateFrom, dateTo, focusId) {
        if (this.validateDateRange(dateFrom, dateTo) < 0) {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $(focusId).trigger('focus');
            });
            return false;
        }
        return true;
    }

}
