'use strict';
import $log from 'hlog';
<<<<<<< HEAD
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
// import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
=======
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1

//insert code here
class SpecificCalibrationController extends ComponentController {
    constructor ( name, dataService, specificcalibrationdomain, specificCalibrationService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = specificcalibrationdomain;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
<<<<<<< HEAD
        this.operationToCommmonRelationService = specificCalibrationService;
=======
        this.operationTospecificCalibrationService = specificCalibrationService;
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

    }

    setRecord(record, scope){
        this.domain.currentSelectedCommodityRecord = record;
        this.relationScope.$broadcast('COMMODITY_RECORD_CHANGED');
    }

    // Navigation
    prevRecord() {
        console.log("prev Record")
        if (this.domain.currentCommodityCodeGridResults && this.domain.currentCommodityCodeGridResults.length > 1 && this.domain.currentCommodityRecordIndex > 0) {
            this.domain.currentCommodityRecordIndex--;
            this.setRecord(this.domain.currentCommodityCodeGridResults[this.domain.currentCommodityRecordIndex], this.Scope);
        }
    }

    nextRecord() {
        console.log("next Record")
        if (this.domain.currentCommodityCodeGridResults && this.domain.currentCommodityCodeGridResults.length > 1 && this.domain.currentCommodityRecordIndex < this.domain.currentCommodityCodeGridResults.length - 1) {
            this.domain.currentCommodityRecordIndex++;
            this.setRecord(this.domain.currentCommodityCodeGridResults[this.domain.currentCommodityRecordIndex], this.Scope);
        }

    }

    firstRecord() {
        console.log("first Record")
        if (this.domain.currentCommodityCodeGridResults && this.domain.currentCommodityCodeGridResults.length > 1) {
            this.domain.currentCommodityRecordIndex = 0;
            this.setRecord(this.domain.currentCommodityCodeGridResults[this.domain.currentCommodityRecordIndex], this.Scope);
        }

    }

    lastRecord() {
        console.log("last Record")
        if (this.domain.currentCommodityCodeGridResults && this.domain.currentCommodityCodeGridResults.length > 1) {
            this.domain.currentCommodityRecordIndex = this.domain.currentCommodityCodeGridResults.length - 1;
            this.setRecord(this.domain.currentCommodityCodeGridResults[this.domain.currentCommodityRecordIndex], this.Scope);
        };
    }
}

export default SpecificCalibrationController;
