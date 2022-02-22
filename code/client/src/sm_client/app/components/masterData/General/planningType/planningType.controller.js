// LINT_TAG 84384DB3DED4236D5A99EE70D21B3D727F81AFD12F3D1999739AEB6C7D01AB80
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';

class PlanningTypeController extends ComponentController {
    constructor(name, planningTypeService, dataService, $state, planningTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.planningTypeService = planningTypeService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = planningTypeDomain;
        this.domain.jumpToListTab = 0;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.$state.previousState.name.includes("app.masterdata.planningtype")) {
            this.domain.clear();
        }
        console.log("planningType:", this);
        if (!this.vari) {
            this.initLanguage(timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.setAccess();
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmPlanningType953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmPlanningType953 && this.userData.menuAccessMap.MDfrmPlanningType953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit && this.domain.currentSelectedRecord.rStatus != "I") {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    prevRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    disableNext() {
        return this.domain.recordEdited || !this.domain.originalGridData.length || this.domain.currentRecordIndex == this.domain.originalGridData.length - 1;
    }

    disablePrev() {
        return this.domain.recordEdited || !this.domain.originalGridData.length || !this.domain.currentRecordIndex;
    }

    nextRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.Scope.$broadcast('PLANNING_TYPE_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PLANNING_TYPE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivatePlanningType();
                }
            });
    }

    reactivatePlanningType() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivatePlanningType();
                }
            });
    }

    deleteOrReactivatePlanningType() {
        let params = {
            "gplanningType": {
                ...this.domain.currentSelectedRecord,
                "rStatus": this.domain.currentSelectedRecord.rStatus == 'A' ? 'I' : 'A',
            },
            "businessUnit":   this.domain.currentSelectedRecord.businessUnit,
            "isReactivating": this.domain.currentSelectedRecord.rStatus == 'I' ? true : false
        };
        console.log('SHOULD BE DELETED');
        this.planningTypeService.deleteOrReactivatePlanningType(params).then(data => {
            console.log('ITEM DELETED');
            if (data.message) {
                if (this.domain.currentSelectedRecord.rStatus == 'A') {
                    this.domain.currentSelectedRecord.rStatus == 'I';
                }
                //DUPLICATE_RECORD_IN_OTHER_BU
                let warningMessage = this.vari[0][data.message];
                warningMessage = warningMessage.replace("%1%", this.vari[0].PLANNING_TYPE);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !angular.equals(item, this.domain.currentSelectedRecord));
        if (this.domain.originalGridDataResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = {};
        } else if (this.domain.currentRecordIndex == this.domain.originalGridDataResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
        this.domain.createMapSource();
        this.Scope.$broadcast('PLANNING_TYPE_RECORD_CHANGED');
    }

    createNewPlanningType() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.Scope.$broadcast('PLANNING_TYPE_RECORD_CHANGED');
        this.$state.go('app.masterdata.planningtype.planningtypeformview');
    }

    populatePlanningTypeList() {
        $log.info( 'query' );
        let params = {
            "planningType": this.domain.query.planningType,
            "planningDesc": this.domain.query.planningDesc,
            "rStatus":      this.domain.query.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.query.usingChildren
        };
        $log.info('PARAMS = ', params);
        this.planningTypeService.listPlanningTypes( params )
            .then( data => {
                $log.info( 'planningTypeList: ', data );
                if ( data.message ) {
                    console.log('THIS IS HERE');
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    console.log('HERE IT IS');
                    if (data.gplanningTypeList != null) {
                        let tempData = data.gplanningTypeList.map(item => {
                            item.dateModifiedValue = this.dateToFrmtDateDetailedWithoutAmPm(item.dateModified);
                            return item;
                        });
                        this.domain.originalGridData = tempData;
                    } else {
                        this.domain.originalGridData = [];
                    }
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    if (this.domain.jumpToListTab == 1) {
                        this.domain.jumpToListTab = 0;
                        this.$state.go('app.masterdata.planningtype.planningtypelist');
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

    cancelChanges() {
        this.clearFlags();
        this.Scope.$broadcast('PLANNING_TYPE_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_PLANNING_TYPE_CHANGES');
    }

    dataModified() {
        this.domain.recordEdited = true;
    }
}

export default PlanningTypeController;
