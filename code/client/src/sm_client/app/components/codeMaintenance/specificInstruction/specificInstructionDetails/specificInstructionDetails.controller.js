'use strict';
import $log from 'hlog';
import SpecificInstructionController from '../specificInstruction.controller';
import GridController from '../../../grid/grid.controller';

class SpecificInstructionDetailsController extends SpecificInstructionController {
    constructor(specificInstructionDetailsService, dataService, $state, specificInstructionDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('specificinstructiondetails', dataService, specificInstructionDomain, specificInstructionDetailsService, $state, $stateParams, $q, $scope);
        super.activate();
        this.specificInstructionDetailsService = specificInstructionDetailsService;
        this.domain = specificInstructionDomain;
        this.dataService = dataService;
        this.initializeVariables();
    }

    initializeVariables() {
        this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord ? this.domain.currentSelectedSpecificInstructionRecord : {};
        this.dateModified = this.specificInstructionRecord.dateModified ? this.dateToFrmtDate( this.specificInstructionRecord.dateModified ) : null;
        this.whoModified = this.specificInstructionRecord.whoModified;
        this.specInstRev = this.specificInstructionRecord.specInstRev;
    }
}

export default SpecificInstructionDetailsController;