// LINT_TAG 896C791D4B5967A3ECF5CCCFA5A197EABF0F73DCE81F392539FDD7BE4AAA984A
'use strict';
import $log from 'hlog';
import CostWorkTypeController from '../costWorkType.controller'

class CostWorkTypeQueryController extends CostWorkTypeController {
    constructor(costWorkTypeQueryService, dataService, $state, costWorkTypeDomain, $stateParams, $q, $scope, $location, $timeout, costWorkTypeService, messageDialogBoxService) {
        super("costWorkTypeQuery", costWorkTypeService, dataService, $state, costWorkTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.costWorkTypeQueryService = costWorkTypeQueryService;
        this.parentScope = $scope.$parent.$parent;
    } 

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            active: true
        };
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            costWorkType: this.domain.queryData,
            rStatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.costWorkTypeQueryService.getCostWorkTypeList( params )
            .then( data => {
                $log.info( 'costWorkTypeList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.costWorkTypeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.codemaintenance.costworktype.costworktypelist');
                }
            } );
    }
  
}

export default CostWorkTypeQueryController;
