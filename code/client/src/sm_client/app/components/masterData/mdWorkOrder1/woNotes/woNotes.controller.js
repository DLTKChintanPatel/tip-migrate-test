// LINT_TAG 4021FD1126201AC8979D347A94B343FD5F9A80941F3DBA3DE0956C41D8294CAD
'use strict';
import $log from 'hlog';
//import MDWorkOrderController from '../mdWorkOrder.controller';
import MasterDataController from '../../masterData.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';
import lodash from 'lodash';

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
        this.changed = false;
        this.workOrderNotes = {};
        this.isDataLoading = false;

        $scope.$on( 'tip:logout', () => {
            $log.info("woNotes tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.workOrderAttachSettings = {
            "isViewOnly":          this.isScreenReadOnly(),
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.workOrderAttachSettings );
        this.domain.allAttachmentBarSettings = [ this.workOrderAttachSettings ];

        $scope.$on('WORK_ORDER_SAVE', (event, arg) => {
            this.saveWorkOrderNotesData();
        });

        $scope.$on('$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
            if (this.domain && this.domain.recordEdited) {
                event.preventDefault();
                this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessWorkOrder').modal('show');
            }
        });

        $scope.$on('WORK_ORDER_CHANGED', (event, arg) => {
            this.activate();
        });

        $scope.$on('WO_RECORD_CHANGED', (event, arg) => {
            this.activate();
        });

        this.activate();
    }

    activate() {
        super.activate();
        this.tabSaved = true;
        this.getWorkOrderNotes();
    }

    dataChanged(evnt) {
        if (!this.isDataLoading) {
            this.domain.recordEdited = true;
        }
    }

    saveAttachments (attachmentGrp) {
        this.workOrderAttachSettings.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    getCurrentSelectedWorkOrder() {
        if (lodash.size(this.domain.currentGridResults) > 0) {
            return this.domain.currentGridResults[this.domain.currentWoRecordIndex];
        } else {
            return null;
        }
    }

    checkIfWorkOrderIsNotApproved() {
        this.workOrderData = this.getCurrentSelectedWorkOrder();
        if (this.workOrderData.changeEventNum > 0 && this.workOrderData.planApprovalStatus != 'APPROVED') {
            return true;
        }
        return false;
    }

    isScreenReadOnly() {
        return this.domain.screenIsViewOnly == true || !this.domain.active
            || (this.domain.selectedListRow && this.domain.selectedListRow.businessUnit != this.userData.businessUnit)
            || this.checkWorkOrderCancelled(this.domain.selectedListRow)
            || this.checkIfWorkOrderIsNotApproved();
    }

    getWorkOrderNotes() {
        if (this.domain.selectedListRow) {
            this.dataLoading = true;
            let request = {
                "workOrder":    this.domain.selectedListRow.workOrder,
                "businessUnit": this.userData.businessUnit
            };

            this.woNotesService.getWorkOrderNotes(request)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        self.$state.go('error', { "data": data.message });
                    } else {
                        this.workOrderNotes.text = data.text;
                        this.workOrderAttachSettings.attachmentGrp = data.attachmentGrp;
                        this.domain.setWorkOrderNotesData(data);
                    }
                    setTimeout(() => {
                        this.isDataLoading = false;
                    }, 600);
                });
        }
    }

    saveWorkOrderNotesData() {
        if (this.domain.recordEdited) {
            this.isDataLoading = true;
            let request = {
                "workOrder":     this.domain.selectedListRow.workOrder,
                "businessUnit":  this.userData.businessUnit,
                "text":          this.workOrderNotes.text,
                "attachmentGrp": this.workOrderAttachSettings.attachmentGrp
            };

            this.woNotesService.updateWorkOrderNotes(request)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        self.$state.go('error', { "data": data.message });
                    } else {
                        this.workOrderNotes.text = data.text;
                        this.workOrderAttachSettings.attachmentGrp = data.attachmentGrp;
                        this.domain.setWorkOrderNotesData(data);
                        this.domain.recordEdited = false;
                        setTimeout(() => {
                            this.isDataLoading = false;
                        }, 600);
                    }
                });
        }
    }
}

export default WONotesController;
