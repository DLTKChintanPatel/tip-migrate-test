// LINT_TAG 1D077CF2748D8894B48BF5795D5EF0D70046E11C070EE7AB807A9E076303C15A
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
class SkipLotController extends RiParametersController {
    constructor(skipLotService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("skipLot", skipLotService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.skipLotService = skipLotService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});
        this.checkBoxes = [
            'skipactive',
            'skipLotReject',
            'skipLotScrap',
            'skipLotMrb',
        ];
    }

    openLoginIdFindForm(){
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(data){
        this.domain.currentSelectedRevision.skipLotEmailTo = data[0].loginId;
        angular.element('#loginIdQuery').modal('hide');
    }

}

export default SkipLotController;
