'use strict';
import $log from 'hlog';
import IpCommonCriteriaController from '../ipCommonCriteria.controller';

class IpCommonCriteriaQueryController extends IpCommonCriteriaController {
    constructor ( ipCommonCriteriaService, dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'ipCommonCriteriaQuery', dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, ipCommonCriteriaService, $stateParams, $q, $scope, $location, $timeout );

        this.domain = ipcommoncriteriadomain;
        this.ipdomain = ipinspectdomain;
        this.sfedomain = shopfloorexecutiondomain;
        this.ipCommonCriteriaService = ipCommonCriteriaService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
   }

    activate () {
        super.activate();
    }
}

export default IpCommonCriteriaQueryController;
