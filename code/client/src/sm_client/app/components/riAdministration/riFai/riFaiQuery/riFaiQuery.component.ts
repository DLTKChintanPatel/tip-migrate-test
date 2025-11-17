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
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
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
        TipInfoDrilldownComponent,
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
        if ( !this.domain.userData ) {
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
        if (this.domain.userData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.userData.partNumber);
        }
        if (this.domain.userData.vnumber) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.userData.vnumber);
        }
        // build params
        let params: RiFaiRequestDTO = {};
        params.businessUnit = this.userData.businessUnit;
        params.partNumber = this.domain.userData.partNumber;
        params.partRevision = this.domain.userData.partRevision;
        params.manufacturer = this.domain.userData.manufacturer;
        params.vnumber = this.domain.userData.vnumber;
        params.siteCode = this.domain.userData.siteCode;
        params.firstDate = dateToFrmtDate( this.domain.userData.firstDate );
        params.partType = this.domain.userData.partType;
        params.faiType = this.domain.userData.faiType;
        params.reviewedBy = this.domain.userData.reviewedBy;
        params.reviewDate = dateToFrmtDate( this.domain.userData.reviewDate );
        params.faiOrgCode = this.domain.userData.faiOrgCode;
        params.poNumber = this.domain.userData.poNumber;
        params.risn = this.domain.userData.risn;
        params.faiComplete = this.domain.userData.faiComplete === true ? 'T' : this.domain.userData.faiComplete === false ? 'F' : null;
        params.completedBy = this.domain.userData.completedBy;
        params.dateCompleted = dateToFrmtDate( this.domain.userData.dateCompleted );
        params.hardCopy = this.domain.userData.hardCopy === true ? 'T' : this.domain.userData.hardCopy === false ? 'F' : null;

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
        this.domain.userData = {
            "partTypeChoice": [ { "id": 'D', "name": this.vari[0].DETAIL }, { "id": 'A', "name": this.vari[0].ASSEMBLY } ],
            "faiTypeChoice":  [ { "id": 'P', "name": this.vari[0].PARTIAL }, { "id": 'F', "name": this.vari[0].FULL } ]
        };
    }

    clearFaiQuery (): void {
        // TODO: Fix hlog usage - $log.info( "clearFaiQuery" );
        this.initQueryData();
    }

    validateSupplierAndGetSiteCodes(): void {
        if (this.domain.userData && this.domain.userData.vnumber) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.userData.vnumber
            };
            this.riFaiQueryService.getSupplierName(params).subscribe(data => {
                this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (this.siteCodeList && this.domain.userData.siteCode && this.siteCodeList.indexOf(this.domain.userData.siteCode) < 0) {
                    this.domain.userData.siteCode = "";
                }
                this.siteCodeList.sort();
            });
        } else if(this.domain.userData) {
            this.domain.userData.siteCode = "";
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
             this.domain.userData.partNumber = selectedRows[0].partNumber;
        }
    }

    openSupplierFindForm(): void {
        this.supplierFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent): void {
        if (selectedRow && selectedRow.length > 0 && selectedRow[0].supplierNumber) {
            this.domain.userData.vnumber = selectedRow[0].supplierNumber;
            this.domain.userData.siteCode = selectedRow[0].siteCode ? selectedRow[0].siteCode : null;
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
            this.domain.userData.manufacturer = rows[0].manufacturer;
        }
    }

    checkBoxToggled(event : any) : void {
        triStateCheckBoxToggled(event);
    }
}
