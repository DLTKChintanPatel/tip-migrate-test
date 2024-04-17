import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GSetupModule } from '../../../dataservice/dto/gSetupModule.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import AppComponent from 'src/sm_client/app/app.component';

@Component({
    selector: 'enabled-modules',
    templateUrl: './enabledModules.html'
})
export class EnabledModulesComponent implements OnInit {
    @Input() scope: AppComponent;

    gridContainer: string;
	gridGenericName: string;
	gridConfig: TipGridConfig<GSetupModule>;
	gridHelper: GridHelper;
	@ViewChild('enabledModulesGrid') dataGrid: GridComponent;

    constructor() {}

    ngOnInit(): void {
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.ENABLE_MODULE_LIST_GRID_CONTAINER;
		this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ENABLE_MODULE_LIST_GRID_GENERIC_NAME;
        this.gridConfig = this.prepareGridConfig();
    }

    prepareGridConfig(): TipGridConfig<GSetupModule> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.getListGridColumns(this.scope.vari[0]);
        gridConfig.scrolling.mode = "standard";
        gridConfig.columnAutoWidth = true;
		gridConfig.wordWrapEnabled = true;
		gridConfig.paging = {
			"enabled": false
		};
		gridConfig.scrolling = {
			"mode": "virtual"
		};
		gridConfig.editing = {
			"mode": 'cell'
		};
		gridConfig.height = 600;
		let superOnContentReady = gridConfig.onContentReady;
		gridConfig.onContentReady = (e) => {
			superOnContentReady(e);
		};
		gridConfig.onCellClick = (e) =>{
			e.component.selectRows(e.key, false);
		};
		gridConfig.onRowUpdated = (e) => {
			// this.domain.recordIsEdited();
		};

        return gridConfig;
    }

    getListGridColumns (lang: Map<string, string>) : Array<TipGridColumn>{
        let columns: Array<TipGridColumn> = [
            {
				"id":	'globalProductParametersCompanySetupGrid1',
                "alignment":    'center',
                "dataField":    'name',
                "caption":      lang['MODULE'],
                "allowEditing": false
            },
            {
				"id":	'globalProductParametersCompanySetupGrid2',
                "alignment":          'center',
                "dataField":          'displayKey',
                "caption":            lang['DESCRIPTION'],
                "allowEditing":       false,
                "calculateCellValue": (data) => {
                    return lang[data.displayKey] ? lang[data.displayKey] : data.displayKey;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'enabled',
                "caption":      lang['ENABLED'],
                "dataType":     "boolean",
                "allowEditing": true
            }
        ];
        return columns;
    }
}