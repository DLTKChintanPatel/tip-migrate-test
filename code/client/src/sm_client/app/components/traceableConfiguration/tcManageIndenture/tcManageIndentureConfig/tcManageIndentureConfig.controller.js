'use strict';
import $log from 'hlog';
import TcManageIndentureController from '../tcManageIndenture.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class TcManageIndentureConfigController extends TcManageIndentureController {
    constructor (tcManageIndentureConfigService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super(tcManageIndentureConfigService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout );
        
        this.tcManageIndentureConfigService = tcManageIndentureConfigService; 
        this.traceableconfigurationdomain = traceableconfigurationdomain
        this.manageIndenturedConfig = this.traceableconfigurationdomain.manageIndenturedConfig
        this.loadUi();

    }

    loadUi(){
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.snRelation, this.securityControlled,];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assingViewDataSources(this.snRelation, this.securityControlled);
    }

    assingViewDataSources(snRelation,securityControlled) {
        this.assignUILayoutDataSources(snRelation);
        this.assignUILayoutDataSources(securityControlled);
    }

    defaultUiFields() {
        this.snRelation = [
            {
                id: 1,
                elementType: "input",
                displayLabelID: "OPERATOR",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "operator",
                
            },
            {
                id: 2,
                elementType: "input",
                displayLabelID: "ASSIGN_REVISION",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "assignRevision",
                
            },
            {
                id: 3,
                elementType: "input",
                displayLabelID: "PART_NUMBER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "partNumber",
                
            },
            {
                id: 4,
                elementType: "input",
                displayLabelID: "END_USE_PART_MODEL_NUMBER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "endUse",
                
            },
            {
                id: 5,
                elementType: "input",
                displayLabelID: "CUSTOMER_SERIAL_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "customerSn",
                
            },
            {
                id: 6,
                elementType: "input",
                displayLabelID: "WORK_ORDER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "workOrder",
                
            },
            {
                id: 7,
                elementType: "input",
                displayLabelID: "SALES_ORDER_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "salesOrderNum",
                
            },
            {
                id: 8,
                elementType: "input",
                displayLabelID: "SALES_ORDER_LINE_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "salesOrderLineNumber",
                
            },
            {
                id: 9,
                elementType: "input",
                displayLabelID: "ASSET_IDENTIFIER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "assetIdentifier",
                
            },
            {
                id: 10,
                elementType: "input",
                displayLabelID: "ASSET_NUMBER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "assetNumber",
                
            },
        ];
        this.securityControlled = [
            {
                id: 11,
                elementType: "input",
                displayLabelID: "CUSTOMER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "customer",
                
            },
            {
                id: 12,
                elementType: "input",
                displayLabelID: "PROJECT",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "project",
                
            },
            {
                id: 13,
                elementType: "input",
                displayLabelID: "CONTRACT",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "contract",
                
            },
            {
                id: 14,
                elementType: "input",
                displayLabelID: "CONTRACT_LINE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "contractLine",
                
            },
            {
                id: 15,
                elementType: "input",
                displayLabelID: "LOCATION_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "locationCode",
                
            },
            {
                id: 16,
                elementType: "input",
                displayLabelID: "LAST_OPERATION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "manageIndenturedConfig",
                bindValue: "lastOperation",
                
            },
            {
                id: 17,
                elementType: "textarea",
                displayLabelID: "COMMENTS",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "manageIndenturedConfig",
                ngChangeEventName: "dataUpdated",
                bindValue: "comments",
                isRequired: false,
                //zoomMemoEventName: "openZoomMemoForm"
            },
        ];
    }

}

export default TcManageIndentureConfigController;
