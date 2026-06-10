import { RiFaiCommonController } from '../riFaiCommon.controller';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiFaiDomain } from '../riFai.domain';
import { RiFaiQueryService } from './riFaiQuery.service';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { RiFaiRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFaiRequestDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { RiFaiService } from '../riFai.service';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'ri-fai-query',
	templateUrl: './riFaiQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxCheckBoxModule,
        FormsModule,
        TipAttributeDirectivesModule,
        ManufacturerFindFormComponent,
        PartNumberFindFormComponent,
        SupplierFindFormComponent
    ]
})
export class RiFaiQuery extends RiFaiCommonController implements OnInit, OnDestroy {
    
    userCanEdit: any;
    partNumberMRUValues: any;
    supplierMRUValues: any;
    siteCodeList: string[];
    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(e: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(e);
    }
	@ViewChild(ManufacturerFindFormComponent) set manufacturerFindFormInit(e: ManufacturerFindFormComponent) {
        this.manufacturerFindForm.componentSetter(e);
    }
    
    constructor (private riFaiQueryService: RiFaiQueryService, riFaiDomain: RiFaiDomain, tipSharedService: TipSharedService, riFaiService: RiFaiService, protected router: Router) {
        super( 'riFaiQuery', riFaiDomain, tipSharedService, riFaiService, router);
    }
    ngOnInit(): void {
        super.onInit();
        
        if ( this.userData.menuAccessMap.RIfrmRiFirstArticle70.accessType == 'E') {
            this.domain.userCanEdit = true;
        } else {
            this.domain.userCanEdit = false;
        }
        this.domain.userViewOnly = !this.userCanEdit;
        this.domain.recAreActive = false;
        this.siteCodeList = [];
        if ( !this.domain.queryData ) {
            this.initQueryData();
        }
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");

        let riSetupParams: BusinessUnitOnlyRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.riFaiQueryService.getRiSetup(riSetupParams).subscribe( data => {
            // TODO: Fix hlog usage - $log.info( "getRiSetup: ", data );
            if ( data.message ) {
                this.showOkWarningMessage(data.message);
            } else {
                this.domain.riSetup = data.riSetup;
            }
        } );

        let pwAdminParams: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.riFaiQueryService.getSiPwAdmin(pwAdminParams).subscribe( data => {
            // TODO: Fix hlog usage - $log.info( "getSiPwAdmin: ", data );
            if ( data.message ) {
                this.showOkWarningMessage(data.message);
            } else {
                this.domain.riPwAdmin = data.riPwAdmin;
            }
        } );

        this.validateSupplierAndGetSiteCodes();
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    runFaiQuery(): void {
        if (this.domain.queryData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.vnumber) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.queryData.vnumber);
        }
        // build params
        let params: RiFaiRequestDTO = {};
        params.businessUnit = this.userData.businessUnit;
        params.partNumber = this.domain.queryData.partNumber;
        params.partRevision = this.domain.queryData.partRevision;
        params.manufacturer = this.domain.queryData.manufacturer;
        params.vnumber = this.domain.queryData.vnumber;
        params.siteCode = this.domain.queryData.siteCode;
        params.firstDate = dateToFrmtDate( this.domain.queryData.firstDate );
        params.partType = this.domain.queryData.partType;
        params.faiType = this.domain.queryData.faiType;
        params.reviewedBy = this.domain.queryData.reviewedBy;
        params.reviewDate = dateToFrmtDate( this.domain.queryData.reviewDate );
        params.faiOrgCode = this.domain.queryData.faiOrgCode;
        params.poNumber = this.domain.queryData.poNumber;
        params.risn = this.domain.queryData.risn;
        params.faiComplete = this.domain.queryData.faiComplete === true ? 'T' : this.domain.queryData.faiComplete === false ? 'F' : null;
        params.completedBy = this.domain.queryData.completedBy;
        params.dateCompleted = dateToFrmtDate( this.domain.queryData.dateCompleted );
        params.hardCopy = this.domain.queryData.hardCopy === true ? 'T' : this.domain.queryData.hardCopy === false ? 'F' : null;

        // execute/store/goto list
        this.riFaiQueryService.queryRiFai( params ).subscribe( data => {
            // TODO: Fix hlog usage - $log.info( "queryFai: ", data );
            if ( data.message ) {
                this.showOkWarningMessage(data.message);
            } else {
                this.domain.riFaiListData = data.riFaiList;
                if (this.domain.riFaiListData.length === 0) {
                    this.domain.currentRecord = {};
                    this.domain.setSelectedListRow({});
                }
                this.navigate(['/app/rifai/rifailist']);
            }
        } );
    }

    initQueryData(): void {
        this.domain.queryData = {
            "partTypeChoice": [ { "id": 'D', "name": this.lang().DETAIL }, { "id": 'A', "name": this.lang().ASSEMBLY } ],
            "faiTypeChoice":  [ { "id": 'P', "name": this.lang().PARTIAL }, { "id": 'F', "name": this.lang().FULL } ]
        };
    }

    clearFaiQuery (): void {
        // TODO: Fix hlog usage - $log.info( "clearFaiQuery" );
        this.domain.queryData = {};
        this.siteCodeList = [];
    }

    validateSupplierAndGetSiteCodes(): void {
        if (this.domain.queryData && this.domain.queryData.vnumber) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.queryData.vnumber
            };
            this.riFaiQueryService.getSupplierName(params).subscribe(data => {
                this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (this.siteCodeList && this.domain.queryData.siteCode && this.siteCodeList.indexOf(this.domain.queryData.siteCode) < 0) {
                    this.domain.queryData.siteCode = "";
                }
                this.siteCodeList.sort();
            });
        } else if(this.domain.queryData) {
            this.domain.queryData.siteCode = "";
            this.siteCodeList = [];
        }
    }

    //Find Forms
    openPartFind (): void {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK ( selectedRows: PartNumberFindFormEvent ): void {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].partNumber) {
             this.domain.queryData.partNumber = selectedRows[0].partNumber;
        }
    }

    openSupplierFindForm(): void {
        this.supplierFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent): void {
        if (selectedRow && selectedRow.length > 0 && selectedRow[0].supplierNumber) {
            this.domain.queryData.vnumber = selectedRow[0].supplierNumber;
            this.domain.queryData.siteCode = selectedRow[0].siteCode ? selectedRow[0].siteCode : null;
            this.validateSupplierAndGetSiteCodes();
        }
    }
    
    queryManufacturer(): void {
        this.manufacturerFindForm.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }
     
    manufacturerFindFormGridClickOK(rows: ManufacturerFindFormEvent): void {
        if (rows && rows.length > 0 && rows[0] && rows[0].manufacturer) {
            this.domain.queryData.manufacturer = rows[0].manufacturer;
        }
    }

    checkBoxToggled(event : any) : void {
        triStateCheckBoxToggled(event);
    }
}
