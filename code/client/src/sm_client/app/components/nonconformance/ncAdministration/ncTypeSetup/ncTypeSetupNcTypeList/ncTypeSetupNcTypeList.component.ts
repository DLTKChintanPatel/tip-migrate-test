// LINT_TAG 39C5CD2D7AA13F29546DB594F4B9380AC8C85295C412A0BD6398C8C5B9D7ECA1
'use strict';

// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from '../../../../../services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component'
import { NcTypeSetupNcTypeListService } from './ncTypeSetupNcTypeList.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import {NcTypeSetupDomain} from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../ncTypeSetupCommonController';

import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { NcTypeListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeListResponseDTO.model';
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { DownloadModuleTypeSettingsComponent } from 'src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.component';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
@Component({
	selector: 'nc-type-setup-nc-type-list',
	templateUrl: './ncTypeSetupNcTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DownloadModuleTypeSettingsComponent
    ],    
  })
export class NcTypeSetupNcTypeList extends NcTypeSetupCommonController implements OnInit, OnDestroy, AfterViewInit {
    ncTypeSetupNcTypeListService: NcTypeSetupNcTypeListService;
    ncTypeSetupService: NcTypeSetupService;
    ncTypeListGridContainer: string;
    ncTypeListGenericName: string;
    ncTypeSetupGridData: any[];
    ncTypeGridDataSource: TipGridDataSource<any>;
    domain: NcTypeSetupDomain;
    ncTypeSetupListCurrentGridConfig: TipGridConfig<any>;
    ncTypeGridHelper: GridHelper;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    ncTypeListGridData: NcTypeListResponseDTO[];
    ncTypeListGridConfig: TipGridConfig<any>;

    constructor(ncTypeSetupNcTypeListService: NcTypeSetupNcTypeListService, ncTypeSetupDomain: NcTypeSetupDomain, ncTypeSetupService: NcTypeSetupService, tipSharedService: TipSharedService, private router: Router) {
        super("ncTypeSetupNcTypeList", ncTypeSetupService, ncTypeSetupDomain, tipSharedService);
        this.domain = ncTypeSetupDomain;
        this.ncTypeSetupNcTypeListService = ncTypeSetupNcTypeListService;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
        this.userData = this.angularDataService.getUser().getUserData();
        this.ncTypeListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.NC_TYPE_LIST_GRID_CONTAINER;
        this.ncTypeListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.NC_TYPE_LIST_GRID_GENERIC_NAME;
        
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
    }
    
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.ncTypeGridHelper = new GridHelper(this.angularDataService, this.ncTypeListGridContainer, this.ncTypeListGenericName, this.dataGrid.getGridInstance());
        this.domain.ncTypeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentNcTypeGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentNcTypeGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )
        if (this.domain.ncTypeListGridData && this.domain.ncTypeListGridData.length > 0 &&
            this.domain.ncTypeListGridData[0].businessUnit != this.userData.businessUnit) {
            this.getNcTypeList(true);
        } else {
            this.getNcTypeList();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getNcTypeList ( refresh? ) {
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs();
        if (!this.domain.ncTypeListGridData || this.domain.ncTypeListGridData.length == 0 || !this.navigationService.getCurrentState().name.includes("app.nctypesetup") || refresh) {
            this.ncTypeSetupNcTypeListService.getNcTypeList()
                .subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.router.navigate(['error'], { queryParams: { "data": data.message }  });
                    } else {
                        this.ncTypeListGridData = data.ncTypeList;
                        this.domain.ncTypeListGridData = this.ncTypeListGridData;
                        this.domain.ncTypeNameList = data.ncTypeList.map(x => x.typeCode);
                        this.domain.childNcTypeNameList = data.ncTypeList.filter(function(obj) {
                            return obj.appliesToNc == 'T';
                        }).map(x => x.typeCode);
                        this.domain.childNcTypeNameList.unshift(""); 
                        if (!listNullOrEmpty(this.ncTypeListGridData)) {
							this.domain.ncType = this.ncTypeListGridData[0];						
							this.changeSelectedRow();
						} else {
							this.domain.ncType = {};
						}
                        this.domain.originalNcType = lodash.cloneDeep(this.domain.ncType);
                        this.domain.createMapSource();
                    }
                } );
        } else {
			if (!isObjectNullOrEmpty(this.domain.ncType)) {
				setTimeout(() => {
					this.changeSelectedRow();
				}, 200);
			}
            this.ncTypeListGridData = this.domain.ncTypeListGridData;
            this.domain.createMapSource();
        }
    }

    getNcTypeListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncTypeListGridContainer);
        gridConfig.columns = this.ncTypeSetupNcTypeListService.getNcTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.export = {
            "enabled": true
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            if (superOnContentReady) {
                superOnContentReady(e);
            }
            this.domain.ncTypeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.domain.ncTypeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.domain.ncTypeGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain))
        };
        gridConfig.stateStoring = this.ncTypeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.ncTypeGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push({
            "location": "after",
            "widget":   "dxButton",
            "options":  {
                "hint":    this.vari[0].REFRESH,
                "icon":    "refresh",
                "onClick": () => {
                    this.getNcTypeList(true);
                }
            }
        });

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.setNcType( e.data );
                this.domain.currentRecordIndex = this.domain.ncTypeGridResults.indexOf( e.data );
                if (gridDoubleClick(e)) {
                    this.getDispositionCodes().then(() => {
                        this.router.navigate([this.navigationService.getRouteForState('app.nctypesetup.nctypesetupactivation.general')]));
                    });
                } else {
                    setTimeout(() => {
                        this.getDispositionCodes();
                    }, 400);
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance(this.ncTypeListGridContainer);
        dataGrid.selectRows(this.domain.ncType, false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.getCurrentSelectedRecord());
        this.getDispositionCodes();
        this.isNcTypeModuleViewOnly();
    }

    getDispositionCodes() {
        if (this.domain.ncType && this.domain.ncType.typeCode) {
            let params = {
                "ncType":       this.domain.ncType.typeCode,
                "businessUnit": this.domain.ncType.businessUnit
            };
            return firstValueFrom(this.ncTypeSetupNcTypeListService.getDispositionCodeListForNcType(params))
                .then(data =>{
                    if (data.message) {
                        let warningMessage = data.message;
                        this.messageDialogBoxService.show(this.enums.MESSAGE_DIALOG_BOX.OK, warningMessage);
                    } else {
                        this.domain.dispositionCodeList = data.gNcTypeToDispCodeList ? data.gNcTypeToDispCodeList : (data.gDispCodes ? data.gDispCodes : []);
                    }
                    return Promise.resolve([]);
                });
        } else {
            return Promise.resolve([]);
        }
    }

    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal('NC', businessUnit, selectedModuleType);
    }
}
