// LINT_TAG B789967B56596ED38DB6608575DD4B9CAA991CB11C4D8B4E8EC458DCFE604F1A
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { OnInit, AfterViewInit, Component, ElementRef, Input, ViewChild, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Component({
  selector: 'tip-sfe-incomplete-operation',
  templateUrl: './tipSfeIncompleteOperation.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})
export class TipSfeIncompleteOperationComponent implements OnInit, AfterViewInit {
	@Input() lang: any;
    @Input() gridId: string;
    @Input() gridData: any[];

    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    gridContainer: string;
    gridListConfig: TipGridConfig<any>;

	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
        this.angularDataService = angularDataService;
		this.angularDataService = angularDataService;
		this.messageDialogBoxService = messageDialogBoxService;
    }
    
    ngOnInit(): void {
        this.gridContainer = "sfeClockFailedDataGridContainer";
    }

	ngAfterViewInit(): void {
        this.gridListConfig = this.getOpCodeFailedDataGridConfig();
	}

    getOpCodeFailedDataGridConfig() {
        let self = this;
        var gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        var customGridConfig = {
            "dataSource": {
                "store": {
                    "type": "array",
                    "key":  "operationCode",
                    "data": this.gridData
                }
            },
            "columnAutoWidth": false,
            "height":          250,
            "headerFilter":    { "visible": false },
            "wordWrapEnabled": false,
            "columns":         this.getOpCodeFaildeGridColumns(),
            "onContentReady": (e) => {
                // TODO: Fix hlog usage - $log.info("onContentReady up: ", e);
                // e.component.selectRows(self.userData.businessUnit);
            },
            "masterDetail": {
                "enabled":  true,
                "template": function (container, options) {
                    var ChildData = options.data;

                    container.addClass("internal-grid-container");

                    ($("<div>") as any)
                        .addClass("internal-grid")
                        .dxDataGrid({
                            "allowColumnReordering": true,
                            //allowColumnResizing: true,
                            "headerFilter":          {
                                "visible": false
                            },
                            "rowAlternationEnabled": true,
                            "selection":             {
                                "mode": 'single'
                            },
                            "wordWrapEnabled": false,
                            "columnAutoWidth": true,
                            "onRowClick":      (info) => {
                                // self.updateBU(info.data.childBU);
                                // console.log(" CHILD CliCKED");
                                // // this.isSelectedBU = true;
                                // $("#" + gridId).dxDataGrid('instance').clearSelection();
                                info.jQueryEvent.stopPropagation();
                            },
                            "onInitialized": (e) => {
                                // TODO: Fix hlog usage - $log.info("onInitialized in: ", e);
                                // e.component.selectRows(self.userData.businessUnit, false);
                            },
                            "columns": [ {
                                "alignment": 'center',
                                "dataField": "serialNumber",
                                "caption":   self.lang.SERIAL_NUMBER
                            }
                            ],
                            "dataSource": {
                                "store": {
                                    "type": "array",
                                    "key":  "serialNumber",
                                    "data": ChildData.serialList
                                }
                            }
                        }).appendTo(container);
                }
            }
        };
        let myConfig = lodash.merge({}, gridConfig, customGridConfig);
        // ($("#" + this.gridId) as any).dxDataGrid(myConfig);
        return myConfig;
    }

    getOpCodeFaildeGridColumns() {
        let columns: Array<TipGridColumn> = [ {
            "alignment": 'center',
            "dataField": "stepOrder",
            "caption":   this.lang.STEP_ORDER
        },
        {
            "alignment": 'center',
            "dataField": "stepOrderSub",
            "caption":   this.lang.SUB_STEP_ORDER
        },
        {
            "alignment": 'center',
            "dataField": "stepOrderDesc",
            "caption":   this.lang.STEP_ORDER_DESC
        },
        {
            "alignment": 'center',
            "dataField": "operationCode",
            "caption":   this.lang.OPERATION_CODE
        },
        {
            "alignment": 'center',
            "dataField": "operationCodeDesc",
            "caption":   this.lang.OPERATION_CODE_DESC
        }
        ];
        return columns;
    }
}
