// LINT_TAG 7D425249CC91E6A661618C49670790D75B84A5C2CEDA54A38F26B99B841C0300
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import SampleAdjustController from '../sampleAdjust.controller';

class SampleAdjustDetailController extends SampleAdjustController {
    constructor(sampleAdjustDetailService, dataService, $state, sampleAdjustDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super("sampleAdjustDetail", sampleAdjustDetailService, dataService, $state, sampleAdjustDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.sampleAdjustDetailService = sampleAdjustDetailService;

        var self = this;

        this.getSetupInfo();

        $scope.$on('SELECT_CHANGED', () => {
            self.changeSelectedRow(self);
        });

        $scope.$on('SAVE_RECORD', () => {
            self.saveData(self);
        });

        $scope.$on('CANCEL_EDIT', () => {
            self.domain.recordEdited = false;
            self.domain.newRecord = false;
            if (self.domain.currentRecord) {
                self.currentRecord = angular.copy(self.domain.currentRecord);
            } else {
                self.$state.go('app.codemaintenance.sampleadjust.sampleadjustquery');
            }
        });

        $scope.$on('NEW_RECORD', () => {
            this.currentRecord = {
                "gAutoLevelPk": 0,
                "sampleType":   "AUTO",
                "businessUnit": this.userData.businessUnit,
                "tipDefault":   "F"
            };
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.recordEdited) {
                event.preventDefault();
                self.messageDialogBoxService.show("SAVE_DATA_WARNING", self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.activate();
    }

    activate() {
        super.activate();
        if (this.domain.newRecord) {
            this.currentRecord = {
                "gAutoLevelPk": 0,
                "sampleType":   "AUTO",
                "businessUnit": this.userData.businessUnit,
                "tipDefault":   "F"
            };
        } else {
            this.currentRecord = angular.copy(this.domain.currentRecord);
        }
    }

    methodChanged() {
        this.domain.recordEdited = true;
        this.domain.levelChoices = [];
        this.currentRecord.inspectionLevel = null;
        this.currentRecord.aql = null;
        this.currentRecord.percentQty = null;
        if (this.domain.sampleLevels) {
            let filtList = this.domain.sampleLevels.filter( item => {
                return !item.planCode || item.planCode == this.currentRecord.planCode;
            });
            if (filtList && filtList.length > 0) {
                for (let i = 0; i < filtList.length; i++) {
                    this.domain.levelChoices.push( { "id": filtList[i].inspectionLevel, "name": filtList[i].inspectionLevel + " - " + filtList[i].inspLevelName });
                }
            }
        }
        this.domain.aqlChoices = [];
        if (this.domain.aqlSample) {
            let filtList = this.domain.aqlSample.filter( item => {
                return item.planCode == this.currentRecord.planCode;
            }).map( item => {
                return item.aql;
            });
            this.domain.aqlChoices = lodash.sortedUniq(filtList);
        }
    }

    recordViewOnly() {
        return this.domain.viewOnly || (this.currentRecord && this.currentRecord.sampleType !== 'AUTO');
    }

    levelViewOnly() {
        return this.domain.viewOnly || (this.currentRecord && this.currentRecord.sampleType == '1916') || this.hasQtyPerc();
    }

    qtyViewOnly() {
        return this.domain.viewOnly || !this.hasQtyPerc();
    }

    hasQtyPerc() {
        return this.currentRecord.planCode == 'F' || this.currentRecord.planCode == '%';
    }

    changeSelectedRow(self) {
        self.domain.currentRecord = self.domain.autoLevelListData[self.domain.currentRecordIndex];
        self.currentRecord = angular.copy(self.domain.currentRecord);
    }

    validate() {
        if (!this.currentRecord.autoLevel) {
            this.messageDialogBoxService.show("PLEASE_ENTER_AUTO_LEVEL", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                $('#autoLevel').focus();
                return false;
            });
        } else if (this.hasQtyPerc() && !this.currentRecord.percentQty) {
            this.messageDialogBoxService.show("PLEASE_ENTER_QTY_OR_PERC", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                $('#percentQty').focus();
                return false;
            });
        } else if (!this.currentRecord.autoLevelOrder) {
            this.messageDialogBoxService.show("PLEASE_ENTER_A_DISAPLAY_ORDER", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                $('#autoLevelOrder').focus();
                return false;
            });
        } else {
            return true;
        }
    }

    saveData(self) {
        $log.info("saveData");
        if (self.validate()) {
            self.sampleAdjustDetailService.saveSampleAdjustDetail(self.currentRecord).then( data => {
                $log.info("saveSampleAdjustDetail: ", data);
                if (data.message) {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        $('#autoLevel').focus();
                    });
                } else {
                    let res = data.autoLevelList[0];
                    if (self.domain.newRecord) {
                        let idx = self.domain.autoLevelListData.findIndex( item => {
                            return res.autoLevelOrder <= item.autoLevelOrder;
                        });
                        if (idx < 0) {
                            idx = self.domain.autoLevelListData.length;
                        }
                        self.domain.autoLevelListData.splice(idx, 0, res);
                        self.domain.currentRecordIndex = idx;
                    } else {
                        self.domain.autoLevelListData[self.domain.currentRecordIndex] = res;
                    }
                    self.domain.currentRecord = self.domain.autoLevelListData[self.domain.currentRecordIndex];
                    self.currentRecord = angular.copy(self.domain.currentRecord);
                    self.domain.newRecord = false;
                    self.domain.recordEdited = false;
                }
            });
        }
    }
}

export default SampleAdjustDetailController;
