import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {EventsFormViewService} from './eventsFormView.service';
import {EventsDomain} from '../events.domain';
import {
    GenericCodeMaintenanceFormViewComponent
} from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import {CleanUpEvents, StateTransitionInfo} from '../../../baseComponent.controller';
import {DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX} from 'src/sm_client/app/components/common/enums-angular';
import {EventsCommonController} from "../eventsCommon.controller";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { Router } from '@angular/router';
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {EventListRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventListRequestDTO.model";
import {SnEventHist} from "src/sm_client/app/common/dataservice/domain/snEventHist.model";
import {showModal} from "../../../../utils/htmlComponentUtils";
import * as lodash from 'lodash';
import {dateToFrmtDateDetailedWithoutAmPm} from 'src/sm_client/app/utils/dateUtils';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';

@Component({
    selector: 'events-form-view',
    templateUrl: './eventsFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        GridComponent
    ]
})
export class EventsFormViewComponent extends EventsCommonController implements OnInit, OnDestroy, AfterViewInit {
    eventsFormViewService: EventsFormViewService;
    domain: EventsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    record: any;

    auditGridListContainer: string;
    auditGenericName: string;
    auditGridListConfig: TipGridConfig<SnEventHist>;
    gridHelper: GridHelper;
    auditGridData: SnEventHist[];

    firstLoad: boolean;
    auditGridSettings: any;
    recordViewOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild('auditTrailModal', {static: false}) auditTrailModal: ElementRef;

    constructor(eventsFormViewService: EventsFormViewService, eventsDomain: EventsDomain, tipSharedService: TipSharedService, router: Router) {
        super("eventsFormView", eventsDomain, tipSharedService, router);

        this.eventsFormViewService = eventsFormViewService;
        this.domain = eventsDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.createRecord();
        }
        this.recordViewOnly = this.isFieldReadOnly();

        this.auditGridListContainer = GRID_CONTAINERS_GENERIC_NAMES.EVENTS_AUDIT_LIST_GRID_CONTAINER;
        this.auditGenericName = GRID_CONTAINERS_GENERIC_NAMES.EVENTS_AUDIT_LIST_GENERIC_NAME;
        this.auditGridData = [];

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, (data: any) => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.recordViewOnly = this.isFieldReadOnly();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", (data: any) => {
            if (this.record.eventType && this.record.eventType != "") {
                this.saveData(this.record).then(success => {
                    if (success) {
                        this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.recordViewOnly = this.isFieldReadOnly();
                    }
                });
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    setTimeout(() => {
                        $('#eventType').focus();
                    }, 100);
                });
            }
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, (data: any) => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.recordViewOnly = this.isFieldReadOnly();
        });
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, (data: any) => {
            this.createRecord();
            this.recordViewOnly = this.isFieldReadOnly();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.setupGrid();
    }

    setupGrid(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.auditGridListContainer, this.auditGenericName, this.dataGrid.getGridInstance());
        this.auditGridListConfig = this.getAuditListGridConfigs();
    }

    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    createRecord () : void {
        this.record = {
            "eventType":                 null,
            "description":               null,
            "RStatus":                   'A',
            "businessUnit":              this.userData.businessUnit,
            "cascadeEvent":              'F',
            "incrIntervalItems":         'F',
            "incrIntItemHours":          'F',
            "incrIntItemUse":            'F',
            "resetIntervalItems":        'F',
            "resetIntItemHours":         'F',
            "resetIntItemUse":           'F',
            "incrUseSegAdvInterval":     'F',
            "incrUseSegResetInterval":   'F',
            "incrHoursSegAdvInterval":   'F',
            "incrHoursSegResetInterval": 'F',
            "uiConfigWidth":             null,
            "uiConfigHeight":            null,
            "whoModified":               null,
            "dateModified":              null,
            "revision":                  0
        };
    }

    updateIncrIntervalItems () : void {
        setTimeout(() => {
            if (this.record.incrIntervalItems != 'T') {
                this.record.incrIntItemHours = 'F';
                this.record.incrIntItemUse = 'F';
            }
            this.domain.recordIsEdited();
        }, 0);
    }

    updateResetIntervalItems () : void {
        setTimeout(() => {
            if (this.record.resetIntervalItems != 'T') {
                this.record.resetIntItemHours = 'F';
                this.record.resetIntItemUse = 'F';
            }
            this.domain.recordIsEdited();
        }, 0);
    }

    auditTrail () : void {
        let params : EventListRequestDTO = {
            "eventType":    this.record.eventType,
            "businessUnit": this.record.businessUnit
        };
        this.eventsFormViewService.getEventAudit(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.auditGridData.splice(0, this.auditGridData.length, ...data.eventAuditList);
                this.firstLoad = true;
                showModal(this.auditTrailModal.nativeElement);
            }
        });
    }

    getAuditListGridConfigs(): TipGridConfig<SnEventHist> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.auditGridListContainer); //Load default config from Grid Component
        gridConfig.columns = this.eventsFormViewService.getAuditListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.groupPanel = {
            visible: false
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            if (this.auditGridData.length > 0) {
                if (e.component.getSelectedRowKeys().length == 0 && this.firstLoad) {
                    e.component.selectRowsByIndexes([ 0 ]);
                }
                this.firstLoad = true;
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.getAuditGridSettings());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getAuditGridSettings() {
        return this.auditGridSettings;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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
