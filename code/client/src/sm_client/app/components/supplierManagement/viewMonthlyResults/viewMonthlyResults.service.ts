import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { SupplierMonthlyResultRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierMonthlyResultRequestDTO.model';
import { SupplierMonthlyResult } from 'src/sm_client/app/common/dataservice/domain/supplierMonthlyResult.model';
import { SupplierRating } from 'src/sm_client/app/common/dataservice/domain/supplierRating.model';
import $log from 'hlog'
import { SrVendorType } from 'src/sm_client/app/common/dataservice/domain/srVendorType.model';
import { SrCategoryDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryDTO.model';

@Injectable({
    providedIn: 'root',
})
export class ViewMonthlyResultsService {
    angularDataService: AngularDataService;
    angularDataService: AngularDataService
    messageDialogBoxService: MessageDialogBoxService;
    resultsFilters: any;
    supplierType: SrVendorType;
    supplierCategory: SrCategoryDTO;
    parentSupplierId: string;
    surveyApprovalClass: string;
    supplier: string;
    warningMessage: string;
    vari: any[];
    sortedFilteredSupplierList: SupplierMonthlyResult[];
    monthlyResultList: SupplierMonthlyResult[];
    monthlyResultBySupplier: SupplierRating[];
    monthlyResultByPart: SupplierRating[];
    monthlyResultByCommodity: SupplierRating[];
    supplierIndex: number;
    multipleSuppliers: boolean;
    currentlySelectedSupplierRow: SupplierMonthlyResult;
    listLoaded: boolean;
    multipleSelection: boolean;
    
    constructor(angularDataService: AngularDataService, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
        this.angularDataService = angularDataService;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
        this.resultsFilters = {};
        this.supplier = "";
        this.monthlyResultList = [];
        this.monthlyResultBySupplier = [];
        this.monthlyResultByPart = [];
        this.monthlyResultByCommodity = [];
        this.listLoaded = false;
        this.supplierType = {};
        this.supplierCategory = {};
        this.parentSupplierId = "";
        this.surveyApprovalClass = "";

        this.multipleSuppliers = false;
        this.sortedFilteredSupplierList = [];
        this.supplierIndex = 0;

        this.multipleSelection = false;

        this.currentlySelectedSupplierRow = {};
        this.resetMonthlyResultsDataFilters();
    }
    
    getMonthlyResultsLists(params: SupplierMonthlyResultRequestDTO){
        return this.angularDataService.getMonthlyResultsLists(params).pipe(
            map(response => response.body)
        );
    }
    
    getMonthlyResultsByCalcTypeLists(params: SupplierMonthlyResultRequestDTO){
        return this.angularDataService.getMonthlyResultsByCalcTypeLists(params).pipe(
            map(response => response.body)
        );
    }

    getSelectedSupplierMonthlyResults(supplierId) {
        let params: SupplierMonthlyResultRequestDTO = lodash.merge(this.getParamBase(), this.resultsFilters);
        params.supplier = [ supplierId ];

        this.getMonthlyResultsByCalcTypeLists(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.monthlyResultBySupplier = data.monthlyResultBySupplier;
                this.monthlyResultByPart = data.monthlyResultByPart;
                this.monthlyResultByCommodity = data.monthlyResultByCommodity;
            }
        });
    }

    getDefaultResultsData(suppliers: string[]) {
        let params: SupplierMonthlyResultRequestDTO = null;
        if (suppliers && suppliers.length > 0) {
            $log.info("getDefaultResultsData: " + suppliers.length);
            params = this.getParamBase();
            params.supplier = suppliers;
        }
        if (params) {
            this.getResultsData(params);
        }
    }

    getMonthlyResultsData() {
        let params: SupplierMonthlyResultRequestDTO = lodash.merge(this.getParamBase(), this.resultsFilters);
        if (lodash.get(this, "supplier", null)) {
            params.supplier = [ this.supplier ];
        }

        if (lodash.get(this, "supplierType.vendorType", null)) {
            params.supplierType = this.supplierType.vendorType;
        }

        if (lodash.get(this, "supplierCategory.srCategory", null)) {
            params.supplierCategory = this.supplierCategory.srCategory;
        }

        if (lodash.get(this, "parentSupplierId", null)) {
            params.parentSupplierId = this.parentSupplierId;
        }

        if (lodash.get(this, "surveyApprovalClass", null)) {
            params.surveyApprovalClass = this.surveyApprovalClass;
        }

        this.getResultsData(params);
    }

    getResultsData(params: SupplierMonthlyResultRequestDTO) {
        if (params) {
            if (this.supplier) {
                this.angularDataService.addMRUEntry('supplierMRU', this.supplier);
            }
            this.getMonthlyResultsLists(params).subscribe(data => {
                let message = data.message;
                if (message && data.messageType != "INFO") {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    }
                    this.monthlyResultList = data.monthlyResultList;
                    this.monthlyResultBySupplier = data.monthlyResultBySupplier;
                    this.monthlyResultByPart = data.monthlyResultByPart;
                    this.monthlyResultByCommodity = data.monthlyResultByCommodity;
                    this.sortedFilteredSupplierList = data.monthlyResultList;
                    if (this.monthlyResultList && this.monthlyResultList.length > 0) {
                        this.supplierIndex = 0;
                        this.multipleSuppliers = true;
                    } else {
                        this.currentlySelectedSupplierRow = {};
                        this.resultsFilters.supplierHeader = "";
                        this.resultsFilters.supplierNameHeader = "";
                        this.resultsFilters.businessUnitHeader = "";
                        this.multipleSuppliers = false;
                    }
                    this.listLoaded = true;
                    let element:HTMLElement = document.getElementById('supplierGridView') as HTMLElement;
                    element.click();
                }
            });
        }
    }

    resetMonthlyResultsDataFilters() {
        //Main Page Variables
        this.resultsFilters.supplierHeader = "";
        this.resultsFilters.supplierNameHeader = "";
        this.resultsFilters.businessUnitHeader = "";

        // Search Parameters
        this.supplier = "";
        this.supplierType = {};
        this.supplierCategory = {};
        this.parentSupplierId = "";
        this.surveyApprovalClass = "";
        this.resultsFilters.supplierName = "";
        this.resultsFilters.supplierType = "";
        this.resultsFilters.supplierCategory = "";
        this.resultsFilters.city = "";
        this.resultsFilters.state = "";
        this.resultsFilters.printGroup = "";
        this.resultsFilters.ratingMonth = "";
        this.resultsFilters.ratingYear = "";
        this.resultsFilters.riActivity = "";
        this.resultsFilters.partentSupplierId = "";
        this.resultsFilters.surveyApprovalClass = "";
        this.resultsFilters.orderBy = "S";
    }

    getParamBase() {
        let userData = this.angularDataService.getUser().getUserData();
        return {
            "loginId":            userData.loginId,
            "businessUnit":       userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit
        };
    }
}
