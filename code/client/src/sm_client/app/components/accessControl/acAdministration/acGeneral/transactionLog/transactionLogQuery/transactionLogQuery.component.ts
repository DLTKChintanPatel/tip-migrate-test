// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';
import { TransactionLogQueryService } from './transactionLogQuery.service';
import {TransactionLogDomain} from '../transactionLog.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../../../components/common/enums-angular';
import BaseComponentController from '../../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GTransactLogRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTransactLogRequestDTO.model';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { validateDateYear } from 'src/sm_client/app/utils/dateUtils';

@Component({
	selector: 'transaction-log-query',
	templateUrl: './transactionLogQuery.html'
  })
export class TransactionLogQuery extends BaseComponentController implements OnInit, OnDestroy {
    transactionLogQueryService: TransactionLogQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TransactionLogDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    transactionType: string[];
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindForm: LoginIdFindFormComponent;

    constructor(transactionLogQueryService: TransactionLogQueryService, angularDataService: AngularDataService, 
        transactionLogDomain: TransactionLogDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("transactionLogQuery", angularDataService, uiRouter, transactionLogDomain, tipSharedService);
        
        this.transactionLogQueryService = transactionLogQueryService;
        this.angularDataService = angularDataService;
        this.domain = transactionLogDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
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
        // Validate date inputs using the shared date validation function
        if (this.domain.queryData.fromDate) {
            const validation = validateDateYear(this.domain.queryData.fromDate);
            if (!validation.isValid) {
                let warningMessage = this.vari[0]['INVALID_DATE_YEAR'] ? 
                    this.vari[0]['INVALID_DATE_YEAR'] : 
                    validation.errorMessage;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        
        if (this.domain.queryData.toDate) {
            const validation = validateDateYear(this.domain.queryData.toDate);
            if (!validation.isValid) {
                let warningMessage = this.vari[0]['INVALID_DATE_YEAR'] ? 
                    this.vari[0]['INVALID_DATE_YEAR'] : 
                    validation.errorMessage;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        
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

}
