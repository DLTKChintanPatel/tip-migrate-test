import { RouterModule, Router } from '@angular/router';
'use strict';
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConsumableTransactionCommonController } from './consumableTransactionCommon.controller';
import { ConsumableTransactionDomain } from './consumableTransaction.domain';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ConsumableTransactionService } from './consumableTransaction.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import { GtTypeGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeGetRequestDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { hideModal, showModal } from '../../../../../utils/htmlComponentUtils';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { ConsumableInventoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/consumableInventoryFindForm/consumableInventoryFindForm.component';
import { GtInventory } from 'src/sm_client/app/common/dataservice/domain/gtInventory.model';
import { FindFormLoginIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model';
import { ValidatePasswordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePasswordRequestDTO.model';
import { GtInventoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtInventoryListRequestDTO.model';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'consumable-transaction',
    templateUrl: './consumableTransaction.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LoginIdFindFormComponent,
        ConsumableInventoryFindFormComponent,
        CapitalizeDirective
    ],
})

export class ConsumableTransaction extends ConsumableTransactionCommonController  implements OnInit, OnDestroy, AfterViewInit {

    duplicateFound: Boolean;
    multiSelectItemNumber: Boolean;

    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(ConsumableInventoryFindFormComponent) consumableInventoryFindFormComponent: ConsumableInventoryFindFormComponent;
    
    constructor(consumableTransactionDomain: ConsumableTransactionDomain, angularDataService: AngularDataService, consumableTransactionService: ConsumableTransactionService,
        tipSharedService: TipSharedService, protected router: Router) {
        super("consumableTransaction", consumableTransactionDomain, tipSharedService, consumableTransactionService, router);
        this.angularDataService = angularDataService;
        this.domain = consumableTransactionDomain;
        this.vari = this.angularDataService.returnLanguage();
        this.userData = this.angularDataService.getUser().getUserData();
        this.consumableTransactionService = consumableTransactionService;
        this.domain.stateChanging = false;

        if (this.userData.gtData) {
            this.domain.gtPwAdmin = this.userData.gtData.gtPwadmin;
        }
    }

    ngOnInit(): void {
        super.onInit();

        this.getGtType();
    }

    ngAfterViewInit() {

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getGtType() {
        let params: GtTypeGetRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "gtType":       this.userData.gtData.gtype
        };
        this.consumableTransactionService.getGtType(params).subscribe(data => {
            this.domain.gtSetup = data.gtType;
            this.doFocus('requestingEmployee');
        });
    }

    requestEmployeeChanged() {
        this.domain.requestingEmployee = {};
        this.domain.invalidPassword = true;
        this.domain.header = {
            ...this.domain.header,
            "firstName": '',
            "lastName":  '',
            "deptNum":   '',
            "workShift": ''
        };
    }

