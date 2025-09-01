// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmProcessService } from '../../dmProcess.service';
import { DmProcessDomain } from '../../dmProcess.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DmProcessCommonController } from '../../dmProcessCommon.controller';
import { GDmVendorRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDmVendorRelRequestDTO.model';
import { GDmVendorRel } from 'src/sm_client/app/common/dataservice/domain/gDmVendorRel.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { DmAssociatedCustomerService } from './dmAssociatedCustomers.service';
import { DmCustomersDTO } from 'src/sm_client/app/common/dataservice/dto/dmCustomersDTO.model';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { FindFormCustomerRequestDTO } from 'src/sm_client/app/common/dataservice/dto/FindFormCustomerRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { FindFormCustomerResponseDTO } from 'src/sm_client/app/common/dataservice/dto/FindFormCustomerResponseDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GDmCustomerRelRequestDTO } from 'src/sm_client/app/common/dataservice/domain/gDmCustomerRelRequestDTO.model';
import { GDmCustomerRel } from 'src/sm_client/app/common/dataservice/domain/gDmCustomerRel.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';

@Component({
    selector: 'dm-associated-customers',
    templateUrl: './dmAssociatedCustomers.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],})
export class DmAssociatedCustomers extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<DmCustomersDTO, DmProcessDomain, DmAssociatedCustomerService> {

    domain: DmProcessDomain;
    relationService: DmAssociatedCustomerService;
    selectedRelationIndex: number;
    selectedRelation: DmCustomersDTO;
    selectedRelationOriginalData: DmCustomersDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: DmCustomersDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<DmCustomersDTO>;
    gridContainer: string;
    gridContainerGenericName: string;
    stateName: string;
    todayDate: Date;
    @ViewChild("dmAssociatedCustomerGrid") dataGrid: GridComponent;
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(element);
    }

    constructor(relationService: DmAssociatedCustomerService, DmProcessDomain: DmProcessDomain, dmProcessService: DmProcessService, tipSharedService: TipSharedService, notificationService: NotificationService, private router: Router) {
        super("dmAssociatedCustomers", DmProcessDomain, tipSharedService, dmProcessService, notificationService);
        this.relationService = relationService;
        this.domain = DmProcessDomain;
        this.todayDate = new Date();
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = "dmAssociatedCustomers";
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "SELECTED_ROW_CHANGED", () => {
            this.router.navigate([this.navigationService.getRouteForState(this.stateName)], { queryParams: {}, { "reload": this.stateName } }).then(() => window.location.reload());
        });

        super.recordLockCheck();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess(): void {
        if (this.userData.menuAccessMap.DMtsEvaluation659 && this.userData.menuAccessMap.DMtsEvaluation659.accessType == 'E' &&
            this.domain.dmData && this.domain.dmData.dmRecord && this.checkStatus() &&
            this.domain.screenViewOnly == false && this.hasTypeEditAccess()) {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    checkStatus(){
        return !(this.domain.dmData.dmRecord.dmStatus === "WA" || this.domain.dmData.dmRecord.dmStatus === "OBS" || this.domain.dmData.dmRecord.dmStatus === "VD");
    }

    loadGridData(): void {
        this.gridData = this.relationService.getRelationRecordList();
    }

    getGridConfig(): TipGridConfig<DmCustomersDTO> {
        let gridColumns = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<DmCustomersDTO,
            DmProcessDomain, DmAssociatedCustomerService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
            } else {
                this.disableDeleteButton = false;
            }
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        // Remove if not necessary
        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == 'siteId') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.siteId = args.value;
                    this.domain.relationDataEdited = true;
                    let customerNumber = e.row.data.customerNumber;
                    let siteId = e.row.data.siteId;
                    this.getCustomerAndSite(customerNumber, siteId).then(customer => {
                        this.setAssociateFieldsFromCustomer(e.row.data, customer, !siteId);
                    });
                };
            }else if(e.dataField == 'notification'){
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    if(args.value == true){
                        e.row.data.notification = 'T';
                    }else{
                        e.row.data.notification = 'F';
                    }
                    this.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    getCustomerAndSite(customerNumber: string, siteId: number): Promise<FindFormCustomerResponseDTO> {
        if (!customerNumber) {
            return Promise.resolve(null);
        }

        let params: FindFormCustomerRequestDTO = {
            "customer":           customerNumber,
            "siteId":             siteId,
            "businessUnit":       this.userData.businessUnit,
            "siteIdSpecificSite": true
        };
        return firstValueFrom(this.tipSharedService.angularDataService.getCustomerList(params))
            .then(data => {
                return (data.customerList && data.customerList.length > 0) ? data.customerList[0] : null;
            });
    }

    setAssociateFieldsFromCustomer(row: DmCustomersDTO, customer: FindFormCustomerResponseDTO, ignoreAssociatedSiteFields: boolean): void {
        if (customer) {
            row.customerName = customer.customerName;
            if (!ignoreAssociatedSiteFields) {
                row.institution = customer.institution;
                row.state = customer.state;
                row.address1 = customer.address1;
                row.address2 = customer.address2;
                row.address3 = customer.address3;
                row.address4 = customer.address4;
            } else {
                row.institution = null;
                row.state = null;
                row.address1 = null;
                row.address2 = null;
                row.address3 = null;
                row.address4 = null;
            }
            row.dateModified = dateToFrmtDate(this.todayDate);
            row.whoModified = this.userData.loginId;
        } else {
            row.customerName = null;
            row.customerPk = null;
            row.institution = null;
            row.state = null;
            row.address1 = null;
            row.address2 = null;
            row.address3 = null;
            row.address4 = null;
            row.dateModified = dateToFrmtDate(this.todayDate);
            row.whoModified = this.userData.loginId;
        }
    }

    showFindFormEllipsis(data: DmCustomersDTO): boolean {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: DmCustomersDTO = {
            "dmDocumentPk":   null,
            "customerNumber": null,
            "customerPk":     null,
            "customerName":   null,
            "whoModified":    null,
            "dateModified":   null,
            "siteId":         null,
            "institution":    null,
            "state":          null,
            "address1":       null,
            "address2":       null,
            "address3":       null,
            "address4":       null,
            "businessUnit":   this.userData.businessUnit,
            "notification":   "T",
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    cancelRelationChanges(): void {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
    }

    saveRelationChanges(): void {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.saveEditData().then(() => {
            let dataToSave = [];
            let list: GDmCustomerRel = {
                "dmDocumentPk": this.gridData[this.selectedRelationIndex].dmDocumentPk,
                "siteId":       this.gridData[this.selectedRelationIndex].siteId,
                "businessUnit": this.userData.businessUnit,
                "customer":     this.gridData[this.selectedRelationIndex].customerNumber,
                "notification": this.gridData[this.selectedRelationIndex].notification,
            };
            dataToSave.push(list);
            if (dataToSave.length > 0) {
                let params: GDmCustomerRelRequestDTO = {
                    "dmDocumentPk":      this.domain.dmData.dmRecord.dmDocumentPk,
                    "dmCustomerRelList": lodash.cloneDeep(dataToSave),
                    "businessUnit":     this.userData.businessUnit,
                    "dmsn":            this.domain.dmData.dmRecord.dmsn,
                };
                if (params.dmDocumentPk > 0) {
                    this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                        if (data.message) {
                            this.showWarningMessage(data.message);
                        } else {
                            // let index = this.gridData.indexOf(this.selectedRelation);
                            // if(index != -1) {
                            //     this.gridData[index] = data.caTypeTaskPlanTempRelRecord;
                            // }
                            this.gridData[this.selectedRelationIndex].whoModified = this.userData.loginId,
                            this.gridData[this.selectedRelationIndex].dateModified = dateToFrmtDate(this.todayDate),
                            this.isCreatingNewRelation = false;
                            this.domain.relationDataEdited = false;
                            this.domain.dmData.customers = lodash.cloneDeep(this.gridData);
                            this.domain.dmData.dmNotoficationsList = data.dmNotifications;
                            this.domain.makeDmCopy();
                        }
                    });
                } else {
                    this.showWarningMessage("ENTER_VALID_DOCUMENT_NUMBER");
                }
            } else {
                this.showWarningMessage("ENTER_VALID_DOCUMENT_NUMBER");
            }
        });
    }

    openDeleteRelationConfirmation(): void {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation(): void {
        let params: GDmCustomerRel = {
            "dmDocumentPk":     this.domain.dmData.dmRecord.dmDocumentPk,
            "gCustomerPk":      this.gridData[this.selectedRelationIndex].gcustomerPk,
            "siteId":           this.gridData[this.selectedRelationIndex].siteId,
            "businessUnit":     this.userData.businessUnit,
            "whoModified":      this.userData.loginId,
            "dateModified":     dateToFrmtDate(this.todayDate),
            "dmsn":            this.domain.dmData.dmRecord.dmsn,
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (!data.success) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if(data.dmNotifications){
                    this.domain.dmData.dmNotoficationsList = data.dmNotifications;
                }
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid(): void {
        if (this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    if (this.gridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
        this.domain.dmData.customers = lodash.cloneDeep(this.gridData);
        this.domain.makeDmCopy();
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                if (transitionInfo) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving =  transitionInfo.goingToState;
                        //added because state reload is used on cancel changes
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.router.navigate([this.navigationService.getRouteForState(this.goingToStateWithoutSaving)]);
                                    }
                                }
                            });
                        return false;
                    }
                }
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!transitionInfo.goingToState.includes("dmprocess") || transitionInfo.goingToState.includes("dmprocess.dmlist")) {
                    this.unlockDocument();
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
        }
        return true;
    }

    customerChanged(e: ValueChangedEvent): void {
        this.selectedRelation.customerNumber = e.value.toUpperCase();
        this.domain.relationDataEdited = true;
    }

    openCustomerFindForm() {
        this.customerFindForm.loadComponent().then(element => element.showFindForm());
    }

    customerFindFormGridClickOK(res: CustomerFindFormEvent) {
        this.gridData[this.selectedRelationIndex].customerNumber = res[0].customer;
        this.gridData[this.selectedRelationIndex].customerName = res[0].customerName;
        this.gridData[this.selectedRelationIndex].siteId = res[0].siteId;
        this.gridData[this.selectedRelationIndex].institution = res[0].institution;
        this.gridData[this.selectedRelationIndex].state = res[0].state;
        this.gridData[this.selectedRelationIndex].address1 = res[0].address1;
        this.gridData[this.selectedRelationIndex].address2 = res[0].address2;
        this.gridData[this.selectedRelationIndex].address3 = res[0].address3;
        this.gridData[this.selectedRelationIndex].address4 = res[0].address4;
        this.gridData[this.selectedRelationIndex].dateModified = dateToFrmtDate(this.todayDate);
        this.gridData[this.selectedRelationIndex].whoModified = this.userData.loginId;
        this.domain.relationDataEdited = true;
    }
}
