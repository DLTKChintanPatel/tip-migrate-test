// LINT_TAG 8397664CD72D113390E3A7A522939F7ACB23BCDDE793A48F8818D5A1AD7484E0
'use strict';
import $log from 'hlog';
import TcManageIndentureController from '../tcManageIndenture.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class TcManageIndentureConfigController extends TcManageIndentureController {
    constructor (tcManageIndentureConfigService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super(tcManageIndentureConfigService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );

        this.tcManageIndentureConfigService = tcManageIndentureConfigService;
        this.dataService = dataService;
        this.traceableconfigurationdomain = traceableconfigurationdomain;
        this.manageIndenturedConfig = [];
        this.manageIndenturedSelectedRow = [];
        this.memoText = [];
        this.domain.isConfigUpdating = false;

        if ( !this.userData.menuAccessMap.SNfrmSnConfiguration5 ) {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_TC_CONFIGURATION;
            this.$state.go( 'error', { "data": this.warningMessage } );
        } else if ( this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType == "E" ) {
            this.isScreenViewOnly = false;
        } else if ( this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType == "V" ) {
            this.isScreenViewOnly = true;
        }

        this.initAttachmentBars();

        if (this.traceableconfigurationdomain.manageIndenturedListsData) {
            this.manageIndenturedConfig = angular.copy(this.traceableconfigurationdomain.manageIndenturedListsData.serialRelation);
            if (this.manageIndenturedConfig) {
                this.serialAssignAttachSettings.attachmentGrp = angular.copy(this.manageIndenturedConfig.custSnAttachmentGrp);
            }
            this.memoText = this.traceableconfigurationdomain.manageIndenturedMemoText;
            if (!this.traceableconfigurationdomain.manageIndenturedListsData.serialRelation) {
                this.setScreenViewOnly();
            }
        } else {
            this.setScreenViewOnly();
        }
        if (this.traceableconfigurationdomain.manageIndenturedSelectedRow) {
            this.manageIndenturedSelectedRow = angular.copy(this.traceableconfigurationdomain.manageIndenturedSelectedRow);
        }
        this.loadUi();

        $scope.$on( 'tcManageIndentureRowChange', () => {
            this.manageIndenturedSelectedRow = angular.copy(this.traceableconfigurationdomain.manageIndenturedSelectedRow);
            this.manageIndenturedConfig = angular.copy(this.traceableconfigurationdomain.manageIndenturedListsData.serialRelation);
            this.serialAssignAttachSettings.attachmentGrp = 0;
            this.memoText = angular.copy(this.traceableconfigurationdomain.manageIndenturedMemoText);
            if (this.traceableconfigurationdomain.manageIndenturedListsData.serialRelation) {
                this.serialAssignAttachSettings.attachmentGrp = angular.copy(this.manageIndenturedConfig.custSnAttachmentGrp);
            } else {
                this.setScreenViewOnly();
            }

            this.loadUi();
        });
    }

    loadUi() {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.snRelation, this.securityControlled, this.detailView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assingViewDataSources(this.snRelation, this.securityControlled, this.detailView);
    }

    assingViewDataSources(snRelation, securityControlled, detailView) {
        this.assignUILayoutDataSources(snRelation);
        this.assignUILayoutDataSources(securityControlled);
        this.assignUILayoutDataSources(detailView);
    }

    saveSerialNumRel() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            let params = {
                "gSerialAssign": this.manageIndenturedConfig,
                "memoText":      this.memoText.text,
                "memoEdited":    this.memoTextEdited
            };
            params.gSerialAssign.whoModified = this.userData.loginId;
            this.dataService.updateGSerialAssign(params)
                .then(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMessageTcDetail').modal('show');
                    } else {
                        this.manageIndenturedConfig  = data.data.serialAssign;
                        this.traceableconfigurationdomain.manageIndenturedListsData.serialRelation = angular.copy(this.manageIndenturedConfig);
                        this.traceableconfigurationdomain.manageIndenturedListsData.serialRelation = angular.copy(data.data.serialAssign);
                        this.traceableconfigurationdomain.manageIndenturedMemoText = angular.copy(this.memoText);
                        this.memoTextEdited = false;
                        this.domain.isConfigUpdating = false;
                        this.loadUi();
                    }
                });
        });
    }

    cancelSerialNumRel() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.manageIndenturedConfig = angular.copy(this.traceableconfigurationdomain.manageIndenturedListsData.serialRelation);
            this.memoText = angular.copy(this.traceableconfigurationdomain.manageIndenturedMemoText);
            this.domain.isConfigUpdating = false;
            this.loadUi();
        });
    }

    //length is erroring out in super
    setScreenViewOnly () {
        let combinedArrayOfAllSection = [ this.snRelation, this.securityControlled, this.detailView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    initAttachmentBars () {
        this.serialAssignAttachSettings = {
            "isViewOnly":          this.isScreenViewOnly,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.serialAssignAttachSettings );
        this.domain.allAttachmentBarSettings = [ this.serialAssignAttachSettings ];
    }

    serialAssignAttachments(attachmentGrp) {
        this.manageIndenturedConfig.custSnAttachmentGrp = attachmentGrp;
        this.dataModified();
    }

    defaultUiFields() {
        this.snRelation = [
            {
                "id":             1,
                "elementType":    "input",
                "displayLabelID": "OPERATOR",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedConfig",
                "bindValue":      "operator",

            },
            {
                "id":             2,
                "elementType":    "input",
                "displayLabelID": "ASSIGN_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedConfig",
                "bindValue":      "revision",

            },
            {
                "id":             3,
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedConfig",
                "bindValue":      "partNumber",

            },
            {
                "id":             4,
                "elementType":    "input",
                "displayLabelID": "END_USE_PART_MODEL_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedConfig",
                "bindValue":      "",

            },
            {
                "id":                5,
                "elementType":       "input",
                "displayLabelID":    "CUSTOMER_SERIAL_NUMBER",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly,
                "dataSourceName":    "manageIndenturedConfig",
                "bindValue":         "customerNumber",
                "ngChangeEventName": "dataModified",

            },
            {
                "id":             6,
                "elementType":    "input",
                "displayLabelID": "WORK_ORDER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedConfig",
                "bindValue":      "workOrder",

            },
            {
                "id":                7,
                "elementType":       "input",
                "displayLabelID":    "SALES_ORDER_NUMBER",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly,
                "dataSourceName":    "manageIndenturedConfig",
                "bindValue":         "salesOrderNum",
                "ngChangeEventName": "dataModified",

            },
            {
                "id":                8,
                "elementType":       "input",
                "displayLabelID":    "SALES_ORDER_LINE_NUMBER",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly,
                "dataSourceName":    "manageIndenturedConfig",
                "bindValue":         "",
                "ngChangeEventName": "dataModified",

            },
            {
                "id":                9,
                "elementType":       "input",
                "displayLabelID":    "ASSET_IDENTIFIER",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly,
                "dataSourceName":    "manageIndenturedConfig",
                "bindValue":         "assetId",
                "ngChangeEventName": "dataModified",

            },
            {
                "id":             10,
                "elementType":    "input",
                "displayLabelID": "ASSET_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedConfig",
                "bindValue":      "assetNumber",

            },
        ];
        this.securityControlled = [
            {
                "id":                11,
                "elementType":       "input",
                "displayLabelID":    "CUSTOMER",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly,
                "dataSourceName":    "manageIndenturedConfig",
                "bindValue":         "customerNumber",
                "ngChangeEventName": "dataModified",

            },
            {
                "id":                12,
                "elementType":       "input",
                "displayLabelID":    "PROJECT",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly,
                "dataSourceName":    "manageIndenturedConfig",
                "bindValue":         "project",
                "ngChangeEventName": "dataModified",

            },
            {
                "id":                13,
                "elementType":       "input",
                "displayLabelID":    "CONTRACT",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly,
                "dataSourceName":    "manageIndenturedConfig",
                "bindValue":         "contract",
                "ngChangeEventName": "dataModified",

            },
            {
                "id":                14,
                "elementType":       "input",
                "displayLabelID":    "CONTRACT_LINE",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly,
                "dataSourceName":    "manageIndenturedConfig",
                "bindValue":         "contractLine",
                "ngChangeEventName": "dataModified",

            },
            {
                "id":                15,
                "elementType":       "input",
                "displayLabelID":    "LOCATION_CODE",
                "isVisible":         true,
                "isReadOnly":        this.isScreenViewOnly,
                "dataSourceName":    "manageIndenturedConfig",
                "bindValue":         "locateCode",
                "ngChangeEventName": "dataModified",

            },
            {
                "id":             16,
                "elementType":    "input",
                "displayLabelID": "LAST_OPERATION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedConfig",
                "bindValue":      "lastOperation",

            },
        ];
        this.detailView = [
            {
                "id":             18,
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "lotCode",

            },
            {
                "id":             19,
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "heatCode",

            },
            {
                "id":             20,
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "dateCode",

            },
            {
                "id":             21,
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "traceCode",

            },
            {
                "id":             22,
                "elementType":    "input",
                "displayLabelID": "WORK_ORDER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "workOrder",

            },
            {
                "id":             23,
                "elementType":    "input",
                "displayLabelID": "RECEIVER_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "receiverNumber",

            },
            {
                "id":             24,
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "serialNumber",

            },
            {
                "id":             25,
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "partNumber",

            },
            // {
            //     id: 26,
            //     elementType: "input",
            //     displayLabelID: "BUILD_REVISION",
            //     isVisible: true,
            //     isReadOnly: true,
            //     dataSourceName: "manageIndenturedSelectedRow",
            //     bindValue: "",

            // },
            {
                "id":             27,
                "elementType":    "input",
                "displayLabelID": "DESIGN_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "llDesignRevision",

            },
            {
                "id":             28,
                "elementType":    "input",
                "displayLabelID": "CUSTOMER_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "llCustCode",

            },
            {
                "id":             29,
                "elementType":    "input",
                "displayLabelID": "REFERENCE_DESIGNATOR",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "llRefDesignator",

            },
            {
                "id":             30,
                "elementType":    "input",
                "displayLabelID": "SOFTWARE_TYPE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "softwareType",
            },
            {
                "id":             31,
                "elementType":    "input",
                "displayLabelID": "ITEM_TYPE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "itemType",

            },
            {
                "id":             32,
                "elementType":    "input",
                "displayLabelID": "SOFTWARE_NAME",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "softwareCscName",

            },
            // {
            //     id: 33,
            //     elementType: "checkbox",
            //     displayLabelID: "CONFIRMED",
            //     isVisible: true,
            //     isReadOnly: true,
            //     dataSourceName: "manageIndenturedSelectedRow",
            //     bindValue: "",

            // },
            // {
            //     id: 34,
            //     elementType: "checkbox",
            //     displayLabelID: "ACTIVE_RECORDS_ONLY",
            //     isVisible: true,
            //     isReadOnly: true,
            //     dataSourceName: "manageIndenturedSelectedRow",
            //     bindValue: "",

            // },
            // {
            //     id: 35,
            //     elementType: "checkbox",
            //     displayLabelID: "EXTERNALLY_MANAGED",
            //     isVisible: true,
            //     isReadOnly: true,
            //     dataSourceName: "manageIndenturedSelectedRow",
            //     bindValue: "",

            // },
            {
                "id":             36,
                "elementType":    "input",
                "displayLabelID": "SOFTWARE_VERSION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "softwareVersion",

            },
            // {
            //     id: 37,
            //     elementType: "input",
            //     displayLabelID: "PART_CRITICALITY_CODE",
            //     isVisible: true,
            //     isReadOnly: true,
            //     dataSourceName: "manageIndenturedSelectedRow",
            //     bindValue: "",

            // },
            {
                "id":             38,
                "elementType":    "input",
                "displayLabelID": "BUILD_COMMENT",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "buildComment",

            },
            {
                "id":             39,
                "elementType":    "input",
                "displayLabelID": "DRAWING_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "drawingRev",

            },
            {
                "id":             40,
                "elementType":    "input",
                "displayLabelID": "DRAWING_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "drawingNumber",

            },
            {
                "id":             41,
                "elementType":    "input",
                "displayLabelID": "SUPPLIER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "supplier",

            },
            {
                "id":             42,
                "elementType":    "input",
                "displayLabelID": "FAI_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "faiNumber",

            },
            {
                "id":             43,
                "elementType":    "input",
                "displayLabelID": "PLANNER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "partPlanner",

            },
            {
                "id":             44,
                "elementType":    "input",
                "displayLabelID": "PHANTOM_NEXT_ASSEMBLY",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "phantomNextAssembly",

            },
            {
                "id":             45,
                "elementType":    "input",
                "displayLabelID": "ECP_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "manageIndenturedSelectedRow",
                "bindValue":      "ecpNumber",

            },
        ];
    }

    dataModified() {
        this.domain.isConfigUpdating = true;
    }
}

export default TcManageIndentureConfigController;
