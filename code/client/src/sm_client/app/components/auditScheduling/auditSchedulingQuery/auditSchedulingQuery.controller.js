'use strict';
import $log from 'hlog';
import AuditSchedulingController from '../auditScheduling.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller'
// import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller' 

class AuditSchedulingQueryController extends AuditSchedulingController {
    constructor(auditSchedulingQueryService, dataService, $state, auditschedulingdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('auditSchedulingQuery', dataService, auditschedulingdomain, $state, $stateParams, $q, $scope, $timeout, $location);
        this.name = 'auditSchedulingQuery';
        this.stateParams = $stateParams;
        this.location =  $location;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.auditSchedulingQueryService = auditSchedulingQueryService;
        this.activate();

    }

    activate(){
        // super.activate();
        // this.initUISortingOptions();
        // this.loadUILayout();
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsAmSchedulingQueryDrawer = {
            connectWith: '#AmSchedulingQueryParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsGeneralView = {
            connectWith: '#AmSchedulingQueryParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.generalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }

        if(this.userData.isWebAdmin == false){
            this.sortableOptionsAmSchedulingQueryDrawer = {
                disabled : true
            }
            this.sortableOptionsGeneralView = {
                disabled : true
            }
        }

    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(){
        let params = {
            loginId: this.userData.loginId,
            screenName: this.name,
            typeCode: "auditScheduling",
            businessUnit: this.userData.businessUnit
        }
        super.loadUILayout(params).then(result => {
            if (result && angular.isString(result.layoutObject)) {
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if (uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    if (uiLayoutObj.generalView) {
                        this.generalView = uiLayoutObj.generalView;
                    }
                    if(uiLayoutObj.adminDrawerView) {
                        this.adminDrawerView = uiLayoutObj.adminDrawerView;
                    }
                } else {
                    // this.defaultUiFields();
                }
            }
            else {
                // this.defaultUiFields();
                $log.info("using default UI Layout for screen:" + params.screenName );
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assingViewDataSources(this.generalView, this.adminDrawerView);
            let combinedArrayOfAllSection = [this.generalView, this.adminDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        });
    }

    assingViewDataSources(generalView, adminDrawerView ) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(adminDrawerView);
    }
    

    auditSchedulingQuery(){
        // Build auditTypeList
        let params ={
            amSn: this.amSn,
            supplierNumber: this.supplierNumber,
            siteCode: this.siteCode,
            locationCode: this.locationCode,
            factoryCode: this.factoryCode,
            programCode: this.programCode,
            project: this.project,
            auditedBy: this.auditedBy,
            dateAuditDueFrom: this.dateAuditDueFrom ? this.dateToFrmtDate(this.dateAuditDueFrom) : null,
            dateAuditDueTo: this.dateAuditDueTo ? this.dateToFrmtDate(this.dateAuditDueTo) : null,
            dateStartedFrom: this.dateStartedFrom ? this.dateToFrmtDate(this.dateStartedFrom) : null,
            dateStartedTo: this.dateStartedTo ? this.dateToFrmtDate(this.dateStartedTo) : null,
            dateCompletedFrom: this.dateCompletedFrom ? this.dateToFrmtDate(this.dateCompletedFrom) : null,
            dateCompletedTo: this.dateCompletedTo ? this.dateToFrmtDate(this.dateCompletedTo) : null,
            assignedTo: this.assignedTo,
            toBeAudited: this.toBeAudited,
            auditStatus: this.auditStatus,
            customer: this.customer,
            fracasIdentifier: this.fracasIdentifier,
            summary: this.summary,
            scheduleComments: this.scheduleComments,
            partNumber: this.partNumber,
            processCode: this.processCode,
            commodityCode: this.commodityCode,
            auditApproved: this.auditApproved,
            approvedBy: this.approvedBy,
            dateApprovedFrom: this.dateApprovedFrom ? this.dateToFrmtDate(this.dateApprovedFrom) : null,
            dateApprovedTo: this.dateApprovedTo ? this.dateToFrmtDate(this.dateApprovedTo) : null,
            auditTypeList: this.auditTypeList,
            rStatus: this.rStatus,
            partGroup: this.partGroup,
            businessUnit: this.userData.businessUnit,
            loginId: this.businessUnit.loginId
        }
        this.auditSchedulingQueryService.auditSchedulingQuery(params).then(data =>{
            if(data.message){
                this.warningMessage = data.messsage;
                angular.element("#warningMessage").modal('show');
            }
            else{
                this.domain.auditSchedulingList = data.auditSchedulingListResponse
                // this.$state.go("app.auditscheduling.")
            }
        })
    }

    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        let frmtDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' +  date.getFullYear();
        return frmtDate;
    }
    
    
}

export default AuditSchedulingQueryController;
