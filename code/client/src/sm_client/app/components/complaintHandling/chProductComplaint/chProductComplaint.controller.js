// LINT_TAG 9BD2C96C244110C53D7009E78F2FA033B7DE2D351F85A586DE1973080AD532C
'use strict';
import $log from 'hlog';
import ComplaintHandlingController from '../complaintHandling.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openCorrectiveActionFindForm } from '../../common/correctiveActionFindForm/correctiveActionFindForm.controller';

class ChProductComplaintController extends ComplaintHandlingController {
    constructor ( chProductComplaintService, dataService, $state, complainthandlingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, nctypesetupdomain ) {
        super( 'chProductComplaint', dataService, complainthandlingdomain, chProductComplaintService, $state, $stateParams, $q, $scope, $compile, $timeout, $location );
        this.stateName = $state.current.name;
        this.$stateParams = $stateParams;
        this.domain = complainthandlingdomain;
        this.chScope = $scope;
        this.chProductComplaintService = chProductComplaintService;
        if ( this.domain.getSiStateData() ) {
            this.siState = this.domain.getSiStateData();
        } else {
            this.siState = this.$state.previousState.name;
        }

        this.lookUp = {};
        this.standardDispoGridContainer = 'standardDispoGridContainer';
        this.serialAssignGridContainer = 'serialAssignGridContainer';
        this.traceGridContainer = 'traceGridContainer';
        this.assignGridContainer = 'assignGridContainer';
        this.loginIdContainer = 'loginIdContainer';
        this.parentScope = $scope.$parent.$parent.vm;
        this.serialAssignGridData = [];
        this.location = $location;
        this.scope = {};
        this.chLineItem = {};
        this.scope.currentNumber = -1;
        this.scope.letterHighest = '';
        this.taskPlanEnable = true;
        this.taskPlanHide = false;
        this.processClick = false;
        // this.isProcessVisible = true;
        this.isFromChUIConfig = false;
        if ( this.$state.current.name.includes('nctypesetupuiconfig') ) {
            this.isFromChUIConfig = true;
            this.domain.clear();
            this.nctypesetupdomain = nctypesetupdomain;
            this.domain.setChType( this.nctypesetupdomain.chType );
        }
        this.creatingCH = false;
        this.caChanged = new Set();
        this.oldCaValues = new Map();
        this.userClickedOkayForChDescWarning = [];
        this.userClickedOkayForChInvestWarning = [];
        this.defaultContacts = [];
        this.traceGridData = [];
        this.assignGridData = [];
        this.internalUser = this.userData.restrictSupplier ? false : true;
        this.textLoadedSet = new Set();
        this.investTextLoadedSet = new Set();
        this.hasDependency = true;
        this.initAttachmentBars();
        if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" || this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectchcreate" ) {
            this.domain.setChData( this.dataService.getChData() );
            this.domain.setSiStateData( this.siState );
            this.domain.setSelectedListRow( this.dataService.getChData().chRecord );
            this.domain.selectedListRow.isChViewOnly = false;
        } else if ( this.$state.previousState.name == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult" ) {
            this.domain.setChData( this.$stateParams.chData );
            this.domain.setSelectedListRow( this.domain.getChData().chRecord );
            this.domain.selectedListRow.isChViewOnly = false;
        }

        this.setIsStatusViewOnly( false );
        this.loadData( this );
        this.canEditWithoutReverse = false;
        this.canEditThisStatus = false;

        $scope.$on( 'tip:logout', () => {
            $log.info( "chProductComplaint tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
        let self = this;
        $scope.$on( 'CH_RECORD_CHANGED', () => {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            // Activate not needed, state.go reloads the page & data already
            // this.activate();
        } );

        $scope.$on( 'RECORD_CHANGED', function () {
            //Called from UI config tab of CH Type Setup
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        } );

        
        $scope.$on( 'CH_MODIFY_KEY_DATA_UPDATED', () => {
            this.getAllocatedBasedOnLetter();
        } );

        $scope.$on( 'CH_RECORD_SAVE', () => {
            this.saveCustomElementsData(this.chLineItem.chLetter);
            //this.validateChlinesData().then( () => {
                this.saveData();
            //}, () => {
            //} );
        } );

        $scope.$on( 'CH_RECORD_PROCESS', () => {
            this.process();
        } );

        this.chStdDisElement = {
            "id":         "tancstddis",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardDispoModalValue"
        };

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CHProductComplaintParentId",displayAdminPane);

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        });
        if( self.vari ) {
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        }
    }

    loadData ( self ) {
        // No need to check where it came from, chList always loads current record
        self.dataLoading = true;
        this.chData = this.domain.getChData();
        this.chRecord = this.chData.chRecord;
        this.chType = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChType();
        this.chPwAdmin = this.domain.getPwadmin();
        this.oldCaValues.clear();
        if(this.chData && this.chData.chlines){
            for ( let i = 0; i < this.chData.chlines.length; i++ ) {
                this.oldCaValues.set( i, this.chData.chlines[i].canumber );
                this.chData.chlines[i].isTextRevised = 'F';
                this.chData.chlines[i].isInvestTextRevised = 'F';
                this.chData.chlines[i].isAttachmentRevised = 'F';
                this.chData.chlines[i].isInvestAttachmentRevised = 'F';
            }
        }
        
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        if ( ( self.chRecord && self.chRecord.chsn ) || self.isFromChUIConfig ) {
            self.activate();
        }
        setTimeout( function () {
            self.dataLoading = false;
        }, 250 );
    }

    activate () {
        super.activate();
        this.initUISortingOptions();
        this.loadCHProductComplaintData();
    }

    warningClickOk () {
        this.doFocus();
    }

