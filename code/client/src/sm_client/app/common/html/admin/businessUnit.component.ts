import { Component, Input, OnInit, ViewChild } from '@angular/core';
import AppComponent from 'src/sm_client/app/app.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { MasterBUDTO } from '../../dataservice/dto/masterBUDTO.model';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { ChildBUDTO } from '../../dataservice/dto/childBUDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'business-unit',
    templateUrl: './businessUnit.html',
    standalone: false
})

export class BusinessUnitComponent implements OnInit {
    @Input() scope: AppComponent;
    selectBuGridContainer: string = "selectBuGridContainer";
    detailBuGridContainer: string = "detailBuGridContainer";
    selectBuGridConfig: TipGridConfig<MasterBUDTO>;
    detailBuGridConfig: TipGridConfig<ChildBUDTO>;
    firstLoad: boolean = true;

    @ViewChild("selectBuGrid") selectBuGrid: GridComponent;

    constructor() {}

    ngOnInit(): void {
        this.prepareGridConfig();
        this.prepareDetailGridConfig();
    }

    prepareGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.selectBuGridContainer);
        gridConfig.scrolling.mode = "standard";
        gridConfig.columns = this.getGridColumns();
        gridConfig.keyExpr = "businessUnit";
        gridConfig.columnAutoWidth = false;
        gridConfig.height = 450;
        gridConfig.headerFilter = {"visible": false};
        gridConfig.wordWrapEnabled = false;
        gridConfig.onRowClick = (e) => {
            if (e.isSelected) {
                if (gridDoubleClick(e)) {
                    this.scope.newBUSubmit();
                } else {
                    this.scope.updateBU(e.data.businessUnit);
                    let detailGrids = $("#gridContainerBU").find(".internal-grid");
                    for (let i = 0; i < detailGrids.length; i++) {
                        e.component.clearSelection();
                    }
                    console.log("CliCKED");
                }
            }
        };
        gridConfig.onContentReady = (e) => {
            e.component.selectRows([this.scope.userData.businessUnit], false);
            if (this.firstLoad) {
                this.firstLoad = false;
                this.expandCurrentBu();
            }
        };
        gridConfig.masterDetail = {
            "enabled": true,
            "template": "buDetailTemplate"
        }
        this.selectBuGridConfig = gridConfig;
    }

    expandCurrentBu() {
        if (!isNullOrEmpty(this.scope.userData.businessUnitObj.parentBu)) {
            this.expandRow(this.scope.userData.businessUnitObj.parentBu);
        }
    }

    expandRow(businessUnit: string) {
        if (this.selectBuGrid) {
            this.selectBuGrid.getGridInstance().expandRow(businessUnit);
        }
    }

    getGridColumns(): TipGridColumn[] {
        return [{
            "dataField": "businessUnit",
            "caption": "Business Unit"
        },
        {
            "dataField": "parentBu",
            "caption": "Parent Business Unit"
        },
        {
            "dataField": "businessUnitDesc",
            "caption": "Business Unit Description"
        },
        {
            "dataField": "buIsMasterBu",
            "caption": "Master Business Unit?"
        },
        {
            "dataField": "defaultBU",
            "caption": "Default BU ?"
        }
        ];
    }

    getDetailGridColumns(): TipGridColumn[] {
        return [{
            "dataField": "childBU",
            "caption": "Business Unit"
        },
        {
            "dataField": "parentBu",
            "caption": "Parent Business Unit"
        },
        {
            "dataField": "businessUnitDesc",
            "caption": "Business Unit Description"
        },
        {
            "dataField": "buIsMasterBu",
            "caption": "Master Business Unit?"
        },
        {
            "dataField": "defaultBU",
            "caption": "Default BU?"
        }];
    }

    prepareDetailGridConfig() {
        let gridConfig: TipGridConfig<ChildBUDTO> = {};
        gridConfig.columns = this.getDetailGridColumns();
        gridConfig.keyExpr = "childBU";
        gridConfig.allowColumnReordering = true;
        gridConfig.columnAutoWidth = false;
        gridConfig.height = 450;
        gridConfig.headerFilter = {"visible": false};
        gridConfig.wordWrapEnabled = false;
        gridConfig.rowAlternationEnabled = true;
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.scope.newBUSubmit();
            } else {
                this.scope.updateBU(e.data.childBU);
                this.scope.selectedBuOnChildGrid = e.data.childBU;
                console.log(" CHILD CliCKED");
                // this.isSelectedBU = true;
                this.selectBuGrid.getGridInstance().clearSelection();
                e.event.stopPropagation();
            }
        };
        gridConfig.onInitialized = (e) => {
            e.component.selectRows([this.scope.selectedBuOnChildGrid], false);
        }
        this.detailBuGridConfig = gridConfig;
    }

}