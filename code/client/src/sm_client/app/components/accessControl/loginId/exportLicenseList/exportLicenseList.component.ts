import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import { LoginIdDomain } from "../loginId.domain";
import { LoginIdService } from "../loginId.service";
import { LoginIdCommonController } from "../loginIdCommon.controller";
import { ExportLicenseListService } from "./exportLicenseList.service";
import $log from 'hlog';
import { LoginIdExportLicenseDTO } from "src/sm_client/app/common/dataservice/dto/loginIdExportLicenseDTO.model";
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";


@Component({
    selector: 'export-license-list',
    templateUrl: './exportLicenseList.html'
})
export class ExportLicenseListComponent extends LoginIdCommonController implements OnInit, AfterViewInit, OnDestroy {
    
    exportLicenseListGridContainer: string;
    exportLicenseListGridGenericName: string;
    exportLicenseListGridCanEdit: boolean;
    exportLicenseListGridConfig: TipGridConfig<LoginIdExportLicenseDTO>;
    exportLicenseListGridData: LoginIdExportLicenseDTO[];
    exportLicenseListGridHelper: GridHelper;


    @ViewChild(GridComponent) exportLicenseListDataGrid: GridComponent;


    constructor(public exportLicenseListService: ExportLicenseListService, public domain: LoginIdDomain, tipSharedService: TipSharedService, loginIdService: LoginIdService) {

        super("exportLicenseList", loginIdService, domain, tipSharedService);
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

	
        this.exportLicenseListGridHelper = new GridHelper(this.tipSharedService.dataService, this.exportLicenseListGridContainer, this.exportLicenseListGridGenericName,
               this.exportLicenseListDataGrid.getGridInstance());
        
        this.exportLicenseListGridConfig = this.listGetGridConfig();
   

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

        // if ( this.vari ) {
        //     this.exportLicenseListGridConfig = this.listGetGridConfig( ); to do
        // } else {
        //     $scope.$on( 'LANGUAGE_READY', function () {
        //         this.vari = this.dataService.returnLanguage();
        //         this.exportLicenseListGridConfig = this.listGetGridConfig( this );
        //     } );
        // }

       
    }


    listGetGridConfig (  ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.exportLicenseListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.exportLicenseListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'popup'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        // gridConfig.pageSize = 10; to do
        // gridConfig.bindingOptions = { to do
        //     'dataSource':            'vm.results',
        //     'editing.allowUpdating': false,
        //     'editing.allowDeleting': false,
        //     'editing.allowAdding':   false,
        // };
        gridConfig.onSelectionChanged = ( e ) => {

        };
        gridConfig.onRowClick = ( e ) => {

        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        return gridConfig;
    }

    getExportLicenseList() {
        if (this.domain.currentSelectedLoginIdRecord) {
            let request = {
                "loginId":            this.domain.currentSelectedLoginIdRecord.loginid,
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit
            };

            this.exportLicenseListService.getLoginIdExportLicenseList(request)
                .subscribe(data => {
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
                    } else {
                        this.exportLicenseListGridData = data.exportLicenseList;
                    }
                });
        }
    }

    
} 