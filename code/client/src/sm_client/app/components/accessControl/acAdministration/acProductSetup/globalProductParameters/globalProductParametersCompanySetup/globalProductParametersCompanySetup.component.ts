import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {GlobalProductParametersCommonController} from "../globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "../globalProductParameters.domain";
import {GlobalProductParametersCompanySetupService} from "./globalProductParametersCompanySetup.service";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GSetupModule} from "src/sm_client/app/common/dataservice/dto/gSetupModule.model";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'GPP-company-setup',
	templateUrl: './globalProductParametersCompanySetup.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipAttributeDirectivesModule,
		TipTrimSpaceModule
    ],    
})
export class GlobalProductParametersCompanySetupComponent extends GlobalProductParametersCommonController implements OnInit, OnDestroy, AfterViewInit {
	domain: GlobalProductParametersDomain;
	globalProductParametersCompanySetupService: GlobalProductParametersCompanySetupService;

	gridContainer: string;
	gridGenericName: string;
	gridConfig: TipGridConfig<GSetupModule>;
	gridHelper: GridHelper;
	@ViewChild('clientModuleGrid') dataGrid: GridComponent;

	constructor( globalProductParametersCompanySetupService : GlobalProductParametersCompanySetupService, globalProductParametersDomain: GlobalProductParametersDomain, tipSharedService: TipSharedService, router: Router) {
		super("globalProductParametersCompanySetup", globalProductParametersDomain, tipSharedService, router);

		this.globalProductParametersCompanySetupService = globalProductParametersCompanySetupService;
		this.domain = globalProductParametersDomain;
	}

	ngOnInit(): void {
		super.onInit();
		this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.ENABLE_MODULE_LIST_GRID_CONTAINER;
		this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ENABLE_MODULE_LIST_GRID_GENERIC_NAME;
		if ( !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.gsetupSn) {
			this.getGSetup();
		}
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {
		this.setupGrid();
	}

	setupGrid() : void {
		this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
		this.gridConfig = this.getListGridConfig();
	}

	getListGridConfig() : TipGridConfig<GSetupModule> {
		let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
		gridConfig.columns = this.globalProductParametersCompanySetupService.getListGridColumns(this.vari[0], this.domain.viewOnly);
		gridConfig.columnAutoWidth = true;
		gridConfig.wordWrapEnabled = true;
		gridConfig.export = {
			"enabled": true
		};
		gridConfig.paging = {
			"enabled": false
		};
		gridConfig.scrolling = {
			"mode": "virtual"
		};
		gridConfig.editing = {
			"mode": 'cell',
			'allowUpdating': !this.domain.viewOnly
		};
		gridConfig.height = 500;
		let superOnContentReady = gridConfig.onContentReady;
		gridConfig.onContentReady = (e) => {
			superOnContentReady(e);
		};
		gridConfig.onCellClick = (e) =>{
			e.component.selectRows(e.key, false);
		};
		gridConfig.onRowUpdated = (e) => {
			this.domain.recordIsEdited();
		};

		return gridConfig;
	}

	colorIsChanged() :void {
		this.domain.recordIsEdited();
	}

}