    openLoginIdFindForm() {
        this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormGridClickOK(rowData: LoginIdFindFormEvent) {
        if (rowData) {
            this.domain.header = {
                ...rowData[0]
            };
            this.getRequestEmployee();
        }
    }

    getRequestEmployee() {
        if (this.domain.header.loginId) {
            if (this.domain.stateChanging) {
                return;
            } else if (this.domain.requestingEmployee.loginId == this.domain.header.loginId) {
                this.domain.header = {
                    ...this.domain.requestingEmployee
                };
                if (this.domain.invalidPassword) {
                    this.promptForPassword();
                }
            } else {
                let params: FindFormLoginIdRequestDTO = {
                    "loginId":      this.domain.header.loginId,
                    "businessUnit": this.userData.businessUnit
                };
                this.consumableTransactionService.getLoginIdList(params).subscribe(data => {
                    if (data && data.message) {
                        this.showWarningMessage(data.message);
                    } else if (!data.loginIdList || data.loginIdList.length == 0) {
                        this.domain.requestingEmployee = {};
                        this.validateEmployee(false);
                    } else {
                        this.domain.requestingEmployee = data.loginIdList[0];
                        this.domain.header = {
                            ...this.domain.requestingEmployee
                        };
                        this.validateEmployee(false);
                        if (this.domain.requestingEmployee.loginId) {
                            this.promptForPassword();
                        }
                    }
                });
            }
        }
    }

    promptForPassword() {
        if (this.domain.gtSetup.promptPasswd == 'T' && this.userData.loginId != this.domain.requestingEmployee.loginId) {
            showModal("#authenticationModal");
        }
    }

    validatePassword() {
        let params: ValidatePasswordRequestDTO = {
            "loginId":  this.domain.requestingEmployee.loginId,
            "password": this.domain.requestingEmployee.password
        };
        this.consumableTransactionService.validatePassword(params).subscribe(data => {
            hideModal("#authenticationModal");
            let warningMessage: string = '';
            if (data && data.message) {
                warningMessage = data.message;
            } else if (data && !data.isValid) {
                warningMessage = "PLEASE_ENTER_A_VALID_LOGIN_PASSWORD_COMBINATION";
            } else {
                this.domain.invalidPassword = false;
            }
            if (!isNullOrEmpty(warningMessage)) {
                this.domain.requestingEmployee.password = null;
                this.showWarningMessage(warningMessage).then(() => {
                    showModal("#authenticationModal");
                });
            }
        });
    }

    closePasswordValidationModal() {
        hideModal("#authenticationModal");
        this.doFocus('requestingEmployee');
    }

    openConsumableInventoryFindForm(selectMultiple) {
        this.multiSelectItemNumber = selectMultiple;
        this.consumableInventoryFindFormComponent.showFindForm(selectMultiple);
    }

    consumableInventoryFindFormGridClickOK(rows: GtInventory[]) {
        this.duplicateFound = false;
        if (this.multiSelectItemNumber) {
            rows.forEach(row => {
                this.addItemInList(row);
            });
        } else {
            this.addItemInList(rows[0]);
        }
        if (this.duplicateFound) {
            this.showWarningMessage("DUPLICATE_CONSUMABLE_TRANSACTION");
        }
        this.domain.dispatchEvent('TRANSACTIONS_ADDED');
    }

    keypressOnItemNumber(keyEvent) {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            this.createRecord();
            this.domain.header.itemNumber = "";
            this.doFocus('consumableItem');
        }
    }

    allowCreate() {
        return this.domain.header.itemNumber && this.domain.header.itemNumber.length;
    }

    createRecord() {
        if (!isNullOrEmpty(this.domain.header.itemNumber)) {
            let params: GtInventoryListRequestDTO = {
                "itemNumber":   this.domain.header.itemNumber,
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.consumableTransactionService.getConsumableInventoryList(params).subscribe(data => {
                if (data && data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    if (data && data.consumableInventoryList && data.consumableInventoryList.length == 0) {
                        this.showWarningMessage("ENTER_VALID_CONSUMABLE_ITEM");
                    } else {
                        this.duplicateFound = false;
                        this.addItemInList(data.consumableInventoryList[0]);
                        if (this.duplicateFound) {
                            this.showWarningMessage("DUPLICATE_CONSUMABLE_TRANSACTION");
                        }
                        this.domain.dispatchEvent('TRANSACTIONS_ADDED');
                    }
                }
            });
        }
    }

    addItemInList(row) {
        let obj = this.domain.originalGridData.find(data => data.itemNumber == row.itemNumber);
        if (obj) {
            this.duplicateFound = true;
        } else {
            row.transQty = Math.min(row.qtyOnHand, 1);
            this.domain.originalGridData.push(lodash.clone(row));
            this.domain.gridDataResults.push(lodash.clone(row));
        }
    }

    //setRecordAfterSortOrFilterChanged() {
    //    this.domain.currentRecordIndex = this.getIndexFromList(this.domain.gridDataResults, this.domain.currentSelectedRecord);
    //    if (this.domain.currentRecordIndex == -1) {
    //        if (this.domain.gridDataResults.length > 0) {
    //            this.domain.currentRecordIndex = 0;
    //            this.setRecord(this.domain.gridDataResults[0]);
    //        } else {
    //            this.clearGridSelection();
    //        }
    //    }
    //    this.updateGridRow();
    //}

    //getEditorConfig() {
    //    let editorConfig = this.getDefaultHtmlEditorConfig();
    //    editorConfig.height = 200;
    //    editorConfig.readOnly = !this.getEditAccess();
    //    editorConfig.bindingOptions = {
    //        "value":    'vm.domain.info.comments',
    //        "disabled": 'false'
    //    };
    //    return editorConfig;
    //}

    cleanup(eventType?: string) {
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (this.domain.originalGridData && this.domain.originalGridData.length > 0 && this.name != 'consumableTransaction') {
                    this.showWarningMessage('SAVE_DATA_WARNING');
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
