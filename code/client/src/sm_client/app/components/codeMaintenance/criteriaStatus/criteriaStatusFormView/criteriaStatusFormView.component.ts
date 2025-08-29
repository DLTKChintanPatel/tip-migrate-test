// LINT_TAG 8F92A74C707F7D2F0EB709B2AC0D0A065E172828AE695057AE1E9081CA956899
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, Inject, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CriteriaStatusFormViewService } from './criteriaStatusFormView.service';
import { CriteriaStatusService } from '../criteriaStatus.service';
import { CriteriaStatusDomain } from '../criteriaStatus.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { CriteriaStatusCommonController } from '../criteriaStatusCommon.controller';
import { CriteriaStatusUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/criteriaStatusUpdateRequestDTO.model';
import { GOperationStatus } from 'src/sm_client/app/common/dataservice/domain/gOperationStatus.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { showModal } from '../../../../utils/htmlComponentUtils';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'defect-code-form-view',
    templateUrl: './criteriaStatusFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        TipInfoDrilldownComponent,
        FormsModule
    ]
})
export class CriteriaStatusFormView extends CriteriaStatusCommonController implements OnInit, OnDestroy {
    criteriaStatusFormViewService: CriteriaStatusFormViewService;
    criteriaStatusService: CriteriaStatusService;
    angularDataService: AngularDataService;
    domain: CriteriaStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newCriteriaStatusRecord: any;
    record: GOperationStatus;
    vari: any[];

    criteriaStatusAuditTrailGridContainer: string;
    criteriaStatusAuditTrailGridGenericName: string;
    criteriaStatusAuditTrailGridData: any[];
    criteriaStatusAuditTrailGridDataSource: TipGridDataSource<any>;
    criteriaStatusAuditTrailGridConfig: TipGridConfig<any>;
    criteriaStatusAuditTrailGridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;

