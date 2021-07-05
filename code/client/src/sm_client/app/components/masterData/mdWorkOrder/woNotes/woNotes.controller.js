// LINT_TAG B9A5330E051ABF7FDF635264306150D236AC901226242B11E93938DDFA1D82C9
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
            "isViewOnly":          this.domain.screenIsViewOnly || !this.domain.active,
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
