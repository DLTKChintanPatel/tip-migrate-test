import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GageRRCommonController } from "./gageRRCommon.controller";
import { GageRRDomain } from "./gageRR.domain";
import { GageRRService } from "./gageRR.service";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { CustomerFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import { GtToolFamilyResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtToolFamilyResponseDTO.model";
import { AssetFamilyFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component";
import { GageRRDetailsRequestDTO } from "src/sm_client/app/common/dataservice/dto/gageRRDetailsRequestDTO.model";
import { GenericCodeMaintenanceQueryComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import { GtRRValuesDTO } from "src/sm_client/app/common/dataservice/dto/gtRRValuesDTO.model";
import { GtRrDetailsResultsDTO } from "src/sm_client/app/common/dataservice/dto/gtRrDetailsResultsDTO.model";
import { GtRrResults } from "src/sm_client/app/common/dataservice/domain/gtRrResults.model";
import * as lodash from 'lodash';
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { GageRrAnalysisReportRequestDTO } from "src/sm_client/app/common/dataservice/dto/gageRrAnalysisReportRequestDTO";
import { isNullOrUndefined } from "src/sm_client/app/utils/objectUtils";
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
    selector: 'gage-rr',
    templateUrl: './gageRR.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        FormsModule,
        CommonModule,
        CustomerFindFormComponent,
        AssetNumberFindFormComponent,
        AssetFamilyFindFormComponent,
        PartNumberFindFormComponent,
        TipDownloadFileComponent
    ]
})

export class GageRR extends GageRRCommonController implements OnInit, OnDestroy{
    gageRRService: GageRRService;
    angularDataService: AngularDataService;
    domain: GageRRDomain;
    dialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    API_BASE_URL: string;
    processReport: any; 
    customerNumberMRUValues: any[];
    partNumberMRUValues: any[];

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(e: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(e);
    }

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }

    assetFamilyFindForm = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    @ViewChild(AssetFamilyFindFormComponent) set assetFamilyFindFormInit(e: AssetFamilyFindFormComponent) {
        this.assetFamilyFindForm.componentSetter(e);
    }

    constructor(gageRRService: GageRRService, angularDataService: AngularDataService, gageRRDomain: GageRRDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("gageRR", angularDataService, navigationService, gageRRDomain, tipSharedService, router);
        
        this.gageRRService = gageRRService;
        this.angularDataService = angularDataService;
        this.domain = gageRRDomain;
        this.dialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.processReport = {};
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");

        if (!tipSharedService.stateInfoService.getPreviousState().includes("/app/gagerr")) {
            this.domain.clear();
        }

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, (event) => {
            this.saveDataToDb();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, (event) => {
            this.createNewRecord();
        })

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, (event) => {
            this.cancelChanged();
        })

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', (event) => {
        })

        this.subscribeToEventQueueService(this.domain,'tip:logout', ( ) => {
            // TODO: Fix hlog usage - $log.info("GageRRController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (isNullOrUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.viewOnly = this.userData.gtData.gtAccessMap.GTfrmGageRRAnalysis231.accessType == 'E' ? false : true;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    cancelChanged() {
        this.domain.currentSelectedRecord =  this.domain.originalRecord ? lodash.cloneDeep(this.domain.originalRecord) : {};
        this.domain.details = this.domain.origDetails ? lodash.cloneDeep(this.domain.origDetails) : [];
    }

    createResults(sn, trial) {
        let rec:GtRrResults = {};
        rec.businessUnit = this.userData.businessUnit;
        rec.gtrrsn = 0;
        rec.gtRrResultsPk = 0;
        rec.sessionSn = sn;
        rec.trialNumber = trial;
        return rec;
    }

    createDetail(sn) {
        let rec:GtRrDetailsResultsDTO = {};
        rec.businessUnit = this.userData.businessUnit;
        rec.gtrrsn = 0;
        rec.gtRrDetailPk = 0;
        rec.sessionSn = sn;
        rec.trial = [];
        rec.trial.push(this.createResults(sn, 1));
        rec.trial.push(this.createResults(sn, 2));
        rec.trial.push(this.createResults(sn, 3));
        return rec;
    }

    createNewRecord() {
        this.domain.recordCreationInProcess = true;
        this.domain.dataChanged = true;
        this.domain.currentSelectedRecord = {};
        this.domain.currentSelectedRecord.gtRrHeaderPk = 0;
        this.domain.currentSelectedRecord.gtrrsn = 0;
        this.domain.currentSelectedRecord.businessUnit = this.userData.businessUnit;

        this.domain.details = [];
        this.domain.details.push(this.createDetail(1));
        this.domain.details.push(this.createDetail(2));
        this.domain.details.push(this.createDetail(3));

        this.navigate(['/app/gagerr/gagerranalysis/gagerrappraiser'], {});

    }

    openPartNumberFindForm() : void {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        })
    }

    partNumberFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.currentSelectedRecord.partNumber = selectedRows[0].partNumber;
            this.markChanged();
        }
    }

    openCustomerFindForm() {
        this.customerFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    customerFindFormGridClickOK(selectedListRows) {
        if (selectedListRows && selectedListRows.length > 0) {
            this.domain.currentSelectedRecord.customerName = selectedListRows[0].customer;
            this.markChanged();
        }
    }

    openAssetNumberFindForm() {
        let gtData = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "readOnly":      true
        };
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm(false, gtData);
        });
    }

    assetNumberFindFormGridClickOK(selectedRows: AssetNumberFindFormResponseType) {
        if (selectedRows && selectedRows.selectedRows.length > 0) {
            this.domain.currentSelectedRecord.toolNum = selectedRows.selectedRows[0].toolNum;
            this.domain.currentSelectedRecord.toolDesc = selectedRows.selectedRows[0].toolNumDesc;
            this.domain.currentSelectedRecord.toolType = selectedRows.selectedRows[0].gtype;
            this.domain.currentSelectedRecord.toolFamily = selectedRows.selectedRows[0].toolFamily;
            this.markChanged();
        }
    }

    openAssetFamilyFindForm() {
        this.assetFamilyFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetFamilyFindFormGridClickOK(selectedRows: GtToolFamilyResponseDTO[]) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.currentSelectedRecord.toolFamily = selectedRows[0].toolFamily;
            this.markChanged();
        }
    }

    disableDownloadReport() {
        return this.objectIsEmpty(this.domain.currentSelectedRecord) ||
            this.domain.dataChanged ||
            !this.domain.currentSelectedRecord.gtrrsn;
    }

    downloadReport() {
        if (this.validateRequestData()) {
            this.tipDownloadFileComponent.downloadFileFromServer({
                method: "POST",
                name: 'gt/getGtRRAnalysisReport',
                fields: this.prepParamsForReport()
            });
        }
    }

    prepParamsForReport() {
        let params:GageRrAnalysisReportRequestDTO = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit,
            'gtrrsn':       this.domain.currentSelectedRecord.gtrrsn
        };
        return params;
    }

    validateRequestData() {
        let isValid = true;
        if (!this.userData.businessUnit) {
            isValid = false;
        } else if (this.objectIsEmpty(this.domain.currentSelectedRecord)) {
            isValid = false;
        }
        return isValid;
    }

    deleteSelectedRecord() {
        let params: GageRRDetailsRequestDTO = {};
        params.gtrrsn = this.domain.currentSelectedRecord.gtrrsn;
        params.businessUnit = this.domain.currentSelectedRecord.businessUnit;
        this.gageRRService.deleteGtRrRecord(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("deleteRecord result: ", data);
            if (data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.dialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                let deletedGtrrsn = this.domain.currentSelectedRecord.gtrrsn;
                this.domain.originalGridData = this.domain.originalGridData.filter(item => item.gtrrsn != deletedGtrrsn);
                this.domain.currentGridResults = this.domain.currentGridResults.filter(item => item.gtrrsn != deletedGtrrsn);
                this.domain.currentSelectedRecord = {};
                this.domain.originalRecord = {};
                this.domain.details = [];
                this.domain.origDetails = [];
                if (this.domain.currentGridResults.length > 0) {
                    this.domain.currentRecordIndex = 0;
                    this.setRecord( this.domain.currentGridResults[this.domain.currentRecordIndex], "delete" );
                } else {
                    this.navToTab(CODE_MAINTENANCE_TABS.QUERY);
                }
            }
        });
    }

    saveDataToDb() {
        // TODO: Fix hlog usage - $log.info( "saveDataToDb" );
        if (this.domain.currentSelectedRecord.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.currentSelectedRecord.partNumber);
        }
        if (this.domain.currentSelectedRecord.customerName) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.currentSelectedRecord.customerName);
        }
        let params:GtRRValuesDTO = {};
        params.header = this.domain.currentSelectedRecord;
        params.details = this.domain.details;
        let isNew = false;
        if (!params.header.gtrrsn) {
            isNew = true;
        }

        this.gageRRService.saveGtRrValues(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("saveGtRrValues result: ", data);
            if (data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.dialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.clearChanged();
                this.domain.details = data.details;
                this.domain.origDetails = lodash.cloneDeep(this.domain.details);
                if (isNew) {
                    this.domain.currentGridResults.push(data.header);
                    if (this.domain.originalGridData) {
                        this.domain.originalGridData.push(data.header);
                    } else {
                        this.domain.originalGridData = [data.header];
                    }
                    this.lastRecord( "save" );
                } else {
                    this.domain.currentGridResults[this.domain.currentRecordIndex] = data.header;
                    if (this.domain.originalGridData) {
                        let idx = this.domain.originalGridData.findIndex(item => item.gtrrsn === data.header.gtrrsn);
                        if (idx >= 0) {
                            this.domain.originalGridData[idx] = data.header;
                        }
                    }
                    this.setRecord( this.domain.currentGridResults[this.domain.currentRecordIndex], "save" );
                }
            }
        });
    }

    setRecord ( record, flag ) {
        this.domain.currentSelectedRecord = record;
        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.domain.recordCreationInProcess = false;
        this.clearChanged();
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }

    lastRecord ( flag ) {
        // TODO: Fix hlog usage - $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length >= 1 ) {
                this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentRecordIndex], flag );
            }
        }
    }

    checkIfUnsavedDataAvailable() {
        if (this.domain.dataChanged) {
            let warningMessage = this.lang().SAVE_DATA_WARNING;
            this.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    isEditHeaderDisabled() {
        return !this.domain.newRecord && this.domain.currentGridResults.length == 0;
    }   
}// Missing CommonModule export
