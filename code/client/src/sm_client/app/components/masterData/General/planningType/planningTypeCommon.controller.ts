import { Router } from '@angular/router';
'use strict';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import {PlanningTypeDomain} from './planningType.domain';
import BaseComponentController from '../../../baseComponent.controller';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';

export class PlanningTypeCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    planningTypeService: any;
    domain: PlanningTypeDomain;
 
    constructor(name: string, planningTypeService: any, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, planningTypeDomain: PlanningTypeDomain, tipSharedService: TipSharedService, protected router: Router) {
        super(name, tipSharedService.angularDataService, navigationService, planningTypeDomain, tipSharedService, router);
        this.domain = planningTypeDomain;
        this.planningTypeService = planningTypeService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmPlanningType953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmPlanningType953 && this.userData.menuAccessMap.MDfrmPlanningType953.accessType == 'E') {
            if (this.domain.currentSelectedRecord && this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit) {
                this.domain.isScreenReadOnly = true;
            } else {
                this.domain.isScreenReadOnly = false;
            }
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }
    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.domain.dispatchEvent('PLANNING_TYPE_RECORD_CHANGED');
    }
    dataModified() {
        this.domain.recordEdited = true;
    }
    populatePlanningTypeList() {
        // TODO: Fix hlog usage - $log.info( 'query' );
        let params = {
            "planningType": this.domain.query.planningType,
            "planningDesc": this.domain.query.planningDesc,
            "rStatus":      this.domain.query.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.query.usingChildren
        };
        // TODO: Fix hlog usage - $log.info('PARAMS = ', params);
        this.planningTypeService.listPlanningTypes( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'planningTypeList: ', data );
                if ( data.message ) {
                    console.log('THIS IS HERE');
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    console.log('HERE IT IS');
                    if (data.gplanningTypeList != null) {
                        let tempData = data.gplanningTypeList.map(item => {
                            item.dateModifiedValue = dateToFrmtDateDetailedWithoutAmPm(item.dateModified);
                            return item;
                        });
                        this.domain.originalGridData = tempData;
                    } else {
                        this.domain.originalGridData = [];
                    }
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    if (this.domain.jumpToListTab == 1) {
                        this.domain.jumpToListTab = 0;
                        this.router.navigate(['/app/masterdata/planningtype/planningtypelist']);
                    }
                }
            });
    }

    updateDefaultPlanningTypeFlag(planningTypeRecord) {
        if (!planningTypeRecord || planningTypeRecord.isDefault === "F") {
            return;
        }
        let defaultOriginalPlanningTypeRecordIndex = this.domain.originalGridDataResults.findIndex( record => record.isDefault === "T"
            && record.gPlanningTypePk !== planningTypeRecord.gPlanningTypePk);
        if (defaultOriginalPlanningTypeRecordIndex >= 0) {
            this.domain.originalGridDataResults[defaultOriginalPlanningTypeRecordIndex].isDefault = "F";
        }
        let defaultPlanningTypeRecordIndex = this.domain.originalGridData.findIndex( record => record.isDefault === "T"
            && record.gPlanningTypePk !== planningTypeRecord.gPlanningTypePk);
        if (defaultPlanningTypeRecordIndex >= 0) {
            this.domain.originalGridData[defaultPlanningTypeRecordIndex].isDefault = "F";
        }
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }
    
}
