// LINT_TAG 33ADCFD0286081B0BF8338EFF67B2EB89DB345274747B2EC5F547D5E82389E2
'use strict';
import $log from 'hlog';
import IpCommonCriteriaController from '../ipCommonCriteria.controller';
import { openDefectLocationFindForm } from '../../../common/defectLocationFindForm/defectLocationFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openCriteriaClassCodeFindForm } from '../../../common/criteriaClassCodeFindForm/criteriaClassCodeFindForm.controller';

class IpCommonCriteriaQueryController extends IpCommonCriteriaController {
    constructor ( ipCommonCriteriaService, dataService, ipcommoncriteriadomain, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'ipCommonCriteriaQuery', dataService, ipcommoncriteriadomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );

        this.ipcommoncriteriadomain = ipcommoncriteriadomain;
        this.ipCommonCriteriaService = ipCommonCriteriaService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        if ($stateParams && $stateParams.accessType) {
            this.ipcommoncriteriadomain.accessType = $stateParams.accessType;
        }
        this.skillLevelMRUValues = this.dataService.getMRUList( "skillLevelMRU" );
        this.defectLocationMRUValues = this.dataService.getMRUList( "defectLocationMRU" );
        this.ipcommoncriteriadomain.deleteDisable = true;
        if (this.ipcommoncriteriadomain.accessType != "E") {
            this.ipcommoncriteriadomain.createNewDisable = true;
        } else {
            this.ipcommoncriteriadomain.createNewDisable = false;
        }
        this.messageDialogBoxService =  messageDialogBoxService;
        this.ipcommoncriteriadomain.saveDataDisable = true;
        this.updateButtons();
        // this.query = {
        //     "critCode":          "",
        //     "skillLevel":        "",
        //     "defectLocation":    "",
        //     "referenceLocation": "",
        //     "critDate":          null,
        //     "whoModified":       "",
        //     "critStatus":        "",
        //     "revisionRequired":  undefined,
        //     "dateApproved":      null,
        //     "approvedBy":        "",
        //     "dateCompleted":     null,
        //     "completedBy":       ""
        // };
        this.critStatusArray = [ "", "N", "W", "A" ];
        this.accountabilityArray = [ "", "C", "P", "F", "A" ];

        let self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info( "comminCrit tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );
    }

    activate () {
        super.activate();
    }

    queryOk () {
        if ( this.ipcommoncriteriadomain.query.skillLevel ) {
            this.dataService.addMRUEntry( "skillLevelMRU", this.ipcommoncriteriadomain.query.skillLevel );
        }
        if ( this.ipcommoncriteriadomain.query.defectLocation ) {
            this.dataService.addMRUEntry( "defectLocationMRU", this.ipcommoncriteriadomain.query.defectLocation );
        }
        let params = {
            "businessUnit":          this.userData.businessUnit,
            "critCode":              this.ipcommoncriteriadomain.query.critCode,
            "skillLevel":            this.ipcommoncriteriadomain.query.skillLevel,
            "accountabilityType":    this.ipcommoncriteriadomain.query.accountabilityType,
            "defectLocation":        this.ipcommoncriteriadomain.query.defectLocation,
            "referenceLocation":     this.ipcommoncriteriadomain.query.referenceLocation,
            "critDate":              this.ipcommoncriteriadomain.query.critDate ? this.dateToFrmtDate( this.ipcommoncriteriadomain.query.critDate ) : null,
            "whoModified":           this.ipcommoncriteriadomain.query.whoModified,
            "critStatus":            this.ipcommoncriteriadomain.query.critStatus,
            "requireRevision":       this.ipcommoncriteriadomain.query.revisionRequired,
            "approvedBy":            this.ipcommoncriteriadomain.query.approvedBy,
            "completedBy":           this.ipcommoncriteriadomain.query.completedBy,
            "critDesc":              this.ipcommoncriteriadomain.query.critDesc,
            "classification":        this.ipcommoncriteriadomain.query.classification,
            "prvntIfPriorCritIncmp": this.ipcommoncriteriadomain.query.prvntIfPriorCritIncmp == true ? "T" : (this.ipcommoncriteriadomain.query.prvntIfPriorCritIncmp == false ? 'F' : this.ipcommoncriteriadomain.query.prvntIfPriorCritIncmp),
            "approved":              this.ipcommoncriteriadomain.query.approved == true ? "T" : (this.ipcommoncriteriadomain.query.approved == false ? 'F' : this.ipcommoncriteriadomain.query.approved),
            "completed":             this.ipcommoncriteriadomain.query.completed == true ? "T" : (this.ipcommoncriteriadomain.query.completed == false ? 'F' : this.ipcommoncriteriadomain.query.completed),
            "dateApproved":          this.ipcommoncriteriadomain.query.dateApproved ? this.dateToFrmtDate( this.ipcommoncriteriadomain.query.dateApproved ) : this.ipcommoncriteriadomain.query.dateApproved,
            "dateCompleted":         this.ipcommoncriteriadomain.query.dateCompleted ? this.dateToFrmtDate( this.ipcommoncriteriadomain.query.dateCompleted ) : this.ipcommoncriteriadomain.query.dateCompleted,
            "machineDataDeviceId":   this.ipcommoncriteriadomain.query.deviceId,
            "queryLbu":              this.ipcommoncriteriadomain.usingChildren
        };
        this.ipCommonCriteriaService.queryIpCommonCriteria( params ).then( data => {
            if ( data.message ) {
                this.ipCommonCriteriaQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element( '#ipCommonCriteriaQueryWarningMess' ).modal( 'show' );
            } else {
                this.ipcommoncriteriadomain.clear();
                this.ipcommoncriteriadomain.criteriaGridData = data.commonCriteriaList;
                for ( let row of this.ipcommoncriteriadomain.criteriaGridData ) {
                    row.isInstTextRevised = 'F';
                    row.isReviewTextRevised = 'F';
                }
                this.ipcommoncriteriadomain.newQueryExecuted = true;
                this.ipcommoncriteriadomain.modifiedCritRecord = null;
                this.$state.go( 'app.ipcommoncriteria.ipcommoncriterialist' );
            }
        } );
    }

