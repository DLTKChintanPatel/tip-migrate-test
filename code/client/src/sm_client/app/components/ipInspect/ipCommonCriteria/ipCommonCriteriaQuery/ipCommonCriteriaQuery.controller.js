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
        this.skillLevelMRUValues = this.dataService.getMRUList("skillLevelMRU");
        this.defectLocationMRUValues = this.dataService.getMRUList("defectLocationMRU");
        this.validCriteriaStatuses = ['', 'N', 'W', 'A'];
   }

    activate () {
        super.activate();
    }

    queryOk() {
        if(this.ipcommoncriteriadomain.query.skillLevel) {
            this.dataService.addMRUEntry("skillLevelMRU", this.ipcommoncriteriadomain.query.skillLevel);
        }
        if(this.ipcommoncriteriadomain.query.defectLocation) {
            this.dataService.addMRUEntry("defectLocationMRU", this.ipcommoncriteriadomain.query.defectLocation);
        }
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
                this.ipcommoncriteriadomain.currentGridResults = [];
                for(let row of this.ipcommoncriteriadomain.criteriaGridData) {
                    this.ipcommoncriteriadomain.currentGridResults.push(row);
                }
                if(this.ipcommoncriteriadomain.criteriaGridData.length > 0) {
                    this.ipcommoncriteriadomain.selectedListRow = this.ipcommoncriteriadomain.currentGridResults[0];
                } else {
                    this.ipcommoncriteriadomain.selectedListRow = null;
                }
                this.ipcommoncriteriadomain.currentCritRecordIndex = 0;
                this.ipcommoncriteriadomain.currentRecordIndex = 0;
                this.ipcommoncriteriadomain.newQueryExecuted = true;
                this.scope.$broadcast('CRIT_LIST_UPDATED');
            }
        });
    }

    clickWarningOk() {
    }
}

export default IpCommonCriteriaQueryController;
