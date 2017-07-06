'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class CaFollowUpController extends CorrectiveActionController {
    constructor(caFollowUpService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location) {
        super('caFollowUp', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.lookUp = {}; this.activate();
        this.location =  $location;
        //This code sets the tabs active and inactive.  Move to a common routine or make a tab component.         
        $("#caDiscrepancy").removeClass("active");
        $("#caIdentification").removeClass("active");
        $("#caCauseCorrectiveAction").removeClass("active");
        $("#caFollowUp").addClass("active");
        $("#caClosure").removeClass("active");
        $("#caList").removeClass("active");
    }
    
    activate() {
        super.activate();
        this.initUISortingOptions();
            this.loadCAFollowUpData();   
    }

     /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsCADrawer = {
            connectWith: '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.CADrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsFollowUpView = {
            connectWith: '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.followUpView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsReinspectionResultView = {
            connectWith: '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.reinspectionResultView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsEffectivityView = {
            connectWith: '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.effectivityView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsD6PermanentCorrectiveView = {
            connectWith: '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.d6PermanentCorrectiveView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsD7EffectivenessView = {
            connectWith: '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.d7EffectivenessView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
    }

    loadUILayout() {  
            this.defaultUiFields();
            this.lookUp = super.createAndLoadLookUpMap(this.followUpView, this.reinspectionResultView, this.effectivityView, this.d6PermanentCorrectiveView, this.d7EffectivenessView, this.CADrawerView);           
        }

        defaultUiFields() {
        this.CADrawerView = [
                            
        ];
        this.followUpView = [
            {
                id: 1,
                elementType: "input",
                displayLabelID: "DATE_ACTION_DUE",
                isVisible: true,
                isReadOnly: true,
                //dataSourceName: "auditIdentificationData.amRecord",
                //bindValue: "summary",
            },           
            {
                id: 2,
                elementType: "input",
                displayLabelID: "DATE_VERIFIED",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 3,
                elementType: "input",
                displayLabelID: "VERIFIED_BY",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 4,
                elementType: "checkbox",
                displayLabelID: "VERIFIED",
                isVisible: true,
                isReadOnly: false,
            },
            {
                id: 5,
                elementType: "textarea",
                displayLabelID: "FOLLOW_UP_COMMENTS",
                isVisible: true,
                isReadOnly: true,
            },
        ];
        this.reinspectionResultView = [
            {
                id: 6,
                elementType: "input",
                displayLabelID: "ON_HAND",
                isVisible: true,
                isReadOnly: false,
            },
            {
                id: 7,
                elementType: "input",
                displayLabelID: "ACCEPTED",
                isVisible: true,
                isReadOnly: false,
            },
            {
                id: 8,
                elementType: "input",
                displayLabelID: "DISCREPANT",
                isVisible: true,
                isReadOnly: false,
            },
           
        ];
        this.effectivityView = [
           {
                id: 9,
                elementType: "input",
                displayLabelID: "DATE_EFFECTIVE",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 10,
                elementType: "input",
                displayLabelID: "QUANTITY_EFFECTIVE",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 11,
                elementType: "input",
                displayLabelID: "UNIT_EFFECTIVE",
                isVisible: true,
                isReadOnly: true,
            },
           
        ];

        this.d6PermanentCorrectiveView = [
             {
                id: 12,
                elementType: "checkbox",
                displayLabelID: "PCA_EFFECTIVITY_VERI",
                isVisible: true,
                isReadOnly: false,
            },
            {
                id: 13,
                elementType: "input",
                displayLabelID: "PCA_VERIFIED_BY",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 14,
                elementType: "input",
                displayLabelID: "DATE_PCA_VERIFIED",
                isVisible: true,
                isReadOnly: true,
            },

        ];

         this.d7EffectivenessView = [
             {
                id: 15,
                elementType: "checkbox",
                displayLabelID: "PCA_EFFECTIVITY_VERIFIED",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 16,
                elementType: "input",
                displayLabelID: "DATE_EFFECTIVITY_VERIFIED",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 17,
                elementType: "input",
                displayLabelID: "EFFECTIVENESS_VERIFIED_BY",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 18,
                elementType: "textarea",
                displayLabelID: "EFFECTIVENESS_COMMENTS",
                isVisible: true,
                isReadOnly: true,
            },
           
        ];
    }

    loadCAFollowUpData() {   
        this.bindDataToScreen();
                
    }

     processFollowUp( path ) {
        this.location.path( path );
    };

     /** bindDataToScreen binds the CAFollowUp information to the UI: Fields, grids and the CAFollowUp Objective attachment bar. */
    bindDataToScreen() {
        this.loadUILayout()
        
    }
    
}

export default CaFollowUpController;
