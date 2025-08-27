// LINT_TAG 11B61C83BFF69F5AE265D7F1BA44AFAEA59F9ABF93C646656FFD3DB873231862
'use strict';

import { Component, Input, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import CustomStore from "devextreme/data/custom_store";
import { BaseCursorRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseCursorRequestDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { getVariMessage } from "src/sm_client/app/utils/tipUtils";
import { ImportExportBuSettingsDomain } from "../importExportBuSettings.domain";
import { ImportExportBuSettingsService } from "../importExportbuSettings.service";
import { ExportImportLogService } from "./exportImportLog.service";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";

const ModalId = "exportImportLogModal";
@Component({
    selector: 'export-import-log',
    templateUrl: './exportImportLog.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],    
})

export class ExportImportLogComponent implements OnInit, OnDestroy {
	@Input() lang: any;
    queryData: any;
    exportImportLogList: any;
    exportImportLogGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    modalActive: boolean;
    gridLogConfig: TipGridConfig<any>;
    @ViewChild(GridComponent) exportImportLogDataGrid: GridComponent;
    customStore: CustomStore;
    userData: any;
    vari: any;
    messageDialogBoxService: MessageDialogBoxService;
    isExporting : boolean = false;

    constructor(public exportImportLogService: ExportImportLogService, public importExportBuSettingsService: ImportExportBuSettingsService,
        public domain: ImportExportBuSettingsDomain, public tipSharedService: TipSharedService) {
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        this.queryData = {};
        this.exportImportLogList = [];
        this.exportImportLogGridContainer = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_IMPORT_LOG_GRID_CONTAINER;
        this.modalActive = false;
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
    }
    
    ngOnDestroy(): void {

    }

    initialize(): void {
        this.customStore = new CustomStore({
            "key":  "gexportImportLogPk",
            "load": (loadOptions) => {
                let params: BaseCursorRequestDTO = {};
                if (loadOptions.skip) {
                    params.skipRows = loadOptions.skip;
                }
                if (loadOptions.take) {
                    params.takeRows = loadOptions.take;
                }
                if (!this.userData) {
                    return Promise.resolve({
                        "data":       [],
                        "totalCount": 0
                    });
                }
                if (loadOptions.requireTotalCount || this.isExporting) { // force load
                    params.requireTotalCount = true;
                    params = {
                        ...params,
                        "businessUnit": this.userData.businessUnit,
                    };
                    return firstValueFrom(this.exportImportLogService.getExportImportLogs(params))
                        .then( (data) => {
                            if (data.message) {
                                this.messageDialogBoxService.show(getVariMessage(this.vari, data.message), MESSAGE_DIALOG_BOX.OK);
                                return Promise.resolve({
                                    "data":       [],
                                    "totalCount": 0
                                });
                            }
                            return {
                                "data":       data.logs,
                                "totalCount": data.totalCount
                            };
                        })
                        .catch(err => {
                            console.log(err);
                            return Promise.resolve({
                                "data":       [],
                                "totalCount": 0
                            });
                        });
                } else {
                    this.refreshLogs();
                }
            }
        });
        this.gridLogConfig = this.getGridConfigs();
        this.modalActive = true;
        this.showModal();
        this.setModalHideListener();
    }

    refreshLogs(): void {
        this.exportImportLogDataGrid.getGridInstance().refresh();
    }

    setModalHideListener(): void {
        $("#" + ModalId).on("hide.bs.modal", () => {
            this.modalActive = false;
            setTimeout(() => {}, 0);
            $("#" + ModalId).off('hide.bs.modal')
        });
    }

    getGridConfigs(): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig(this.exportImportLogGridContainer);
        gridConfig.columns = this.exportImportLogService.getLogGridColumns(this.lang);
        gridConfig.dataSource = this.customStore as any;
        gridConfig.remoteOperations = {
            "paging": true
        };
        gridConfig.scrolling.mode = 'standard';
        gridConfig.height = 500;
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 100
        };
        gridConfig.pager = {
            "visible": true,
            "showPageSizeSelector": true,
            "allowedPageSizes":     [ 100, 300, 500, 1000, 3000 ],
            "showInfo":             true
        };
        gridConfig.onExporting = (e) => GridHelper.handleExporting(e, (value) => this.isExporting = value);
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };
        return gridConfig;
    }

    showModal(): void {
        showModal('#'+ModalId);
    }
}
