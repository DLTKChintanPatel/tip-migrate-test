'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';

class AuditIdentificationController extends AuditProcessController {
    constructor(auditIdentificationService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope) {
        super('auditIdentification', dataService, auditprocessdomain, $state, $stateParams, $q, $scope);

        //This code sets the tabs active and inactive.  Move to a common routine or make a tab component.         
        $("#auditList").removeClass("active");
        $("#auditIdentification").addClass("active");
        $("#auditResults").removeClass("active");
        this.auditParams = $stateParams.auditDTO;
        console.log('toStateData', this.auditParams);
        this.auditIdentificationData = "";
        this.auditIdentificationService = auditIdentificationService;
        if (this.auditParams) {
            this.loadAuditIdentificationData(this.auditParams);
            this.domain.setAuditIdentificationParams(this.auditParams);
        } else {
            this.loadAuditIdentificationData(this.domain.getAuditIdentificationParams());
        }
        this.setProcessCodeListGridAndData();
        this.setCommodityCodeListGridAndData();
        this.setPartGroupListGridAndData();
        this.setPartNumberListGridAndData();
        this.test = "test Data!";
        // this.loadUILayout();

        this.sortableOptionsAdminDrawer={
            connectWith: '#auditIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry);
            }
        }
        this.sortableOptionsCriticalView={
            connectWith: '#auditIdentificationParentId .tipitem',
            'ui-floating': true,
             stop: (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry);
            }
        }
        this.sortableOptionsStandardView={
            connectWith: '#auditIdentificationParentId .tipitem',
            'ui-floating': true,
             stop: (e, ui) => {
                var logEntry = this.standardView.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry);
            }
        }
    }

    defineUiFields() {
        this.adminDrawerView = [
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Approved By",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "approvedBy",
            },
            {
                id: 2,
                elementType: "input",
                displayLabelID: "Assigned to Name",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },
            {
                id: 2,
                elementType: "input",
                displayLabelID: "Audit Approved",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },
            {
                id: 2,
                elementType: "input",
                displayLabelID: "Audit Performed By",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },
            {
                id: 2,
                elementType: "input",
                displayLabelID: "Audit Performed by Name",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },
            {
                id: 2,
                elementType: "input",
                displayLabelID: "Complete by Name",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },
            {
                id: 2,
                elementType: "input",
                displayLabelID: "Completed By",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },
            {
                id: 2,
                elementType: "input",
                displayLabelID: "Customer Name",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },
            {
                id: 2,
                elementType: "input",
                displayLabelID: "Date Approved",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },
            {
                id: 2,
                elementType: "input",
                displayLabelID: "Pass or Fail",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },
            {
                id: 2,
                elementType: "input",
                displayLabelID: "Schedule Comments",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },
            {
                id: 2,
                elementType: "input",
                displayLabelID: "Type Revision",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },
                        
        ];
        this.criticalView = [
            {
                id: 1,
                elementType: "input",
                displayLabelID: "ASSIGNED_TO",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "assignedTo",
            },
            {
                id: 1,
                elementType: "textarea",
                displayLabelID: "STANDARD_AUDIT_OBJECTIVE",  //"Standard Audit Objective",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "objCommentText",
            },
            {
                id: 1,
                elementType: "input",
                displayLabelID: "AUDIT_STATUS", //Audit Status",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "objCommentText",
            },            
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Audit Type",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "auditType",
            },
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Business unit",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Customer",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Date Audit Due",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Date Completed",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Date Revised",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Date Started",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Factory Code",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "FRACAS Identifier",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Location Code",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Project",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Revised By",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Revision",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Sequence Number",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "amRecord.amsn",  
            },
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Site Code",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Started By",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "textarea",
                displayLabelID: "Summary",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Supplier",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "Supplier Name",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },   
            {
                id: 1,
                elementType: "input",
                displayLabelID: "To Be Audited",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "",
            },                          
        ];
        this.standardView = [{

        }];

    }

    loadAuditIdentificationData(auditParams) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            amSn: auditParams.amSn,
            auditTypeRev: auditParams.auditTypeRev,
            loginId: userData.loginId,
            businessUnit: auditParams.businessUnit,
            auditTypeCode: auditParams.auditType
        }
        this.auditIdentificationService.getAuditIdentificationData(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                } else {
                    this.auditIdentificationData = data;
                    this.processCodeListData = this.auditIdentificationData.amAuditToProcTabDTO;
                    this.partGroupListData = this.auditIdentificationData.amAuditToPgrpTabDTO;
                    this.commodityCodeListData = this.auditIdentificationData.amAuditToCommCodeTabDTO;
                    this.partNumberListData = this.auditIdentificationData.amAuditToPartNumTabDTO;
                    this.defineUiFields();
                }
            });
    }
    setProcessCodeListGridAndData(){
        this.gridContainerForProcessCodeList = 'gridContainer1';
        this.gridConfigForProcessCodeList = new GridController().getGridDefaultConfig();
        this.gridConfigForProcessCodeList['columns'] = this.auditIdentificationService.getProcessCodeListGridColumns();
    }

    setCommodityCodeListGridAndData(){
        this.gridContainerForCommodityCodeList = 'gridContainer2';
        this.gridConfigForCommodityCodeList = new GridController().getGridDefaultConfig(); 
        this.gridConfigForCommodityCodeList['columns'] = this.auditIdentificationService.getCommodityCodeListGridColumns();
    }

    setPartGroupListGridAndData(){
        this.gridContainerForPartGroupList = 'gridContainer3';
        this.gridConfigForPartGroupList = new GridController().getGridDefaultConfig(); 
        this.gridConfigForPartGroupList['columns'] = this.auditIdentificationService.getPartGroupListGridColumns();
    }

    setPartNumberListGridAndData(){
        this.gridContainerForPartNumberList = 'gridContaine4';
        this.gridConfigForPartNumberList = new GridController().getGridDefaultConfig(); 
        this.gridConfigForPartNumberList['columns'] = this.auditIdentificationService.getPartNumberListGridColumns();
    }

    clickSave(){
        $log.info('criticalview:',this.criticalView);
    }
}

export default AuditIdentificationController;
