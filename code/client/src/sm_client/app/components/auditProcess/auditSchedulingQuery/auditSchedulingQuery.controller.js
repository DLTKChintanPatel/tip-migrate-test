// LINT_TAG C7703741F53843C128197A55599FC79B49825E2DFC99F48E5ED11DF9F96D0430
'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';

class AuditSchedulingQueryController extends AuditProcessController {
    constructor(auditSchedulingQueryService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, notificationService) {
        super('auditSchedulingQuery', dataService, auditprocessdomain, auditSchedulingQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.name = 'auditSchedulingQuery';
        this.stateParams = $stateParams;
        this.location =  $location;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.auditSchedulingQueryService = auditSchedulingQueryService;
        this.amSchedulingQueryObj = {};
        this.amSchedulingQueryObj.activeStatus = "T";
        this.forAssignedTo = false;
        this.forApprovedBy = false;
        this.forToBeAudited = false;
        this.parentScope = $scope.$parent.$parent.vm;
        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("AmSchedulingQueryParentId", displayAdminPane);
        this.activate();
    }

    activate() {
        super.activate();
        this.initUISortingOptions();
        this.loadUILayout();
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsAmSchedulingQueryDrawer = {
            "connectWith": '#AmSchedulingQueryParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#AmSchedulingQueryParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.generalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };

        if (!this.userData.isWebAdmin) {
            this.sortableOptionsAmSchedulingQueryDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
        }
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     "auditSchedulingQuery",
            "businessUnit": this.userData.businessUnit
        };
        super.loadUILayout(params).then(result => {
            if (result && angular.isString(result.layoutObject)) {
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                this.defaultUiFields();
                if (uiLayoutObj) {
                    let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.generalView, uiLayoutObj.adminDrawerView ]);
                    let allDefaultElements = super.createAndLoadLookUpMap([ this.generalView, this.adminDrawerView ]);
                    $log.info("Loading custom layout from server");
                    if (uiLayoutObj.generalView) {
                        this.generalView = this.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements);
                    }
                    if (uiLayoutObj.adminDrawerView) {
                        this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                    }
                }
            } else {
                this.defaultUiFields();
                $log.info("using default UI Layout for screen:" + params.screenName );
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assingViewDataSources(this.generalView, this.adminDrawerView);
            let combinedArrayOfAllSection = [ this.generalView, this.adminDrawerView ];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        });
    }

    defaultUiFields() {
        this.adminDrawerView = [

        ];
        this.generalView = [
            {
                "id":             "amSn",
                "elementType":    "input",
                "displayLabelID": "SEQUENCE_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "amSn",
            },
            {
                "id":               "dateAuditDueFrom",
                "elementType":      "datetoandfrom",
                "displayLabelID":   "DATE_AUDIT_DUE_FROM",
                "displayLabelID_2": "DATE_AUDIT_DUE_TO",
                "isVisible":        true,
                "isReadOnly":       false,
                "width":            'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName":   "amSchedulingQueryObj",
                "bindValue":        "dateAuditDueFrom",
                "bindValue2":       "dateAuditDueTo",
            },
            {
                "id":             "commodityCode",
                "elementType":    "input",
                "displayLabelID": "COMMODITY_CODE",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "commodityCode",
            },
            {
                "id":               "supplier",
                "elementType":      "searchableinput",
                "displayLabelID":   "SUPPLIER",
                "isVisible":        true,
                "isReadOnly":       false,
                "width":            'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName":   "amSchedulingQueryObj",
                "bindValue":        "supplierNumber",
                "ngClickEventName": "openFindFormForSupplier",
            },
            {
                "id":               "dateStartedFrom",
                "elementType":      "datetoandfrom",
                "displayLabelID":   "DATE_STARTED_FROM",
                "displayLabelID_2": "DATE_STARTED_TO",
                "isVisible":        true,
                "isReadOnly":       false,
                "width":            'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName":   "amSchedulingQueryObj",
                "bindValue":        "dateStartedFrom",
                "bindValue2":       "dateStartedTo",
            },
            {
                "id":             "partGroup",
                "elementType":    "input",
                "displayLabelID": "PART_GROUP",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "partGroup",

            },
            {
                "id":             "siteCode",
                "elementType":    "input",
                "displayLabelID": "SITE_CODE",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "siteCode",
            },
            {
                "id":               "dateCompletedFrom",
                "elementType":      "datetoandfrom",
                "displayLabelID":   "DATE_COMPLETED_FROM",
                "displayLabelID_2": "DATE_COMPLETED_TO",
                "isVisible":        true,
                "isReadOnly":       false,
                "width":            'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName":   "amSchedulingQueryObj",
                "bindValue":        "dateCompletedFrom",
                "bindValue2":       "dateCompletedTo",
            },

            {
                "id":             "locationCode",
                "elementType":    "input",
                "displayLabelID": "LOCATION_CODE",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "locationCode",
            },
            {
                "id":                      "assignedTo",
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "ASSIGNED_TO",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName":          "amSchedulingQueryObj",
                "bindValue":               "assignedTo",
                "ngClickEventName":        "openFindFormForAssignedTo",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownAssignedTo"
            },
            {
                "id":                      "approvedBy",
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "APPROVED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName":          "amSchedulingQueryObj",
                "bindValue":               "approvedBy",
                "ngClickEventName":        "openFindFormForApprovedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownApprovedBy"
            },
            {
                "id":             "factoryCode",
                "elementType":    "input",
                "displayLabelID": "FACTORY_CODE",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "factoryCode",
            },
            {
                "id":                      "toBeAudited",
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "TO_BE_AUDITED",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName":          "amSchedulingQueryObj",
                "bindValue":               "toBeAudited",
                "ngClickEventName":        "openFindFormForToBeAudited",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownToBeAudited"
            },
            {
                "id":               "dateApprovedFrom",
                "elementType":      "datetoandfrom",
                "displayLabelID":   "DATE_APPROVED_FROM",
                "displayLabelID_2": "DATE_APPROVED_TO",
                "isVisible":        true,
                "isReadOnly":       false,
                "width":            'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName":   "amSchedulingQueryObj",
                "bindValue":        "dateApprovedFrom",
                "bindValue2":       "dateApprovedTo",
            },
            {
                "id":             "programCode",
                "elementType":    "input",
                "displayLabelID": "PROGRAM_CODE",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "programCode",
            },
            {
                "id":             "auditStatus",
                "elementType":    "input",
                "displayLabelID": "AUDIT_STATUS",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "auditStatus",
            },
            {
                "id":             "auditType",
                "elementType":    "input",
                "displayLabelID": "AUDIT_TYPE",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "auditType",
            },
            {
                "id":             "project",
                "elementType":    "input",
                "displayLabelID": "PROJECT",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "project",
            },
            {
                "id":             "customer",
                "elementType":    "input",
                "displayLabelID": "CUSTOMER",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "customer",
            },
            {
                "id":                      "auditedBy",
                "elementType":             "input",
                "displayLabelID":          "AUDITED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName":          "amSchedulingQueryObj",
                "bindValue":               "auditedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownAuditedBy"
            },
            {
                "id":             "fracasIdentification",
                "elementType":    "input",
                "displayLabelID": "FRACAS_IDENTIFIER",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "fracasIdentification",
            },
            {
                "id":             "summary",
                "elementType":    "input",
                "displayLabelID": "SUMMARY",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "summary",
            },
            {
                "id":             "partNumber",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "partNumber",
            },
            {
                "id":             "scheduleComments",
                "elementType":    "input",
                "displayLabelID": "SCHEDULE_COMMENTS",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "scheduleComments",
            },
            {
                "id":             "processCode",
                "elementType":    "input",
                "displayLabelID": "PROCESS_CODE",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "processCode",
            },
            {
                "id":             "auditApproved",
                "elementType":    "checkbox",
                "displayLabelID": "AUDIT_APPROVED",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "auditApproved",
            },
            {
                "id":             "activeStatus",
                "elementType":    "checkbox",
                "displayLabelID": "ACTIVE_STATUS",
                "isVisible":      true,
                "isReadOnly":     false,
                "width":          'col-sm-4 col-md-4 col-xs-6',
                "dataSourceName": "amSchedulingQueryObj",
                "bindValue":      "activeStatus",
            },
        ];
    }

    drilldownAssignedTo() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.amSchedulingQueryObj.assignedTo, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownApprovedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.amSchedulingQueryObj.approvedBy, this.vari[0].APPROVED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownToBeAudited() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.amSchedulingQueryObj.toBeAudited, this.vari[0].TO_BE_AUDITED, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownAuditedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.amSchedulingQueryObj.auditedBy, this.vari[0].AUDITED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    assingViewDataSources(generalView, adminDrawerView ) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    auditSchedulingQuery() {
        // Build auditTypeList
        let auditType = [];
        if (this.amSchedulingQueryObj.auditType) {
            auditType.push(this.amSchedulingQueryObj.auditType);
        }

        let params = {
            "amSn":              this.amSchedulingQueryObj.amSn,
            "supplierNumber":    this.amSchedulingQueryObj.supplierNumber,
            "siteCode":          this.amSchedulingQueryObj.siteCode,
            "locationCode":      this.amSchedulingQueryObj.locationCode,
            "factoryCode":       this.amSchedulingQueryObj.factoryCode,
            "programCode":       this.amSchedulingQueryObj.programCode,
            "project":           this.amSchedulingQueryObj.project,
            "auditedBy":         this.amSchedulingQueryObj.auditedBy,
            "dateAuditDueFrom":  this.amSchedulingQueryObj.dateAuditDueFrom ? this.dateToFrmtDate(this.amSchedulingQueryObj.dateAuditDueFrom) : null,
            "dateAuditDueTo":    this.amSchedulingQueryObj.dateAuditDueTo ? this.dateToFrmtDate(this.amSchedulingQueryObj.dateAuditDueTo) : null,
            "dateStartedFrom":   this.amSchedulingQueryObj.dateStartedFrom ? this.dateToFrmtDate(this.amSchedulingQueryObj.dateStartedFrom) : null,
            "dateStartedTo":     this.amSchedulingQueryObj.dateStartedTo ? this.dateToFrmtDate(this.amSchedulingQueryObj.dateStartedTo) : null,
            "dateCompletedFrom": this.amSchedulingQueryObj.dateCompletedFrom ? this.dateToFrmtDate(this.amSchedulingQueryObj.dateCompletedFrom) : null,
            "dateCompletedTo":   this.amSchedulingQueryObj.dateCompletedTo ? this.dateToFrmtDate(this.amSchedulingQueryObj.dateCompletedTo) : null,
            "assignedTo":        this.amSchedulingQueryObj.assignedTo,
            "toBeAudited":       this.amSchedulingQueryObj.toBeAudited,
            "auditStatus":       this.amSchedulingQueryObj.auditStatus,
            "customer":          this.amSchedulingQueryObj.customer,
            "fracasIdentifier":  this.amSchedulingQueryObj.fracasIdentification,
            "summary":           this.amSchedulingQueryObj.summary,
            "scheduleComments":  this.amSchedulingQueryObj.scheduleComments,
            "partNumber":        this.amSchedulingQueryObj.partNumber,
            "processCode":       this.amSchedulingQueryObj.processCode,
            "commodityCode":     this.amSchedulingQueryObj.commodityCode,
            "auditApproved":     this.amSchedulingQueryObj.auditApproved,
            "approvedBy":        this.amSchedulingQueryObj.approvedBy,
            "dateApprovedFrom":  this.amSchedulingQueryObj.dateApprovedFrom ? this.dateToFrmtDate(this.amSchedulingQueryObj.dateApprovedFrom) : null,
            "dateApprovedTo":    this.amSchedulingQueryObj.dateApprovedTo ? this.dateToFrmtDate(this.amSchedulingQueryObj.dateApprovedTo) : null,
            "auditTypeList":     auditType,
            "rStatus":           this.amSchedulingQueryObj.activeStatus == "T" ? "A" : "I",
            "partGroup":         this.amSchedulingQueryObj.partGroup,
            "businessUnit":      this.userData.businessUnit,
            "loginId":           this.userData.loginId
        };
        this.auditSchedulingQueryService.auditSchedulingQuery(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.messsage;
                angular.element("#warningMessage").modal('show');
            } else {
                if (data.amRecordList) {
                    this.domain.clearAndInitiate();
                    super.setHeaderInfo({}, this.parentScope);
                    this.domain.auditResults = data.amRecordList;
                    this.$state.go("app.auditprocess.auditlist");
                }
            }
        });
    }

    clearQueryFields() {
        this.amSchedulingQueryObj.amSn = "";
        this.amSchedulingQueryObj.supplierNumber = "";
        this.amSchedulingQueryObj.siteCode = "";
        this.amSchedulingQueryObj.locationCode = "";
        this.amSchedulingQueryObj.factoryCode = "";
        this.amSchedulingQueryObj.programCode = "";
        this.amSchedulingQueryObj.project = "";
        this.amSchedulingQueryObj.auditedBy = "";
        this.amSchedulingQueryObj.dateAuditDueFrom = null;
        this.amSchedulingQueryObj.dateAuditDueTo = null;
        this.amSchedulingQueryObj.dateStartedFrom = null;
        this.amSchedulingQueryObj.dateStartedTo = null;
        this.amSchedulingQueryObj.dateCompletedFrom = null;
        this.amSchedulingQueryObj.dateCompletedTo = null;
        this.amSchedulingQueryObj.assignedTo = "";
        this.amSchedulingQueryObj.toBeAudited = "";
        this.amSchedulingQueryObj.auditStatus = "";
        this.amSchedulingQueryObj.customer = "";
        this.amSchedulingQueryObj.fracasIdentification = "";
        this.amSchedulingQueryObj.summary = "";
        this.amSchedulingQueryObj.scheduleComments = "";
        this.amSchedulingQueryObj.partNumber = "";
        this.amSchedulingQueryObj.processCode = "";
        this.amSchedulingQueryObj.commodityCode = "";
        this.amSchedulingQueryObj.auditApproved = "F";
        this.amSchedulingQueryObj.approvedBy = "";
        this.amSchedulingQueryObj.dateApprovedFrom = null;
        this.amSchedulingQueryObj.dateApprovedTo = null;
        this.amSchedulingQueryObj.auditType = "";
        this.amSchedulingQueryObj.activeStatus = "T";
        this.amSchedulingQueryObj.partGroup = "";
    }

    openFindFormForAssignedTo() {
        this.findFormLoaded.reassign = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.forAssignedTo = true;
            openPersonApprovalGroupModal(this, "AM_QUERY");
        }, 0);
    }

    openFindFormForApprovedBy() {
        this.findFormLoaded.reassign = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.forApprovedBy = true;
            openPersonApprovalGroupModal(this, "AM_QUERY");
        }, 0);
    }

    openFindFormForToBeAudited() {
        this.findFormLoaded.reassign = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.forToBeAudited = true;
            openPersonApprovalGroupModal(this, "AM_QUERY");
        }, 0);
    }

    openFindFormForSupplier() {
        this.findFormLoaded.supplier = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openSupplierFindForm(this);
            angular.element("#supplierQuery").modal("show");
        }, 0);
    }

    supplierFindFormGridClickOK(supplierNumber) {
        this.amSchedulingQueryObj.supplierNumber = supplierNumber;
    }

    setValueFromAssigneeFindForm(newValue) {
        if (this.forAssignedTo) {
            this.amSchedulingQueryObj.assignedTo = newValue;
            this.forAssignedTo = false;
        } else if (this.forApprovedBy) {
            this.amSchedulingQueryObj.approvedBy = newValue;
            this.forApprovedBy = false;
        } else if (this.forToBeAudited) {
            this.amSchedulingQueryObj.toBeAudited = newValue;
            this.forToBeAudited = false;
        }
    }
}

export default AuditSchedulingQueryController;
