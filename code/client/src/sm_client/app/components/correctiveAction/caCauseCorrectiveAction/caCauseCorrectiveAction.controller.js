'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class caCauseCorrectiveActionController extends CorrectiveActionController {
    constructor(caCauseCorrectiveActionService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location) {
        super('caCauseCorrectiveAction', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope, $location);

        this.lookUp = {}; this.activate();
          this.location =  $location;
        //This code sets the tabs active and inactive.  Move to a common routine or make a tab component.         
        $("#caDiscrepancy").removeClass("active");
        $("#caIdentification").removeClass("active");
        $("#caCauseCorrectiveAction").addClass("active");
        $("#caFollowUp").removeClass("active");
        $("#caClosure").removeClass("active");
        $("#caList").removeClass("active");
    }
    
    activate() {
        super.activate();
        this.initUISortingOptions();
            this.loadCACauseData();   
    }

     /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsCADrawer = {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.CADrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsGeneralView = {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.generalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsSubTierSupplierView = {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.subTierSupplierView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsCauseDescriptionView = {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.causeDescriptionView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsCorrectiveActionDescView = {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.correctiveActionDescView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsPreventativeActionDescView = {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.preventativeActionDescView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsD4RootCauseView = {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.d4RootCauseView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsD5PermanentView= {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.d5PermanentView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
    }

    loadUILayout() {  
            this.defaultUiFields();
            this.lookUp = super.createAndLoadLookUpMap(this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventativeActionDescView, this.d4RootCauseView, this.d5PermanentView, this.CADrawerView);           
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
                displayLabelID: "ACTION_DUE_DATE",
                isVisible: true,
                isReadOnly: false,
            },
            {
                id: 4,
                elementType: "dropdown",
                displayLabelID: "CAUSE_CODE",
                isVisible: true,
                isReadOnly: false,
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
                displayLabelID: "CA_CODE",
                isVisible: true,
                isReadOnly: false,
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
                elementType: "input",
                displayLabelID: "COST_OF_QUALITY",
                isVisible: true,
                isReadOnly: false,
            },
            {
                id: 9,
                elementType: "checkbox",
                displayLabelID: "PREVENTITAVE_ACTION",
                isVisible: true,
                isReadOnly: false,
            },
            {
                id: 10,
                elementType: "checkbox",
                displayLabelID: "CORRECTIVE_ACTION",
                isVisible: true,
                isReadOnly: false,
            },
            {
                id: 11,
                elementType: "checkbox",
                displayLabelID: "DETAIL_TASK_PLAN",
                isVisible: true,
                isReadOnly: false,
            },


        ];
        this.subTierSupplierView = [
              {
                id: 12,
                elementType: "input",
                displayLabelID: "SUB_TIER_SUPPLIER",
                isVisible: true,
                isReadOnly: true,
            },
           
        ];
        this.causeDescriptionView = [
            {
                id: 12,
                elementType: "textarea",
                displayLabelID: "",
                isVisible: true,
                isReadOnly: false,
            },
           
        ];

        this.correctiveActionDescView = [
             {
                id: 13,
                elementType: "textarea",
                displayLabelID: "",
                isVisible: true,
                isReadOnly: false,
            }, 

        ];

         this.preventativeActionDescView = [
             {
                id: 14,
                elementType: "textarea",
                displayLabelID: "",
                isVisible: true,
                isReadOnly: false,
            },
           
        ];

         this.d4RootCauseView = [
              {
                id: 15,
                elementType: "checkbox",
                displayLabelID: "RCA_DEFINED",
                isVisible: true,
                isReadOnly: false,
            },
             {
                id: 16,
                elementType: "input",
                displayLabelID: "RCA_PERFORMED_BY",
                isVisible: true,
                isReadOnly: true,
            },
             {
                id: 17,
                elementType: "input",
                displayLabelID: "DATE_RCA_DEFINED",
                isVisible: true,
                isReadOnly: true,
            },
           
        ];

         this.d5PermanentView = [
              {
                id: 18,
                elementType: "checkbox",
                displayLabelID: "PCA_DEFINED",
                isVisible: true,
                isReadOnly: false,
            },
             {
                id: 19,
                elementType: "input",
                displayLabelID: "PCA_PERFORMED_BY",
                isVisible: true,
                isReadOnly: true,
            },
             {
                id: 20,
                elementType: "input",
                displayLabelID: "DATE_PCA_COMPLETE",
                isVisible: true,
                isReadOnly: true,
            },
           
        ];
    }

    loadCACauseData() {   
        this.bindDataToScreen();
                
    }

     processCauseCA( path ) {
        this.location.path( path );
    };

     /** bindDataToScreen binds the CACause information to the UI: Fields, grids and the CACause Objective attachment bar. */
    bindDataToScreen() {
        this.loadUILayout()
        
    }
    
}

export default caCauseCorrectiveActionController;
