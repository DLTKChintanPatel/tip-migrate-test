// LINT_TAG 5396A853D8575BD7811370044FFBE3BF1F2B467427208E8D482A40BA6EE1B3BC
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
        this.ipcommoncriteriadomain.deleteDisable = true;
        this.ipcommoncriteriadomain.createNewDisable = true;
        this.ipcommoncriteriadomain.saveDataDisable = true;
        this.query = {
            critCode: "",
            skillLevel: "",
            defectLocation: "",
            referenceLocation: "",
            critDate: null,
            whoModified: "",
            critStatus: "",
            revisionRequired: "",
            dateApproved: null,
            approvedBy: "",
            dateCompleted: null,
            completedBy: ""
        };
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
            revisionRequired: this.ipcommoncriteriadomain.query.revisionRequired,
            approvedBy: this.ipcommoncriteriadomain.query.approvedBy,
            completedBy: this.ipcommoncriteriadomain.query.completedBy,
            dateApproved: this.ipcommoncriteriadomain.query.dateApproved? this.dateToFrmtDate(this.ipcommoncriteriadomain.query.dateApproved) : this.ipcommoncriteriadomain.query.dateApproved,
            dateCompleted: this.ipcommoncriteriadomain.query.dateCompleted? this.dateToFrmtDate(this.ipcommoncriteriadomain.query.dateCompleted) : this.ipcommoncriteriadomain.query.dateCompleted
        };
        this.ipCommonCriteriaService.queryIpCommonCriteria(params).then(data => {
            if (data.message) {
                this.ipCommonCriteriaQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element('#ipCommonCriteriaQueryWarningMess').modal('show');
            } else {
                this.ipcommoncriteriadomain.clear();
                this.ipcommoncriteriadomain.criteriaGridData = data.commonCriteriaList;
                this.ipcommoncriteriadomain.newQueryExecuted = true;
                this.ipcommoncriteriadomain.modifiedCritRecord = null;
                if(this.ipcommoncriteriadomain.locus === 'SFE') {
                    this.$state.go('app.shopfloorexecution.sfeipinspect.sfeipcommoncriteria.sfeipcommoncriterialist');
                } else {
                    this.$state.go('app.ipinspect.ipcommoncriteria.ipcommoncriterialist');
                }
            }
        });
    }

    queryClear() {
        this.query = {
            critCode: "",
            skillLevel: "",
            defectLocation: "",
            referenceLocation: "",
            critDate: null,
            whoModified: "",
            critStatus: "",
            revisionRequired: "",
            dateApproved: null,
            approvedBy: "",
            dateCompleted: null,
            completedBy: ""
        };
        this.ipcommoncriteriadomain.clear();
    }

    clickWarningOk() {
    }
}

export default IpCommonCriteriaQueryController;
