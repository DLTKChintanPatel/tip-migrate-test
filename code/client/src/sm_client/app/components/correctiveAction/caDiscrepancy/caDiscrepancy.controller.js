'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class caDiscrepancyController extends CorrectiveActionController {
    constructor(caDiscrepancyService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location) {
        super('caDiscrepancy', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.lookUp = {}; this.activate();
        this.location =  $location;
        //This code sets the tabs active and inactive.  Move to a common routine or make a tab component.         
        $("#caDiscrepancy").addClass("active");
        $("#caIdentification").removeClass("active");
        $("#caCauseCorrectiveAction").removeClass("active");
        $("#caFollowUp").removeClass("active");
        $("#caClosure").removeClass("active");
        $("#caList").removeClass("active");
    }
    
    activate() {
        super.activate();
        this.initUISortingOptions();
            this.loadCADiscrepancyData();   
    }

     /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsCADrawer = {
            connectWith: '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.CADrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsGeneralView = {
            connectWith: '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.generalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsResponseActionView = {
            connectWith: '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.responseActionView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsContainmentActionView = {
            connectWith: '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.containmentActionView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsRiskAssessmentView = {
            connectWith: '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.riskAssessmentView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
    }

    loadUILayout() {  
            this.defaultUiFields();
            this.lookUp = super.createAndLoadLookUpMap(this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.CADrawerView);           
        }

        defaultUiFields() {
        this.CADrawerView = [
                            
        ];
        this.generalView = [
            {
                id: 1,
                elementType: "input",
                displayLabelID: "LETTER",
                isVisible: true,
                isReadOnly: true,
                //dataSourceName: "auditIdentificationData.amRecord",
                //bindValue: "summary",
            },           
            {
                id: 2,
                elementType: "input",
                displayLabelID: "HIGHEST_LETTER",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 3,
                elementType: "input",
                displayLabelID: "DEFECT_LOCATION",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 4,
                elementType: "dropdown",
                displayLabelID: "CATEGORY_CODE",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 5,
                elementType: "input",
                displayLabelID: "NA",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 6,
                elementType: "dropdown",
                displayLabelID: "PROCESS_CODE",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 7,
                elementType: "input",
                displayLabelID: "NA",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 8,
                elementType: "checkbox",
                displayLabelID: "PROBLEM_DEFINED",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 9,
                elementType: "textarea",
                displayLabelID: "DISCREPANCY_DESCRIPTION",
                isVisible: true,
                isReadOnly: true,
            },


        ];
        this.responseActionView = [
             {
                id: 10,
                elementType: "checkbox",
                displayLabelID: "ERA_IMPLEMENTED",
                isVisible: true,
                isReadOnly: false,
                //dataSourceName: "auditIdentificationData.amRecord",
                //bindValue: "summary",
            },           
            {
                id: 11,
                elementType: "input",
                displayLabelID: "ERA_PERFORMED_BY",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 12,
                elementType: "input",
                displayLabelID: "DATA_ERA_COMPLETE",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 13,
                elementType: "textarea",
                displayLabelID: "ERA_COMMENTS",
                isVisible: true,
                isReadOnly: false,
            },
           
        ];
        this.containmentActionView = [
            {
                id: 14,
                elementType: "checkbox",
                displayLabelID: "CONTAINMENT_IMPLEMENTED",
                isVisible: true,
                isReadOnly: false,
                //dataSourceName: "auditIdentificationData.amRecord",
                //bindValue: "summary",
            },           
            {
                id: 15,
                elementType: "input",
                displayLabelID: "CONTAINMENT_PERFORMED_BY",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 16,
                elementType: "input",
                displayLabelID: "DATA_CONTAINMENT_COMPLETE",
                isVisible: true,
                isReadOnly: true,
            },
             {
                id: 17,
                elementType: "input",
                displayLabelID: "DATA_CONTAINMENT_DUE",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 18,
                elementType: "textarea",
                displayLabelID: "CONTAINMENT_COMMENTS",
                isVisible: true,
                isReadOnly: false,
            },
           
        ];

        this.riskAssessmentView = [
            {
                id: 19,
                elementType: "checkbox",
                displayLabelID: "RISK_ASSESSMENT_COMPLETED",
                isVisible: true,
                isReadOnly: false,
            },
             {
                id: 20,
                elementType: "input",
                displayLabelID: "RISK_ASSESSMENT_COMPLETED_BY",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 21,
                elementType: "input",
                displayLabelID: "DATA_RISK_ASSESSMENT_COMPLETED",
                isVisible: true,
                isReadOnly: true,
            },
             {
                id: 22,
                elementType: "input",
                displayLabelID: "RISK_ASSESSMENT_LEVEL",
                isVisible: true,
                isReadOnly: true,
            },
             {
                id: 23,
                elementType: "textarea",
                displayLabelID: "RISK_ASSESSMENT_COMMENTS",
                isVisible: true,
                isReadOnly: false,
            },
        ];
    }

    loadCADiscrepancyData() {   
        this.bindDataToScreen();
                
    }

    processDiscrepancy(path){
        this.location.path( path );
    }

     /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen() {
        this.loadUILayout()
        
    }
    
}

export default caDiscrepancyController;