    clickOkWarnModal () {
        angular.element( '#warningMessChDiscrep' ).modal( 'hide' );
        if ( this.warningMessage == this.vari[0].SAVE_IDENTIFICATION_FIRST ) {
            // this.$state.go('app.complainthandling.chidentification');
            super.navigateToPage( 'chidentification' );
        } else {
            this.doFocus();
        }
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        let self = this;
        this.sortableOptionsCHDrawer = {
            "connectWith": '#CHProductComplaintParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#CHProductComplaintParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
            "receive":        () => {
                this.receiving = true;
            },
            "update": () => {
                if( this.receiving ) {
                    this.generalView.map( function ( i ) {
                        if( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateChType( self );
                        }
                        return i.id;
                    } )
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsComplaintView = {
            "connectWith": '#CHProductComplaintParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
            "receive":        () => {
                this.receiving = true;
            },
            "update": () => {
                if( this.receiving ) {
                    this.complaintView.map( function ( i ) {
                        if( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateChType( self );
                        }
                        return i.id;
                    } )
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsProductInfoView = {
            "connectWith": '#CHProductComplaintParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
            "receive":        () => {
                this.receiving = true;
            },
            "update": () => {
                if( this.receiving ) {
                    this.productInfoView.map( function ( i ) {
                        if( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateChType( self );
                        }
                        return i.id;
                    } )
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsProductCommentView = {
            "connectWith": '#CHProductComplaintParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
            "receive":        () => {
                this.receiving = true;
            },
            "update": () => {
                if( this.receiving ) {
                    this.productCommentView.map( function ( i ) {
                        if( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateChType( self );
                        }
                        return i.id;
                    } )
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsProblemDescriptionView = {
            "connectWith": '#CHProductComplaintParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
            "receive":        () => {
                this.receiving = true;
            },
            "update": () => {
                if( this.receiving ) {
                    this.problemDescriptionView.map( function ( i ) {
                        if( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateChType( self );
                        }
                        return i.id;
                    } )
                    this.receiving = false;
                }
            }
        };
        if ( this.userData.isWebAdmin == false ) {
            this.sortableOptionsCHDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
            this.sortableOptionsComplaintView = {
                "disabled": true
            };
            this.sortableOptionsProductInfoView = {
                "disabled": true
            };
            this.sortableOptionsProductCommentView = {
                "disabled": true
            };
            this.sortableOptionsProblemDescriptionView = {
                "disabled": true
            };
        }
    }

    limitByCHQty() {
        let limit = this.chRecord.chQtyCh;
        if ( this.chLineItem.lineQty > limit) {
            this.chLineItem.lineQty = limit;
        }
        if ( isNaN(this.chLineItem.lineQty) || this.chLineItem.lineQty < 0 ) {
            this.chLineItem.lineQty = null;
        }
        if ( this.chLineItem.defectQty < this.chLineItem.lineQty) {
            this.chLineItem.defectQty = this.chLineItem.lineQty;
        }
        if ( isNaN(this.chLineItem.defectQty) || this.chLineItem.defectQty < 0 ) {
            this.chLineItem.defectQty = null;
        }
    }

    initAttachmentBars () {
        this.discrepancyAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "CH",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.standardDispoAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "CH",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.investigationAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "CH",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.discrepancyAttachSettings );
        this.setupAttachBars( this.standardDispoAttachSettings );
        this.setupAttachBars( this.investigationAttachSettings );
    }

    assignViewDataSources ( generalView, complaintView, productInfoView, productCommentView, problemDescriptionView, CHDrawerView ) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( complaintView );
        this.assignUILayoutDataSources( productInfoView );
        this.assignUILayoutDataSources( productCommentView );
        this.assignUILayoutDataSources( problemDescriptionView );
        this.assignUILayoutDataSources( CHDrawerView );
    }

    dataModified () {
        if ( this.chRecord.chsn && !this.dataLoading ) {
            this.domain.isChUpdating = true;
        }
    }

    drilldownRevisedBy () {
        this.viewInfoDrilldown( this.chLineItem.loginid, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    defaultUiFields () {
        this.CHDrawerView = [

        ];
        this.generalView = [
            {
                "id":             "chLetter",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "chLineItem",
                "bindValue":      "chLetter",
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "scope",
                "bindValue":      "letterHighest",
            },
            {
                "id":             "lineQty",
                "elementType":    "number",
                "displayLabelID": "QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "chLineItem",
                "bindValue":      "lineQty",
                "drawRedBorder":  false,
                "numMinValue": 0,
                "ngBlurEventName": "limitByCHQty",
            },
        ]

        this.productInfoView = [
            {
                "id": "workOrder",
                "elementType": "searchableinputwithaddbutton",
                "displayLabelID": "WORK_ORDER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "workOrder",
                "ngChangeEventName": "workOrderModified",
                "ngClickEventName": "openWorkOrderFindForm",
                "isAddButtonEnable": false,
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "partNumber",
                "elementType": "searchableinput",
                "displayLabelID": "PART_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "partNumber",
                "ngClickEventName": "insertPartNumber",
                "ngBlurEventName": "findPartNumberDetails",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "partDescription",
                "elementType": "input",
                "displayLabelID": "PART_DESCRIPTION",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": true, // never editable
                "dataSourceName": "chLineItem",
                "bindValue": "partDescription",
            },
            {
                "id":                "casn",
                "elementType":       "input",
                "displayLabelID":    "CANUMBER",
                "isVisible":         true,
                "isReadOnly":        true,
                "dataSourceName":    "chLineItem",
                "bindValue":         "casn",
                // "ngChangeEventName": "handleCaChange",
                // "ngClickEventName":  "handleCaSearch"
            },
            {
                "id": "partNumber",
                "elementType": "searchableinput",
                "displayLabelID": "PART_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "partNumber",
                "ngClickEventName": "insertPartNumber",
                "ngBlurEventName": "findPartNumberDetails",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "manufactureSite",
                "elementType": "searchableinput",
                "displayLabelID": "MANUFACTURER_SITE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "manufactureSite",
                "ngClickEventName": "openManufacturingSiteFindForm",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": true,
                "isNullIconVisible": true,
                "isValidationIconVisible": true
            },
            {
                "id": "locateCode",
                "elementType": "searchableinput",
                "displayLabelID": "LOCATION_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "locateCode",
                "ngClickEventName": "openLocationFindForm",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "workSupervisor",
                "elementType": "mixedcaseinput",
                "displayLabelID": "WORK_SUPERVISOR",
                "isVisible": true,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "workSupervisor",
                "ngChangeEventName": "dataModified",
                "isDrilldown": true,
                "drilldownClickEventName": "drilldownSupervisor",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "deviceType",
                "elementType": "input",
                "displayLabelID": "DEVICE_TYPE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "deviceType",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "productModelNum",
                "elementType": "input",
                "displayLabelID": "MODEL_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "productModelNum",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "lotNumber",
                "elementType": "input",
                "displayLabelID": "LOT_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "lotNumber",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "other",
                "elementType": "input",
                "displayLabelID": "OTHER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "other",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "supplierPartNumber",
                "elementType": "searchableinput",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "supplierPartNumber",
                "ngChangeEventName": "dataModified",
                "ngClickEventName": "openSupPartFindForm",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "mfgPartNumber",
                "elementType": "searchableinput",
                "displayLabelID": "MFG_PART_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": true,
                "dataSourceName": "chLineItem",
                "bindValue": "mfgPartNumber",
                "ngChangeEventName": "dataModified",
                "ngClickEventName": "openMfgPartFindForm",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "contract",
                "elementType": "searchableinput",
                "displayLabelID": "CONTRACT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "contract",
                "ngChangeEventName": "dataModified",
                "ngClickEventName": "openContractFindForm",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": true,
                "isNullIconVisible": true,
                "isValidationIconVisible": true
            },
            {
                "id": "ncProject",
                "elementType": "searchableinput",
                "displayLabelID": "PROJECT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "ncProject",
                "ngChangeEventName": "dataModified",
                "ngClickEventName": "openProjectFindForm",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "returnAuthNumber",
                "elementType": "searchableinput",
                "displayLabelID": "RMA_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "returnAuthNumber",
                "ngChangeEventName": "dataModified",
                "ngClickEventName": "openRmaFindForm",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "toBeReturned",
                "elementType": "checkbox",
                "displayLabelID": "TO_BE_RETURNED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "toBeReturned",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "dateExpectReturn",
                "elementType": "date",
                "displayLabelID": "DATE_OF_EXPECTED_RETURN",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "dateExpectReturn",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "dateActualReturn",
                "elementType": "date",
                "displayLabelID": "DATE_OF_ACTUAL_RETURN",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "dateActualReturn",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "orgSalesOrderNumber",
                "elementType": "input",
                "displayLabelID": "SALES_ORDER_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "orgSalesOrderNumber",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "orgSalesLineItemNumber",
                "elementType": "input",
                "displayLabelID": "SALES_ORDER_LINE_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "orgSalesLineItemNumber",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "invoiceDocNumber",
                "elementType": "input",
                "displayLabelID": "INVOICE_DOCUMENT_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "invoiceDocNumber",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "customerQarNumber",
                "elementType": "input",
                "displayLabelID": "CUSTOMER_QAR_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "customerQarNumber",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "value",
                "elementType": "input",
                "displayLabelID": "CUSTOMER_QAR_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "value",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "quantityShipped",
                "elementType": "input",
                "displayLabelID": "QUANTITY_SHIPPED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "quantityShipped",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            }
        ];

        this.productCommentView = [
            {
                "id":                      "productCommentsText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12 col-md-12',
                "dataSourceName":          "chLineItem",
                "bindValue":               "productCommentsText",
                "attachmentSettingsName":  "productAttachSettings",
                "attachmentSaveEventName": "saveProductAttachments",
                "ngChangeEventName":       "updateProductCommentsText",
                "drawRedBorder":           false
            },
        ];

        this.problemDescriptionView = [
            {
                "id":                      "problemDescriptionText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "EVENT_PROBLEM_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12 col-md-12',
                "dataSourceName":          "chLineItem",
                "bindValue":               "problemDescriptionText",
                "attachmentSettingsName":  "problemAttachSettings",
                "attachmentSaveEventName": "saveProblemAttachments",
                "ngChangeEventName":       "updateProductCommentsText",
                "drawRedBorder":           false
            },
        ];


        this.complaintView = [
            {
                "id":                      "dateOfIncident",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_INCIDENT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSourceName":          "chLineItem",
                "bindValue":               "dateOfIncident",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false
            },
            {
                "id":                      "dateShipped",
                "elementType":             "date",
                "displayLabelID":          "DATE_SHIPPED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSourceName":          "chLineItem",
                "bindValue":               "dateShipped",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false
            },
            {
                "id":                      "elaspedTimeIndicator",
                "elementType":             "input",
                "displayLabelID":          "ELAPSED_TIME_DAYS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSourceName":          "chLineItem",
                "bindValue":               "elaspedTimeIndicator",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false
            },
            {
                "id":                      "dateWarrantyExp",
                "elementType":             "date",
                "displayLabelID":          "DATE_WARRANTY_EXPIRES",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSourceName":          "chLineItem",
                "bindValue":               "dateWarrantyExp",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false
            },
            {
                "id":                      "eventLocation",
                "elementType":             "date",
                "displayLabelID":          "EVENT_LOCATION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSourceName":          "chLineItem",
                "bindValue":               "eventLocation",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false
            },
            {
                "id": "programCode",
                "elementType": "searchableinput",
                "displayLabelID": "PROGRAM_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSourceName": "chLineItem",
                "bindValue": "programCode",
                "ngChangeEventName": "dataModified",
                "ngClickEventName": "openProgramFindForm",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": true,
                "isNullIconVisible": true,
                "isValidationIconVisible": true
            },
            {
                "id":                "complaintCode",
                "elementType":       "codeWithDescription",
                "displayLabelID":    "COMPLAINT_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "chLineItem",
                "dropdownselection": "complaintCodeList",
                "bindValue":         "complaintCode",
                "codePropertyName":  "complaintCode",
                "descriptionPropertyName":  "complaintCodeDesc",
                "ngChangeEventName": "dataModified",
                "drawRedBorder":     false
            },  
            {
                "id":                "productGroup",
                "elementType":       "codeWithDescription",
                "displayLabelID":    "PRODUCT_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "chLineItem",
                "dropdownselection": "productGroupList",
                "bindValue":         "productGroup",
                "codePropertyName":  "productGroup",
                "descriptionPropertyName":  "productGroupDesc",
                "ngChangeEventName": "dataModified",
                "drawRedBorder":     false
            },  
            {
                "id":                "productSubGroup",
                "elementType":       "codeWithDescription",
                "displayLabelID":    "PRODUCT_SUB_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "chLineItem",
                "dropdownselection": "productSubGroupList",
                "bindValue":         "productSubGroup",
                "codePropertyName":  "productSubGroup",
                "descriptionPropertyName":  "productSubGroupDesc",
                "ngChangeEventName": "dataModified",
                "drawRedBorder":     false
            },  
            {
                "id":                "environment",
                "elementType":       "codeWithDescription",
                "displayLabelID":    "ENVIRONMENT",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "chLineItem",
                "dropdownselection": "environmentList",
                "bindValue":         "environment",
                "codePropertyName":  "environment",
                "descriptionPropertyName":  "environmentDesc",
                "ngChangeEventName": "dataModified",
                "drawRedBorder":     false
            },  
            {
                "id":                      "deviceSiteLoc",
                "elementType":             "input",
                "displayLabelID":          "DEVICE_SITE_LOCATION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSourceName":          "chLineItem",
                "bindValue":               "deviceSiteLoc",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false
            }
        ];
    }

    handleChLineItemPartNumberBarcode () {
        this.handleBarcode( this.chLineItem.dispPn,
            value => {
                this.chLineItem.dispPn = value;
            },
            value => {
                this.chLineItem.dispPnSn = value;
            } );
    }

    handleChLineItemSerialNumberBarcode () {
        this.handleBarcode( this.chLineItem.dispPnSn,
            value => {
                this.chLineItem.dispPn = value;
            },
            value => {
                this.chLineItem.dispPnSn = value;
            } );
    }

    handleCaChange () {
        if ( this.scope.currentNumber >= 0 && this.scope.currentNumber < this.chData.chlines.length ) {
            this.caChanged.add( this.scope.currentNumber );
        }
    }

    // handleCaRemove () {
    //     if ( this.scope.currentNumber >= 0 && this.scope.currentNumber < this.chData.chlines.length && this.chLineItem.canumber ) {
    //         this.chLineItem.canumber = null;
    //         this.caChanged.add( this.scope.currentNumber );
    //         this.validateChlinesData().then( () => {
    //             this.saveData();
    //         }, () => {
    //         } );
    //     }
    // }

    handleCaSearch () {
        angular.element( '#correctiveActionQuery' ).modal( 'show' );
        if ( this.chType.useTypeToCaTypeRel === 'T' ) {
            openCorrectiveActionFindForm( this, 'CH', this.chType.typeCode );
        } else {
            openCorrectiveActionFindForm( this, 'CH', null );
        }
    }

    correctiveActionFindFormGridClickOK ( row ) {
        if ( row && row.caNumber && this.chLineItem ) {
            this.chLineItem.canumber = row.caNumber;
            this.caChanged.add( this.scope.currentNumber );
        }
    }

    loadDefectCodeBasedOnDefLocation () {
        let chType = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChType();
        if ( chType ) {
            if ( chType.useDefectLocRel == "T" && this.chLineItem.defectLocation ) {
                let req = {
                    "defectLocation": this.chLineItem.defectLocation,
                    "businessUnit":   this.userData.businessUnit
                };
                this.chProductComplaintService.getDefectCodeBasedOnDefLocationForCh( req )
                    .then( data =>{
                        if ( data.message ) {
                            this.warningMessage = data.message;
                            angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                        } else {
                            this.chData.chDefectCodes = data.defectCodeList;
                            this.updateDefectCodeList();
                            this.dataModified();
                        }
                    } );
            } else {
                this.dataModified();
            }
        }
    }

    loadDefectCodeBasedOnProc () {
        let chType = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChType();
        if ( chType ) {
            if ( chType.useProcessToDefect == "T" && this.chLineItem.processCode ) {
                let req = {
                    "processCode":  this.chLineItem.processCode,
                    "businessUnit": this.userData.businessUnit
                };
                this.chProductComplaintService.getDefectCodesBasedOnProcCodeForCh( req )
                    .then( data =>{
                        if ( data.message ) {
                            this.warningMessage = data.message;
                            angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                        } else {
                            this.chData.chDefectCodes = data.defectCodeList;
                            this.updateDefectCodeList();
                        }
                    } );
            }
        }
    }

    loadCHProductComplaintData () {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen () {
        if ( this.isFromChUIConfig == false ) {
            // this.chProductComplaintData = this.domain.getChData();
            if ( this.chRecord.chSerials == 'T' || this.chRecord.chLotControlled == 'T' ) {
                this.loadSerialAssignGridWithData();
            }
            this.chLineItem = this.getCHLine( 0 );
            // this.checkModifyChline();    //TODO - Rework
            // this.formatDate();
            if ( !this.objectIsEmpty( this.chLineItem ) ) {
                this.scope.currentNumber = 0;
                this.scope.letterHighest = this.getHighestCHLine().chLetter;
                this.chLineItemOrig = jQuery.extend( true, {}, this.chLineItem );
                this.getAllocatedBasedOnLetter();
            } else {
                //Create one if no letter exist
                this.scope.currentNumber = -1;
                this.creatingCH = true;
                this.clickAdd();
            }
        }
        // this.formatDate();
        this.loadUILayout();
    }

    populateCodes () {
        if ( !super.objectIsEmpty( this.chLineItem ) ) {
            this.chLineItem.chDefectCodes = [];
            if ( this.chData.chDefectCodes ) {
                for ( let i = 0; i < this.chData.chDefectCodes.length; i++ ) {
                    this.chLineItem.chDefectCodes.push( this.chData.chDefectCodes[i].defectCode );
                }
            }
        }
    }

    changeDefectCodeDescription () {
        if ( this.chType.chShowDefDesc == 'T' && this.chLineItem.defectCodeDescription ) {
            this.chLineItem.chDesc = ( this.chLineItem.chDesc || '' ) + '\n' + ( this.chLineItem.defectCodeDescription || '' );
            this.chLineItem.isTextRevised = 'T';
        }
    }

    updateDefectCodeList () {
        let defectCodes = [];
        if ( this.chData.chDefectCodes ) {
            for ( let i = 0; i < this.chData.chDefectCodes.length; i++ ) {
                defectCodes.push( this.chData.chDefectCodes[i].defectCode );
            }
        }
        this.chLineItem.chDefectCodes = defectCodes;
        this.updateDefectCodeDescription();
    }

    enableDisableTaskPlanButton () {
        this.taskPlanEnable = true;
        // if ( this.chType.activateDis == 'F' ) {
            if ( ( this.chLineItem && this.chLineItem.detailTaskPlanReq == 'F' ) ) {
                this.taskPlanEnable = false;
            } else if ( this.chLineItem.detailTaskPlanReq == 'T' ) {
                this.taskPlanEnable = true;
            }
        // }
    }

    setElementState(element, readOnlyValue, validateValue, forceRequired, editWoRevValue) {
        // this.lookUpUIElementById[element].isReadOnly = (readOnlyValue == 'T' || this.getIsStatusViewOnly())? true : false;
        if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !(this.canEditThisStatus || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse));
        }
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T'? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T'? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].validationType = validateValue;
        //If field is disabled then move that field to side drawer instead of hiding it completely
        if ( validateValue == 'D' ) {
            let alreadyHidden = false;
            for(let i = 0; i < this.CHDrawerView.length; i++) {
                let hiddenElement = this.CHDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById[element].isVisible = true;
                }
            }
            if( !alreadyHidden ) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = angular.copy(this.lookUpUIElementById[element]);
                delete this.lookUpUIElementById[element];
                elmentToMove.isVisible = true;
                this.generalView = this.generalView.filter(function(el) { return el.id != element; });
                this.complaintView = this.complaintView.filter(function(el) { return el.id != element; });
                this.productInfoView = this.productInfoView.filter(function(el) { return el.id != element; });
                this.productCommentView = this.productCommentView.filter(function(el) { return el.id != element; });
                this.problemDescriptionView = this.problemDescriptionView.filter(function(el) { return el.id != element; });
                this.CHDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        if (this.lookUpUIElementById) {
        //     this.setElementState("defectQty", "F", "O", this.chType.forceDefectQty);
        //     this.setElementState("defectLocation", this.chType.lockDefLocFld, this.chType.defLocValidate, "F");
        //     this.setElementState("dispPn", this.chType.lockDispPnFld, this.chType.dispPnValidate, "F");
        //     this.setElementState("dispPnSn", this.chType.lockDispSnFld, this.chType.dispSnValidate, "F");
        //     this.setElementState("referenceDesignator", "F", this.chType.dispRefDesigValidate, this.chType.forceReferenceDesig);
        //     this.setElementState("chDesc", "F", "O", (this.chType.mustEnterNonconformDesc == "P") ? "T" : "F", this.chType.editChDescOnCreateTab);

        // // user can't edit Qty if it's traceable, they need to use allocate/deallocate screen
        // // however a line qty is ALWAYS required
        //     if( this.chRecord ) {

                this.isChNonTraceable = this.chRecord.chSerials == 'F';
        //         let lineQtyReadOnly = this.isChNonTraceable == false ? "T" : "F";
        //         this.setElementState("lineQty", lineQtyReadOnly, "O", "F");
        //         this.lookUpUIElementById.lineQty.isRequired = true;
        
        //         let validate = "O";
        //         validate = (this.chType.activateDis == 'T' || this.chType.activateDispositionManager == 'T') ? "O" : "D";
        //         if (this.chRecord.chStatus == "WD") {
        //             this.setElementState("detailTaskPlanReq", (this.chPwAdmin.allowEditTaskPlanReq == 'F') ? "T" : "F", "D", "F");
        //         } else {
        //             this.setElementState("detailTaskPlanReq", (this.chPwAdmin.allowEditTaskPlanReq == 'F') ? "T" : "F", validate, "F");
        //         }

        //         // if (validate == "O") {
        //         //     this.lookUpUIElementById.detailTaskPlanReq.dataSource.detailTaskPlanReq = this.chType.activateTaskPlanningDis;
        //         // }
        
        //         let readOnly = (this.chPwAdmin.allowEditInvestigation == "1") ? "T" : "F";
        //         validate = (this.chPwAdmin.allowEditInvestigation == "1" || this.chPwAdmin.allowEditInvestigation == "2") ? "O" : "D";
        //         this.setElementState("chInvestigation", readOnly, validate, (this.chType.mustEnterInvestigation == "P") ? "T" : "F", this.chType.editInvestOnCreateTab);
        //         this.investigationAttachSettings.isViewOnly = readOnly === 'T' || this.getIsStatusViewOnly();
        //         if ((this.chRecord.chStatus != 'WCL') && (this.chRecord.chStatus != 'CLS')) {
        //             let allowCaNumberEdit = this.chType.allowCaAssociation === 'T';
        //             this.setElementState("canumber", allowCaNumberEdit ? 'F' : 'T', 'O', 'F');
        //             this.lookUpUIElementById.canumber.showSearch = !this.lookUpUIElementById.canumber.isReadOnly;
        //             this.lookUpUIElementById.canumber.showRemove = allowCaNumberEdit && this.domain.userHasEditAccess && this.chRecord && this.chRecord.chStatus && !this.chData.recordAlreadyLocked;
        //         }
        //         if(this.chType.activateTaskPlanningDis == 'F'){
        //             this.setElementState("detailTaskPlanReq", "F", "D", "F", "F");
        //         }
        
        //         switch (this.chRecord.chStatus) {
        //             case "NEW":
        //                 this.setElementState("causeCode", "F", "O", this.chType.fillCcNew, this.chType.editCauseOnCreateTab);
        //                 this.setElementState("defectCode", "F", "O", this.chType.fillDefNew, this.chType.editDefectOnCreateTab);
        //                 this.setElementState("disposition", "F", "O", this.chType.fillDisNew, this.chType.editDispOnCreateTab);
        //                 this.setElementState("processCode", "F", "O", this.chType.fillPcNew, this.chType.editProcessOnCreateTab);
        //                 this.setElementState("defectLocation", this.chType.lockDefLocFld, "O", this.chType.fillDefLocNew, this.chType.editDefectLocOnCreateTab);
        //                 this.setElementState("detailTaskPlanReq", "F", "D", "F", "F");
        //                 break;
        //             case "SPR":
        //                 this.setElementState("causeCode", "F", "O", this.chType.fillCcSpr, this.chType.editCauseOnCreateTab);
        //                 this.setElementState("defectCode", "F", "O", this.chType.fillDefSpr, this.chType.editDefectOnCreateTab);
        //                 this.setElementState("disposition", "F", "O", this.chType.fillDisSpr, this.chType.editDispOnCreateTab);
        //                 this.setElementState("processCode", "F", "O", this.chType.fillPcSpr, this.chType.editProcessOnCreateTab);
        //                 this.setElementState("defectLocation", this.chType.lockDefLocFld, "O", this.chType.fillDefLocSpr, this.chType.editDefectLocOnCreateTab);
        //                 break;
        //             // case "WPD":
        //             default:
        //                 this.setElementState("causeCode", "F", "O", this.chType.fillCcWpd, this.chType.editCauseOnCreateTab);
        //                 this.setElementState("defectCode", "F", "O", this.chType.fillDefWpd, this.chType.editDefectOnCreateTab);
        //                 this.setElementState("disposition", "F", "O", this.chType.fillDisWpd, this.chType.editDispOnCreateTab);
        //                 this.setElementState("processCode", "F", "O", this.chType.fillPcWpd, this.chType.editProcessOnCreateTab);
        //                 this.setElementState("defectLocation", this.chType.lockDefLocFld, "O", this.chType.fillDefLocWpd, this.chType.editDefectLocOnCreateTab);
        //                 break;
        //             // default:
        //             //     this.setElementState("causeCode", "T", "O", "F");
        //             //     this.setElementState("defectCode", "T", "O", "F");
        //             //     this.setElementState("disposition", "T", "O", "F");
        //             //     this.setElementState("processCode", "T", "O", "F");
        //             //     break;
        //         }
        //    }
        } else {
            setTimeout(() => this.enableDisableFields());
        }
    }

    /**Prepare for Ch Type setup. This function will be called only if user is coming from CH Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for ChType setup, it doesn't update the actual value in ChType object. So we have to manualy update the ChType in domain object */
    updateChType( scope ) {
        let self = scope;
        // self.chType.forceDefectQty = self.lookUpUIElementById.defectQty.forceRequired? "T" : "F";
        // self.chType.defLocValidate = self.lookUpUIElementById.defectLocation.validationType;
        // self.chType.lockDefLocFld = self.lookUpUIElementById.defectLocation.isLocked? "T" : "F";
        // self.chType.dispPnValidate = self.lookUpUIElementById.dispPn.validationType;
        // self.chType.lockDispPnFld = self.lookUpUIElementById.dispPn.isLocked? "T" : "F";
        // self.chType.dispSnValidate = self.lookUpUIElementById.dispPnSn.validationType;
        // self.chType.lockDispSnFld = self.lookUpUIElementById.dispPnSn.isLocked? "T" : "F";
        // self.chType.dispRefDesigValidate = self.lookUpUIElementById.referenceDesignator.validationType;
        // self.chType.forceReferenceDesig = self.lookUpUIElementById.referenceDesignator.forceRequired? "T" : "F";
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.generalView, this.complaintView, this.productInfoView, this.productCommentView, this.problemDescriptionView, this.CHDrawerView ];
        super.activateTypeCodeSetup( combinedArrayOfAllSection );
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the chType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.generalView, this.complaintView, this.productInfoView, this.productCommentView, this.problemDescriptionView, this.CHDrawerView ];
        super.assignTypeCodeChangeEvent( combinedArrayOfAllSection, this.updateChType );
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    getDefaultContacts () {
        if ( this.chRecord ) {
            let params = {
                "supplier":     this.chRecord.chSupplier,
                "siteCode":     this.isNullOrEmpty( this.chRecord.siteCode ) ? 'N/A' : this.chRecord.siteCode,
                "businessUnit": this.chRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                } else {
                    if ( data.data.contactList.length > 0 ) {
                        this.defaultContacts[0] = data.data.contactList[0];
                        if ( data.data.contactList[1] ) {
                            this.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            } );
        }
    }

    process () {
        this.processClick = true;
        this.saveCustomElementsData(this.chLineItem.chLetter);
        this.validateChlinesData().then( () => {
            this.saveData().then( () => {
                this.validateQty().then( () => {
                    this.processToNextChStatus();
                }, () => {
                } );
            } );
        }, () => {
        } );
    }

    clickWarningYes () {
        if ( this.focusId == "chDesc" ) {
            this.userClickedOkayForChDescWarning.push( this.currentLineIndex );
            this.lookUpUIElementById.chDesc.drawRedBorder = false;
        } else if ( this.focusId == "chInvestigation" ) {
            this.userClickedOkayForChInvestWarning.push( this.currentLineIndex );
            this.lookUpUIElementById.chInvestigation.drawRedBorder = false;
        }

        angular.element( '#warningMessYesNoChDiscrep' ).modal( 'hide' );
        this.focusId = '';
        this.validateChlinesDataWithoutMemos().then( () => {
            this.saveData().then( () => {
            } );
        }, () => {
        } );
    }

    clickWarningNo () {
        if ( this.focusId == "chDesc" ) {
            let index = this.userClickedOkayForChDescWarning.indexOf( this.currentLineIndex );
            if ( index > -1 ) {
                this.userClickedOkayForChDescWarning.splice( index, 1 );
            }
        } else if ( this.focusId == "chInvestigation" ) {
            let index = this.userClickedOkayForChInvestWarning.indexOf( this.currentLineIndex );
            if ( index > -1 ) {
                this.userClickedOkayForChInvestWarning.splice( index, 1 );
            }
        }

        angular.element( '#warningMessYesNoChDiscrep' ).modal( 'hide' );
        this.doFocus();
    }

    doFocus () {
        if ( this.focusId ) { //set focus for validation.
            setTimeout( () => {
                $( '#' + this.focusId ).focus();
                this.focusId = "";
            }, 1 );
        }
    }

    isRequired ( element, value, message ) {
        $log.info( "isValidField" );
        if ( this.lookUpUIElementById[element].isRequired && this.isNullOrEmpty( value ) ) {
            this.lookUpUIElementById[element].drawRedBorder = true;
            this.warningMessage = message + ": " + this.chLineItem.chLetter;
            this.focusId = element;
            angular.element( '#warningMessChDiscrep' ).modal( 'show' );
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById[element].drawRedBorder = false;
            return false;
        }
    }

    isRequiredQty ( element, value, message ) {
        $log.info( "isRequiredQty" );
        if ( this.lookUpUIElementById[element].isRequired && ( this.isNullOrEmpty( value ) || value <= 0 ) ) {
            this.lookUpUIElementById[element].drawRedBorder = true;
            this.warningMessage = message + ": " + this.chLineItem.chLetter;
            this.focusId = element;
            angular.element( '#warningMessChDiscrep' ).modal( 'show' );
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById[element].drawRedBorder = false;
            return false;
        }
    }

    checkViewUpdate () {
        //if ( this.scope.currentNumber != this.origIdx ) {
        this.updateViews();
        //}
    }

    // Need memos loaded so we can do validation correctly
    preloadAllMemos () {
        var deferred = this.$q.defer();
        var promiseList = [];
        for ( let i = 0; i < this.chData.chlines.length;i++ ) {
            let promise = this.loadMemosForLine( i );
            promiseList.push( promise );
        }

        Promise.all( promiseList ).then( function () {
            deferred.resolve( [] );
        } );
        return deferred.promise;
    }

    validateChlinesData () {
        // $log.info("validateChlinesData");
        let deferred = this.$q.defer();
        this.origIdx = this.scope.currentNumber;
        let promise1 = this.preloadAllMemos();
        promise1.then( () => {
            this.validateChlinesRequired( 0, deferred );
        }, () => {
            deferred.reject( "chlines not valid" );
        } );

        return deferred.promise;
    }

    validateChlinesDataWithoutMemos () {
        let deferred = this.$q.defer();
        this.origIdx = this.scope.currentNumber;
        setTimeout( () => {
            this.validateChlinesRequired( 0, deferred );
        }, () => {
            deferred.reject( "chlines not valid" );
        }, 1 );

        return deferred.promise;
    }

    validateChlinesRequired ( index, deferred ) {
        if ( index < this.chData.chlines.length ) {
            this.scope.currentNumber = index;
            this.chLineItem = this.getCHLine( index );

            if ( this.isRequired( "causeCode", this.chLineItem.causeCode, this.vari[0].CAUSE_CODE_REQUIRED ) ) {
                this.checkModifyChline();
                deferred.reject( "chlines validation failed" );
                return;
            }
            if ( this.isRequired( "defectCode", this.chLineItem.defectCode, this.vari[0].DEFECT_CODE_REQUIRED ) ) {
                this.checkModifyChline();
                deferred.reject( "chlines validation failed" );
                return;
            }
            if ( this.isRequired( "disposition", this.chLineItem.disposition, this.vari[0].DISPOSITION_REQUIRED ) ) {
                this.checkModifyChline();
                deferred.reject( "chlines validation failed" );
                return;
            }
            if ( this.isRequired( "processCode", this.chLineItem.processCode, this.vari[0].PROCESS_CODE_REQUIRED ) ) {
                this.checkModifyChline();
                deferred.reject( "chlines validation failed" );
                return;
            }
            if ( this.isRequired( "defectLocation", this.chLineItem.defectLocation, this.vari[0].DEFECT_LOC_REQUIRED ) ) {
                this.checkModifyChline();
                deferred.reject( "chlines validation failed" );
                return;
            }
            if ( this.isRequired( "dispPn", this.chLineItem.dispPn, this.vari[0].PART_NUMBER ) ) {
                this.checkModifyChline();
                deferred.reject( "chlines validation failed" );
                return;
            }
            if ( this.isRequired( "referecheDesignator", this.chLineItem.referenceDesignator, this.vari[0].REFERENCE_DESIGNATOR_REQUIRED ) ) {
                this.checkModifyChline();
                deferred.reject( "chlines validation failed" );
                return;
            }
            if ( this.isRequiredQty( "lineQty", this.chLineItem.lineQty, this.vari[0].QUANTITY_REQUIRED ) ) {
                this.checkModifyChline();
                deferred.reject( "chlines validation failed" );
                return;
            }
            if ( this.isRequiredQty( "defectQty", this.chLineItem.defectQty, this.vari[0].DEFECT_QTY_REQUIRED ) ) {
                this.checkModifyChline();
                deferred.reject( "chlines validation failed" );
                return;
            }

            if ( this.lookUpUIElementById.defectQty.isRequired && this.chLineItem.defectQty < this.chLineItem.lineQty ) {
                this.lookUpUIElementById.defectQty.drawRedBorder = true;
                this.warningMessage = this.vari[0].DEFECT_QTY_MUST_BE_MORE_EQUAL_TO_LINE + ": " + this.chLineItem.chLetter;
                this.focusId = "defectQty";
                angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                this.checkModifyChline();
                this.checkViewUpdate();
                deferred.reject( "chlines validation failed" );
                return;
            }

            if ( this.isRequired( "chDesc", this.chLineItem.chDesc, this.vari[0].NC_DESC_REQUIRED ) ) {
                deferred.reject( "chlines validation failed" );
                return;
            } else if ( this.chType.mustEnterNonconformDesc == "M" && this.isNullOrEmpty( this.chLineItem.chDesc ) ) {
                if ( !this.userClickedOkayForChDescWarning.includes( index ) ) {
                    this.lookUpUIElementById.chDesc.drawRedBorder = true;
                    this.warningMessage = this.vari[0].NC_DESC_NOT_ENTERED + ": " + this.chLineItem.chLetter;
                    this.currentLineIndex = index;
                    this.focusId = "chDesc";
                    angular.element( '#warningMessYesNoChDiscrep' ).modal( 'show' );
                    this.checkModifyChline();
                    this.checkViewUpdate();
                    deferred.reject( "chlines validation failed" );
                    return;
                }
            }

            if ( this.lookUpUIElementById.chInvestigation.isVisible ) {
                if ( this.isRequired( "chInvestigation", this.chLineItem.chInvestigation, this.vari[0].NC_INVEST_REQUIRED ) ) {
                    deferred.reject( "chlines validation failed" );
                    return;
                } else if ( this.chType.mustEnterInvestigation == "M" && this.isNullOrEmpty( this.chLineItem.chInvestigation ) ) {
                    if ( !this.userClickedOkayForChInvestWarning.includes( index ) ) {
                        this.lookUpUIElementById.chInvestigation.drawRedBorder = true;
                        this.warningMessage = this.vari[0].NC_INVEST_NOT_ENTERED + ": " + this.chLineItem.chLetter;
                        this.currentLineIndex = index;
                        this.focusId = "chInvestigation";
                        angular.element( '#warningMessYesNoChDiscrep' ).modal( 'show' );
                        this.checkModifyChline();
                        this.checkViewUpdate();
                        deferred.reject( "chlines validation failed" );
                        return;
                    }
                }
            }

            if ( this.chLineItem.canumber && this.lookUpUIElementById.canumber.isVisible && !this.lookUpUIElementById.canumber.readOnly ) {
                let params = {
                    "caNumber":     this.chLineItem.canumber,
                    "businessUnit": this.userData.businessUnit
                };
                if ( this.chType.useTypeToCaTypeRel === 'T' ) {
                    params.chTypeToLimitTo = this.chType.typeCode;
                }
                this.chProductComplaintService.verifyCorrectiveAction( params ).then( data => {
                    if ( !data.found ) {
                        this.lookUpUIElementById.canumber.drawRedBorder = true;
                        this.warningMessage = this.vari[0].CA_NUMBER_NOT_FOUND + ": " + this.chLineItem.chLetter;
                        this.focusId = "canumber";
                        angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                        this.checkModifyChline();
                        this.checkViewUpdate();
                        deferred.reject( "chlines validation failed" );
                        return;
                    } else if ( this.chType.useTypeToCaTypeRel === 'T' && !data.inChTypeToCaTypeRelation ) {
                        this.lookUpUIElementById.canumber.drawRedBorder = true;
                        this.warningMessage = this.vari[0].CA_TYPE_FOR_CA_NUMBER_NOT_IN_REL + ": " + this.chLineItem.chLetter;
                        this.focusId = "canumber";
                        angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                        this.checkModifyChline();
                        this.checkViewUpdate();
                        deferred.reject( "chlines validation failed" );
                        return;
                    } else {
                        this.validateChlinesRequired( index + 1, deferred );
                    }
                } );
            } else {
                this.validateChlinesRequired( index + 1, deferred );
            }
        } else {
            // let previousLetter = angular.copy(this.chLineItem.chLetter);
            this.scope.currentNumber = this.origIdx;
            this.chLineItem = this.getCHLine( this.scope.currentNumber );
            // if( previousLetter != this.chLineItem.chLetter ) {
                // this.loadCustomElementsData(this.chLineItem.chLetter);   //TODO - Need to implement
            // }
            this.checkModifyChline();
            this.updateViews();
            deferred.resolve( [] );
        }
    }

    validateQty () {
        let deferred = this.$q.defer();
        let chlinesQtyTotal = 0;
        if ( this.chRecord.chSerials != 'T' ) {
            //Do this for lot controlled and non serialized
            for ( let i = 0; i < this.chData.chlines.length;i++ ) {
                chlinesQtyTotal = chlinesQtyTotal + this.chData.chlines[i].lineQty;
            }
            if ( chlinesQtyTotal < this.chRecord.chQtyCh ) {
                this.warningMessage = this.vari[0].QTY_DO_NOT_MATCH;
                angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                deferred.reject( "qty not valid" );
            } else {
                deferred.resolve( [] );
            }
        } else if ( this.chRecord.chSerials == 'T' ) {
            //Do this for serialized
            let params = {
                "chsn":         this.chRecord.chsn,
                "businessUnit": this.userData.businessUnit
            };
            this.chProductComplaintService.validateSerialAllotment( params )
                .then( data =>{
                    if ( data.message ) {
                        this.warningMessage = data.avaliableSerialNums + " " + this.vari[0].UNASSIGNED_SERIAL_NUMS + " " + data.unassignedSerialNums + " " + this.vari[0].NOT_ALLOCATED;
                        angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                        deferred.reject( "serial allotment not valid" );
                    } else {
                        deferred.resolve( [] );
                    }
                } );
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    saveData ( cleanup ) {
        var deferred = this.$q.defer();
        let self = this;

        if ( this.chRecord.chsn && this.chData.chlines.length > 0 ) {
            let chLineList = angular.copy( this.chData.chlines );
            for ( let i = 0; i < chLineList.length; i++ ) {
                chLineList[i].ndate = this.dateToFrmtDate( chLineList[i].ndate );
            }
            let params = {
                "chLineList":   chLineList,
                "chsn":         this.chRecord.chsn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            if ( cleanup ) {
                super.saveAndCleanup( params, cleanup );
                deferred.resolve( [] );
            } else {
                this.updateMemosTextForLetter();
                return this.chProductComplaintService.saveChProductComplaint( params )
                    .then( data => {
                        $log.info( 'Received: ', data );
                        let message = data.message;
                        if ( message ) {
                            if ( message.indexOf( "exception" ) >= 0 ) {
                                this.warningMessage = message;
                            } else {
                                this.warningMessage = this.vari[0][message];
                            }
                            angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                        } else {
                            self.chData.chlines = data.chLineList;
                            self.chLineItem = self.getCHLine( self.scope.currentNumber );
                            self.resetMemoTextFlags();
                            super.chDataWasSaved();
                            this.checkModifyChline();
                            this.caChanged.forEach( index => {
                                if ( index < self.chData.chlines.length ) {
                                    let line = self.chData.chlines[index];
                                    let oldCaNumber = this.oldCaValues.get( index ) || null;
                                    let newCaNumber = line.canumber || null;
                                    if ( oldCaNumber != newCaNumber ) {
                                        let params2 = {
                                            "oldCaNumber":  oldCaNumber,
                                            "oldCaSn":      null,
                                            "caNumber":     newCaNumber,
                                            "caSn":         null,
                                            "modLinkFrom":  'CH',
                                            "modLinkSn":    this.chRecord.chsn,
                                            "modLinkNum":   this.chRecord.chnumber,
                                            "isMaster":     'F',
                                            "businessUnit": this.userData.businessUnit,
                                            "loginId":      this.userData.loginId
                                        };
                                        this.chProductComplaintService.insertCaLinkedDocument( params2 );
                                    }
                                }
                            } );
                            this.caChanged.clear();
                            this.oldCaValues.clear();
                            for ( let i = 0; i < this.chData.chlines.length; i++ ) {
                                this.oldCaValues.set( i, this.chData.chlines[i].canumber );
                            }
                            self.dataLoading = true;
                            this.textLoadedSet.clear();
                            this.investTextLoadedSet.clear();
                            self.updateViews();
                            setTimeout( function () {
                                self.dataLoading = false;
                            }, 250 );
                            if ( !self.processClick ) {
                                self.checkFromState();
                            }
                        }
                        deferred.resolve( [] );
                    } );
            }
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    checkFromState () {
        if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" ) {
            this.$state.go( 'app.sourceinspection.sourceresults' );
        } else if ( this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate" ) {
            this.$state.go( 'app.shopfloorexecution.sfetestinspect.sfetestinspectcreate' );
        } else if ( this.siState == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult" ) {
            this.$state.go( 'app.shopfloorexecution.sfeipinspect.sfeipinspectresult' );
        }
    }

    processToNextChStatus () {
        let self = this;
        let params = {
            "chsn":                       this.chRecord.chsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.chType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.chRecord.chLocation,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };
        this.chProductComplaintService.getNextStatusAssignTo( params ).then( data => {
            if ( data.message ) {
                self.warningMessage = data.message;
                angular.element( '#warningMessChDiscrep' ).modal( 'show' );
            } else {
                if ( data.approvalGroup && data.approvalGroup.length > 0 ) {
                    self.nextStatusAssignee = data.approvalGroup;
                    if ( self.nextStatusAssignee === self.nextStatusAssignee.toLowerCase() ) {
                        self.chRecord.chWhoResp = self.nextStatusAssignee;
                        self.processToNextStatus();
                    } else {
                        params = {
                            "businessUnit":  self.userData.businessUnit,
                            "approvalGroup": self.nextStatusAssignee
                        };
                        self.chProductComplaintService.getApprovalData( params )
                            .then( result => {
                                if ( result.message ) {
                                    self.warningMessage = result.message;
                                    angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                                } else {
                                    self.loginIdGridData = result.loginIdList;
                                    if ( self.loginIdGridData && self.loginIdGridData.length > 0 ) {
                                        self.loginIdGridConfig = self.getLoginIdGridConfig();
                                        angular.element( '#loginIdModal' ).modal( 'show' );
                                    } else {
                                        self.chRecord.chWhoResp = result.approvalGroup;
                                        self.processToNextStatus();
                                    }
                                }
                            } );
                    }
                } else {
                    self.processToNextStatus();
                }
            }
        } );
    }

    loginIdModalClickOk () {
        this.chRecord.chWhoResp = this.assignToTemp;
        angular.element( '#loginIdModal' ).modal( 'hide' );
        this.processToNextStatus();
    }

    loginIdModalClickCancel () {
        this.assignToTemp = null;
        angular.element( '#loginIdModal' ).modal( 'hide' );
    }

    processToNextStatus () {
        let self = this;

        let params = {
            "chsn":                       this.chRecord.chsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.chType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.chRecord.chLocation,
            "loginId":                    this.userData.loginId,
            "chWhoResp":                  this.chRecord.chWhoResp
        };
        this.chProductComplaintService.processToNextChStatus( params )
            .then( data =>{
                if ( data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    self.warningMessage = self.vari[0][data.message];
                    if ( !self.warningMessage ) {
                        self.warningMessage = self.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                    }
                    angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                } else {
                    if(data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED"){
                        this.chScope.$emit("SET_WARNING_MESS",this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED);
                        angular.element('#warningMess').modal('show'); 
                    }
                    if ( data.isCreateApprovalGroup ) {
                        self.isCreateApprovalGroup = data.isCreateApprovalGroup;
                        openPersonApprovalGroupModal( self, "CH_APPROVALS" );
                    } else {
                        let reqParams = {
                            "chnumber":       data.chRecord.chnumber,
                            "loginId":        self.userData.loginId,
                            "businessUnit":   self.userData.businessUnit,
                            "chsn":           data.chRecord.chsn,
                            "siteCode":       data.chRecord.siteCode,
                            "supplierNumber": data.chRecord.chSupplier,
                            "securityGroups": self.userData.securityGroups
                        };
                        self.chProductComplaintService.getChRecord( reqParams )
                            .then( chData => {
                                if ( chData.message ) {
                                    self.warningMessage = chData.message;
                                    angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                                } else {
                                    self.domain.setChData( chData );
                                    self.chRecord = chData.chRecord;
                                    this.updateWithChRecord(this.chRecord);
                                    // this.eraseRedBorders();
                                    self.domain.setHighestLetter( self.scope.letterHighest );
                                    if ( self.chRecord.chStatus == 'SPR' || self.chRecord.chStatus == 'WPD' ) {
                                        // this.$state.go('app.complainthandling.chproductcomplaint', {}, {reload: true});
                                        super.navigateToPage( 'chproductcomplaint', {}, true );
                                    } else {
                                        self.changeState();
                                    }
                                    if ( self.userData.restrictSupplier ) {
                                        self.getDefaultContacts();
                                    }
                                }
                            } );
                    }
                }
            } );
    }

    changeState () {
        $log.info ( 'changeState from ' + this.chRecord.chStatus );
        if ( this.chRecord.chStatus == 'WCA' ) {
            // this.$state.go('app.complainthandling.chcausecorrectiveaction');
            super.navigateToPage( 'chcausecorrectiveaction' );
        } else if ( this.chRecord.chStatus == 'WD' && this.chPwAdmin.allowViewWdPriorToWcl == 'F' ) {
            this.$state.go( 'app.complainthandling.chidentification' );
        } else if ( this.chRecord.chStatus == 'WD' ) {
            // this.$state.go('app.complainthandling.chdisposition');
            super.navigateToPage( 'chdisposition' );
        } else if ( this.chRecord.chStatus == 'WA' ) {
            // this.$state.go('app.complainthandling.chproductcomplaint', {}, {reload: true});
            super.navigateToPage( 'chproductcomplaint', {}, true );
        } else if ( this.chRecord.chStatus == 'WCL' || this.chRecord.chStatus == 'CLS' ) {
            // this.$state.go('app.complainthandling.chclosure');
            super.navigateToPage( 'chclosure' );
        }
    }

    setActiveRecord ( index ) {
        this.scope.currentNumber = index;
        this.userClickedOkayForChDescWarning = [];
        this.userClickedOkayForChInvestWarning = [];

        // No need to hit the server if we can't edit the data
        if ( this.isStatusViewOnly ) {
            this.chLineItem = this.getCHLine( index );
            // this.loadCustomElementsData(this.chLineItem.chLetter); //TODO
            this.checkModifyChline();
            this.getAllocatedBasedOnLetter();
        } else {
            // this.saveDataWhenNavigateLatters().then(data => {
            //this.validateChlinesData( () => {
                this.saveData().then( () => {
                    this.chLineItem = this.getCHLine( index );
                    // this.loadCustomElementsData(this.chLineItem.chLetter);   //TODO
                    this.checkModifyChline();
                    this.getAllocatedBasedOnLetter();
                } );
            //}, () => {
            //} );
        }
    }

    clickPrevious () {
        // $log.info('clickPrevious');
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }

        let index = this.scope.currentNumber - 1;
        this.setActiveRecord( index );
    }

    clickNext () {
        // $log.info('clickNext');
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber >= 701 || this.scope.currentNumber >= this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        let index = this.scope.currentNumber + 1;
        this.setActiveRecord( index );
    }

    clickFirst () {
        // $log.info('clickFirst');
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }

        this.setActiveRecord( 0 );
    }

    clickLast () {
        $log.info( 'clickLast' );
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }

        let index = this.getNumberFromLetter( this.scope.letterHighest );
        this.setActiveRecord( index );
    }

    clickAdd () {
        $log.info( 'clickAdd' );
        if ( this.scope.letterHighest === 'ZZ' ) {
            this.warningMessage = this.vari[0].MAX_NC_LINES;
            angular.element( '#warningMessChDiscrep' ).modal( 'show' );
            return;
        }

        // this.validateChlinesData().then( () => {
            // this.saveData().then( () => {
            //     this.addLine();
            // } );
        //}, () => {
        //} );
    }

    canDeleteLetter () {
        return this.canEditThisStatus && this.scope.currentNumber > -1 && !this.hasDependency;
    }

    addLine () {
        this.scope.currentNumber = this.scope.currentNumber != -1 ? this.getNumberFromLetter( this.scope.letterHighest ) + 1 : 0;
        this.chLineItem =
            {
                "chsn":                       this.chRecord.chsn,
                "chLetter":                   this.getLetterFromNumber( this.scope.currentNumber ),
                "lineQty":                    0,
                "causeCode":                  '',
                "disposition":                '',
                "defectCode":                 '',
                "chlineMtsn":                 0,
                "loginid":                    null,
                "ndate":                      null,
                "canumber":                   '',
                "chLetterOrd":                0,
                "popupComplete":              'F',
                "defectQty":                  0,
                "attachmentGrp":              0,
                "businessUnit":               this.userData.businessUnit,
                "defectLocation":             '',
                "complainCode":               '',
                "revision":                   1,
                "isTextRevised":              'F',
                "dispPn":                     '',
                "dispPnSn":                   '',
                "childDocChsn":               0,
                "processCode":                '',
                "isPopupRevised":             'F',
                "isAttachmentRevised":        'F',
                "detailTaskPlanReq":          ((this.chType.activatePre == 'T')) ? this.chType.activateTaskPlanningDis : 'F',
                "isLetterDeleted":            'F',
                "referenceDesignator":        null,
                "investigationMtsn":          0,
                "attachmentGrpInvestigation": 0,
                "isInvestTextRevised":        'F',
                "isInvestAttachmentRevised":  'F',
                "modLinkFrom":                null,
                "modLinkSn":                  0,
                "causeCodeDescription":       '',
                "defectCodeDescription":      '',
                "preDispCodeDescription":     '',
                "processCodeDescription":     '',
                "chDesc":                     '',
                "chInvestigation":            ''
            };
        if ( this.chType.autofillChdescWithSummary == 'T' && this.chLineItem.chLetter == 'A' ) {
            this.chLineItem.chDesc = this.chRecord.chSummary;
            this.chLineItem.isTextRevised = 'T';
        }
        if ( this.chType.forceCcPre ) {
            this.chLineItem.causeCode = this.chType.forceCcPre;
        }
        if ( this.chType.forceDisPre ) {
            this.chLineItem.disposition = this.chType.forceDisPre;
        }
        if ( this.chType.forceProcessPre ) {
            this.chLineItem.processCode = this.chType.forceProcessPre;
        }
        this.chData.chlines.push( this.chLineItem );
        this.scope.letterHighest = this.chLineItem.chLetter;
        this.customElementData = {};
        this.loadCustomElementsData(this.chLineItem.chLetter);
        this.checkModifyChline();
        this.getAllocatedBasedOnLetter();
        this.updateViews();
        this.creatingCh = false;
        this.domain.isChUpdating = true;
    }

    clickDelete () {
        $log.info( 'clickDelete' );
        if ( this.scope.currentNumber != this.getNumberFromLetter( this.scope.letterHighest ) ) {
            this.warningMessage = this.vari[0].LETTER_DELETE_WARNING;
            angular.element( '#warningMessChDiscrep' ).modal( 'show' );
            return;
        }
        for ( let chlineD of this.chData.chlinesD ) {
            if ( chLineItem.chLetter === chlineD.chLetter ) {
                this.warningMessage = this.vari[0].NC_MATCHING_DISCREPANCY_LETTER;
                angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                return;
            }
        }
        if ( this.scope.currentNumber > -1 ) {
            this.chData.chlines.splice( this.scope.currentNumber, 1 );
            if ( this.scope.currentNumber > 0 ) {
                this.scope.currentNumber--;
            }
            this.chLineItem = this.getCHLine( this.scope.currentNumber );
            this.loadCustomElementsData(this.chLineItem.chLetter);
            this.scope.letterHighest = this.getHighestCHLine().chLetter ? this.getHighestCHLine().chLetter : '';
            this.checkModifyChline();
            this.updateViews();
            this.saveData();
            this.getAllocatedBasedOnLetter();
            this.enableDisableFields();
        }
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.chLineItem = this.chData.chlines[this.scope.currentNumber] = jQuery.extend( true, {}, this.chLineItemOrig );
        this.loadCustomElementsData(this.chLineItem.chLetter);
        this.checkModifyChline();
        this.updateViews();
    }
    
    checkModifyChline() {
        if (this.chLineItem) {
            this.hasDependency = true;
            this.enableDisableFields();
            let params = {
                chsn: this.chRecord.chsn,
                businessUnit: this.chRecord.businessUnit,
                chLetter: this.chLineItem.chLetter
            };
            this.chProductComplaintService.checkModifyChline(params).then(data => {
                this.hasDependency = !data.modifiable;
                this.enableDisableFields();
            });
        } else {
            setTimeout(() => checkModifyChline(), 0);
        }
    }

    getCHLine ( index ) {
        // this.resetMemoTextFlags();
        if ( index > -1 ) {
            if ( this.chData.chlines && this.chData.chlines.length > 0 ) {
                this.scope.currentNumber = index;
                return this.chData.chlines[index];
            }
        }
        this.scope.currentNumber = -1;
        return {};
    }

    getLetterFromNumber ( currentNumber ) {
        if ( currentNumber < 0 ) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if ( currentNumber / 26 < 1 ) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode( ( currentNumber / 26 ) + 64 );
        }
        secondLetter = String.fromCharCode( ( currentNumber % 26 ) + 65 );
        return firstLetter + secondLetter;
    }

    getNumberFromLetter ( letter ) {
        if ( letter.length > 1 ) {
            return ( letter.charCodeAt( 0 ) - 64 ) * 26 + letter.charCodeAt( 1 ) - 65;
        } else {
            return letter.charCodeAt( 0 ) - 65;
        }
    }

    getHighestCHLine () {
        if ( this.chData.chlines && this.chData.chlines.length > 0 ) {
            let largestCHLineIndex = 0;
            for ( let i = 0; i < this.chData.chlines.length; i++ ) {
                if ( this.getNumberFromLetter( this.chData.chlines[i].chLetter ) > this.getNumberFromLetter( this.chData.chlines[largestCHLineIndex].chLetter ) ) {
                    largestCHLineIndex = i;
                }
            }
            return this.chData.chlines[largestCHLineIndex];
        }
        return {};
    }

    objectIsEmpty ( obj ) {
        return Object.keys( obj ).length <= 0;
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.chLineItemOrig = jQuery.extend( true, {}, this.chLineItem );
        // this.formatDate();
        this.enableDisableTaskPlanButton();
        this.populateCodes();
        this.discrepancyAttachSettings.attachmentGrp = this.chLineItem.attachmentGrp;
        this.investigationAttachSettings.attachmentGrp = this.chLineItem.attachmentGrpInvestigation;
        let promise1 = this.loadMemosForLine( this.scope.currentNumber );
        promise1.then( () => {
            this.assignViewDataSources( this.generalView, this.complaintView, this.productInfoView, this.productCommentView, this.problemDescriptionView, this.CHDrawerView );
        } );
    }

    updateMemosTextForLetter () {
        for ( let i = 0; i < this.chData.chlines.length; i++ ) {
            if ( this.chData.chlines[i].isTextRevised == 'T' ) {
                this.domain.setMemoText( this.chData.chlines[i].chlineMtsn, this.chData.chlines[i].chDesc );
            }
            if ( this.chData.chlines[i].isInvestTextRevised == 'T' ) {
                this.domain.setMemoText( this.chData.chlines[i].investigationMtsn, this.chData.chlines[i].chInvestigation );
            }
        }
    }

    loadMemosForLine ( lineIndex ) {
        var deferred = this.$q.defer();
        if ( lineIndex > -1 && this.chData.chlines.length > lineIndex ) {
            let promise1 = this.loadDescMemoTextForLetter( lineIndex );
            let promise2 = this.loadInvestMemoTextForLetter( lineIndex );
            Promise.all( [ promise1, promise2 ] ).then( function () {
                deferred.resolve( [] );
            } );
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    loadDescMemoTextForLetter ( lineIndex ) {
        var deferred = this.$q.defer();

        if ( !this.textLoadedSet.has( lineIndex ) ) {
            this.textLoadedSet.add( lineIndex );
            // ComplaintHandling Description
            let memoTextReqDto = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.chData.chlines[lineIndex].chlineMtsn,
                "businessUnit": this.userData.businessUnit
            };

            // if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            if (this.chData.chlines[lineIndex].isTextRevised !== 'T') {
                let memoText = this.domain.getMemoText( memoTextReqDto.mtsn );

                if ( this.chData.chlines[lineIndex].chlineMtsn !== 0 && memoText != null ) {
                    this.chData.chlines[lineIndex].chDesc = memoText;
                    deferred.resolve( [] );
                } else {
                    return this.chProductComplaintService.getMemoText( memoTextReqDto )
                        .then( data => {
                            if ( data && data.text !== null && data.text !== "" ) {
                                this.chData.chlines[lineIndex].chDesc = data.text;
                                this.domain.setMemoText( memoTextReqDto.mtsn, data.text );
                            }
                            deferred.resolve( [] );
                        } );
                }
            } else {
                if ( !this.creatingCH ) {
                    if ( this.chType.autofillChdescWithSummary == 'T' && this.chLineItem.chLetter == 'A' && !this.chData.chlines[lineIndex].chDesc) {
                        this.chData.chlines[lineIndex].chDesc = this.chRecord.chSummary;
                        this.chData.chlines[lineIndex].isTextRevised = 'T';
                    }
                    // } else {
                    //     this.chData.chlines[lineIndex].chDesc = '';
                    // }
                }else{
                    this.chData.chlines[lineIndex].chDesc = '';
                }
                deferred.resolve( [] );
            }
        } else {
            if ( this.chData.chlines[lineIndex].chlineMtsn == 0 ) {
                this.chData.chlines[lineIndex].chDesc = '';
            }
            deferred.resolve( [] );
        }

        return deferred.promise;
    }

    loadInvestMemoTextForLetter ( lineIndex ) {
        var deferred = this.$q.defer();

        if ( !this.investTextLoadedSet.has( lineIndex ) ) {
            this.investTextLoadedSet.add( lineIndex );
            // Investigation Description
            let memoTextReqDto = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.chData.chlines[lineIndex].investigationMtsn,
                "businessUnit": this.userData.businessUnit
            };

            // if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            if (this.chData.chlines[lineIndex].isInvestTextRevised !== 'T' && memoTextReqDto.mtsn && memoTextReqDto.mtsn != 0) {
                let memoText = this.domain.getMemoText( memoTextReqDto.mtsn );

                if ( memoText != null ) {
                    if ( memoText !== "" ) {
                        this.chData.chlines[lineIndex].chInvestigation = memoText;
                    }
                    deferred.resolve( [] );
                } else {
                    return this.chProductComplaintService.getMemoText( memoTextReqDto )
                        .then( data => {
                            if ( data && data.text !== null && data.text !== "" ) {
                                this.chData.chlines[lineIndex].chInvestigation = data.text;
                                this.domain.setMemoText( memoTextReqDto.mtsn, data.text );
                            }
                            deferred.resolve( [] );
                        } );
                }
            } else {
                // if ( !this.creatingCH && this.chData.chlines[lineIndex].chInvestigation === null ) {
                //     this.chData.chlines[lineIndex].chInvestigation = '';
                // }
                deferred.resolve( [] );
            }
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    saveDiscrepancyAttachments ( attachmentGrp ) {
        this.chLineItem.attachmentGrp = attachmentGrp;
        this.chLineItem.isAttachmentRevised = 'T';
    }

    saveInvestigationAttachments ( attachmentGrp ) {
        this.chLineItem.attachmentGrpInvestigation = attachmentGrp;
        this.chLineItem.isInvestAttachmentRevised = 'T';
    }

    updateDiscrepancyText () {
        this.chLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    updateInvestigationText () {
        this.chLineItem.isInvestTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        if ( this.chData.chlines ) {
            for ( let i = 0; i < this.chData.chlines.length; i++ ) {
                this.chData.chlines[i].isTextRevised = 'F';
                this.chData.chlines[i].isAttachmentRevised = 'F';
                this.chData.chlines[i].isInvestTextRevised = 'F';
                this.chData.chlines[i].isInvestAttachmentRevised = 'F';
            }
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        this.discrepancyAttachSettings.isViewOnly = true;
        this.standardDispoAttachSettings.isViewOnly = true;
        this.investigationAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.generalView, this.complaintView, this.productInfoView, this.productCommentView, this.problemDescriptionView, this.CHDrawerView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled ) {
        this.isStatusViewOnly = disabled;
        this.domain.setProcessEnabled( !disabled );
        if(this.isStatusViewOnly) {
            if(this.chRecord && this.chRecord.chsn > 0) {
                super.unlockCh(this.chRecord.chsn);
            }
        }
    }

    getIsStatusViewOnly () {
        return this.isStatusViewOnly;
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout () {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all( [ loadCustomElementPromise ] ).then( () => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     this.chType.typeCode,
                "typeRev":      this.chType.typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout( params ).then( result =>{
                if ( result && angular.isString( result.layoutObject ) ) {
                    let uiLayoutObj = angular.fromJson( result.layoutObject );
                    if ( uiLayoutObj ) {
                        $log.info( "Loading custom layout from server" );
                        let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.complaintView, uiLayoutObj.productInfoView, uiLayoutObj.productCommentView, uiLayoutObj.problemDescriptionView, uiLayoutObj.CHDrawerView ] );
                        let allDefaultElements = super.createAndLoadLookUpMap( [ this.generalView, this.complaintView, this.productInfoView, this.productCommentView, this.problemDescriptionView, this.CHDrawerView ] );
                        if ( uiLayoutObj.generalView ) {
                            this.generalView = this.mergeUiLayout( uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.complaintView ) {
                            this.complaintView = this.mergeUiLayout( uiLayoutObj.complaintView, this.complaintView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.productInfoView ) {
                            this.productInfoView = this.mergeUiLayout( uiLayoutObj.productInfoView, this.productInfoView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.productCommentView ) {
                            this.productCommentView = this.mergeUiLayout( uiLayoutObj.productCommentView, this.productCommentView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.problemDescriptionView ) {
                            this.problemDescriptionView = this.mergeUiLayout( uiLayoutObj.problemDescriptionView, this.problemDescriptionView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.CHDrawerView ) {
                            this.CHDrawerView = this.mergeUiLayout( uiLayoutObj.CHDrawerView, this.CHDrawerView, allSavedElements, allDefaultElements );
                        }
                    }
                } else {
                    $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + this.chType.typeCode );
                    if ( result && result.message ) {
                        $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                }
                this.assignViewDataSources( this.generalView, this.complaintView, this.productInfoView, this.productCommentView, this.problemDescriptionView, this.CHDrawerView );
                let combinedArrayOfAllSection = [ this.generalView, this.complaintView, this.productInfoView, this.productCommentView, this.problemDescriptionView, this.CHDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
                this.resetMemoTextFlags();
                super.setHeaderInfo( this.chRecord, this.parentScope );
                if ( this.isFromChUIConfig ) {
                    this.setIsStatusViewOnly( true );
                    this.scope.letterHighest = '';
                } else {
                    let userCanEdit = ( this.domain.userHasEditAccess && this.chRecord && this.chRecord.chStatus && !this.chData.recordAlreadyLocked );
                    this.canEditWithoutReverse = false;
                    this.canEditThisStatus = false;
                    if ( userCanEdit ) {
                        this.canEditThisStatus = ( this.chRecord.chStatus == "NEW" || this.chRecord.chStatus == "SPR" || this.chRecord.chStatus == "WPD" );
                        if ( !this.canEditThisStatus ) {
                            switch ( this.chRecord.chStatus ) {
                                case "VD":
                                    this.canEditWithoutReverse = false;
                                    break;
                                case "CLS":
                                    this.canEditWithoutReverse = ( this.chPwAdmin.alwEditWoRevCls == 'T' ) ? true : false;
                                    break;
                                default:
                                    this.canEditWithoutReverse = ( this.chPwAdmin.alwEditWoRev == 'T' ) ? true : false;
                            }
                        }
                    }
                    if ( !userCanEdit || !this.canEditThisStatus || ( this.userData.restrictSupplier && !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, this.chRecord.chWhoResp, this.enums.MODULE_NAME.CH ) ) ) {
                        this.setScreenViewOnly();
                    }
                }
                this.enableDisableFields();
                if (this.chRecord && this.chRecord.chsn > 0) {
                    if (!this.getIsStatusViewOnly()) {
                        super.lockCh(this.chRecord.chsn);
                    }
                }
                if( this.isFromChUIConfig ) {
                    this.uiConfigSetup(); //Only for ChType maintenance
                } else {
                    // this.loadCustomElementsData(this.chLineItem.chLetter);  //TODO - Need to implement
                }
            } );
        });
    }

    validatePartNum () {
        let chType = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChType();
        if ( chType.dispPnValidate == "V" ) {
            let params = {
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "partNumber":         this.chLineItem.dispPn
            };
            this.chProductComplaintService.validatePartNum( params )
                .then( data =>{
                    if ( data.message ) {
                        this.warningMessage = this.vari[0][data.message];
                        this.lookUpUIElementById.dispPn.drawRedBorder = true;
                        angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                    }
                } );
        }
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        this.saveChType().then( success => {
            if(success) {
                this.updateRecordsToElementsRelation();
                let chType = this.chType.typeCode;
                let typeRev = this.chType.typeRev;
                let generalView = this.getViewWithoutDataSources( this.generalView );
                let complaintView = this.getViewWithoutDataSources( this.complaintView );
                let productInfoView = this.getViewWithoutDataSources( this.productInfoView );
                let productCommentView = this.getViewWithoutDataSources( this.productCommentView );
                let problemDescriptionView = this.getViewWithoutDataSources( this.problemDescriptionView );
                let CHDrawerView = this.getViewWithoutDataSources( this.CHDrawerView );
        
                let uiLayout = { "generalView": generalView, "complaintView": complaintView, "productInfoView" : productInfoView, "productCommentView": productCommentView, "problemDescriptionView" : problemDescriptionView, "CHDrawerView": CHDrawerView };
                let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.
        
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     chType,
                    "typeRev":      typeRev,
                    "businessUnit": this.userData.businessUnit,
                    "layoutObject": uiLayoutString
                };
                $log.info( "UI Layout save obj:", params );
                super.saveUILayout( params ).then( result =>{
                    if ( result.message ) {
                        this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                        angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                    }
                } );
            }
        });
    }

    allocatedDeallocate () {
        angular.element( "#allocateDeallocate" ).modal( 'show' );
        this.traceGridConfig = this.getTraceGridConfig();
        this.assignGridConfig = this.getAssignGridConfig();
    }

    closeAllocateDeallocate () {
        //this.validateChlinesData( () => {
            this.saveData();
        //}, () => {
        //} );
    }

    getSerialAssignGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chProductComplaintService.getSerialAssignGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            e.component.selectRowsByIndexes( 0 );
        };
        // gridConfig['paging'] = {
        //     pageSize: 5
        // }
        gridConfig.height = 300;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };
        return gridConfig;
    }

    loadSerialAssignGridWithData () {
        this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        this.serialAssignGridData = [];
    }

    /* Trace grid */
    getTraceGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chProductComplaintService.getTraceGridColumns( this.vari[0] );
        gridConfig.height = 200;
        gridConfig.scrolling = {
            "mode": 'infinte'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClickForTrace', e );
            this.setDataToGlobalVar( e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.setDataToGlobalVar( e );
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };

        gridConfig.showBorders = true;

        return gridConfig;
    }

    /* Assign grid */
    getAssignGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chProductComplaintService.getAssignGridColumns( this.vari[0] );
        gridConfig.height = 200;
        gridConfig.scrolling = {
            "mode": 'infinte'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClickForAssign', e );
            this.setDataToGlobalVar( e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.setDataToGlobalVar( e );
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };

        gridConfig.showBorders = true;

        return gridConfig;
    }

    setDataToGlobalVar ( e ) {
        this.moveData = e.component.getSelectedRowsData();
        this.eventObjFor = e;
    }

    moveTraceToAssign () {
        this.insertChSerialCreate( this.moveData );
    }

    moveAssignToTrace () {
        this.deleteChSerialCreate( this.moveData );
    }

    loadAllocateDeallocateTrace ( chSerialMasterListBasedOnLetterForTrace ) {
        this.traceGridData = [];
        if ( chSerialMasterListBasedOnLetterForTrace ) {
            for ( var i = 0; i < chSerialMasterListBasedOnLetterForTrace.length; i++ ) {
                let element = {
                    "chsn":         chSerialMasterListBasedOnLetterForTrace[i].chsn,
                    "chLetter":     this.chLineItem.chLetter,
                    "serialNumber": chSerialMasterListBasedOnLetterForTrace[i].sn,
                    "lotCode":      chSerialMasterListBasedOnLetterForTrace[i].lotCode,
                    "dateCode":     chSerialMasterListBasedOnLetterForTrace[i].dateCode,
                    "heatCode":     chSerialMasterListBasedOnLetterForTrace[i].heatCode,
                    "businessUnit": chSerialMasterListBasedOnLetterForTrace[i].businessUnit,
                    "quantity":     chSerialMasterListBasedOnLetterForTrace[i].quantity,
                    "chTransactSn": chSerialMasterListBasedOnLetterForTrace[i].chTransactSn
                };
                this.traceGridData.push( element );
            }
        }
    }

    loadAllocateDeallocateAssign ( chSerialMasterListBasedOnLetterForAssign ) {
        this.assignGridData = [];
        if ( chSerialMasterListBasedOnLetterForAssign ) {
            for ( var i = 0; i < chSerialMasterListBasedOnLetterForAssign.length; i++ ) {
                let element = {
                    "chsn":         chSerialMasterListBasedOnLetterForAssign[i].chsn,
                    "chLetter":     this.chLineItem.chLetter,
                    "serialNumber": chSerialMasterListBasedOnLetterForAssign[i].sn,
                    "lotCode":      chSerialMasterListBasedOnLetterForAssign[i].lotCode,
                    "dateCode":     chSerialMasterListBasedOnLetterForAssign[i].dateCode,
                    "heatCode":     chSerialMasterListBasedOnLetterForAssign[i].heatCode,
                    "businessUnit": chSerialMasterListBasedOnLetterForAssign[i].businessUnit,
                    "quantity":     chSerialMasterListBasedOnLetterForAssign[i].quantity,
                    "chTransactSn": chSerialMasterListBasedOnLetterForAssign[i].chTransactSn
                };
                this.assignGridData.push( element );
            }
        }
        this.serialAssignGridData = this.assignGridData;
    }

    getAllocatedBasedOnLetter ( notUpdateViews ) {
        if ( this.chRecord.chSerials == 'T' || this.chRecord.chLotControlled == 'T' ) {
            let self = this;
            let params = {
                "chsn":         this.chRecord.chsn,
                "businessUnit": this.userData.businessUnit,
                "chLetter":     this.chLineItem.chLetter
            };
            this.chProductComplaintService.getAllocatedBasedOnLetter( params )
                .then( data => {
                    if ( data.message ) {

                    } else {
                        if ( data.chSerialMasterList || data.chSerialMasterForUnassigned ) {
                            self.chSerialMasterListBasedOnLetterForAssign = data.chSerialMasterList;
                            self.chSerialMasterListBasedOnLetterForTrace = data.chSerialMasterForUnassigned;
                            this.autoAssignSerial = false;
                            if(self.chSerialMasterListBasedOnLetterForTrace.length == 1 && self.chSerialMasterListBasedOnLetterForAssign.length == 0){
                                this.moveData = self.chSerialMasterListBasedOnLetterForTrace;
                                this.moveData[0].chLetter = "A";
                                this.autoAssignSerial = true;
                                this.insertChSerialCreate ( this.moveData );
                                self.chSerialMasterListBasedOnLetterForAssign = self.chSerialMasterListBasedOnLetterForTrace;
                                self.chSerialMasterListBasedOnLetterForTrace = [];
                            }
                            self.loadAllocateDeallocateAssign( self.chSerialMasterListBasedOnLetterForAssign );
                            self.loadAllocateDeallocateTrace( self.chSerialMasterListBasedOnLetterForTrace );
                        }
                    }
                    self.dataLoading = true;
                    self.updateQuantityBasedOnGrid();
                    if ( notUpdateViews ) {

                    } else {
                        self.updateViews();
                    }
                    setTimeout( function () {
                        self.dataLoading = false;
                    }, 250 );
                } );
        } else {
            this.updateViews();
        }
    }

    insertChSerialCreate ( moveData ) {
        let chSerailCreateList = [];
        if ( moveData ) {
            for ( var i = 0; i < moveData.length; i++ ) {
                let element = {
                    "chsn":         moveData[i].chsn,
                    "chLetter":     moveData[i].chLetter,
                    "businessUnit": moveData[i].businessUnit,
                    "chTransactSn": moveData[i].chTransactSn,
                    "quantity":     moveData[i].quantity,
                };
                chSerailCreateList.push( element );
            }
        }
        let params = {
            "chSerailCreateList": chSerailCreateList
        };
        this.chProductComplaintService.saveChSerialCreatePerLetterPerTracebility( params )
            .then( data => {
                if ( data.message ) {

                } else {
                    this.getAllocatedBasedOnLetter( true );
                    this.moveData = [];
                    if(this.autoAssignSerial){
                        this.closeAllocateDeallocate();
                    }
                }
            } );
    }

    deleteChSerialCreate ( moveData ) {
        let chSerailCreateList = [];
        if(moveData){
            for ( var i = 0;i < moveData.length ; i++ ) {
                let element = {
                    "chsn":         moveData[i].chsn,
                    "chLetter":     moveData[i].chLetter,
                    "businessUnit": moveData[i].businessUnit,
                    "chTransactSn": moveData[i].chTransactSn,
                    "quantity":     moveData[i].quantity,
                };
                chSerailCreateList.push( element );
            }
            let params = {
                "chSerailCreateList": chSerailCreateList
            };
            this.chProductComplaintService.deleteChSerialCreate( params )
                .then( data => {
                    if ( data.message ) {
    
                    } else {
                        this.getAllocatedBasedOnLetter( true );
                        this.moveData = [];
                    }
                } );
        }
    }

    updateQuantityBasedOnGrid () {
        if ( this.serialAssignGridData && (this.chRecord.chSerials === 'T' || this.chRecord.chLotControlled === 'T') ) {
            let quantity = 0;
            for ( let i = 0; i < this.serialAssignGridData.length ; i++ ) {
                quantity = quantity + this.serialAssignGridData[i].quantity;
            }
            this.chLineItem.lineQty = quantity;
            this.chLineItem.defectQty = quantity;
            // this.updateViews();
        }
    }

    showStandardDispo () {
        this.standardDispoGridConfig = this.getStandardDispoGridConfig();
        this.standardDispoGridData = [];
        this.standardDispoModalValue = '';

        let useFactory = ( this.chType.useFctryStdDsp && this.chType.useFctryStdDsp == 'T' ) ? true : false;
        this.dataService.getStandardDispData( useFactory, useFactory ? this.chRecord.chFactoryCode : '' )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.standardDispoGridData = data.data.standardDisp;

                    // this.domain.setCAList(this.caListGridData);
                }
            } );
        angular.element( '#standardDispoSelect' ).modal( 'show' );
    }

    getStandardDispoGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chProductComplaintService.getStandardDispoGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            e.component.selectRowsByIndexes( 0 );
        };
        gridConfig.paging = {
            "pageSize": 3
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if ( angular.isObject( e ) && angular.isObject( e.selectedRowsData[0] ) ) {
                this.getStandardDispoMemoText( e.selectedRowsData[0] );
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getStandardDispoMemoText ( selectedRowData ) {
        $log.info( 'getStandardTextMemo()', angular.toJson( selectedRowData ) );
        let standardDispoMemoReqDto = {
            "moduleType":   "CH",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standardDispMtsn,
            "businessUnit": selectedRowData.businessUnit
        };
        if ( standardDispoMemoReqDto.mtsn != null && standardDispoMemoReqDto.mtsn != 0 ) {
            this.chProductComplaintService.getMemoText( standardDispoMemoReqDto )
                .then( data => {
                    this.standardDispoModalValue = data.text;
                } );
        } else {
            this.standardDispoModalValue = '';
        }
        this.standardDispoAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardDispoAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    }

    appendStandardDispo () {
        this.chLineItem.chDesc = ( this.chLineItem.chDesc || '' ) + '\n' + ( this.standardDispoModalValue || '' );
        this.updateDiscrepachyText();

        if ( this.standardDispoAttachSettings.attachmentGrp != 0 ) {
            var copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardDispoAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardDispoAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardDispoAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.discrepachyAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.discrepachyAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.discrepachyAttachSettings.attachmentGrp;

            this.dataService.copyAttachments( copyAttachmentsDTO )
                .then( result => {
                    this.chLineItem.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp = result.data;
                    this.chLineItem.isAttachmentRevised = 'T';
                } );
        }
    }

    getLoginIdGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chProductComplaintService.getLoginIdGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let dataGrid = getGridInstance( this.loginIdContainer );
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.setData( e.component.getSelectedRowsData( 0 )[0] );
            } else {
                this.setData( e.component.getSelectedRowsData( 0 ) );
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick getLoginIdGridConfig', e );
            this.setData( e.data );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData ( data ) {
        if ( data ) {
            this.assignToTemp = data.loginid;
        }
    }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        if ( this.chRecord ) {
            switch ( eventType ) {
                case "stateChange":
                    super.cleanup();
                    $log.info( "goingtostate=", super.getGoingToState() );
                    // this.saveData();
                    if ( ( !super.getGoingToState().includes( "app.complainthandling" ) || super.getGoingToState().includes( "app.complainthandling.chlist" ) ) && this.chRecord && this.chRecord.chsn ) {
                        super.unlockCh( this.chRecord.chsn );
                    } else {
                        // this.updateMemosTextForLetter();
                    }
                    doLogout = false;
                    break;
                case "tip:download":
                    if ( this.discrepancyAttachSettings.viewingDoc || this.standardDispoAttachSettings.viewingDoc || this.investigationAttachSettings.viewingDoc ) {
                        this.discrepancyAttachSettings.viewingDoc = false;
                        this.standardDispoAttachSettings.viewingDoc = false;
                        this.investigationAttachSettings.viewingDoc = false;
                        doLogout = true;
                    }
                    break;
                case "unloadHandler":
                case "tip:logout":
                    //this.validateChlinesData( () => {
                        super.cleanup();
                        if ( this.chRecord && this.chRecord.chsn > 0 ) {
                            this.saveData( true );
                            super.unlockCh( this.chRecord.chsn );
                        }
                        doLogout = false;
                    //}, () => {
                    //} );
                    break;
            }
        }
        // if (eventType === "stateChange" && this.chRecord) {
        //     super.cleanup();
        //     $log.info("goingtostate=", super.getGoingToState());
        //     // this.saveData();
        //     if ((!super.getGoingToState().includes("app.complainthandling") || super.getGoingToState().includes("app.complainthandling.chlist")) && this.chRecord.chsn) {
        //         super.unlockCh(this.chRecord.chsn);
        //     }
        //     doLogout = false;
        // }

        return doLogout;
    }

    // Part Number tab

    insertPartNumber () {
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.chLineItem.dispPn = selectedRow[0].partNumber;
    }

    /**Used when WD status is disabled and while processing from WPD to WA */
    createCHApprovalGroup ( newWhoResp ) {
        if ( newWhoResp ) {
            let params = {

                "chsn":                       this.chRecord.chsn,
                "chType":                     this.chType.typeCode,
                "enableApprovalByLocateCode": this.chType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 this.chRecord.chLocation,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "groupId":                    newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup":      true,

            };
            this.createApproval( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    if ( message.indexOf( "exception" ) >= 0 ) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                } else {
                    angular.element( '#findAssigneeModel' ).modal( 'hide' );
                    this.chData.chRecord = data.chRecord;
                    this.chRecord = data.chRecord;
                    super.setHeaderInfo( this.chRecord, this.parentScope );
                    this.$state.go( 'app.complainthandling.chapprovals', {}, { "reload": 'app.complainthandling.chapprovals' } );
                }
            } );
        }
    }

    createApproval ( params ) {
        return this.dataService.processToNextChStatus( params ).then( result => result.data );
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    displayErrorMessage ( message ) {
        this.warningMessage = message;
        angular.element( '#warningMessChDiscrep' ).modal( 'show' );
    }
}

export default ChProductComplaintController;
