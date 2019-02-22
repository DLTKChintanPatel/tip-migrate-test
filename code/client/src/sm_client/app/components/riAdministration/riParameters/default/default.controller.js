// LINT_TAG 34F1FC57068CC980F7081D20B80AFE3A43D80F2E45372453969FADEF5B5ADC9E
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class DefaultController extends RiParametersController {
    constructor(defaultService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("default", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.defaultService = defaultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_SETUP_LOADED', () => {
            this.loadOptions();
        });
        this.loadOptions();
    }

    loadOptions() {
        this.inspTypeDfltOptions = ['F', 'L', 'P', 'E'];
        this.recOrPartPriorOptions = ['R', 'P', 'N'];
        this.sampMthdDfltOptions = angular.copy(this.domain.methodList.map(method => method.planCode));
        this.inspLevelDfltOptions = angular.copy(this.domain.inspectionLevelList
            .filter(level => level.planCode == this.domain.currentSelectedRevision.sampMthdDflt)
            .map(level => level.inspectionLevel));
        this.asSampMthdDfltOptions = angular.copy(this.domain.methodList.map(method => method.planCode));
        this.riDfltInspLevelOptions = angular.copy(this.domain.inspectionLevelList
            .filter(level => level.planCode == this.domain.currentSelectedRevision.asSampMthdDflt)
            .map(level => level.inspectionLevel));
        this.getAqlSampleListByPlanCode();
        this.getAsAqlSampleListByPlanCode();
    }

    changeSampleMethod(){
        this.getAqlSampleListByPlanCode();
        this.inspLevelDfltOptions = angular.copy(this.domain.inspectionLevelList
            .filter(level => level.planCode == this.domain.currentSelectedRevision.sampMthdDflt)
            .map(level => level.inspectionLevel));
        this.valueChanged();
    }

    changeAsSampleMethod(){
        this.getAsAqlSampleListByPlanCode();
        this.riDfltInspLevelOptions = angular.copy(this.domain.inspectionLevelList
            .filter(level => level.planCode == this.domain.currentSelectedRevision.asSampMthdDflt)
            .map(level => level.inspectionLevel));
        this.valueChanged();
    }

    getAqlSampleListByPlanCode () {
        if ( this.domain.currentSelectedRevision.sampMthdDflt ) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "planCode":     this.domain.currentSelectedRevision.sampMthdDflt
            };
            this.defaultService.getAqlSampleList( params ).then( data =>{
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX_OK);
                    this.aqlArrayList = [];
                } else {
                    this.aqlArrayList = data.aqlSampleList;
                }
            } );
        } else {
            this.aqlArrayList = [];
        }
    }

    getAsAqlSampleListByPlanCode () {
        if ( this.domain.currentSelectedRevision.asSampMthdDflt ) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "planCode":     this.domain.currentSelectedRevision.asSampMthdDflt
            };
            this.defaultService.getAqlSampleList( params ).then( data =>{
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX_OK);
                    this.asAqlArrayList = [];
                } else {
                    this.asAqlArrayList = data.aqlSampleList;
                }
            } );
        } else {
            this.asAqlArrayList = [];
        }
    }
}

export default DefaultController;
