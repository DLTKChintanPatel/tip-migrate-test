// LINT_TAG 9398B18F0EF4439CAD24BAA026FF1ECAEC39CD25A332FE47DF5EC0FBC5D5C302
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import BaseComponentController from '../../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { IssuedToUpdateService } from './issuedToUpdate.service';
import { FindFormLoginIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model';
import { GtIssuedToUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtIssuedToUpdateRequestDTO.model';
import { GtToolUseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolUseRequestDTO.model';
import { GtTypeGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeGetRequestDTO.model';
import { ValidatePasswordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePasswordRequestDTO.model';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { hideModal, showModal } from '../../../../../utils/htmlComponentUtils';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { GtMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { NavigationService } from '../../../../../services/navigation.service';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@Component({
	selector: 'issued-to-update',
	templateUrl: './issuedToUpdate.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        WorkOrderFindFormComponent,
        LoginIdFindFormComponent,
        AssetNumberFindFormComponent,
        WorkCenterFindFormComponent,
        LocationFindFormComponent,
        ProgramFindFormComponent,
        FactoryFindFormComponent
    ],    
})

export class IssuedToUpdate extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    issuedToUpdateService: IssuedToUpdateService;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    domain: any;
    record: any[];
    viewOnly: Boolean;
    selectTool: Boolean;
    invalidHeader: Boolean;
    requestingEmployee: any;
    workOrderMRUValues: string[];
    workCenterMRUValues: string[];
    fieldLabels: any;
    loginIdFindFormClicked: boolean = false;

    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(AssetNumberFindFormComponent) assetNumberFindFormComponent: AssetNumberFindFormComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent : WorkOrderFindFormComponent;
    @ViewChild(WorkCenterFindFormComponent) workCenterFindFormComponent: WorkCenterFindFormComponent;
    @ViewChild(LocationFindFormComponent) locationFindFormComponent : LocationFindFormComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindFormComponent : FactoryFindFormComponent;
    @ViewChild(ProgramFindFormComponent) programFindFormComponent : ProgramFindFormComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;

    constructor(issuedToUpdateService: IssuedToUpdateService, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super('issuedToUpdate', angularDataService, navigationService, null, tipSharedService);

        this.issuedToUpdateService = issuedToUpdateService;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.userData = this.angularDataService.getUser().getUserData();
    }

    ngOnInit(): void {
        super.onInit();

        this.record = [];
        this.domain = {};
        this.domain.userData = {};
        this.domain.header = {};
        this.checkStockRoom(this.userData);
        this.domain.invalidPassword = true;
        this.domain.header.loginId = this.userData.loginId;
        this.domain.header.firstName = this.userData.firstName;
        this.domain.header.lastName = this.userData.lastName;
        this.domain.header.deptNum = this.userData.deptResp;
        // TODO: workShift isn't available in the userData. Need to populate workShift properly.
        // this.domain.header.workShift = this.userData.workShift;
        this.viewOnly = false;
        if ( this.userData.gtData.gtAccessMap.GTfrmGtIssuedToUpdate233 && this.userData.gtData.gtAccessMap.GTfrmGtIssuedToUpdate233.accessType != "E") {
            this.viewOnly = true;
        }
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.angularDataService.getMRUList("workCenterMRU");
        this.init();
        this.domain.requestingEmployee = {
            ...this.domain.header
        };
    }

    ngAfterViewInit() {
        this.activate();
        this.setEditorConfig();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    init() {
        this.domain.statusList = [ 'OE' ];
        this.selectTool = false;
        this.domain.gtSetup = {};
        this.requestingEmployee = {};
        this.invalidHeader = true;
        if (objectIsEmpty(this.domain.gtSetup) || this.domain.gtSetup.gtType) {
            this.getGtType();
        }
    }

    activate() {
        this.doFocus("loginId");
    }

    checkStockRoom(userData) {
        if (!userData) {
            userData = this.angularDataService.getUser().getUserData();
        }
        if (userData.gtData && !userData.gtData.gtAccessMap) {
            this.router.navigate([this.navigationService.getRouteForState('app.dashboard')]));
        }
    }

    getRequestEmployee() {
        if(this.loginIdFindFormClicked){
            // do nothing as we are trying to get the employee from the find form
            // but the blur event being triggered as the find form is in  the span element
        } else if (!isNullOrEmpty(this.domain.header.loginId)) {
            let params: FindFormLoginIdRequestDTO = {
                "loginId":      this.domain.header.loginId,
                "businessUnit": this.userData.businessUnit
            };

            this.issuedToUpdateService.getLoginIdList(params).subscribe(data => {
                if (data) {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else if ( !data.loginIdList || data.loginIdList.length == 0) {
                        this.domain.header = {};
                        this.domain.requestingEmployee = {};
                        this.validateEmployee();
                    } else {
                        this.domain.requestingEmployee = data.loginIdList[0];
                        this.domain.header = {
                            ...this.domain.requestingEmployee
                        };
    
                        this.validateEmployee();
                        if (this.domain.requestingEmployee.loginId) {
                            this.promptForPassword();
                        }
                    }
                }
            });
        } else {
            this.validateEmployee();
        }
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

    clearQuery() {
        console.log('clearQuery');
        this.domain.userData = {};
        this.domain.userData.commentsOutText = "";
        this.selectTool = false;
    }

    saveData(warningAccepted: string[] = []) {
        if (this.domain.userData.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.userData.workOrder);
        }
        if (this.domain.userData.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.domain.userData.workCenter);
        }
        let params: GtIssuedToUpdateRequestDTO = {
            "transactionList": [ this.domain.userData ],
            "gtType":          this.userData.gtData.gtype,
            "stockRoom":       this.userData.gtData.stockRoom,
            "employee":        this.domain.header.loginId,
            "warningAccepted": warningAccepted,
            "businessUnit":    this.userData.businessUnit
        };

        this.issuedToUpdateService.saveGtIssuedToUpdate(params).subscribe(result => {
            if (result) {
                if (result.message) {
                    this.showWarningMessage(result.message);
                } else if (!objectIsEmpty(result.failsList)) {
                    this.validateIssuedToUpdateServerSide(result.failsList);
                } else {
                    this.clearQuery();
                }
            }
        });
    }

    validateIssuedToUpdateServerSide(failsList) {
        let mapFieldToTools: any = {};
        let preventList: string[] = [];
        let preventToolList: string[] = [];
        this.fieldLabels = {
            "locationCode": this.vari[0].LOCATION_CODE,
            "workOrder":    this.vari[0].WORK_ORDER,
            "workCenter":   this.vari[0].WORK_CENTER
        };
        for (let tool in failsList) {
            let fails = failsList[tool];
            for (let field in fails) {
                if (fails[field] != this.enums.VALIDATION_TYPE.LOOKUP) {
                    if (!preventList.includes(field)) {
                        preventList.push(field);
                    }
                    if (!preventToolList.includes(tool)) {
                        preventToolList.push(tool);
                    }
                    continue;
                }
                if (!mapFieldToTools[field]) {
                    mapFieldToTools[field] = [];
                }
                mapFieldToTools[field].push(tool);
            }
        }
        if (preventList.length) {
            let message = this.getVariMessage('ENTER_VALID_VARIABLE');
            message = message.replace('%1%', preventList.map(field => this.fieldLabels[field]).join(', '));
            this.showWarningMessage(message).then(res => $('#' + preventList[0] + 'IssuedToUpdateId').focus());
        } else if (Object.keys(mapFieldToTools).length) {
            let failsListTool = Object.keys(mapFieldToTools);
            this.showNextWarningMessage(0, failsListTool, mapFieldToTools);
        }
    }

    showNextWarningMessage(index, failList, mapFieldToTools, acceptedWarnings: string[] = []) {
        if (index == failList.length) {
            this.saveData(acceptedWarnings);
            return;
        }
        let field = failList[index];
        let message = this.getVariMessage('YES_NO_VARIABLE');
        message = message.replace('%1%', this.fieldLabels[field]);
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                acceptedWarnings.push(field);
                this.showNextWarningMessage(index + 1, failList, mapFieldToTools, acceptedWarnings);
            } else {
                $('#' + field + 'IssuedToUpdateId').focus();
            }
        });
    }

    checkAssetNumberValidity() {
        let params: GtMasterRequestDTO = {
            "toolNum":      this.domain.userData.toolNum,
            "businessUnit": this.userData.businessUnit,
            "RStatus":      'A'
        };
        this.issuedToUpdateService.getGTMasterRecord(params).subscribe(data => {
            if (data && !data.toolNum) {
                let message = this.vari[0].PLEASE_ENTER_A_VALID_ASSET_NUMBER_1_BEFORE_CONTINUING;
                message = message.replace('%1%', this.domain.userData.toolNum);
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( res => this.clearQuery());
            } else {
                this.getGtToolUse();
            }
        });
    }

    openLoginIdFindForm() {
        this.loginIdFindFormClicked = true;
        this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormGridClickOK(rowData: LoginIdFindFormEvent) {
        this.loginIdFindFormClicked = false;
        this.domain.header = rowData[0];
        this.domain.requestingEmployee = {
            ...this.domain.header
        };
    }

    loginIdFindFormGridClickCancel() {
        this.loginIdFindFormClicked = false;
        setTimeout(() => {
            this.doFocus("loginId");
        }, 0);
    }

    openAssetNumberFindForm() {
        let statusList = this.domain.statusList;
        let gtData = {
            "readOnly":      this.userData.gtData.gtPwadmin.limitRepairToCurrGtype === 'T',
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
        };
        this.assetNumberFindFormComponent.showFindForm(false, gtData, {
            "statusList": [ ...statusList ]
        });
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        this.domain.userData.toolNum = rows.selectedRows[0].toolNum;
        this.checkAssetNumberValidity();
    }

    openWorkOrderFindForm() {
        this.workOrderFindFormComponent.showFindForm();
    }

    selectWorkOrderFind(rowData: WorkOrderFindFormEvent) {
        this.domain.userData.workOrder = rowData.workOrder;
    }

    openWorkCenterFindForm () {
        this.workCenterFindFormComponent.showFindForm();            
    }

    workCenterFindFormGridClickOK(selectedRows: WorkCenterFindFormEvent) {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0].workCenter) {
            this.domain.userData.workCenter = selectedRows[0].workCenter;
        }
    }

    openLocationFindForm() {
        let findFormParams = {moduleType: "GT"};
        this.locationFindFormComponent.showFindForm(findFormParams);            
    }

    locationFindFormGridClickOK(rowData: LocationFindFormEvent) {
        this.domain.userData.locationCode = rowData[0].locateCode;
    }

    openFactoryFindForm() {
        this.factoryFindFormComponent.showFindForm();            
    }

    factoryFindFormGridClickOK (selectedRows: FactoryFindFormEvent) {
        if (selectedRows && selectedRows[0].factoryCode) {
            this.domain.userData.factoryCode = selectedRows[0].factoryCode;
        }
    }

    openProgramCodeFindForm() {
        this.programFindFormComponent.showFindForm();
    }

    programFindFormGridClickOK(selectedRow: ProgramFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.domain.userData.programCode = selectedRow[0].programCode;
        }
    }

    getGtToolUse() {
        if (this.domain.userData.toolNum != null && this.domain.userData.toolNum != '') {
            let params: GtToolUseRequestDTO = {
                "toolNum":       this.domain.userData.toolNum,
                "gtype":         this.userData.gtData.gtype,
                "toolNumStatus": 'O',
                "businessUnit":  this.userData.businessUnit
            };
            this.issuedToUpdateService.getGtToolUse(params).subscribe(result => {
                if (result) {
                    if (result.message) {
                        this.showWarningMessage(result.message);
                    } else if (result.gtToolUse == null) {
                        let message = this.vari[0].PLEASE_ENTER_A_VALID_ASSET_NUMBER_1_BEFORE_CONTINUING;
                        message = message.replace('%1%', this.domain.userData.toolNum);
                        this.showWarningMessage(message).then(res => this.clearQuery() );
                    } else {
                        let memoParams: MemoRequestDTO = {
                            "moduleType":   "GT",
                            "rStatus":      "A",
                            "businessUnit": this.userData.businessUnit,
                            "mtsn":         result.gtToolUse.toolUseOutMtsn
                        };
                        this.issuedToUpdateService.getMemoText(memoParams).subscribe(res => {
                            if (res && !res.message) {
                                this.domain.userData.commentsOutText = res.text;
                                this.domain.userData.gtToolUsePk = result.gtToolUse.gtToolUsePk;
                                this.domain.userData.locationCode = result.gtToolUse.issuedToLocation;
                                this.domain.userData.factoryCode = result.gtToolUse.factoryCode;
                                this.domain.userData.workCenter = result.gtToolUse.workCenter;
                                this.domain.userData.workOrder = result.gtToolUse.workOrder;
                                this.domain.userData.programCode = result.gtToolUse.programCode;
                                this.domain.userData.custodian = result.gtToolUse.outEmployee;
                                this.domain.userData.gtMasterPk = result.gtMaster.gtMasterPk;
                                this.domain.userData.location = result.gtMaster.location;
                                this.selectTool = true;
                            }
                        });
                    }
                }
            });
        }
    }

    getGtType() {
        let params: GtTypeGetRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "gtType":       this.userData.gtData.gtype
        };
        this.issuedToUpdateService.getGtType(params).subscribe(data => {
            if (data) {
                this.domain.gtSetup = data.gtType;
            }
        });
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    allowCreate() {
        return this.domain.userData.toolNum && this.domain.userData.toolNum.length;
    }

    validateEmployee() {
        if (this.domain.gtSetup.employeeValidateTrans == 'T' && objectIsEmpty(this.domain.requestingEmployee)) {
            this.showWarningMessage('ENTER_VALID_LOGINID').then(res => {
                this.invalidHeaderEmp();
            }).catch(err => {
                this.invalidHeaderEmp();
            });
        } else if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.OFF) {
            this.domain.invalidHeader = false;
        } else if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.NULL_ALLOW && (this.domain.header.loginId == null || this.domain.header.loginId == '')) {
            this.domain.invalidHeader = false;
        } else {
            if (objectIsEmpty(this.domain.requestingEmployee)) {
                if (this.domain.gtSetup.employeeValidate != this.enums.VALIDATION_TYPE.LOOKUP) {
                    this.showWarningMessage('ENTER_VALID_LOGINID').then(res => {
                        this.invalidHeaderEmp();
                    }).catch(err => {
                        this.invalidHeaderEmp();
                    });
                } else {
                    this.messageDialogBoxService.show('THE_REQUESTING_EMPLOYEE_IS_NOT_A_VALID_LOGIN_ID_DO_YOU_WISH_TO_CONTINUE',
                        this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                        if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.domain.invalidHeader = false;
                        } else {
                            this.invalidHeaderEmp();
                        }
                    }).catch(err => {
                        this.invalidHeaderEmp();
                    });
                }
            }
        }
    }

    invalidHeaderEmp() {
        this.domain.invalidHeader = true;
        this.domain.header = {};
        this.domain.requestingEmployee = {};
        this.doFocus("loginId");
    }

    promptForPassword() {
        if (this.domain.gtSetup.employeeValidateTrans == 'T' && this.domain.gtSetup.promptPasswd == 'T' && this.userData.loginId != this.domain.requestingEmployee.loginId) {
            showModal("#authenticationModal");
        }
    }

    validatePassword() {
        let params: ValidatePasswordRequestDTO = {
            "loginId":  this.domain.requestingEmployee.loginId,
            "password": this.domain.requestingEmployee.password
        };

        this.issuedToUpdateService.validatePassword(params).subscribe(data => {
            hideModal("#authenticationModal");
            let warningMessage: any = null;
            if (data && data.message) {
                warningMessage = this.getVariMessage(data.message);
            } else if (data && !data.isValid) {
                warningMessage = this.getVariMessage("PLEASE_ENTER_A_VALID_LOGIN_PASSWORD_COMBINATION");
            } else {
                this.domain.invalidPassword = false;
            }

            if (warningMessage) {
                this.domain.requestingEmployee.password = null;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    this.doFocus("loginId");
                });
            }
        });
    }

    closePasswordValidationModal() {
        hideModal("#authenticationModal");
        this.doFocus("loginId");
    }

    setEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }
}// Missing CommonModule export
