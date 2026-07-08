// LINT_TAG A6377CAE899B75239BD799080DBE6DFCDB8628C330199106E23FB840EA57F4E3
'use strict';
import { Injectable } from '@angular/core';
import { SfePwadmin } from '../../../common/dataservice/domain/sfePwadmin.model';
import { MdPwadmin } from '../../../common/dataservice/domain/mdPwadmin.model';
import { RecordLock } from 'src/sm_client/app/interfaces/RecordLock.interface';
import { MODULE_NAME } from 'src/sm_client/app/components/common/enums-angular';
export type MdRoutingDomainEventType = "ROUTING_CHANGED" |
    "ROUTING_CREATE" |
    "ROUTING_SAVE"|
    'SET_SCREEN_VIEW_ONLY' |
    'REFRESH_RECORD' |
    'RECORD_REFRESHED'| 'ROUTING_REFRESH' |
    'ROUTING_LIST_NAVIGATE';
import { RoutingListDTO } from 'src/sm_client/app/common/dataservice/dto/routingListDTO.model';
import { PaginatedGridDomain } from '../../tipBasicComponents/grid/paginatedGrid.domain';
import { DomainInterface } from 'src/sm_client/app/interfaces/domain.interface';


@Injectable({
    providedIn: 'root',
})

export class MdRoutingDomain extends PaginatedGridDomain<RoutingListDTO, MdRoutingDomainEventType> implements DomainInterface, RecordLock{

    memoMap: Map<any, any>;
    screenIsViewOnly: boolean;
    active: boolean;
    alwEditRouteInspStepOnly: boolean;
    allowedOpMethods: string[];
    accessType: string;
    recordEdited: boolean;
    newRecord: boolean;
    routingData: any;
    sfeSetup: SfePwadmin;
    mdSetup: MdPwadmin;
    applyOrCancelShow: boolean;
    isRouteReadOnly: boolean;
    isNew: boolean;
    userData: any;
    businessUnit: string;
    lockedSn: number;
    recordLockStatusMessage: string;
    lockedByOther: boolean;
    topicSubscribers: any[] = [];
    readonly recordLockModuleCode: string = MODULE_NAME.RO;
    usingChildren: boolean;
    queryData: any = {};

      shouldPerformOpenQueryOnGridLoad(): boolean {
          return !this.queryData || Object.keys(this.queryData).length === 0;
      }

      resetGridStateAfterRecordCreationForOpenQuery(dataGrid: any): void {
          // Reset grid state after record creation
          if (this.gridStateInfo) {
              this.gridStateInfo.loadOptions = {};
              this.gridStateInfo.shouldUpdateSelectionOnNextLoad = false;
              this.gridStateInfo.selectedHeaderRowIndex = null;
              this.gridStateInfo.listQueryInitiated = true;
          }
      }

      resetGridStateForFreshQuery(): void {
          if (this.gridStateInfo) {
              this.gridStateInfo.shouldUpdateSelectionOnNextLoad = false;
              this.gridStateInfo.selectedHeaderRowIndex = null;
              this.gridStateInfo.listQueryInitiated = true;
              this.gridStateInfo.allSelectedRows = [];
          }
      }

      getAllSelectedListRows(): any[] {
          if (this.gridStateInfo && this.gridStateInfo.allSelectedRows) {
              return this.gridStateInfo.allSelectedRows.map(row => row.rowData);
          }
          return [];
      }

    constructor () {
        super();
        this.clear();
        this.initGridStateInfo();
    }

    initGridStateInfo() {
        this.resetGridStateInfo("grouteCodePk");
    }

    clear () {
        this.active = true;
        this.memoMap = new Map();
        this.screenIsViewOnly = false;
        this.alwEditRouteInspStepOnly = false;
        this.allowedOpMethods = [ "I", "S" ];
        this.routingData = {};
        this.emptyHeader();
        this.lockedSn = 0;
        this.usingChildren = false;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    emptyHeader() {
        this.routingData.routeCode = {
            routeCode: null,
            auditTrailRevision: null,
            routeNumber: null,
            routingRevision: null,
            planNumber: null,
            routeDesc: null,
            alternate: null,
            hostOrganization: null,
            planRevision: null,
        };
    }

    // Object that holds current CA being edited/viewed as returned from the DB, plus any associated vars
    //  ie. caRecord, caTypeObject, various CALines, isCaEditing, isCaCreating, etc

    setScreenReadOnly(): void {
        this.dispatchEvent('SET_SCREEN_VIEW_ONLY');
    }

    resetEditFlags(): void {
        this.newRecord = false;
        this.recordEdited = false;
    }

    refreshSelectedRecord(): void {
        this.dispatchEvent('REFRESH_RECORD');
    }
}
