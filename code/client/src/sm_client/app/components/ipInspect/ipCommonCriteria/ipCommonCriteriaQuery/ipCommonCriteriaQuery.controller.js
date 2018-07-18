'use strict';
import $log from 'hlog';
import IpCommonCriteriaController from '../ipCommonCriteria.controller';

class IpCommonCriteriaQueryController extends IpCommonCriteriaController {
    constructor ( ipCommonCriteriaService, dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'ipCommonCriteriaQuery', dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, ipCommonCriteriaService, $stateParams, $q, $scope, $location, $timeout );

        this.ipcommoncriteriadomain = ipcommoncriteriadomain;
        this.ipdomain = ipinspectdomain;
        this.sfedomain = shopfloorexecutiondomain;
        this.ipCommonCriteriaService = ipCommonCriteriaService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
   }

    activate () {
        super.activate();
    }

    queryOk() {
        let params = {
            businessUnit: this.userData.businessUnit,
            critCode: this.ipcommoncriteriadomain.query.critCode,
            skillLevel: this.ipcommoncriteriadomain.query.skillLevel,
            defectLocation: this.ipcommoncriteriadomain.query.defectLocation,
            referenceLocation: this.ipcommoncriteriadomain.query.referenceLocation,
            critDate: this.ipcommoncriteriadomain.query.critDate ? this.dateToFrmtDate(this.ipcommoncriteriadomain.query.critDate) : null,
            whoModified: this.ipcommoncriteriadomain.query.whoModified,
            critStatus: this.ipcommoncriteriadomain.query.critStatus,
            revisionRequired: this.ipcommoncriteriadomain.query.revisionRequired
        };
        this.ipCommonCriteriaService.queryIpCommonCriteria(params).then(data => {
            if (data.message) {
                this.ipCommonCriteriaQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element('#ipCommonCriteriaQueryWarningMess').modal('show');
            } else {
                this.ipcommoncriteriadomain.criteriaGridData = data.commonCriteriaList;
                this.scope.$broadcast('CRIT_LIST_UPDATED');
            }
        });
    }

    clickWarningOk() {
    }
}

export default IpCommonCriteriaQueryController;
