// LINT_TAG 5EF26BE4224A5B7E7096AC087407A6033910A2E8D598A58A7CC73A018349ABF7
'use strict';
import lodash from 'lodash';
import { OnInit, OnDestroy, ViewChild, Component } from '@angular/core';
import { CmType } from 'src/sm_client/app/common/dataservice/domain/cmType.model';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CmTypeDomain, CmTypeDomainEventTypes } from '../cmType.domain';
import { CmTypeService } from '../cmType.svc';
import { CmTypeCommonController } from '../cmTypeCommon.controller';
import { CmTypeListService } from './cmTypeList.svc';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';

@Component({
    selector: 'cm-type-list',
	templateUrl: './cmTypeList.html'
})
export class CmTypeListComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    cmTypeListService: CmTypeListService;
    gridInfo: CodeMaintenanceGridInfo<CmType> = {};
    constructor(cmTypeListService: CmTypeListService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeList", cmTypeDomain, cmTypeService, tipSharedService);
        this.cmTypeListService = cmTypeListService;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_TYPE_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_TYPE_LIST_GRID_GENERIC_NAME;
        this.loadData();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.codeMaintenanceListComponent.changeSelectedRow();
        });

        // this.subscribeToEventQueueService(this.domain, "CM_SHOW_HISTORY_CHANGED", () => {
        //     this.updateDataSources();
        // });

        // this.subscribeToEventQueueService(this.domain, "CM_TYPE_RECORD_DELETED", () => {
        //     this.updateDataSources();
        // });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<CmType, CmTypeDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.cmTypeListService.getCmTypeListCurrentGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    loadData() {
        if (this.domain.originalGridData.length == 0 && !this.domain.showHistory) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.cmTypeListService.getCmTypeList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.cmTypeList) {
                        let modifiedData = data.cmTypeList.map(row => {
                            this.prepareDataForUI(row);
                            return row;
                        });
                        this.domain.originalGridData = lodash.cloneDeep(modifiedData);
                    } else {
                        this.domain.originalGridData = [];
                    }
                    // this.updateDataSources();
                }
            });
        } else {
            // this.updateDataSources();
        }
    }

    // updateDataSources() {
    //     this.gridInfo.gridDataSource = new TipGridDataSource(
    //         this.domain.getOriginalGridData.bind(this.domain),
    //         this.domain.getCurrentGridResults.bind(this.domain),
    //         this.domain.getCurrentSelectedRecord.bind(this.domain),
    //         this.domain.getCurrentRecordIndex.bind(this.domain),
    //         this.domain.setCurrentGridResults.bind(this.domain),
    //         this.domain.setCurrentSelectedRecord.bind(this.domain),
    //         this.domain.setCurrentRecordIndex.bind(this.domain)
    //    );
    // }
}