    constructor(criteriaStatusFormViewService: CriteriaStatusFormViewService, angularDataService: AngularDataService,
        criteriaStatusDomain: CriteriaStatusDomain, criteriaStatusService: CriteriaStatusService, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {

        super("criteriaStatusFormView", angularDataService, navigationService, criteriaStatusDomain, tipSharedService);
        
        this.criteriaStatusFormViewService = criteriaStatusFormViewService;
        this.criteriaStatusService = criteriaStatusService;
        this.domain = criteriaStatusDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }
        this.criteriaStatusAuditTrailGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CRITERIA_STATUS_AUDIT_TRAIL_GRID_CONTAINER;
        this.criteriaStatusAuditTrailGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CRITERIA_STATUS_AUDIT_TRAIL_GRID_GENERIC_NAME;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewCriteriaStatusRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
        this.subscribeToEventQueueService(this.domain, "CRITERIA_STATUS_RECORD_CHANGED", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
            if (this.domain.newRecord) {
                this.changeRecordTo(this.getNewCriteriaStatusRecord());
            } else {
                this.changeRecordTo(this.domain.currentSelectedRecord);
            }
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_CRITERIA_STATUS_CHANGES", () => {
            this.saveData();
        });
    }

    ngAfterViewInit() {
        this.domain.criteriaStatusAuditTrailDataGrid = this.dataGrid;
        this.criteriaStatusAuditTrailGridHelper = new GridHelper(this.angularDataService, this.criteriaStatusAuditTrailGridContainer, this.criteriaStatusAuditTrailGridGenericName, this.dataGrid.getGridInstance());
        this.criteriaStatusAuditTrailGridDataSource = new TipGridDataSource(
            this.domain.getOriginalCriteriaStatusAuditTrailGridData.bind(this.domain),
            this.domain.getCurrentCriteriaStatusAuditTrailGridResults.bind(this.domain),
            this.domain.getCurrentelSectedCriteriaStatusAuditTrailSRecord.bind(this.domain),
            this.domain.getCurrentCriteriaStatusAuditTrailRecordIndex.bind(this.domain),
            this.domain.setCurrentCriteriaStatusAuditTrailGridResults.bind(this.domain),
            this.domain.setCurrentCriteriaStatusAuditTrailSelectedRecord.bind(this.domain),
            this.domain.setCurrentCriteriaStatusAuditTrailRecordIndex.bind(this.domain)
        )
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        if (this.domain.originalCriteriaStatusAuditTrailGridData) {
            this.criteriaStatusAuditTrailGridData = this.domain.originalCriteriaStatusAuditTrailGridData;
        } else {
            this.criteriaStatusAuditTrailGridData = [];
        }

        this.criteriaStatusAuditTrailGridConfig = this.getAuditTrailGridConfig();
    }

    getNewCriteriaStatusRecord() {
        return {
            "businessUnit":               this.userData.businessUnit,
            "appliesToAm":               'T',
            "appliesToGt":               'T',
            "appliesToIp":               'T',
            "appliesToRi":               'T',
            "amComplete":                'F',
            "gtComplete":                'F',
            "ipComplete":                'F',
            "riComplete":                'F',
            "excludeCriteriaReportsAm":  'F',
            "excludeCriteriaReportsGt":  'F',
            "excludeCriteriaReportsIp":  'F',
            "excludeCriteriaReportsRi":  'F',
            "suppressCriteriaMeasureIp": 'F',
            "suppressCriteriaMeasureRi": 'F',
            "suppressCriteriaMeasureAm": 'F',
            "suppressCriteriaMeasureGt": 'F'
        };
    }

    changeRecordTo(record) {
        this.record = record ? lodash.cloneDeep(record) : {};
        this.setAccess();
    }

    setAccess() {
        if (this.userData.menuAccessMap.MDfrmCriteriaStatus953 && this.userData.menuAccessMap.MDfrmCriteriaStatus953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit && this.record["rStatus"] != "I") {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    validationCheck() {
        let isValid = true;
        if (!this.record.statusCode) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_CRITERIA_STATUS_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_CRITERIA_STATUS_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        }
        return isValid;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        let params: CriteriaStatusUpdateRequestDTO = {
            "criteriaStatus": this.record,
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.domain.newRecord
        };
        params.criteriaStatus["rStatus"] = this.domain.newRecord ? 'A' : this.record["rStatus"];

        this.criteriaStatusFormViewService.updateSaveCriteriaStatus(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.vari[0].CRITERIA_STATUS);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.criteriaStatus) {
                this.domain.currentSelectedRecord = data.criteriaStatus;
                let index = this.domain.originalGridData.findIndex(item => item.statusCode == this.domain.currentSelectedRecord.statusCode);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.statusCode == this.domain.currentSelectedRecord.statusCode);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags();
            }
        });
    }

    changeSelectedRow() {
        let dataGrid = this.domain.criteriaStatusAuditTrailDataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedCriteriaStatusAuditTrailRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentCriteriaStatusAuditTrailRecordIndex, this.domain.currentSelectedRecord);
    }

    showAuditTrail() {
        if (!this.domain.newRecord && this.domain.currentSelectedRecord != null 
            && this.domain.currentSelectedRecord.statusCode) {
            showModal("#criteriaStatusAuditTrailModal");
            this.criteriaStatusAuditTrailGridData = [];
            this.criteriaStatusAuditTrailGridConfig = this.getAuditTrailGridConfig();
            let params = {
                "statusCode":   this.domain.currentSelectedRecord.statusCode,
                "businessUnit": this.userData.businessUnit
            };
            this.criteriaStatusFormViewService.getCriteriaStatusHist(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info( 'criteriaStatusAuditTrailList: ', data );
                if (data.message) {
                    let warningMessage = this.getVariMessage(this.vari[0][data.message]);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.criteriaStatusHist != null) {
                        this.criteriaStatusAuditTrailGridData = data.criteriaStatusHist;
                    } else {
                        this.criteriaStatusAuditTrailGridData = [];
                    }
                }
            });
        }
    }

    getAuditTrailGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.criteriaStatusAuditTrailGridContainer);
        gridConfig.columns = this.criteriaStatusService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.export = {
            "enabled": true,
            "fileName": "DataFile",
            "allowExportSelectedData": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual',
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.criteriaStatusAuditTrailGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.criteriaStatusAuditTrailGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.criteriaStatusAuditTrailGridDataSource.storeState(e.component, this.domain.setCriteriaStatusAuditTrailGridSetting.bind(this.domain))
        };

        gridConfig.stateStoring = this.criteriaStatusAuditTrailGridHelper.initGridStateStoring(this.domain.getCriteriaStatusAuditTrailGridSetting());
        gridConfig.toolbar = this.criteriaStatusAuditTrailGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedCriteriaStatusAuditTrailRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }

    showInfoDrilldown(fieldData, caption, type) {
        if (!this.record.whoModified) {
            return;
        }
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            this.infoDrilldown.showInfoDrilldown(caption, params);
        }
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}