    queryClear () {
        this.ipcommoncriteriadomain.query = {
            "critCode":              "",
            "skillLevel":            "",
            "defectLocation":        "",
            "referenceLocation":     "",
            "critDate":              null,
            "whoModified":           "",
            "critStatus":            "",
            "critDesc":              "",
            "classification":        "",
            "prvntIfPriorCritIncmp": undefined,
            "approved":              undefined,
            "completed":             undefined,
            "revisionRequired":      undefined,
            "dateApproved":          null,
            "approvedBy":            "",
            "dateCompleted":         null,
            "completedBy":           "",
            "accountabilityType":    ""
        };
        this.ipcommoncriteriadomain.usingChildren = false;
        // this.ipcommoncriteriadomain.clear();
    }

    clickWarningOk () {
    }

    //Find Form
    openDefectLocationFindForm() {
        angular.element('#defectLocationQuery').modal('show');
        openDefectLocationFindForm(this);
    }

    defectLocationFindFormGridClickOK(selectedRow) {
        angular.element('#defectLocationQuery').modal('hide');
        this.ipcommoncriteriadomain.query.defectLocation = selectedRow.defectLocation;
    }

    openLoginIdForm(fieldToUpdate) {
        this.fieldToUpdate = fieldToUpdate;
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(selectedRowsData) {
        angular.element("#loginIdQuery").modal("hide");
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.ipcommoncriteriadomain.query[this.fieldToUpdate] = selectedRowsData[0].loginId;
        }
    }

    openSkillLevelFindFormModal () {
        angular.element( '#skillLevelQuery' ).modal( 'show' );
        openSkillLevelFindForm( this, "IP" );
    }

    skillLevelFindFormGridClickOK ( rowData ) {
        angular.element( '#skillLevelQuery' ).modal( 'hide' );
        if (rowData && rowData.skillLevel) {
            this.ipcommoncriteriadomain.query.skillLevel = rowData.skillLevel;
        }
    }

    findFormCommonCrit () {
        angular.element( '#commonCriteriaQuery' ).modal( 'show' );
        openCommonCriteriaFindForm( this, "IP" );
    }

    commonCriteriaFindFormGridClickOK ( rowData ) {
        angular.element( '#commonCriteriaQuery' ).modal( 'hide' );
        this.ipcommoncriteriadomain.query.critCode = rowData[0].critCode;
    }

    openCriteriaClassCodeFindForm () {
        angular.element('#criteriaClassQuery').modal('show');
        openCriteriaClassCodeFindForm(this, false);
    }

    criteriaClassCodeFindFormGridClickOK (selectedRows) {
        angular.element('#criteriaClassQuery').modal('hide');
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].classification) {
            this.ipcommoncriteriadomain.query.classification = selectedRows[0].classification;
        }
    }
}

export default IpCommonCriteriaQueryController;
