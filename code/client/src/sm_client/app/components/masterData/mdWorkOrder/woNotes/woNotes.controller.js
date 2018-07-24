'use strict';
import $log from 'hlog';
//import MDWorkOrderController from '../mdWorkOrder.controller';
import MasterDataController from '../../masterData.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class WONotesController extends MasterDataController {
    constructor(woNotesService, dataService, $state, mdworkorderdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('woNotes', dataService, mdworkorderdomain, woNotesService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.userData = dataService.getUser().getUserData();
        this.domain = mdworkorderdomain;
        this.woNotesService = woNotesService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.workOrderNotes = {};

        $scope.$on( 'tip:logout', () => {
            $log.info("woNotes tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.workOrderAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.activate();

    }

    activate(){
        super.activate();
            this.tabSaved = true;
            this.getWorkOrderNotes();
    }


    getWorkOrderNotes(){
        if(this.domain.selectedListRow) {
            let request = {
                "workOrder": this.domain.selectedListRow.workOrder,
                "businessUnit": this.userData.businessUnit
            }

            this.woNotesService.getWorkOrderNotes(request)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        self.$state.go('error', { data: data.message });
                    } 
                    else{
                        this.workOrderNotes.text = data.text;
                        this.workOrderAttachSettings.attachmentGrp = data.attachmentGrp
                        this.domain.setWorkOrderNotesData(data);
                    }
            });
        }
    }
    
        
    saveWorkOrderNotesData(){

        let request = {
            "workOrder": this.domain.selectedListRow.workOrder,
            "businessUnit": this.userData.businessUnit,
            "text": this.workOrderNotes.text
        }

        this.woNotesService.updateWorkOrderNotes(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message && data.messageType == 'ERROR') {
                    self.$state.go('error', { data: data.message });
                } 
                else{
                    this.workOrderNotes.text = data.text;
                    this.workOrderAttachSettings.attachmentGrp = data.attachmentGrp;
                    this.domain.setWorkOrderNotesData(data);
                }
            });

    }


   
}

export default WONotesController;
