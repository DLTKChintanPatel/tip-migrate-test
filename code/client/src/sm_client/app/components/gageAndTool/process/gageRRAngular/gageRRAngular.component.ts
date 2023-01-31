import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { GageRRAngularCommonController } from "./gageRRAngularCommon.controller";
import { GageRRAngularDomain } from "./gageRRAngular.domain";
import { GageRRAngularService } from "./gageRRAngular.service";
import angular from "angular";
import { PartNumberFindFormComponent } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { CustomerFindFormComponent } from "../../../common/findFormAngular/customerFindForm/customerFindForm.component";
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import { GtToolFamilyResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtToolFamilyResponseDTO.model";
import { AssetFamilyFindFormComponent } from "../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component";
import { GageRRDetailsRequestDTO } from "src/sm_client/app/common/dataservice/dto/gageRRDetailsRequestDTO.model";
import { GenericCodeMaintenanceQueryComponent } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from "../../../common/enums-angular";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import { GtRRValuesDTO } from "src/sm_client/app/common/dataservice/dto/gtRRValuesDTO.model";
import { GtRrDetailsResultsDTO } from "src/sm_client/app/common/dataservice/dto/gtRrDetailsResultsDTO.model";
import { GtRrResults } from "src/sm_client/app/common/dataservice/domain/gtRrResults.model";
import lodash from "lodash";

@Component({
    selector: 'gage-rr-angular',
    templateUrl: './gageRRAngular.html',
})

export class GageRRAngular extends GageRRAngularCommonController implements OnInit, OnDestroy{
    gageRRAngularService: GageRRAngularService;
    dataService: DataService;
    domain: GageRRAngularDomain;
    dialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    API_BASE_URL: string;
    processReport: any; 
    customerNumberMRUValues: any[];
    partNumberMRUValues: any[];

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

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

    constructor(gageRRAngularService: GageRRAngularService, dataService: DataService, gageRRAngularDomain: GageRRAngularDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRAngular", dataService, uiRouter, gageRRAngularDomain, tipSharedService);
        
        this.gageRRAngularService = gageRRAngularService;
        this.dataService = dataService;
        this.domain = gageRRAngularDomain;
        this.dialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        this.processReport = {};
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU"); 
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.domain.viewOnly = this.userData.gtData.gtAccessMap.GTfrmGageRRAnalysis231.accessType == 'E' ? false : true;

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
            this.vari = this.tipSharedService.dataService.returnLanguage();
        })

        this.subscribeToEventQueueService(this.domain,'tip:logout', ( ) => {
            $log.info("GageRRController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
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

        this.uiRouter.stateService.go("app.gagerrangular.gagerranalysisangular.gagerrappraiserangular");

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
            let {
                form,
                allowPrint
            } = this.constructDownloadForm('GtRRAnalysisReport');
            if (allowPrint) {
                form.submit();
            }
            document.body.removeChild(form);
        }
        return;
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

    constructDownloadForm(reportType: string) {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + "gt/get" + reportType;
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        let allowPrint = this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return {
            form,
            allowPrint
        };
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();

        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
        return params && params.gtrrsn;
    }

    prepParamsForReport() {
        let params = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit,
            'gtrrsn':       this.domain.currentSelectedRecord.gtrrsn
        };
        return params;
    }

    deleteSelectedRecord() {
        let params: GageRRDetailsRequestDTO = {};
        params.gtrrsn = this.domain.currentSelectedRecord.gtrrsn;
        params.businessUnit = this.domain.currentSelectedRecord.businessUnit;
        this.gageRRAngularService.deleteGtRrRecord(params).subscribe( data => {
            $log.info("deleteRecord result: ", data);
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.dialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                this.domain.originalGridData = this.domain.originalGridData.filter(item => item.gtrrsn != this.domain.currentSelectedRecord.gtrrsn);
                this.domain.currentSelectedRecord = null;
                this.domain.originalRecord = null;
                this.domain.details = null;
                this.domain.origDetails = null;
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
        $log.info( "saveDataToDb" );
        if (this.domain.currentSelectedRecord.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.currentSelectedRecord.partNumber);
        }
        if (this.domain.currentSelectedRecord.customerName) {
            this.dataService.addMRUEntry('customerNumberMRU', this.domain.currentSelectedRecord.customerName);
        }
        let params:GtRRValuesDTO = {};
        params.header = this.domain.currentSelectedRecord;
        params.details = this.domain.details;
        let isNew = false;
        if (!params.header.gtrrsn) {
            isNew = true;
        }

        this.gageRRAngularService.saveGtRrValues(params).subscribe( data => {
            $log.info("saveGtRrValues result: ", data);
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.dialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.clearChanged();
                this.domain.details = data.details;
                this.domain.origDetails = angular.copy(this.domain.details);
                if (isNew) {
                    this.domain.currentGridResults.push(data.header);
                    this.lastRecord( "save" );
                } else {
                    this.domain.currentGridResults[this.domain.currentRecordIndex] = data.header;
                    this.setRecord( this.domain.currentGridResults[this.domain.currentRecordIndex], "save" );
                }
            }
        });
    }

    setRecord ( record, flag ) {
        // this.domain.modifiedCritRecord = null;
        this.domain.currentSelectedRecord = record;
        this.domain.originalRecord = angular.copy(this.domain.currentSelectedRecord);
        this.domain.recordCreationInProcess = false;
        this.clearChanged();
        // this.domain.headerDisable = false;
        switch (flag) {
            case "delete":
                //this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED')
                break;
            default:
                this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED );
               // this.domain.dispatchEvent( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
                break;
        }
    }

    lastRecord ( flag ) {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentRecordIndex], flag );
            }
        }
    }

    checkIfUnsavedDataAvailable() {
        if (this.domain.dataChanged) {
            let warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }
       
}