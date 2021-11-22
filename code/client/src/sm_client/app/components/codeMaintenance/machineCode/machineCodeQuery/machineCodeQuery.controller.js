// LINT_TAG 5E1F70E52E80D8190D0FFF17FF3F5AE431CFE83ACB3AB330597107CB04C8167B
'use strict';
import $log from 'hlog';
import MachineCodeController from '../machineCode.controller';

class MachineCodeQueryController extends MachineCodeController {
    constructor(machineCodeQueryService, dataService, $state, machineCodeDomain, $stateParams, $q, $scope, $location, $timeout, machineCodeService, messageDialogBoxService) {
        super("machineCodeQuery", machineCodeService, dataService, $state, machineCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.machineCodeQueryService = machineCodeQueryService;
        this.parentScope = $scope.$parent.$parent;
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            "allowQueryLbu": false,
            "active":        true
        };
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "machine":      this.domain.queryData.machine,
            "machineDesc":  this.domain.queryData.machineDesc,
            "RStatus":      this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.allowQueryLbu
        };
        this.machineCodeQueryService.listSpcMachines( params )
            .then( data => {
                $log.info( 'machineCodeList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.spcMachineList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.codemaintenance.machinecode.machinecodelist');
                }
            } );
    }
}

export default MachineCodeQueryController;
