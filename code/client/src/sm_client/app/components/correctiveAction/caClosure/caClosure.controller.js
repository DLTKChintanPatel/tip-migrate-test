'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class CaClosureController extends CorrectiveActionController {
    constructor(caClosureService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location) {
        super('caClosure', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.lookUp = {}; this.activate();
        this.location =  $location;
        //This code sets the tabs active and inactive.  Move to a common routine or make a tab component.         
        $("#caDiscrepancy").removeClass("active");
        $("#caIdentification").removeClass("active");
        $("#caCauseCorrectiveAction").removeClass("active");
        $("#caFollowUp").removeClass("active");
        $("#caClosure").addClass("active");
        $("#caList").removeClass("active");
    }
    
    activate() {
        super.activate();
        this.initUISortingOptions();
            this.loadCAClosureData();   
    }

     /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsCADrawer = {
            connectWith: '#CAClosureParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.CADrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsGeneralViewView = {
            connectWith: '#CAClosureParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.generalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsd3TeamRecognitionView = {
            connectWith: '#CAClosureParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.d3TeamRecognitionView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
    }
   
    loadUILayout() {  
            this.defaultUiFields();
            this.lookUp = super.createAndLoadLookUpMap(this.generalView, this.d3TeamRecognitionView, this.CADrawerView);           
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
        ];
        this.d3TeamRecognitionView = [
         {
                id: 3,
                elementType: "checkbox",
                displayLabelID: "TEAM_RECOGNIZED",
                isVisible: true,
                isReadOnly: false,
            },
            {
                id: 4,
                elementType: "input",
                displayLabelID: "DATE_RECOGNITION_COMPLETE",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 5,
                elementType: "input",
                displayLabelID: "RECOGNITION_PERFORMED_BY",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 6,
                elementType: "textarea",
                displayLabelID: "CLOSURE_COMMENTS",
                isVisible: true,
                isReadOnly: false,
            },
        ];
     }

    loadCAClosureData() {   
        this.bindDataToScreen();
                
    }

    processClosure( path ) {
        this.location.path( path );
    };

     /** bindDataToScreen binds the CAClosure information to the UI: Fields, grids and the CAClosure Objective attachment bar. */
    bindDataToScreen() {
        this.loadUILayout()
        
    }    


    
}

export default CaClosureController;
