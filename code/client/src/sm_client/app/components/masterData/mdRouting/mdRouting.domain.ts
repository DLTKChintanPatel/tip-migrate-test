// LINT_TAG A6377CAE899B75239BD799080DBE6DFCDB8628C330199106E23FB840EA57F4E3
'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { SfePwadmin } from '../../../common/dataservice/domain/sfePwadmin.model';
import { RecordLock } from 'src/sm_client/app/interfaces/RecordLock.interface';
import { MODULE_NAME } from '../../common/enums-angular';
export type MdRoutingDomainEventType = "ROUTING_CHANGED" | 
    "ROUTING_CHANGED_AND_GRID_UPDATED" | 
    "ROUTING_CREATE" |
    "ROUTING_SAVE"|
    'SET_SCREEN_VIEW_ONLY' | 
    'REFRESH_RECORD' | 
    'RECORD_REFRESHED'| 'ROUTING_REFRESH' | "RECORD_CHANGED_OR_SAVED_OR_CANCELED";
import { RoutingListDTO } from 'src/sm_client/app/common/dataservice/dto/routingListDTO.model';
import { PaginatedGridDomain } from '../../tipBasicComponents/grid/paginatedGrid.domain';
import { DomainEventTypes } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';


@Injectable({
    providedIn: 'root',
})

export class MdRoutingDomain extends PaginatedGridDomain<RoutingListDTO, MdRoutingDomainEventType> implements DomainInterface, RecordLock{

    mapSource: any;
    memoMap: Map<any, any>;
    screenIsViewOnly: boolean;
    routingList: any[];
    active: boolean;
    gridSettings: any;
    gridDataResults: any[];
    selectedRoutingIndex: number;
    selectedRouting: any;
    currentRecordIndex: number;
    currentSelectedRecord: any;
    originalGridData: any[];
    currentGridResults: any[];
    alwEditRouteInspStepOnly: boolean;
    allowedOpMethods: string[];
    accessType: string;
    recordEdited: boolean;
    newRecord: boolean;
    routingData: any;
    sfeSetup: SfePwadmin;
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
    //   gridStateInfo: any = { 
    //       loadOptions: {},
    //       shouldUpdateSelectionOnNextLoad: false,
    //       selectedHeaderRowIndex: null,
    //       listQueryInitiated: false 
    //   };
      activeRecordsGrid: string = 'A'; 
      dataGrid: any;
      isPivotGridUpdated: boolean = false; 
      newQueryExecuted: boolean = false; 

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
          this.newQueryExecuted = true;
      }

      getCurrentSelectedRecord(): any {
          return this.selectedRouting;
      }

      setCurrentSelectedRecord(record: any): void {
          this.currentSelectedRecord = record;
          this.selectedRouting = record; // Use reference instead of copy for consistency
          this.gridStateInfo.selectedHeaderRowIndex = this.currentRecordIndex;
      }

      getAllSelectedListRows(): any[] {
          if (this.gridStateInfo && this.gridStateInfo.allSelectedRows) {
              return this.gridStateInfo.allSelectedRows.map(row => row.rowData);
          }
          return [];
      }

      getCurrentNavigationResults(): any[] {
          const selectedRows = this.getAllSelectedListRows();
          if (selectedRows.length > 1) {
              return selectedRows;
          }
          return this.gridDataResults || [];
      }

      getCurrentNavigationIndex(): number {
          const navigationResults = this.getCurrentNavigationResults();
          const currentRecord = this.getCurrentSelectedRecord();
          if (!currentRecord || navigationResults.length === 0) {
              return -1;
          }
          return navigationResults.findIndex(row => 
              row.grouteCodePk === currentRecord.grouteCodePk
          );
      }

     
    //   setCurrentNavigationIndex(index: number): void {
    //       const navigationResults = this.getCurrentNavigationResults();
    //       if (index >= 0 && index < navigationResults.length) {
    //           const selectedRecord = navigationResults[index];
    //           this.setCurrentSelectedRecord(selectedRecord);
    //           if (this.gridDataResults) {
    //               this.selectedRoutingIndex = this.gridDataResults.findIndex(row => 
    //                   row.grouteCodePk === selectedRecord.grouteCodePk
    //               );
    //           }
    //       }
    //   }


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
        this.mapSource = {};
        this.memoMap = new Map();
        this.screenIsViewOnly = false;
        this.routingList = [];
        this.gridSettings = {};
        this.gridDataResults = [];
        this.selectedRoutingIndex = -1;
        this.selectedRouting = null;
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.originalGridData = [];
        this.currentGridResults = [];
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
            routeRev: null,
            routeNumber: null,
            mrpRouteRev: null,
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
