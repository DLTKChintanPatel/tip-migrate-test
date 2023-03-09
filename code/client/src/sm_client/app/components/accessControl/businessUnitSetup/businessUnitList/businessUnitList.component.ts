import { OnInit, AfterViewInit, OnDestroy, Component, ViewChild } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../businessUnitSetup.domain";
import { BusinessUnitSetupCommonController } from "../businessUnitSetupCommon.controller";
import { BusinessUnitListService } from "./businessUnitList.service";
import $log from 'hlog';
import { BusinessUnitSetupService } from "../businessUnitSetup.service";
import { TipTreeListComponent } from "../../../tipBasicComponents/tip-tree-list/tip-tree-list.component";
import { TipTreeListConfig } from "../../../tipBasicComponents/tip-tree-list/tip-tree-list.types";
import { BusinessUnitDTO } from "src/sm_client/app/common/dataservice/dto/businessUnitDTO.model";



@Component({
    selector: 'business-unit-list',
    templateUrl: './businessUnitList.html',
})
export class BusinessUnitListComponent extends BusinessUnitSetupCommonController implements OnInit, AfterViewInit, OnDestroy {
    
    buListTreeViewContainer: string;
    businessUnitListTreeView: BusinessUnitDTO[];
    lastRowCLickedId: number;
    buListTreeOptions: TipTreeListConfig<BusinessUnitDTO>;

    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;


    constructor(private businessUnitListService: BusinessUnitListService, domain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, businessunitSetupService: BusinessUnitSetupService) {
        super("businessUnitList", domain, tipSharedService, businessunitSetupService);
    }
    
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });
    }

    ngAfterViewInit(): void {
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

  


    onConstructor(): void {
        this.buListTreeViewContainer = this.enums.BUSINESS_UNIT_LIST_GRID_CONTAINER;
        // if ($stateParams && $stateParams.accessType && this.domain) {
        //     this.domain.accessType = $stateParams.accessType;
        // } to do

        this.domain.accessType = this.userData && this.userData.menuAccessMap.ACfrmAcBum332 ? this.userData.menuAccessMap.ACfrmAcBum332.accessType : "N";
        this.businessUnitListTreeView = [];
        this.lastRowCLickedId = null;
        
    }

    loadData(): void {
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.accesscontrol.businessunitsetup") || !this.domain.businessUnitList || this.domain.businessUnitList.length == 0 ) {
            this.domain.showBuHistory = false;
            this.businessUnitListService.getAllBusinessUnitList().subscribe(data => {
                $log.info("getAllBusinessUnitList result: ", data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.businessUnitList) {
                        this.domain.businessUnitList = data.businessUnitList;
                        for (let bu of data.businessUnitList) {
                            if (!bu.escLevelLimit) {
                                bu.escLevelLimit = 0;
                            }
                        }
                        this.businessUnitListTreeView =  data.businessUnitList;
                        this.domain.createNavigateList(this, data.businessUnitList);
                    } else {
                        this.domain.businessUnitList = [];
                        this.businessUnitListTreeView = [];
                        this.domain.navigateList = [];
                    }
                }
            });
        } else {
            this.businessUnitListTreeView =  this.domain.businessUnitList;
            this.domain.createNavigateList(this, this.domain.businessUnitList);
            this.domain.updateNavigateListRecord(this.domain.currentBuRecord);
        }
        this.buListTreeOptions = this.getTreeListGridConfig();
    }

    getTreeListGridConfig() {
        let gridConfig = TipTreeListComponent.getTreeListDefaultConfig();
        gridConfig['paging'] = {
            "enabled":  false,
            "pageSize": 16
        };
        gridConfig['columns'] = this.businessUnitListService.getBusinessUnitListColumns(this.vari[0]); // to do
        gridConfig['height'] = 550;
        gridConfig['allowColumnReordering'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results',
        };
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        if (this.domain.showBuHistory) {
            gridConfig['keyExpr'] = "businessUnitRev";
        } else {
            gridConfig['keyExpr'] = "businessUnit";
        }

        gridConfig['parentIdExpr'] = "parentId";
        gridConfig['showRowLines'] = true;
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.domain.setCurrentRecord(e.selectedRowsData[0]);
            this.domain.currentRecordIndex = this.getRowIndex(e.currentSelectedRowKeys[0]);
            if (this.domain.showBuHistory) {
                this.domain.currentGridPointer = this.domain.currentRecordIndex;
            } else if (this.domain.isARootBU(this.domain.currentBuRecord)) {
                this.domain.updateNavigateListRecord(this.domain.currentBuRecord);
            } else {
                this.domain.updateNavigateListRecord(this.domain.getParentRecord(this.domain.currentBuRecord));
            }
            let scrollToRow = this.domain.currentGridPointer ;
            let gridInstance = this.treeListComponent.getTreeListInstance();
            var pageSize = gridInstance.pageSize();
            var pageIndex = Math.floor(scrollToRow / pageSize);
            if (pageIndex !== gridInstance.pageIndex()) {
                gridInstance.pageIndex(pageIndex);
            }
        };

        let superGridConfig = gridConfig.onContentReady;
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e, this);
            superGridConfig(e);
            if (this.domain.showBuHistory) {
                if (this.domain.currentBuRecord && this.domain.currentBuRecord.businessUnit) {
                    e.component.selectRows([ this.domain.currentBuRecord.businessUnitRev ], false);
                } else {
                    e.component.selectRows([ this.domain.currentBuMaxRev ], false);
                }
            } else if (this.domain.currentBuRecord && this.domain.currentBuRecord.businessUnit) {
                e.component.selectRows([ this.domain.currentBuRecord.businessUnit ], false);
                this.domain.updateNavigateListRecord(this.domain.currentBuRecord);
            } else {
                e.component.selectRows([ this.userData.businessUnit ], false);
                this.domain.updateNavigateListRecord({ 'businessUnit': this.userData.businessUnit });
            }
        };

        gridConfig['onRowClick'] = (e) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.lastRowCLickedId == e.rowIndex) {
                    this.tipSharedService.uiRouter.stateService.go("app.accesscontrol.businessunitsetup.businessunitactivation");
                } else {
                    this.lastRowCLickedId = e.rowIndex;
                }
            }
        };

        return gridConfig;
    }

    getRowIndex(key: string): number {
        for (let i = 0;i < this.domain.businessUnitList.length;i++) {
            if (this.compareBuRecord(this.domain.businessUnitList[i], key)) {
                return i;
            }
        }
        return 0;
    }

    compareBuRecord(this, recordFromList, keyOfSelectedRecord): boolean {
        return this.domain.showBuHistory ?
            (recordFromList.businessUnitRev == keyOfSelectedRecord) :
            (recordFromList.businessUnit == keyOfSelectedRecord);
    }

    changeSelectedRow(): void {
        let dataGrid = this.treeListComponent.getTreeListInstance();
        if (this.domain.showBuHistory) {
            dataGrid.selectRows([ this.domain.currentBuRecord.businessUnitRev ], false);
        } else {
            dataGrid.selectRows([ this.domain.currentBuRecord.businessUnit ], false);
        }
    }

    


}