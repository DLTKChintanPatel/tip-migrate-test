// LINT_TAG B2EE82DA2E125404B73307762C30766742C2F9CCF47882AD331FA4C5AC9A33DB
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SecurityGroupListService } from './securityGroupList.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent, getGridInstance } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { CopyMenuItemAccessRequestDTO } from 'src/sm_client/app/common/dataservice/dto/copyMenuItemAccessRequestDTO.model';
import { AcSecurityGroupDTO } from 'src/sm_client/app/common/dataservice/dto/acSecurityGroupDTO.model';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import * as lodash from 'lodash';
import { MenuItemAccessDomain } from '../menuItemAccess.domain';
import { MenuItemAccessService } from '../menuItemAccess.service';
import { MenuItemAccessCommonController } from '../menuItemAccessCommon.controller';
import { DownloadModuleTypeSettingsComponent } from '../../../downloadModuleTypeSettings/downloadModuleTypeSettings.component';
import { isNullOrEmpty, isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { MenuItemAccessRequestDTO } from 'src/sm_client/app/common/dataservice/dto/menuItemAccessRequestDTO.model';

@Component({
	selector: 'security-group-list',
	templateUrl: './securityGroupList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DownloadModuleTypeSettingsComponent
    ],    
  })
export class SecurityGroupList extends MenuItemAccessCommonController implements OnInit, OnDestroy, AfterViewInit {
    @ViewChild("copyWizard") copyWizardModal: ElementRef;
    copySource: AcSecurityGroupDTO;
    copyTarget: AcSecurityGroupDTO;
    securityGroupListGridContainer: string;
    securityGroupListGenericName: string;
    securityGroupListGridCanEdit: boolean;
    securityGroupGridData: AcSecurityGroupDTO[];
    securityGroupListGridConfig: TipGridConfig<AcSecurityGroupDTO>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    securityGroupGridHelper: GridHelper;
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;

    constructor(private securityGroupListService: SecurityGroupListService, public domain: MenuItemAccessDomain, 
        public menuItemAccessSerive: MenuItemAccessService, public tipSharedService: TipSharedService) {
        super("securityGroupList", domain, tipSharedService);
    }
    
    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.isCopyHeaderDisable = true;
        this.domain.reactivateDisable = true;
        this.domain.auditTrailDisable = true;
        this.securityGroupListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SECURITY_GROUP_LIST_GRID_CONTAINER;
        this.securityGroupListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SECURITY_GROUP_LIST_GENERIC_NAME;
        this.securityGroupListGridCanEdit = false;
        
        this.domain.isCreatingNewSecurityGroup = false;
        this.securityGroupGridData = [{}];
        this.copySource = null;
        this.copyTarget = null;

        if ((this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") && (this.userData.consolidatedSecurityGroup.viewOnlySecurityGroup == "F")) {
            this.domain.viewOnlyUser = false;
        } else {
            this.domain.viewOnlyUser = true;
        }

        this.subscribeToEventQueueService(this.domain, "SECURITY_GROUP_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });

    }
    
    ngAfterViewInit(): void {

        this.domain.dataGrid = this.dataGrid;
        this.securityGroupGridHelper = new GridHelper(this.angularDataService, this.securityGroupListGridContainer, this.securityGroupListGenericName, this.dataGrid.getGridInstance());
        this.domain.securityGroupGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );

        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        if(this.domain.firstLoad) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.securityGroupListService.getSecurityGroupList(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.securityGroupList) {
                        this.domain.securityGroupGridData = data.securityGroupList.map(row => {
                            row.securityDesc = this.vari[0][row.securityDesc] ? this.vari[0][row.securityDesc] : row.securityDesc;
                            return row;
                        });
                        this.domain.currentSecurityGroupGridResults = lodash.cloneDeep(this.domain.securityGroupGridData);
                        this.securityGroupGridData.push(...this.domain.securityGroupGridData);
                    } else {
                        this.domain.securityGroupGridData = [];
                        this.domain.currentSecurityGroupGridResults = [];
                    }
                    this.domain.refreshMapSource();
                }
            });
            this.domain.firstLoad = false;
        } else {
            if(lodash.isArray(this.domain.securityGroupGridData)) {
                this.securityGroupGridData.push(...this.domain.securityGroupGridData);
            }
        }
        this.securityGroupListGridConfig = this.listGetGridConfig();
    }

    listGetGridConfig() {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.securityGroupListGridContainer);
        gridConfig.columns = this.securityGroupListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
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
            this.domain.securityGroupGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.domain.securityGroupGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.domain.securityGroupGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain))
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedSecurityGroupRecord = e.data;
                this.domain.currentRecordIndex = this.domain.currentSecurityGroupGridResults.indexOf(e.data);
                this.changeSelectedRow();
                this.domain.dispatchEvent("SEC_GROUP_CHANGED");
                console.log(this.domain);
            }
        };

        gridConfig.stateStoring = this.securityGroupGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.securityGroupGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedSecurityGroupRecord as any[], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.getCurrentRecordIndex(), this.domain.getSelectedListRow());
    }

    openCopyWizard() {
        showModal(this.copyWizardModal.nativeElement);
    }

    copyWizardCheck() {
        if (this.copySource == this.copyTarget) {
            this.tipSharedService.messageDialogBoxService.show("COPY_WIZARD_VALIDATION_ERROR", this.enums.MESSAGE_DIALOG_BOX.OK);
            this.copyTarget = null;
        }
    }

    confirmCopyWizard() {
        if (this.copySource && this.copyTarget && this.copySource != this.copyTarget) {
            this.tipSharedService.messageDialogBoxService.show("COPY_WIZARD_CONFIRM", this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.runCopyWizard();
                }
                hideModal(this.copyWizardModal.nativeElement);
            });
        } else {
            // should never get here
            this.tipSharedService.messageDialogBoxService.show("COPY_WIZARD_VALIDATION_ERROR", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    runCopyWizard() {
        // TODO: Fix hlog usage - $log.info("runCopyWizard: ", this.copySource, this.copyTarget);
        let params: CopyMenuItemAccessRequestDTO = {
            "sourceGroup":   this.copySource.securityGroup,
            "targetGroup":   this.copyTarget.securityGroup,
            "sourceBusUnit": this.copySource.businessUnit,
            "targetBusUnit": this.copyTarget.businessUnit
        };
        this.securityGroupListService.copyMenuItemAccess(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("copyMenuItemAccess data: ", data);
            if (data.message && data.messageType == "ERROR") {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.message && data.messageType == "INFO") {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                if (!data.success) {
                    this.tipSharedService.messageDialogBoxService.show("COPY_WIZARD_FAILURE", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    disableDownloadModuleTypeSettings() {
        return isNullOrEmpty(this.domain.currentSelectedModule);
    }

    openDownloadModuleTypeSettingsModal(securityGroup: string, businessUnit: string): void {
        let params: MenuItemAccessRequestDTO = {
            "securityGroup": securityGroup,
            "moduleType": this.domain.currentSelectedModule,
            "acGtsn":     lodash.get(this.domain.gtTool, 'menuGtAccessRecord.acGtsn', -1),
            "gtype":      lodash.get(this.domain.gtTool, 'menuGtAccessRecord.gtype', null),
            "stockRoom":  lodash.get(this.domain.gtTool, 'menuGtAccessRecord.stockRoom', null)
        };
        this.downloadModuleTypeSettingsComponent.showDownloadModuleSettingsModalForMenuItemAccess('MENU_ITEM_ACCESS', businessUnit, params);
    }
}
