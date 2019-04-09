// LINT_TAG 93C4C32FE8AC1CB0F547DA12F8A3D49F5F71251A699652447D280B25DF33BBB4
'use strict';
import $log from 'hlog';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class GtProcessIdentController extends GtProcessController {
    constructor ( gtProcessIdentService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout) {
        super("gtProcessIdent", dataService, gtprocessdomain, gtProcessIdentService, $state, $stateParams, $q, $scope, $timeout);

        this.gtProcessIdentService = gtProcessIdentService;
        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "processIdent tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {``
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
        this.gtProcessIdent = {};
        this.assignViewDataSources(this.criticalView);
        this.defaultUiFields();
    }

    assignViewDataSources(criticalView) {
        this.assignUILayoutDataSources(criticalView);
    }

    defaultUiFields() {

        this.criticalView = [
            {
                "id": "gtsn",
                "elementType": "input",
                "displayLabelID": "SEQUENCE_NUMBER",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "gtProcessIdent",
                "bindValue": "gtsn",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "toolNum",
                "elementType": "input",
                "displayLabelID": "TOOL_NUMBER",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "gtProcessIdent",
                "bindValue": "toolNum",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "toolNumDesc",
                "elementType": "input",
                "displayLabelID": "DESCRIPTION",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "gtProcessIdent",
                "bindValue": "toolNumDesc",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "category",
                "elementType": "input",
                "displayLabelID": "CATEGORY_CODE",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "gtProcessIdent",
                "bindValue": "category",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "location",
                "elementType": "input",
                "displayLabelID": "STOCK_ROOM_LOCATION",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "maxlength": '255',
                "dataSourceName": "gtProcessIdent",
                "bindValue": "location",
                "ngChangeEventName": "dataModified",
                "zoomMemoEventName": "openZoomMemoForm",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "locationCode",
                "elementType": "input",
                "displayLabelID": "LOCATION_CODE",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "gtProcessIdent",
                "bindValue": "locationCode",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "calDueDate",
                "elementType": "date",
                "displayLabelID": "CALIBRATION_DUE_DATE",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "gtProcessIdent",
                "bindValue": "calDueDate",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            // TODO need to update bindValue
            // {
            //     "id": "",
            //     "elementType": "input",
            //     "displayLabelID": "PROCEDURE_CODE",
            //     "isVisible": true,
            //     "isReadOnly": true,
            //     "isRequired": false,
            //     "drawRedBorder": false,
            //     "dataSourceName": "gtProcessIdent",
            //     "bindValue": "",
            //     "isLockIconVisible": false,
            //     "isRequiredIconVisible": false,
            //     "isLookupIconVisible": false,
            //     "isNullIconVisible": false,
            //     "isValidationIconVisible": false
            // },
            {
                "id": "custodian",
                "elementType": "input",
                "displayLabelID": "CUSTODIAN",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "gtProcessIdent",
                "bindValue": "custodian",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "toolFamily",
                "elementType": "input",
                "displayLabelID": "TOOL_FAMILY",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "gtProcessIdent",
                "bindValue": "toolFamily",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "modelNum",
                "elementType": "input",
                "displayLabelID": "MODEL_NUMBER",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "gtProcessIdent",
                "bindValue": "modelNum",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "owningDepartment",
                "elementType": "input",
                "displayLabelID": "OWNING_DEPARTMENT",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "gtProcessIdent",
                "bindValue": "owningDepartment",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "temperature",
                "elementType": "input",
                "displayLabelID": "TEMPERATURE",
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "gtProcessIdent",
                "bindValue": "temperature",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "humidity",
                "elementType": "input",
                "displayLabelID": "HUMIDITY",
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "gtProcessIdent",
                "bindValue": "humidity",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "toolCriticalityCode",
                "elementType": "input",
                "displayLabelID": "TOOL_CRITICALITY_CODE",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "gtProcessIdent",
                "bindValue": "toolCriticalityCode",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
            {
                "id": "priority",
                "elementType": "input",
                "displayLabelID": "PRIORITY",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "gtProcessIdent",
                "bindValue": "priority",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false

            },
        ];
    }

}

export default GtProcessIdentController;

