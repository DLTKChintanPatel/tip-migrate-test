// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { AngularPartGroupFormViewService } from './angularPartGroupFormView.service';
import { AngularPartGroupDomain } from '../angularPartGroup.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { PartGroup } from 'src/sm_client/app/common/dataservice/domain/partGroup.model';
import { PartGroupUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupUpdateRequestDTO.model';
import lodash from 'lodash';

@Component({
    selector: 'angular-part-group-form-view',
    templateUrl: './angularPartGroupFormView.html'
})
export class AngularPartGroupFormView extends BaseComponentController implements OnInit, OnDestroy {
    angularPartGroupFormViewService: AngularPartGroupFormViewService;
    dataService: DataService;
    domain: AngularPartGroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newAngularPartGroupRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;
    warningMessOkClickAction: any;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(angularPartGroupFormViewService: AngularPartGroupFormViewService,
            angularPartGroupDomain: AngularPartGroupDomain, tipSharedService: TipSharedService) {
        super("angularPartGroupFormView", tipSharedService.dataService, tipSharedService.uiRouter, angularPartGroupDomain, tipSharedService);

        this.angularPartGroupFormViewService = angularPartGroupFormViewService;
        this.domain = angularPartGroupDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.record = {};
        this.warningMessOkClickAction = null;

       
    }

    ngOnInit(): void {
        super.onInit();

        if (this.domain && this.domain.currentSelectedRecord && this.domain.recordEdited == false) {//$$make sure
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit
            };
        }

        this.subscribeToEventQueueService( this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, function ( ) {
            if(this.domain && this.domain.currentSelectedRecord) {
                this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
            }
        } );

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            if (this.record.partGroup && this.record.partGroup != "") {
                this.saveData(); 
            } else {
                this.warningMessage = this.vari[0].ENTER_PART_GROUP;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#partGroup').focus();
                    }, 500);
                };
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            if(this.domain && this.domain.currentSelectedRecord) {
                this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
            }
        });
        
        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', () => {
            this.record = [];
            this.record = {
                "businessUnit": this.userData.businessUnit
            };
            this.domain.recordEdited = true;
        });
        
        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            if(this.domain.currentSelectedRecord && this.domain.currentSelectedRecord) {
                this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
            }
        });

        // $scope.$on( '$stateChangeStart', function ( event ) {
        //     if ( self.domain.recordEdited ) {
        //         event.preventDefault();
        //         self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
        //         angular.element('#warningMessPartGroupFormView').modal('show');
        //     }
        //     // transitionTo() promise will be rejected with
        //     // a 'transition prevented' error
        // } );
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck(): boolean {
        // Add your validations here
        return false;
    }

    saveData(): void {
        if (this.validationCheck()) {
            return;
        }
        this.record.businessUnit = this.userData.businessUnit; //$$make sure
        let params: PartGroupUpdateRequestDTO = {
            "isNew":           this.domain.newRecord,
            "partGroupRecord": this.record,
            "businessUnit":    this.userData.businessUnit,
            "reactivating":    false
        };


        this.angularPartGroupFormViewService.saveUpdatePartGroup( params )
            .subscribe( data => {
                $log.info( 'saveUpdatePartGroup: ', data );
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PART_GROUP);
                    // this.segmentScope.$emit("SET_WARNING_MESS", warningMessage);
                    // angular.element('#warningMessPartGroup').modal('show');
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let partGroup = data.partGroup;
                    if (this.domain.newRecord) {
                        // this.domain.originalGridData.push(partGroup);
                        // this.domain.gridDataResults.push(partGroup);
                        // this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(partGroup , this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(partGroup);
                        this.domain.clearFlags();
                    } // else {
                    //     let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    //     if (index != -1) {
                    //         this.domain.originalGridData.splice(index, 1, partGroup);
                    //     }
                    //     this.domain.gridDataResults[this.domain.currentRecordIndex] = partGroup;
                    // }
                   
                    this.domain.currentSelectedRecord = partGroup;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
                }
            } );

        // use following methods to update/push data in grid and change record after saving
        // record is the record which has been just saved
        // this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
        // this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
        // this.domain.clearFlags();
    }


    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record: PartGroup, item: PartGroup): boolean {
        return item.partGroup == record.partGroup;
    }


    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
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

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if (action) {
            action();
        }
    }
}
