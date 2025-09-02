import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GSetupModule } from '../../../dataservice/dto/gSetupModule.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import AppComponent from 'src/sm_client/app/app.component';
import { EditorPreparingEvent } from 'devextreme/ui/data_grid';

@Component({
    selector: 'enabled-modules',
    templateUrl: './enabledModules.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ]
})
export class EnabledModulesComponent implements OnInit {
    @Input() scope: AppComponent;

    gridContainer: string,
	gridGenericName: string,
	gridConfig: TipGridConfig<GSetupModule>;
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
		gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true
        };
        gridConfig.export.enabled = false;
		gridConfig.height = 600;
        gridConfig.scrolling = {
            "mode": "standard"
        };
        gridConfig.onEditorPreparing = (e: EditorPreparingEvent) => {
            if (e.dataField == "enabled" && e.row && !e.row.data.keepCheckboxEnabled){
                e.editorOptions.disabled = true;
                e.row.data.enabled = false;
            }
        }

        return gridConfig;
    }

    getListGridColumns (lang: Map<string, string>): Array<TipGridColumn>{
        let columns: Array<TipGridColumn> = [
            {
                "alignment":    'center',
                "dataField":    'name',
                "caption":      lang['MODULE'],
                "allowEditing": false
            },
            {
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
}// Missing CommonModule export
