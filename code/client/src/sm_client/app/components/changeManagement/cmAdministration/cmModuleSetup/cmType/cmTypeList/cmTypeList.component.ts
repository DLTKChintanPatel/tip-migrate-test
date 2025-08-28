// LINT_TAG 5EF26BE4224A5B7E7096AC087407A6033910A2E8D598A58A7CC73A018349ABF7
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { OnInit, OnDestroy, ViewChild, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CmTypeDomain } from '../cmType.domain';
import { CmTypeService } from '../cmType.svc';
import { CmTypeCommonController } from '../cmTypeCommon.controller';
import { CmTypeListService } from './cmTypeList.svc';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CmType } from 'src/sm_client/app/common/dataservice/domain/cmType.model';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { DownloadModuleTypeSettingsComponent } from '../../../../../downloadModuleTypeSettings/downloadModuleTypeSettings.component';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
    selector: 'cm-type-list',
	templateUrl: './cmTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        LanguageOptionsComponent,
        DownloadModuleTypeSettingsComponent
    ],    
})
export class CmTypeListComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    cmTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    cmTypeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    cmTypeListGridHelper: GridHelper;
    cmTypeListGridDataSource: TipGridDataSource<CmType>;
    cmTypeListGridConfig: TipGridConfig<CmType>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;

    constructor(public cmTypeListService: CmTypeListService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeList", cmTypeDomain, cmTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.cmTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_TYPE_LIST_GRID_CONTAINER;
        this.cmTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_TYPE_LIST_GRID_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, "CM_TYPE_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "CM_SHOW_HISTORY_CHANGED", () => {
            this.cmTypeListGridDataSource.refreshMapSource();
            this.cmTypeListGridHelper.clearSortAndFilter(this.dataGrid, this.cmTypeListGridHelper);
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "CM_TYPE_RECORD_DELETED", () => {
            this.cmTypeListGridDataSource.refreshMapSource();
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.cmTypeListGridHelper = new GridHelper(this.angularDataService, this.cmTypeListGridContainer, this.cmTypeListGenericName, this.dataGrid.getGridInstance());
        this.cmTypeListGridDataSource = new TipGridDataSource(
            this.domain.getCmTypeGridData.bind(this.domain),
            this.domain.getCmTypeGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCmTypeGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
    }

    loadData(): void {
        this.cmTypeListGridConfig = this.getCmTypeListGridConfig();
        if (this.domain.cmTypeGridData.length == 0 && !this.domain.showHistory) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.cmTypeListService.getCmTypeList(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    if (data.cmTypeList) {
                        data.cmTypeList.forEach((record) => {
                            record.dateModified = dateToFrmtDateDetailed(record.dateModified);
                        });
                        this.domain.cmTypeGridData = lodash.cloneDeep(data.cmTypeList);
                        this.domain.cmTypeGridResults = lodash.cloneDeep(data.cmTypeList);

                    } else {
                        this.domain.cmTypeGridData = [];
                        this.domain.cmTypeGridResults = [];

                    }
                    this.cmTypeListGridDataSource.refreshMapSource();
                }
            });
        } else {
            this.cmTypeListGridDataSource.refreshMapSource();
        }
    }

    getCmTypeListGridConfig(): TipGridConfig<CmType> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.cmTypeListGridContainer);
        gridConfig.columns = this.cmTypeListService.getCmTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            if (superOnContentReady) {
                superOnContentReady(e);
            }
            this.cmTypeListGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.cmTypeListGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.cmTypeListGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain))
        };
        gridConfig.stateStoring = this.cmTypeListGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.cmTypeListGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToActivationTab();
                } else {
                    this.domain.currentRecordIndex = this.domain.cmTypeGridResults.findIndex(row => {
                        return row.type == e.data.type && row.typeRev == e.data.typeRev && row.businessUnit == e.data.businessUnit;
                    });
                    this.setRecord(e.data);
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow(): void {
        this.setAccess();
        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([ this.domain.currentSelectedRecord ], false).then(() => {
            setTimeout(() => {
                GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
            }, 0);
        });
    }

    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal('CM', businessUnit, selectedModuleType);
    }
}// Missing CommonModule export
