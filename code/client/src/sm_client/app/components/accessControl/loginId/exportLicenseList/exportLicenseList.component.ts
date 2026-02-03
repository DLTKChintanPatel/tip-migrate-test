import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, viewChild, signal } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { LoginIdDomain } from "../loginId.domain";
import { LoginIdService } from "../loginId.service";
import { LoginIdCommonController } from "../loginIdCommon.controller";
import { ExportLicenseListService } from "./exportLicenseList.service";
import { LoginIdExportLicenseDTO } from "src/sm_client/app/common/dataservice/dto/loginIdExportLicenseDTO.model";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { BaseLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseLoginIdRequestDTO.model";

@Component({
    selector: 'export-license-list',
    templateUrl: './exportLicenseList.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
})
export class ExportLicenseListComponent extends LoginIdCommonController implements OnInit, AfterViewInit, OnDestroy {
    
    exportLicenseListGridContainer: string;
    exportLicenseListGridGenericName: string;
    exportLicenseListGridCanEdit: boolean;
    exportLicenseListGridConfig = signal<TipGridConfig<LoginIdExportLicenseDTO>>(null);
    exportLicenseListGridData = signal<LoginIdExportLicenseDTO[]>([]);
    exportLicenseListGridHelper: GridHelper;

    exportLicenseListDataGrid = viewChild.required<GridComponent>(GridComponent);

    constructor(public exportLicenseListService: ExportLicenseListService, public domain: LoginIdDomain, tipSharedService: TipSharedService, loginIdService: LoginIdService, router: Router) {

        super("exportLicenseList", loginIdService, domain, tipSharedService, router);
        super.activate();
    }

    ngOnInit(): void {
        super.onInit();
        this.initiate();

        this.subscribeToEventQueueService(this.domain, "LOGIN_ID_RECORD_CHANGED", () => {
            this.getExportLicenseList();
        })
        
    }
    ngAfterViewInit(): void {

        this.exportLicenseListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.exportLicenseListGridContainer, this.exportLicenseListGridGenericName,
               this.exportLicenseListDataGrid().getGridInstance());

        this.exportLicenseListGridConfig.set(this.listGetGridConfig());

    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    initiate() {

        this.setMenuItemAccess("ACtsExportLicense319");
        this.exportLicenseListGridContainer = 'exportLicenseListGridContainer';
        this.exportLicenseListGridCanEdit = false;

        this.getExportLicenseList();
        this.activate();
       
    }

    listGetGridConfig (  ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.exportLicenseListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.exportLicenseListService.getListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'popup'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false,
            "pageSize": 10
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.onSelectionChanged = ( e ) => {

        };
        gridConfig.onRowClick = ( e ) => {

        };
        gridConfig.onInitNewRow = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onInitNewRow', e );
        };
        return gridConfig;
    }

    getExportLicenseList() {
        const currentRecord = this.domain.currentSelectedLoginIdRecord();
        if (currentRecord) {
            let request: BaseLoginIdRequestDTO = {
                "loginId":            currentRecord.loginid,
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit
            };

            this.exportLicenseListService.getLoginIdExportLicenseList(request)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.navigate(['error'], { "data": data.message });
                    } else {
                        this.exportLicenseListGridData.set(data.exportLicenseList);
                    }
                });
        }
    }

} // Missing CommonModule export
