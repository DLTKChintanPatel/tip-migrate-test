// LINT_TAG 5EBF68245E981F27E2C1A5A6E0F3B61447C1A01D42F9D4C66E4118FA10930AA4
'use strict';
import $log from 'hlog';
import ComplaintHandlingController from '../complaintHandling.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, updateGridColumns } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openCorrectiveActionFindForm } from '../../common/correctiveActionFindForm/correctiveActionFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../common/contractFindForm/contractFindForm.controller';
import { openAlternatePartFindForm } from '../../common/alternatePartFindForm/alternatePartFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openStandardTextFindForm } from '../../common/standardTextFindForm/standardTextFindForm.controller';
import { openManufacturerFindForm } from '../../common/manufacturerFindForm/manufacturerFindForm.controller';
import lodash from 'lodash';

class ChProductComplaintController extends ComplaintHandlingController {
    constructor ( chProductComplaintService, dataService, $state, complainthandlingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, chTypeDomain, messageDialogBoxService, notificationService) {
        super( 'chProductComplaint', dataService, complainthandlingdomain, chProductComplaintService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService );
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

        if (!this.domain.userCanViewProduct) {
            //angular.element('#complaint').trigger('click');
            this.complaintVisible = true;
        } else {
            this.complaintVisible = false;
        }

        this.lookUp = {};
        this.standardDispoGridContainer = 'standardDispoGridContainer';
        this.serialAssignGridContainer = 'serialAssignGridContainer';
        this.traceGridContainer = 'traceGridContainer';
        this.letterListGridContainer = 'letterListGridContainer';
        this.assignGridContainer = 'assignGridContainer';
        this.loginIdContainer = 'loginIdContainer';
        this.parentScope = $scope.$parent.$parent.vm;
        this.serialAssignGridData = [];
        this.location = $location;
        this.scope = {};
        this.chProductComplaint = {};
        this.scope.currentNumber = -1;
        this.scope.letterHighest = '';
        this.taskPlanEnable = true;
        this.taskPlanHide = false;
        this.processClick = false;
        this.domain.sName = this.lastDotName(this.$state.current.name);
        // this.isProcessVisible = true;
        this.isFromChUIConfig = false;
        if ( this.$state.current.name.includes('chtypeuiconfig') ) {
            this.isFromChUIConfig = true;
            this.domain.clear();
            this.domain.setIsStateFromChUIConfig(true);
            this.chTypeDomain = chTypeDomain;
            this.domain.setChType(this.chTypeDomain.currentSelectedRecord);
            $scope.$on('CANCEL_CH_TYPE_CHANGES', () => {
                this.$state.go(this.stateName, {}, { "reload": this.stateName });
            });

            $scope.$on('CH_TYPE_RECORD_CHANGED_CHILD', () => {
                this.$state.go(this.stateName, {}, { "reload": this.stateName });
            });
            $scope.$on('CH_SHOW_HISTORY_CHANGED', () => {
                this.$state.go(this.stateName, {}, { "reload": this.stateName });
            });
            this.setLanguageFromUiConfiguration();
        }
        this.creatingCH = false;
        this.caChanged = new Set();
        this.oldCaValues = new Map();
        this.userClickedOkayForChDescWarning = [];
        this.userClickedOkayForEventProblemWarning = [];
        this.domain.defaultContacts = [];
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
        this.domain.isChUpdating = false;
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
            this.getAllocatedBasedOnLetterForProduct();
        } );

        $scope.$on( 'CH_RECORD_SAVE', () => {
            this.saveCustomElementsData(this.chProductComplaint.product.chLetter);
            //this.validateChProductComplaintData().then( () => {
            this.saveData();
            //}, () => {
            //} );
        } );

        $scope.$on( 'CREATE_LINKED_CA', function () {
            //Called from UI config tab of CH Type Setup
            self.createCa(self.scope.currentNumber);
        } );

        $scope.$on( 'CREATE_LINKED_NC', function () {
            //Called from UI config tab of CH Type Setup
            self.createNc(self.scope.currentNumber);
        } );

        $scope.$on( 'CH_RECORD_PROCESS', () => {
            this.process();
        } );

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        this.chStdDisElement = {
            "id":         "tancstddis",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardDispoModalValue"
        };

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CHProductComplaintParentId", displayAdminPane);

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        });
        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });
        if ( self.vari ) {
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        }
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "chTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }

        updateGridColumns(this.serialAssignGridContainer, this.chProductComplaintService.getSerialAssignGridColumns(this.vari[0]), this.timeout);
    }

    loadData ( self ) {
        // No need to check where it came from, chList always loads current record
        self.dataLoading = true;
        this.chData = this.domain.getChData();
        this.chRecord = this.chData.chRecord;
        this.chType = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChType();
        this.chPwAdmin = this.domain.getPwadmin();
        this.oldCaValues.clear();
        this.preventAutoAllocateExistingLetters = false;
        if (this.chData && this.chData.chProductComplaint) {
            for ( let i = 0; i < this.chData.chProductComplaint.length; i++ ) {
                // this.oldCaValues.set( i, this.chData.chProductComplaint[i].canumber );
                this.chData.chProductComplaint[i].product.isTextRevised = 'F';
                this.chData.chProductComplaint[i].complaint.isTextRevised = 'F';
                this.chData.chProductComplaint[i].product.isAttachmentRevised = 'F';
                this.chData.chProductComplaint[i].complaint.isAttachmentRevised = 'F';
            }
        }

        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        if ( ( self.chRecord && self.chRecord.chsn ) || self.domain.getIsStateFromChUIConfig() == true ) {
            self.activate();
        }
        // else {
        //     if (this.domain.isChUpdating || this.domain.isChCreating) {
        //         self.warningMessage = self.vari[0].SAVE_IDENTIFICATION_FIRST;
        //         angular.element( '#warningMessChDiscrep' ).modal( 'show' );
        //     }
        // }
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
            // super.navigateToPage( 'chidentification' );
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
            "helper":      'clone',
            "stop":        () => {
                self.updateChType(self);
            },
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#CHProductComplaintParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateChType(self);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if ( this.receiving ) {
                    this.generalView.map( function ( i ) {
                        if ( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateChType( self );
                        }
                        return i.id;
                    } );
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsComplaintView = {
            "connectWith": '#CHProductComplaintParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateChType(self);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if ( this.receiving ) {
                    this.complaintView.map( function ( i ) {
                        if ( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateChType( self );
                        }
                        return i.id;
                    } );
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsProductInfoView = {
            "connectWith": '#CHProductComplaintParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateChType(self);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if ( this.receiving ) {
                    this.productInfoView.map( function ( i ) {
                        if ( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateChType( self );
                        }
                        return i.id;
                    } );
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsProductCommentView = {
            "connectWith": '#CHProductComplaintParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateChType(self);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if ( this.receiving ) {
                    this.productCommentView.map( function ( i ) {
                        if ( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateChType( self );
                        }
                        return i.id;
                    } );
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsProblemDescriptionView = {
            "connectWith": '#CHProductComplaintParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateChType(self);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if ( this.receiving ) {
                    this.problemDescriptionView.map( function ( i ) {
                        if ( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateChType( self );
                        }
                        return i.id;
                    } );
                    this.receiving = false;
                }
            }
        };
        if ( !this.userData.isWebAdmin || !this.isFromChUIConfig || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E' || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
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
        if (this.isFromChUIConfig) {
            return;
        }
        let limit = this.chRecord.chQtyCh;
        if ( this.chProductComplaint.product.lineQty > limit) {
            this.chProductComplaint.product.lineQty = limit;
        }
        if ( isNaN(this.chProductComplaint.product.lineQty) || this.chProductComplaint.product.lineQty < 0 ) {
            this.chProductComplaint.product.lineQty = null;
        }
    }

    initAttachmentBars () {
        this.commentAttachSettings = {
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

        this.problemAttachSettings = {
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

        this.setupAttachBars( this.commentAttachSettings );
        this.setupAttachBars( this.standardDispoAttachSettings );
        this.setupAttachBars( this.problemAttachSettings );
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
        if (this.isFromChUIConfig) {
            return;
        }
        if ( this.chRecord.chsn && !this.dataLoading ) {
            this.domain.isChUpdating = true;
            //Lock the record
            if (this.domain.lockedChsn != this.chRecord.chsn) {
                super.lockCh(this.chRecord.chsn);
            }
        }
    }

    drilldownRevisedBy () {
        if (this.isFromChUIConfig) {
            return;
        }
        this.domain.findFormLoaded.tipinfodrilldownform = true;
        this.timeout(() => {
            this.viewInfoDrilldown( this.chProductComplaint.product.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    drilldownSupervisor () {
        this.domain.findFormLoaded.tipinfodrilldownform = true;
        this.timeout(() => {
            this.viewInfoDrilldown( this.chProductComplaint.product.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.SUPERVISOR );
        }, 0);
    }

    defaultUiFields () {
        this.CHDrawerView = [
            {
                "id":                      "projectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "projectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            }
        ];
        this.generalView = [
            {
                "id":             "chLetter",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "chProductComplaint.product",
                "bindValue":      "chLetter",
                "helpdoc_key":    "LETTER"
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "scope",
                "bindValue":      "letterHighest",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":                      "lineQty",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "lineQty",
                "drawRedBorder":           false,
                "numMinValue":             0,
                "ngBlurEventName":         "limitByCHQty",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY"
            },
        ];

        this.productInfoView = [
            {
                "id":                      "workOrder",
                "elementType":             "searchableinputwithaddbutton",
                "displayLabelID":          "WORK_ORDER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "workOrder",
                "ngBlurEventName":         "workOrderModified",
                "ngClickEventName":        "openWorkOrderFindForm",
                "ngChangeEventName":       "dataModified",
                "isAddButtonEnable":       false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "WORK_ORDER"
            },
            {
                "id":                      "partNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "partNumber",
                "ngClickEventName":        "insertPartNumber",
                "ngBlurEventName":         "loadPartNumberDetails",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PART_NUMBER"
            },
            {
                "id":             "partDescription",
                "elementType":    "input",
                "displayLabelID": "PART_DESCRIPTION",
                "isVisible":      true,
                "drawRedBorder":  false,
                "isReadOnly":     true, // never editable
                "dataSourceName": "chProductComplaint.product",
                "bindValue":      "partDescription",
                "helpdoc_key":    "PART_DESCRIPTION"
            },
            {
                "id":             "casn",
                "elementType":    "input",
                "displayLabelID": "CANUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "chProductComplaint.product",
                "bindValue":      "casn",
                // "ngChangeEventName": "handleCaChange",
                // "ngClickEventName":  "handleCaSearch",
                "helpdoc_key":    "CA_NUMBER"
            },
            {
                "id":             "caStatus",
                "elementType":    "input",
                "displayLabelID": "STATUS",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "chProductComplaint.product",
                "bindValue":      "caStatus",
                // "ngChangeEventName": "handleCaChange",
                // "ngClickEventName":  "handleCaSearch",
                "helpdoc_key":    "CA_STATUS"
            },
            {
                "id":                      "manufactureSite",
                "elementType":             "searchableinput",
                "displayLabelID":          "MANUFACTURER_SITE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "manufactureSite",
                "ngClickEventName":        "openManufacturingSiteFindForm",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "MANUFACTURING_SITE"
            },
            {
                "id":                      "locateCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "locateCode",
                "ngClickEventName":        "openLocationFindForm",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "workSupervisor",
                "elementType":             "searchableinputwithaddbutton",
                "displayLabelID":          "WORK_SUPERVISOR",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "workSupervisor",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openworkSupervisorFindForm",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownSupervisor",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "WORK_SUPERVISOR"
            },
            {
                "id":                      "deviceType",
                "elementType":             "input",
                "displayLabelID":          "DEVICE_TYPE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "deviceType",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DEVICE_TYPE"
            },
            {
                "id":                      "productModelNum",
                "elementType":             "input",
                "displayLabelID":          "MODEL_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "productModelNum",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MODEL_NUMBER"
            },
            {
                "id":                      "lotNumber",
                "elementType":             "input",
                "displayLabelID":          "LOT_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "lotNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LOT_CODE"
            },
            {
                "id":                      "other",
                "elementType":             "input",
                "displayLabelID":          "OTHER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "other",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "OTHER"
            },
            {
                "id":                      "supplierPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "supplierPartNumber",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openSupPartFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUPPLIER_PART_NUMBER"
            },
            {
                "id":                      "mfgPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "MFG_PART_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "mfgPartNumber",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openMfgPartFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MFG_PART_NUMBER"
            },
            {
                "id":                      "contract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "contract",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openContractFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngBlurEventName":         "contractChanged",
                "helpdoc_key":             "CONTRACT"
            },
            {
                "id":                      "project",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "project",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openProjectFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngBlurEventName":         "projectChanged",
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                      "returnAuthNumber",
                "elementType":             "input",
                "displayLabelID":          "RMA_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "returnAuthNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RMA_NUMBER"
            },
            {
                "id":                      "toBeReturned",
                "elementType":             "checkbox",
                "displayLabelID":          "TO_BE_RETURNED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "toBeReturned",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TO_BE_RETURNED"
            },
            {
                "id":                      "dateExpectReturn",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_EXPECTED_RETURN",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "dateExpectReturn",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_EXPECTED_RETURN"
            },
            {
                "id":                      "dateActualReturn",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_ACTUAL_RETURN",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "dateActualReturn",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_ACTUAL_RETURN"
            },
            {
                "id":                      "orgSalesOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "orgSalesOrderNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SALES_ORDER_NUMBER"
            },
            {
                "id":                      "orgSalesLineItemNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_LINE_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "orgSalesLineItemNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SALES_ORDER_LINE_ITEM"
            },
            {
                "id":                      "invoiceDocNumber",
                "elementType":             "input",
                "displayLabelID":          "INVOICE_DOCUMENT_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "invoiceDocNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INVOICE_DOCUMENT_NUMBER"
            },
            {
                "id":                      "customerQarNumber",
                "elementType":             "input",
                "displayLabelID":          "CUSTOMER_QAR_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "customerQarNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CUSTOMER_QAR_NUMBER"
            },
            {
                "id":                      "value",
                "elementType":             "number",
                "displayLabelID":          "VALUE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "value",
                "ngChangeEventName":       "dataModified",
                "numMinValue":             0,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               10,
                "helpdoc_key":             "VALUE"
            },
            {
                "id":                      "quantityShipped",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_SHIPPED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "quantityShipped",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_SHIPPED"
            },
            {
                "id":             "revision",
                "elementType":    "number",
                "displayLabelID": "REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "chProductComplaint.product",
                "bindValue":      "revision",
                "helpdoc_key":    "REVISION"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRevisedBy",
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "dateModified",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "chProductComplaint.product",
                "bindValue":      "dateModified",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            }
        ];

        this.productCommentView = [
            {
                "id":                      "commentsText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12 col-md-12',
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "commentsText",
                "attachmentSettingsName":  "commentAttachSettings",
                "attachmentSaveEventName": "saveCommentAttachments",
                "ngChangeEventName":       "updateCommentsText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "drawRedBorder":           false,
                "helpdoc_key":             "CLOSURE_COMMENTS"
            },
        ];

        this.problemDescriptionView = [
            {
                "id":                      "eventProblemDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "EVENT_PROBLEM_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12 col-md-12',
                "dataSourceName":          "chProductComplaint.complaint",
                "bindValue":               "eventProblemDescription",
                "attachmentSettingsName":  "problemAttachSettings",
                "attachmentSaveEventName": "saveProblemAttachments",
                "ngChangeEventName":       "updateProblemText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "EVENT_PROBLEM_DESCRIPTION"
            },
        ];

        this.complaintView = [
            {
                "id":                "dateOfIncident",
                "elementType":       "date",
                "displayLabelID":    "DATE_OF_INCIDENT",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "dataSourceName":    "chProductComplaint.complaint",
                "bindValue":         "dateOfIncident",
                "ngChangeEventName": "dataModified",
                "drawRedBorder":     false,
                "helpdoc_key":       "DATE_INCIDENT"
            },
            {
                "id":                "dateShipped",
                "elementType":       "date",
                "displayLabelID":    "DATE_SHIPPED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "dataSourceName":    "chProductComplaint.complaint",
                "bindValue":         "dateShipped",
                "ngChangeEventName": "dataModified",
                "drawRedBorder":     false,
                "helpdoc_key":       "DATE_SHIPPED"
            },
            {
                "id":                "elapsedTimeIndicator",
                "elementType":       "input",
                "displayLabelID":    "ELAPSED_TIME_DAYS",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "dataSourceName":    "chProductComplaint.complaint",
                "bindValue":         "elapsedTimeIndicator",
                "ngChangeEventName": "dataModified",
                "drawRedBorder":     false,
                "helpdoc_key":       "ELAPSED_TIME_INDICATOR"
            },
            {
                "id":                "dateWarrantyExp",
                "elementType":       "date",
                "displayLabelID":    "DATE_WARRANTY_EXPIRES",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "dataSourceName":    "chProductComplaint.complaint",
                "bindValue":         "dateWarrantyExp",
                "ngChangeEventName": "dataModified",
                "drawRedBorder":     false,
                "helpdoc_key":       "DATE_WARRANTY_EXPIRES"
            },
            {
                "id":                      "eventLocation",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "EVENT_LOCATION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.complaint",
                "bindValue":               "eventLocation",
                "dropdownselection":       "eventLocationList",
                "ngChangeEventName":       "dataModified",
                "codePropertyName":        "eventLocation",
                "descriptionPropertyName": "eventLocDesc",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "EVENT_LOCATION"
            },
            {
                "id":                      "programCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.complaint",
                "bindValue":               "programCode",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openProgramFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PROGRAM_CODE"
            },
            {
                "id":                      "complaintCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "COMPLAINT_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.complaint",
                "dropdownselection":       "complaintCodeList",
                "bindValue":               "complaintCode",
                "codePropertyName":        "complaintCode",
                "descriptionPropertyName": "complaintDesc",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "COMPLAINT_CODE"
            },
            {
                "id":                      "productGroup",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "PRODUCT_GROUP",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.complaint",
                "dropdownselection":       "productGroupList",
                "bindValue":               "productGroup",
                "codePropertyName":        "productGroup",
                "descriptionPropertyName": "productGroupDesc",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               16,
                "helpdoc_key":             "PRODUCT_GROUP"
            },
            {
                "id":                      "productSubGroup",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "PRODUCT_SUB_GROUP",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.complaint",
                "dropdownselection":       "productSubGroupList",
                "bindValue":               "productSubGroup",
                "codePropertyName":        "productSubgroup",
                "descriptionPropertyName": "productSubgroupDesc",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PRODUCT_SUB_GROUP"
            },
            {
                "id":                      "environment",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "ENVIRONMENT",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "chProductComplaint.complaint",
                "dropdownselection":       "environmentList",
                "bindValue":               "environment",
                "codePropertyName":        "environment",
                "descriptionPropertyName": "environmentDesc",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "ENVIRONMENT"
            },
            {
                "id":                "deviceSiteLoc",
                "elementType":       "input",
                "displayLabelID":    "DEVICE_SITE_LOCATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "dataSourceName":    "chProductComplaint.complaint",
                "bindValue":         "deviceSiteLoc",
                "ngChangeEventName": "dataModified",
                "drawRedBorder":     false,
                "helpdoc_key":       "DEVICE_SITE_LOCATION"
            },
            {
                "id":             "revision",
                "elementType":    "number",
                "displayLabelID": "REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "chProductComplaint.complaint",
                "bindValue":      "revision",
                "helpdoc_key":    "REVISION"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "chProductComplaint.complaint",
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRevisedBy",
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "dateModified",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "chProductComplaint.complaint",
                "bindValue":      "dateModified",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
        ];
        if ( !this.userData.isWebAdmin || !this.isFromChUIConfig || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E' || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
            this.disableValidationIcons(this.generalView);
            this.disableValidationIcons(this.productInfoView);
            this.disableValidationIcons(this.productCommentView);
            this.disableValidationIcons(this.problemDescriptionView);
            this.disableValidationIcons(this.complaintView);
        }

        if (this.isFromChUIConfig && this.chTypeDomain) {
            [ ...this.generalView,
                ...this.productInfoView,
                ...this.productCommentView,
                ...this.problemDescriptionView,
                ...this.complaintView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "chTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    handleChProductComplaintPartNumberBarcode () {
        this.handleBarcode( this.chProductComplaint.product.partNumber,
            value => {
                this.chProductComplaint.product.partNumber = value;
            },
            value => {
                this.chProductComplaint.product.serialNum = value;
            } );
    }

    // handleCaRemove () {
    //     if ( this.scope.currentNumber >= 0 && this.scope.currentNumber < this.chData.chProductComplaint.length && this.chProductComplaint.product.canumber ) {
    //         this.chProductComplaint.product.canumber = null;
    //         this.caChanged.add( this.scope.currentNumber );
    //         this.validateChProductComplaintData().then( () => {
    //             this.saveData();
    //         }, () => {
    //         } );
    //     }
    // }

    handleCaSearch () {
        this.domain.findFormLoaded.tipcorrectiveactionfindform = true;
        this.timeout(() => {
            angular.element('#correctiveActionQuery').modal('show');
            if (this.chType.useTypeToCaTypeRel === 'T') {
                openCorrectiveActionFindForm(this, 'CH', this.chType.typeCode);
            } else {
                openCorrectiveActionFindForm(this, 'CH', null);
            }
        }, 0);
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
            this.chProductComplaint = this.getChProductComplaint( 0 );
            // this.checkModifyChProductComplaint();    //TODO - Rework
            // this.formatDate();
            if ( !this.objectIsEmpty( this.chProductComplaint ) ) {
                this.scope.currentNumber = 0;
                this.scope.letterHighest = this.getHighestChProductComplaint().product.chLetter;
                this.chProductComplaintOrig = jQuery.extend( true, {}, this.chProductComplaint );
                this.getAllocatedBasedOnLetterForProduct();
            } else {
                //Create one if no letter exist
                this.scope.currentNumber = -1;
                this.creatingCH = true;
                this.clickAdd();
            }
        }
        this.formatDate();
        this.loadUILayout();
    }

    populateCodes () {
        if ( !super.objectIsEmpty( this.chProductComplaint ) ) {
            this.chProductComplaint.complaint.complaintCodeList = this.chData.complaintCodes;
            this.chProductComplaint.complaint.environmentList = this.chData.environmentCodes;
            this.chProductComplaint.complaint.productGroupList = this.chData.productGroups;
            this.chProductComplaint.complaint.productSubGroupList = this.chData.productSubGroups;
            this.chProductComplaint.complaint.eventLocationList = this.chData.eventLocations;
            if (this.chProductComplaint.complaint.complaintCodeList) {
                this.chProductComplaint.complaint.complaintCodeList.sort((a, b) => (a.complaintCode > b.complaintCode) ? 1 : -1);
            }
            if (this.chProductComplaint.complaint.environmentList) {
                this.chProductComplaint.complaint.environmentList.sort((a, b) => (a.environment > b.environment) ? 1 : -1);
            }
            if (this.chProductComplaint.complaint.productGroupList) {
                this.chProductComplaint.complaint.productGroupList.sort((a, b) => (a.productGroup > b.productGroup) ? 1 : -1);
            }
            if (this.chProductComplaint.complaint.productSubGroupList) {
                this.chProductComplaint.complaint.productSubGroupList.sort((a, b) => (a.productSubGroup > b.productSubGroup) ? 1 : -1);
            }
            if (this.chProductComplaint.complaint.eventLocationList) {
                this.chProductComplaint.complaint.eventLocationList.sort((a, b) => (a.eventLocation > b.eventLocation) ? 1 : -1);
            }
        }
    }

    enableDisableTaskPlanButton () {
        this.taskPlanEnable = true;
        // if ( this.chType.activateDis == 'F' ) {
        if ( ( this.chProductComplaint && this.chProductComplaint.product.detailTaskPlanReq == 'F' ) ) {
            this.taskPlanEnable = false;
        } else if ( this.chProductComplaint.product.detailTaskPlanReq == 'T' ) {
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
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isViewOnlyUser = this.domain.userHasViewAccessForChType;
        //If field is disabled then move that field to side drawer instead of hiding it completely
        if ( validateValue == 'D' ) {
            let alreadyHidden = false;
            for (let i = 0; i < this.CHDrawerView.length; i++) {
                let hiddenElement = this.CHDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById[element].isVisible = true;
                }
            }
            if ( !alreadyHidden ) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = angular.copy(this.lookUpUIElementById[element]);
                delete this.lookUpUIElementById[element];
                elmentToMove.isVisible = true;
                this.generalView = this.generalView.filter(function(el) {
                    return el.id != element;
                });
                this.complaintView = this.complaintView.filter(function(el) {
                    return el.id != element;
                });
                this.productInfoView = this.productInfoView.filter(function(el) {
                    return el.id != element;
                });
                this.productCommentView = this.productCommentView.filter(function(el) {
                    return el.id != element;
                });
                this.problemDescriptionView = this.problemDescriptionView.filter(function(el) {
                    return el.id != element;
                });
                this.CHDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        if (this.lookUpUIElementById) {
            this.setElementState("lineQty", "F", "O", this.chType.forceLotQty);
            this.setElementState("deviceType", "F", "O", this.chType.reqDeviceType);
            this.setElementState("productModelNum", "F", "O", this.chType.reqModelNumber);
            this.setElementState("lotNumber", "F", "O", this.chType.reqLotCode);
            this.setElementState("returnAuthNumber", "F", "O", this.chType.reqRmaNumber);
            this.setElementState("customerQarNumber", "F", "O", this.chType.reqCustQarNumber);
            this.setElementState("value", "F", "O", this.chType.reqValue);
            this.setElementState("locateCode", "F", this.chType.locationValidate, "F");
            this.setElementState("contract", "F", this.chType.contractValidate, "F");
            this.setElementState("project", "F", this.chType.projectValidate, "F");
            this.setElementState("workOrder", "F", this.chType.woValidate, "F");
            this.setElementState("partNumber", "F", this.chType.pnValidate, "F");
            this.setElementState("workSupervisor", this.chType.lockWorkSupervisorFld, this.chType.workSupervisorValidate, "F");
            this.setElementState("manufactureSite", "F", this.chType.manSiteValidate, "F");
            this.setElementState("programCode", "F", this.chType.programValidate, "F");

            this.setElementState("complaintCode", "F", this.chType.complaintValidate, "F");
            this.setElementState("environment", "F", this.chType.environmentCodeValidate, "F");
            this.setElementState("productGroup", "F", this.chType.productGroupValidate, "F");
            this.setElementState("productSubGroup", "F", this.chType.productSubGroupValidate, "F");
            this.setElementState("eventProblemDescription", "F", "O", (this.chType.reqEventDescription == "P") ? "T" : "F", "F");

            //     this.setElementState("defectQty", "F", "O", this.chType.forceDefectQty);
            //     this.setElementState("defectLocation", this.chType.lockDefLocFld, this.chType.defLocValidate, "F");
            //     this.setElementState("dispPn", this.chType.lockDispPnFld, this.chType.dispPnValidate, "F");
            //     this.setElementState("dispPnSn", this.chType.lockDispSnFld, this.chType.dispSnValidate, "F");
            //     this.setElementState("referenceDesignator", "F", this.chType.dispRefDesigValidate, this.chType.forceReferenceDesig);
            //     this.setElementState("commentsText", "F", "O", (this.chType.mustEnterNonconformDesc == "P") ? "T" : "F", this.chType.editChDescOnCreateTab);

            // // user can't edit Qty if it's traceable, they need to use allocate/deallocate screen
            // // however a line qty is ALWAYS required
            if ( this.chRecord ) {
                this.isChNonTraceable = this.chRecord.chSerials == 'F';
                let lineQtyReadOnly = this.isChNonTraceable == false ? "T" : "F";
                this.setElementState("lineQty", lineQtyReadOnly, "O", this.chType.forceLotQty);
                // this.lookUpUIElementById.lineQty.isRequired = true;
                this.setElementState("eventProblemDescription", "F", "O", (this.chType.reqEventDescription == "P") ? "T" : "F", "F");
                // this.problemAttachSettings.isViewOnly = readOnly === 'T' || this.getIsStatusViewOnly();
                // if ((this.chRecord.chStatus != 'WCL') && (this.chRecord.chStatus != 'CLS')) {
                //     let allowCaNumberEdit = this.chType.allowCaAssociation === 'T';
                //     this.setElementState("canumber", allowCaNumberEdit ? 'F' : 'T', 'O', 'F');
                //     this.lookUpUIElementById.canumber.showSearch = !this.lookUpUIElementById.canumber.isReadOnly;
                //     this.lookUpUIElementById.canumber.showRemove = allowCaNumberEdit && this.domain.userHasEditAccess && this.chRecord && this.chRecord.chStatus && !this.chData.recordAlreadyLocked;
                // }
            }
        } else {
            setTimeout(() => this.enableDisableFields());
        }
    }

    /**Prepare for Ch Type setup. This function will be called only if user is coming from CH Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setScreenViewOnly();
    }

    /**When user click on validation icons for ChType setup, it doesn't update the actual value in ChType object. So we have to manualy update the ChType in domain object */
    updateChType( scope ) {
        let self = scope;
        if (self.chTypeDomain && !self.chTypeDomain.isScreenReadOnly) {
            self.chType.forceLotQty = self.lookUpUIElementById.lineQty.forceRequired ? 'T' : 'F';
            self.chType.reqDeviceType = self.lookUpUIElementById.deviceType.forceRequired ? 'T' : 'F';
            self.chType.reqModelNumber = self.lookUpUIElementById.productModelNum.forceRequired ? 'T' : 'F';
            self.chType.reqLotCode = self.lookUpUIElementById.lotNumber.forceRequired ? 'T' : 'F';
            self.chType.reqRmaNumber = self.lookUpUIElementById.returnAuthNumber.forceRequired ? 'T' : 'F';
            self.chType.reqCustQarNumber = self.lookUpUIElementById.customerQarNumber.forceRequired ? 'T' : 'F';
            self.chType.reqValue = self.lookUpUIElementById.value.forceRequired ? 'T' : 'F';
            self.chType.reqEventDescription = self.lookUpUIElementById.eventProblemDescription.forceRequired ? 'P' : 'M';
            self.chType.locationValidate = self.lookUpUIElementById.locateCode.validationType;
            self.chType.contractValidate = self.lookUpUIElementById.contract.validationType;
            self.chType.projectValidate = self.lookUpUIElementById.project.validationType;
            self.chType.woValidate = self.lookUpUIElementById.workOrder.validationType;
            self.chType.pnValidate = self.lookUpUIElementById.partNumber.validationType;
            self.chType.workSupervisorValidate = self.lookUpUIElementById.workSupervisor.validationType;
            self.chType.lockWorkSupervisorFld = self.lookUpUIElementById.workSupervisor.isLocked ? "T" : "F";
            self.chType.manSiteValidate = self.lookUpUIElementById.manufactureSite.validationType;
            self.chType.programValidate = self.lookUpUIElementById.programCode.validationType;

            self.chType.complaintValidate = self.lookUpUIElementById.complaintCode.validationType;
            self.chType.environmentCodeValidate = self.lookUpUIElementById.environment.validationType;
            self.chType.productGroupValidate = self.lookUpUIElementById.productGroup.validationType;
            self.chType.productSubGroupValidate = self.lookUpUIElementById.productSubGroup.validationType;

            self.chTypeDomain.recordEdited = true;
        }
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
        if (this.chRecord && this.chRecord.chSupplier) {
            let params = {
                "supplier":     this.chRecord.chSupplier,
                "siteCode":     this.isNullOrEmpty( this.chRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : this.chRecord.siteCode,
                "businessUnit": this.chRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                } else {
                    if ( data.data.contactList.length > 0 ) {
                        this.domain.defaultContacts[0] = data.data.contactList[0];
                        if ( data.data.contactList[1] ) {
                            this.domain.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            } );
        }
    }

    process () {
        this.processClick = true;
        this.saveCustomElementsData(this.chProductComplaint.product ? this.chProductComplaint.product.chLetter : null);
        this.validateChProductComplaintData().then( () => {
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
        if ( this.focusId == "commentsText" ) {
            this.userClickedOkayForChDescWarning.push( this.currentLineIndex );
            this.lookUpUIElementById.commentsText.drawRedBorder = false;
        } else if ( this.focusId == "eventProblemDescription" ) {
            this.userClickedOkayForEventProblemWarning.push( this.currentLineIndex );
            this.lookUpUIElementById.eventProblemDescription.drawRedBorder = false;
        }

        angular.element( '#warningMessYesNoChDiscrep' ).modal( 'hide' );
        this.focusId = '';
        this.validateChProductComplaintDataWithoutMemos().then( () => {
            this.saveData().then( () => {
            } );
        }, () => {
        } );
    }

    clickWarningNo () {
        if ( this.focusId == "commentsText" ) {
            let index = this.userClickedOkayForChDescWarning.indexOf( this.currentLineIndex );
            if ( index > -1 ) {
                this.userClickedOkayForChDescWarning.splice( index, 1 );
            }
        } else if ( this.focusId == "eventProblemDescription" ) {
            let index = this.userClickedOkayForEventProblemWarning.indexOf( this.currentLineIndex );
            if ( index > -1 ) {
                this.userClickedOkayForEventProblemWarning.splice( index, 1 );
            }
        }

        angular.element( '#warningMessYesNoChDiscrep' ).modal( 'hide' );
        this.doFocus();
    }

    clickWarningYesValidation() {
        // if (this.addingAssociatedWO) {
        //     this.deleteAssocWOClickYes();
        // } else {
        let index = this.savedDataWarningMsgs.indexOf(this.invalidField);
        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }

        angular.element('#warningMessYesNoValidation').modal('hide');
        this.showNextWarningMessage();
        // }
    }

    clickWarningNoValidation() {
        angular.element('#warningMessYesNoValidation').modal('hide');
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
            this.warningMessage = message + ": " + this.chProductComplaint.product.chLetter;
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
            this.warningMessage = message + ": " + this.chProductComplaint.product.chLetter;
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
        for ( let i = 0; i < this.chData.chProductComplaint.length;i++ ) {
            let promise = this.loadMemosForLine( i );
            promiseList.push( promise );
        }

        Promise.all( promiseList ).then( function () {
            deferred.resolve( [] );
        } );
        return deferred.promise;
    }

    validateChProductComplaintData () {
        // $log.info("validateChProductComplaintData");
        let deferred = this.$q.defer();
        this.origIdx = this.scope.currentNumber;
        let promise1 = this.preloadAllMemos();
        promise1.then( () => {
            this.validateChProductComplaintRequired( 0, deferred );
        }, () => {
            deferred.reject( "chProductComplaint not valid" );
        } );

        return deferred.promise;
    }

    validateChProductComplaintDataWithoutMemos () {
        let deferred = this.$q.defer();
        this.origIdx = this.scope.currentNumber;
        setTimeout( () => {
            this.validateChProductComplaintRequired( 0, deferred );
        }, () => {
            deferred.reject( "chProductComplaint not valid" );
        }, 1 );

        return deferred.promise;
    }

    validateChProductComplaintRequired ( index, deferred ) {
        if ( index < this.chData.chProductComplaint.length ) {
            this.scope.currentNumber = index;
            this.chProductComplaint = this.getChProductComplaint( index );
            if ( this.isRequired( "locateCode", this.chProductComplaint.product.locateCode, this.vari[0].ENTER_VALID_LOCATION_CODE ) ) {
                // this.checkModifyChProductComplaint();
                deferred.reject( "chProductComplaint validation failed" );
                return;
            }
            if ( this.isRequired( "contract", this.chProductComplaint.product.contract, this.vari[0].ENTER_VALID_CONTRACT ) ) {
                deferred.reject( "chProductComplaint validation failed" );
                return;
            }
            if ( this.isRequired( "project", this.chProductComplaint.product.project, this.vari[0].ENTER_VALID_PROJECT ) ) {
                deferred.reject( "chProductComplaint validation failed" );
                return;
            }
            if ( this.isRequired( "workOrder", this.chProductComplaint.product.workOrder, this.vari[0].ENTER_VALID_WORK_ORDER ) ) {
                deferred.reject( "chProductComplaint validation failed" );
                return;
            }
            if ( this.isRequired( "partNumber", this.chProductComplaint.product.partNumber, this.vari[0].ENTER_VALID_PART_NUMBER ) ) {
                deferred.reject( "chProductComplaint validation failed" );
                return;
            }
            if ( this.isRequired( "workSupervisor", this.chProductComplaint.product.workSupervisor, this.vari[0].ENTER_VALID_WORK_SUPERVISOR ) ) {
                deferred.reject( "chProductComplaint validation failed" );
                return;
            }
            if ( this.isRequired( "manufactureSite", this.chProductComplaint.product.manufactureSite, this.vari[0].ENTER_VALID_MANUFACTURER_SITE ) ) {
                deferred.reject( "chProductComplaint validation failed" );
                return;
            }
            if ( this.isRequired( "programCode", this.chProductComplaint.complaint.programCode, this.vari[0].ENTER_VALID_PROGRAM_CODE ) ) {
                deferred.reject( "chProductComplaint validation failed" );
                return;
            }
            if ( this.isRequiredQty( "lineQty", this.chProductComplaint.product.lineQty, this.vari[0].QUANTITY_REQUIRED ) ) {
                // this.checkModifyChProductComplaint();    //TODO
                deferred.reject( "chProductComplaint validation failed" );
                return;
            }
            if (this.isRequired("deviceType", this.chProductComplaint.product.deviceType, this.vari[0].ENTER_VALID_DEVICE_TYPE)) {
                deferred.reject("chProductComplaint validation failed");
                return;
            }
            if (this.isRequired("productModelNum", this.chProductComplaint.product.productModelNum, this.vari[0].ENTER_VALID_MODEL_NUMBER)) {
                deferred.reject("chProductComplaint validation failed");
                return;
            }
            if (this.isRequired("lotNumber", this.chProductComplaint.product.lotNumber, this.vari[0].ENTER_VALID_LOT_CODE)) {
                deferred.reject("chProductComplaint validation failed");
                return;
            }
            if (this.isRequired("customerQarNumber", this.chProductComplaint.product.customerQarNumber, this.vari[0].ENTER_VALID_QAR_NUMBER)) {
                deferred.reject("chProductComplaint validation failed");
                return;
            }
            if (this.isRequired("value", this.chProductComplaint.product.value, this.vari[0].ENTER_VALID_VALUE)) {
                deferred.reject("chProductComplaint validation failed");
                return;
            }

            if (this.isRequired("complaintCode", this.chProductComplaint.complaint.complaintCode, this.vari[0].PLEASE_ENTER_VALID_COMPLAINT_CODE_BEFORE_CONTINUING)) {
                deferred.reject("chEvaluation validation failed");
                return;
            }

            if ( this.lookUpUIElementById.lineQty.isRequired && this.chRecord.chQtyCh < this.chProductComplaint.product.lineQty) {
                this.lookUpUIElementById.lineQty.drawRedBorder = true;
                this.warningMessage = this.vari[0].CH_PRODUCT_LETTER_QTY_GREATER_THAN_LOT + ": " + this.chProductComplaint.product.chLetter;
                this.focusId = "lineQty";
                angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                // this.checkModifyChProductComplaint();    //TODO
                this.checkViewUpdate();
                deferred.reject( "chProductComplaint validation failed" );
                return;
            }

            if ( this.isRequired( "commentsText", this.chProductComplaint.product.commentsText, this.vari[0].CH_DESC_REQUIRED ) ) {
                deferred.reject( "chProductComplaint validation failed" );
                return;
            } else if ( this.chType.mustEnterNonconformDesc == "M" && this.isNullOrEmpty( this.chProductComplaint.product.commentsText ) ) {
                if ( !this.userClickedOkayForChDescWarning.includes( index ) ) {
                    this.lookUpUIElementById.commentsText.drawRedBorder = true;
                    this.warningMessage = this.vari[0].CH_DESC_NOT_ENTERED + ": " + this.chProductComplaint.product.chLetter;
                    this.currentLineIndex = index;
                    this.focusId = "commentsText";
                    angular.element( '#warningMessYesNoChDiscrep' ).modal( 'show' );
                    // this.checkModifyChProductComplaint();    //TODO
                    this.checkViewUpdate();
                    deferred.reject( "chProductComplaint validation failed" );
                    return;
                }
            }

            if ( this.lookUpUIElementById.eventProblemDescription.isVisible ) {
                if ( this.isRequired( "eventProblemDescription", this.chProductComplaint.complaint.eventProblemDescription, this.vari[0].CH_EVENT_PROBLEM_DESC_REQUIRED ) ) {
                    deferred.reject( "chProductComplaint validation failed" );
                    return;
                } else if ( this.chType.reqEventDescription == "P" && this.isNullOrEmpty( this.chProductComplaint.complaint.eventProblemDescription ) ) {
                    if ( !this.userClickedOkayForEventProblemWarning.includes( index ) ) {
                        this.lookUpUIElementById.eventProblemDescription.drawRedBorder = true;
                        this.warningMessage = this.vari[0].CH_EVENT_PROBLEM_DESC_NOT_ENTERED + ": " + this.chProductComplaint.complaint.chLetter;
                        this.currentLineIndex = index;
                        angular.element( '#complaintTabId' ).trigger( 'click' );
                        this.focusId = "eventProblemDescription";
                        angular.element( '#warningMessYesNoChDiscrep' ).modal( 'show' );
                        // this.checkModifyChProductComplaint();       //TODO
                        this.checkViewUpdate();
                        deferred.reject( "chProductComplaint validation failed" );
                        return;
                    }
                }
            }

            this.validateChProductComplaintRequired( index + 1, deferred );
        } else {
            // let previousLetter = angular.copy(this.chProductComplaint.product.chLetter);
            this.scope.currentNumber = this.origIdx;
            this.chProductComplaint = this.getChProductComplaint( this.scope.currentNumber );
            // if( previousLetter != this.chProductComplaint.product.chLetter ) {
            this.loadCustomElementsData(this.chProductComplaint.product.chLetter);
            // }
            // this.checkModifyChProductComplaint();   ////TODO
            this.updateViews();
            deferred.resolve( [] );
        }
    }

    validateQty () {
        let deferred = this.$q.defer();
        let chlinesQtyTotal = 0;
        if ( this.chRecord.chSerials != 'T' ) {
            //Do this for lot controlled and non serialized
            for ( let i = 0; i < this.chData.chProductComplaint.length;i++ ) {
                chlinesQtyTotal = chlinesQtyTotal + this.chData.chProductComplaint[i].product.lineQty;
            }
            if ( chlinesQtyTotal < this.chRecord.chQtyCh ) {
                this.warningMessage = this.vari[0].REVIEW_CORRECT_COMPLAINT_QUANTITY_DISCREPANCIES;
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

        if ( this.chRecord.chsn && this.chData.chProductComplaint.length > 0 ) {
            let chProductComplaintList = angular.copy( this.chData.chProductComplaint );
            for ( let i = 0; i < chProductComplaintList.length; i++ ) {
                chProductComplaintList[i].product.dateExpectReturn = this.dateToFrmtDate( chProductComplaintList[i].product.dateExpectReturn );
                chProductComplaintList[i].product.dateActualReturn = this.dateToFrmtDate( chProductComplaintList[i].product.dateActualReturn );
                chProductComplaintList[i].complaint.dateOfIncident = this.dateToFrmtDate( chProductComplaintList[i].complaint.dateOfIncident );
                chProductComplaintList[i].complaint.dateShipped = this.dateToFrmtDate( chProductComplaintList[i].complaint.dateShipped );
                chProductComplaintList[i].complaint.dateWarrantyExp = this.dateToFrmtDate( chProductComplaintList[i].complaint.dateWarrantyExp );
                chProductComplaintList[i].complaint.lineQty = chProductComplaintList[i].product.lineQty;
            }

            let params = {
                "chProductComplaint": chProductComplaintList,
                "chsn":               this.chRecord.chsn,
                "businessUnit":       this.userData.businessUnit,
                "loginId":            this.userData.loginId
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
                            this.warningMessage = this.getVariMessage(message);
                            angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                        } else {
                            self.chData.chProductComplaint = data.chProductComplaint;
                            self.chProductComplaint = self.getChProductComplaint( self.scope.currentNumber );
                            self.resetMemoTextFlags();
                            // this.checkModifyChProductComplaint();   //TODO - Need to implement
                            self.dataLoading = true;
                            this.chDataWasSaved();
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
                                    if (self.vari[0][result.message]) {
                                        self.warningMessage = self.vari[0][result.message];
                                    } else {
                                        self.warningMessage = result.message;
                                    }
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
            "chWhoResp":                  this.chRecord.chWhoResp,
            "userAcceptedAllWarnings":    this.userAcceptedAllWarnings
        };
        this.chProductComplaintService.processToNextChStatus( params )
            .then( data =>{
                if (data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    this.handleValidationErrors(data.message);
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.chScope.$emit("SET_WARNING_MESS", this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED);
                        angular.element('#warningMess').modal('show');
                    }
                    if ( data.isCreateApprovalGroup ) {
                        this.domain.findFormLoaded.tipreassigneefindform = true;
                        this.timeout(() => {
                            self.isCreateApprovalGroup = data.isCreateApprovalGroup;
                            openPersonApprovalGroupModal( self, "CH_APPROVALS" );
                        }, 0);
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
                                    this.userAcceptedAllWarnings = false;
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

    handleValidationErrors(message) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.warningMessage = message;
            angular.element('#warningMessChDiscrep').modal('show');
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let str = "";
            let errorMsg = "";
            let letterHavingError = null;
            for (let i = 0; i < errors.length; i++) {
                if (errors[i].validationType == 'V' || errors[i].validationType == 'N') {
                    this.validData = false;

                    this.lookUpUIElementById[errors[i].fieldName].drawRedBorder = true;
                    str = this.vari[0].ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById[errors[i].fieldName].displayLabelID]) + '\n';
                    if (this.focusId == "") {
                        this.focusId = errors[i].fieldName;
                        letterHavingError = errors[i].letter;
                    }
                } else {
                    this.savedDataWarningMsgs.push({ "fieldName": errors[i].fieldName, "letter": errors[i].letter });
                }
            }

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                angular.element('#warningMessChDiscrep').modal('show');
                //Show the letter where validation failed
                this.currentLineIndex = this.getNumberFromLetter(letterHavingError);
                this.scope.currentNumber = angular.copy(this.currentLineIndex);
                this.chProductComplaint = this.getChProductComplaint( this.scope.currentNumber );
                this.checkViewUpdate();
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.savedDataWarningMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage() {
        if (this.savedDataWarningMsgs.length) {
            this.invalidField = this.savedDataWarningMsgs[0];
            //Show the letter where validation failed
            this.currentLineIndex = this.getNumberFromLetter(this.invalidField.letter);
            this.scope.currentNumber = angular.copy(this.currentLineIndex);
            this.chProductComplaint = this.getChProductComplaint( this.scope.currentNumber );
            this.checkViewUpdate();
            this.focusId = this.invalidField.fieldName;
            this.warningMessage = this.vari[0].YES_NO_VARIABLE;
            this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][this.lookUpUIElementById[this.invalidField.fieldName].displayLabelID]);
            angular.element('#warningMessYesNoValidation').modal('show');
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.process();
            return true;
        }
    }

    changeState () {
        $log.info ( 'changeState from ' + this.chRecord.chStatus );
        if ( this.chRecord.chStatus == 'WE' ) {
            // this.$state.go('app.complainthandling.chcausecorrectiveaction');
            super.navigateToPage('chevaluation');
        } else if ( this.chRecord.chStatus == 'WCA' ) {
            // this.$state.go('app.complainthandling.chcausecorrectiveaction');
            super.navigateToPage( 'chcausecorrectiveaction' );
        } else if ( this.chRecord.chStatus == 'WA' ) {
            // this.$state.go('app.complainthandling.chproductcomplaint', {}, {reload: true});
            super.navigateToPage( 'chproductcomplaint', {}, true );
        } else if ( this.chRecord.chStatus == 'WA' ) {
            // this.$state.go('app.complainthandling.chproductcomplaint', {}, {reload: true});
            super.navigateToPage( 'chapprovals', {}, true );
        } else if ( this.chRecord.chStatus == 'WCL' || this.chRecord.chStatus == 'CLS' ) {
            // this.$state.go('app.complainthandling.chclosure');
            super.navigateToPage( 'chclosure' );
        }
    }

    setActiveRecord ( index ) {
        this.scope.currentNumber = index;
        this.userClickedOkayForChDescWarning = [];
        this.userClickedOkayForEventProblemWarning = [];

        // No need to hit the server if we can't edit the data
        if ( this.isStatusViewOnly ) {
            this.chProductComplaint = this.getChProductComplaint( index );
            this.loadCustomElementsData(this.chProductComplaint.product.chLetter);
            // this.checkModifyChProductComplaint();    ////TODO - Need to implement
            this.updateHeaderComplaintDate(this.chProductComplaint);
            this.getAllocatedBasedOnLetterForProduct();
            this.updateViews();
        } else {
            // this.saveDataWhenNavigateLatters().then(data => {
            //this.validateChProductComplaintData( () => {
            this.saveData().then( () => {
                this.chProductComplaint = this.getChProductComplaint( index );
                this.loadCustomElementsData(this.chProductComplaint.product.chLetter);
                // this.checkModifyChProductComplaint();    //TODO - Need to implement
                this.getAllocatedBasedOnLetterForProduct();
                this.updateHeaderComplaintDate(this.chProductComplaint);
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

    allowPrev() {
        return this.scope && this.scope.currentNumber > 0;
    }

    allowNext() {
        return this.scope && this.chData && this.chData.chProductComplaint && this.scope.currentNumber  <  this.chData.chProductComplaint.length - 1;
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
            this.warningMessage = this.vari[0].MAX_CH_LINES;
            angular.element( '#warningMessChDiscrep' ).modal( 'show' );
            return;
        }

        // this.validateChProductComplaintData().then( () => {
        this.saveData().then( () => {
            this.addLine();
        } );
        //}, () => {
        //} );
    }

    canDeleteLetter () {
        return !this.isStatusViewOnly && this.scope.currentNumber > -1 /**&& !this.hasDependency*/;
    }

    addLine () {
        this.scope.currentNumber = this.scope.currentNumber != -1 ? this.getNumberFromLetter( this.scope.letterHighest ) + 1 : 0;
        this.chProductComplaint = {};
        this.chProductComplaint.product = {
            "attachmentGrp":          0,
            "businessUnit":           this.userData.businessUnit,
            "casn":                   null,
            "chLetter":               this.getLetterFromNumber( this.scope.currentNumber ),
            "chLetterOrd":            null,
            "chProductPk":            0,
            "chProductStdPk":         0,
            "chsn":                   this.chRecord.chsn,
            "commentsText":           0,
            "contract":               "",
            "customerQarNumber":      "",
            "dateActualReturn":       null,
            "dateExpectReturn":       null,
            "dateModified":           null,
            "deviceType":             this.chType.dfltDeviceType ? this.chType.dfltDeviceType : "",
            "invoiceDocNumber":       "",
            "isAttachmentRevised":    "F",
            "isLetterDeleted":        "F",
            "isTextRevised":          "F",
            "lineQty":                0,
            "locateCode":             null,
            "lotNumber":              this.chType.dfltLotNumber ? this.chType.dfltLotNumber : "",
            "manufactureSite":        this.chType.dfltManufactureSite ? this.chType.dfltManufactureSite : "",
            "mfgPartNumber":          "",
            "orgSalesLineItemNumber": "",
            "orgSalesOrderNumber":    "",
            "other":                  "",
            "partNumber":             "",
            "productModelNum":        this.chType.dfltProductModelNum ? this.chType.dfltProductModelNum : "",
            "productMtsn":            0,
            "project":                "",
            "quantityShipped":        null,
            "returnAuthNumber":       "",
            "revision":               1,
            "serialNum":              null,
            "supplierPartNumber":     "",
            "toBeReturned":           "T",
            "value":                  null,
            "whoModified":            this.userData.loginId,
            "workOrder":              "",
            "workSupervisor":         ""
        };
        this.chProductComplaint.complaint = {
            "attachmentGrp":           0,
            "businessUnit":            this.userData.businessUnit,
            "chComplaintPk":           0,
            "chComplaintStdPk":        0,
            "chLetter":                this.getLetterFromNumber( this.scope.currentNumber ),
            "chLetterOrd":             null,
            "chsn":                    this.chRecord.chsn,
            "complaintCode":           "",
            "dateModified":            null,
            "dateOfIncident":          null,
            "dateShipped":             null,
            "dateWarrantyExp":         null,
            "deviceSiteLoc":           this.chType.dfltDeviceSiteLoc ? this.chType.dfltDeviceSiteLoc : "",
            "elapsedTimeIndicator":    null,
            "environment":             null,
            "eventLocation":           this.chType.dfltEventLocation ? this.chType.dfltEventLocation : "",
            "eventProbMtsn":           0,
            "eventProblemDescription": null,
            "isAttachmentRevised":     "F",
            "isLetterDeleted":         "F",
            "isPopupRevised":          "F",
            "isTextRevised":           "F",
            "lineQty":                 0,
            "popupComplete":           "F",
            "productGroup":            null,
            "productSubGroup":         null,
            "programCode":             null,
            "revision":                1,
            "whoModified":             this.userData.loginId
        };
        // if ( this.chType.autofillChdescWithSummary == 'T' && this.chProductComplaint.product.chLetter == 'A' ) {
        //     this.chProductComplaint.product.commentsText = this.chRecord.chSummary;
        //     this.chProductComplaint.product.isTextRevised = 'T';
        // }
        if ( this.chType.forceCcPre ) {
            this.chProductComplaint.product.causeCode = this.chType.forceCcPre;
        }
        if ( this.chType.forceDisPre ) {
            this.chProductComplaint.product.disposition = this.chType.forceDisPre;
        }
        if ( this.chType.forceProcessPre ) {
            this.chProductComplaint.product.processCode = this.chType.forceProcessPre;
        }
        this.chData.chProductComplaint.push( this.chProductComplaint );
        this.scope.letterHighest = this.chProductComplaint.product.chLetter;
        this.customElementData = {};
        this.loadCustomElementsData(this.chProductComplaint.product.chLetter);
        // this.checkModifyChProductComplaint();       //TODO - Need to implement
        this.getAllocatedBasedOnLetterForProduct();
        this.updateViews();
        this.creatingCh = false;
        this.domain.isChUpdating = true;
        this.domain.shouldAutoAllocateSerial = true;
        this.preventAutoAllocateExistingLetters = true;
    }

    clickDelete (confirm) {
        $log.info( 'clickDelete' );
        if ( this.scope.currentNumber != this.getNumberFromLetter( this.scope.letterHighest ) ) {
            this.warningMessage = this.vari[0].LETTER_DELETE_WARNING;
            angular.element( '#warningMessChDiscrep' ).modal( 'show' );
            return;
        }
        if ( !confirm ) {
            this.warningMessage = this.vari[0].CH_DELETE_LETTER_CONFIRMATION;
            angular.element( '#warningMessYesNoDeleteLetter' ).modal( 'show' );
            return;
        } else {
            angular.element( '#warningMessYesNoDeleteLetter' ).modal( 'hide' );
        }
        for ( let chEvaluation of this.chData.chEvaluation ) {
            if ( this.chProductComplaint.product.chLetter === chEvaluation.chLetter ) {
                this.warningMessage = this.vari[0].CH_MATCHING_EVALUATION_LETTER;
                angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                return;
            }
        }
        if ( this.scope.currentNumber > -1 ) {
            this.chData.chProductComplaint.splice( this.scope.currentNumber, 1 );
            if ( this.scope.currentNumber > 0 ) {
                this.scope.currentNumber--;
            }
            this.chProductComplaint = this.getChProductComplaint( this.scope.currentNumber );
            this.loadCustomElementsData(this.chProductComplaint.product.chLetter);
            this.scope.letterHighest = (this.getHighestChProductComplaint().product && this.getHighestChProductComplaint().product.chLetter) ? this.getHighestChProductComplaint().product.chLetter : '';
            // this.checkModifyChProductComplaint();    //TODO - Need to implement
            this.updateViews();
            this.saveData();
            this.getAllocatedBasedOnLetterForProduct();
            this.enableDisableFields();
        }
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.chProductComplaint = this.chData.chProductComplaint[this.scope.currentNumber] = jQuery.extend( true, {}, this.chProductComplaintOrig );
        this.loadCustomElementsData(this.chProductComplaint.product.chLetter);
        // this.checkModifyChProductComplaint();    //TODO - Need to implement
        this.updateViews();
    }

    checkModifyChProductComplaint() {
        if (this.chProductComplaint) {
            this.hasDependency = true;
            this.enableDisableFields();
            let params = {
                "chsn":         this.chRecord.chsn,
                "businessUnit": this.chRecord.businessUnit,
                "chLetter":     this.chProductComplaint.product.chLetter
            };
            this.chProductComplaintService.checkModifyChProductComplaint(params).then(data => {
                this.hasDependency = !data.modifiable;
                this.enableDisableFields();
            });
        } else {
            setTimeout(() => checkModifyChProductComplaint(), 0);
        }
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

    getHighestChProductComplaint () {
        if ( this.chData.chProductComplaint && this.chData.chProductComplaint.length > 0 ) {
            let largestChProductComplaintIndex = 0;
            for ( let i = 0; i < this.chData.chProductComplaint.length; i++ ) {
                if ( this.getNumberFromLetter( this.chData.chProductComplaint[i].product.chLetter ) > this.getNumberFromLetter( this.chData.chProductComplaint[largestChProductComplaintIndex].product.chLetter ) ) {
                    largestChProductComplaintIndex = i;
                }
            }
            return this.chData.chProductComplaint[largestChProductComplaintIndex];
        }
        return {};
    }

    objectIsEmpty ( obj ) {
        return ( !obj || Object.keys( obj ).length <= 0 );
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.chProductComplaintOrig = jQuery.extend( true, {}, this.chProductComplaint );
        this.formatDate();
        this.enableDisableTaskPlanButton();
        this.populateCodes();
        this.commentAttachSettings.attachmentGrp = this.chProductComplaint.product.attachmentGrp;
        this.problemAttachSettings.attachmentGrp = this.chProductComplaint.complaint.attachmentGrp;
        let promise1 = this.loadMemosForLine( this.scope.currentNumber );
        promise1.then( () => {
            this.assignViewDataSources( this.generalView, this.complaintView, this.productInfoView, this.productCommentView, this.problemDescriptionView, this.CHDrawerView );
        } );
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        if (this.chProductComplaint && this.chProductComplaint.product) {
            this.chProductComplaint.product.dateExpectReturn = this.chProductComplaint.product.dateExpectReturn ? this.frmtDateToDate(this.chProductComplaint.product.dateExpectReturn) : null;
            this.chProductComplaint.product.dateActualReturn = this.chProductComplaint.product.dateActualReturn ? this.frmtDateToDate(this.chProductComplaint.product.dateActualReturn) : null;
            this.chProductComplaint.complaint.dateOfIncident = this.chProductComplaint.complaint.dateOfIncident ? this.frmtDateToDate(this.chProductComplaint.complaint.dateOfIncident) : null;
            this.chProductComplaint.complaint.dateShipped = this.chProductComplaint.complaint.dateShipped ? this.frmtDateToDate(this.chProductComplaint.complaint.dateShipped) : null;
            this.chProductComplaint.complaint.dateWarrantyExp = this.chProductComplaint.complaint.dateWarrantyExp ? this.frmtDateToDate(this.chProductComplaint.complaint.dateWarrantyExp) : null;
        }
    }

    updateMemosTextForLetter () {
        for ( let i = 0; i < this.chData.chProductComplaint.length; i++ ) {
            if ( this.chData.chProductComplaint[i].product.isTextRevised == 'T' ) {
                this.domain.setMemoText( this.chData.chProductComplaint[i].productMtsn, this.chData.chProductComplaint[i].commentsText );
            }
            if ( this.chData.chProductComplaint[i].complaint.isTextRevised == 'T' ) {
                this.domain.setMemoText( this.chData.chProductComplaint[i].eventProbMtsn, this.chData.chProductComplaint[i].eventProblemDescription );
            }
        }
    }

    loadMemosForLine ( lineIndex ) {
        var deferred = this.$q.defer();
        if ( lineIndex > -1 && this.chData.chProductComplaint.length > lineIndex ) {
            let promise1 = this.loadCommentMemoTextForLetter( lineIndex );
            let promise2 = this.loadProblemDescMemoTextForLetter( lineIndex );
            Promise.all( [ promise1, promise2 ] ).then( function () {
                deferred.resolve( [] );
            } );
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    loadCommentMemoTextForLetter ( lineIndex ) {
        var deferred = this.$q.defer();

        if ( !this.textLoadedSet.has( lineIndex ) ) {
            this.textLoadedSet.add( lineIndex );
            // ComplaintHandling Description
            let memoTextReqDto = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.chData.chProductComplaint[lineIndex].product.productMtsn,
                "businessUnit": this.userData.businessUnit
            };

            // if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            if (this.chData.chProductComplaint[lineIndex].isTextRevised !== 'T') {
                let memoText = this.domain.getMemoText( memoTextReqDto.mtsn );

                if ( this.chData.chProductComplaint[lineIndex].product.productMtsn !== 0 && memoText != null ) {
                    this.chData.chProductComplaint[lineIndex].product.commentsText = memoText;
                    deferred.resolve( [] );
                } else {
                    return this.chProductComplaintService.getMemoText( memoTextReqDto )
                        .then( data => {
                            if ( data && data.text !== null && data.text !== "" ) {
                                this.chData.chProductComplaint[lineIndex].product.commentsText = data.text;
                                this.domain.setMemoText( memoTextReqDto.mtsn, data.text );
                            }
                            deferred.resolve( [] );
                        } );
                }
            } else {
                if ( !this.creatingCH ) {
                    if ( this.chType.autofillChdescWithSummary == 'T' && this.chProductComplaint.product.chLetter == 'A' && !this.chData.chProductComplaint[lineIndex].product.commentsText) {
                        this.chData.chProductComplaint[lineIndex].product.commentsText = this.chRecord.chSummary;
                        this.chData.chProductComplaint[lineIndex].isTextRevised = 'T';
                    }
                    // } else {
                    //     this.chData.chProductComplaint[lineIndex].product.commentsText = '';
                    // }
                } else {
                    this.chData.chProductComplaint[lineIndex].product.commentsText = '';
                }
                deferred.resolve( [] );
            }
        } else {
            if ( this.chData.chProductComplaint[lineIndex].product.productMtsn == 0 ) {
                this.chData.chProductComplaint[lineIndex].product.commentsText = '';
            }
            deferred.resolve( [] );
        }

        return deferred.promise;
    }

    loadProblemDescMemoTextForLetter ( lineIndex ) {
        var deferred = this.$q.defer();

        if ( !this.investTextLoadedSet.has( lineIndex ) ) {
            this.investTextLoadedSet.add( lineIndex );
            // Investigation Description
            let memoTextReqDto = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.chData.chProductComplaint[lineIndex].complaint.eventProbMtsn,
                "businessUnit": this.userData.businessUnit
            };

            // if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            if (this.chData.chProductComplaint[lineIndex].isInvestTextRevised !== 'T' && memoTextReqDto.mtsn && memoTextReqDto.mtsn != 0) {
                let memoText = this.domain.getMemoText( memoTextReqDto.mtsn );

                if ( memoText != null ) {
                    if ( memoText !== "" ) {
                        this.chData.chProductComplaint[lineIndex].complaint.eventProblemDescription = memoText;
                    }
                    deferred.resolve( [] );
                } else {
                    return this.chProductComplaintService.getMemoText( memoTextReqDto )
                        .then( data => {
                            if ( data && data.text !== null && data.text !== "" ) {
                                this.chData.chProductComplaint[lineIndex].complaint.eventProblemDescription = data.text;
                                this.domain.setMemoText( memoTextReqDto.mtsn, data.text );
                            }
                            deferred.resolve( [] );
                        } );
                }
            } else {
                // if ( !this.creatingCH && this.chData.chProductComplaint[lineIndex].complaint.eventProblemDescription === null ) {
                //     this.chData.chProductComplaint[lineIndex].complaint.eventProblemDescription = '';
                // }
                deferred.resolve( [] );
            }
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    saveCommentAttachments ( attachmentGrp ) {
        this.chProductComplaint.product.attachmentGrp = attachmentGrp;
        this.chProductComplaint.product.isAttachmentRevised = 'T';
        this.dataModified();
    }

    saveProblemAttachments ( attachmentGrp ) {
        this.chProductComplaint.complaint.attachmentGrp = attachmentGrp;
        this.chProductComplaint.complaint.isAttachmentRevised = 'T';
        this.dataModified();
    }

    updateCommentsText () {
        this.chProductComplaint.product.isTextRevised = 'T';
        this.dataModified();
    }

    updateProblemText () {
        this.chProductComplaint.complaint.isTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        if ( this.chData.chProductComplaint ) {
            for ( let i = 0; i < this.chData.chProductComplaint.length; i++ ) {
                this.chData.chProductComplaint[i].product.isTextRevised = 'F';
                this.chData.chProductComplaint[i].product.isAttachmentRevised = 'F';
                this.chData.chProductComplaint[i].complaint.isTextRevised = 'F';
                this.chData.chProductComplaint[i].complaint.isAttachmentRevised = 'F';
            }
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        $('#commentsText').attr('contenteditable', false);
        $('#eventProblemDescription').attr('contenteditable', false);
        this.commentAttachSettings.isViewOnly = true;
        this.standardDispoAttachSettings.isViewOnly = true;
        this.problemAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.generalView, this.complaintView, this.productInfoView, this.productCommentView, this.problemDescriptionView, this.CHDrawerView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled ) {
        this.isStatusViewOnly = disabled;
        this.domain.setProcessEnabled( !disabled );
        if (this.isStatusViewOnly) {
            if (this.chRecord && this.chRecord.chsn > 0) {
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
                "typeCode":     this.chType.chType,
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
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                if ( this.isFromChUIConfig ) {
                    this.setIsStatusViewOnly( true );
                    this.scope.letterHighest = '';
                } else {
                    let userCanEdit = ( this.domain.userHasEditAccess && this.chRecord && this.chRecord.chStatus && !this.chData.recordAlreadyLocked && this.domain.relatedChTypeAllowsEdit);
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
                $('#commentsText').attr('contenteditable', !this.lookUpUIElementById["commentsText"].isReadOnly);
                $('#eventProblemDescription').attr('contenteditable', !this.lookUpUIElementById["eventProblemDescription"].isReadOnly);

                if (!this.canEditThisRecord(this.chRecord)) {
                    this.setScreenViewOnly();
                }

                if (!this.userCanEditProductTab()) {
                    this.setProductTabViewOnly();
                }

                if (!this.userCanEditComplaintTab()) {
                    this.setComplaintTabViewOnly();
                }

                if (this.chRecord && this.chRecord.chsn > 0) {
                    this.checkRecordLockStatus(this.chRecord.chsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element('#warningMessChDiscrep').modal('show');
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    angular.element('#warningMessChDiscrep').modal('show');
                                }
                            } else {
                                this.subscribeRecordLockUpdate(this.chRecord);
                            }
                        }
                    });
                }
                if ( this.isFromChUIConfig ) {
                    this.uiConfigSetup(); //Only for ChType maintenance
                } else {
                    this.loadCustomElementsData(this.chProductComplaint.product.chLetter);
                }
            } );
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.complaintView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.productInfoView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.productCommentView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.problemDescriptionView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    validatePartNum () {
        let chType = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChType();
        if ( chType.dispPnValidate == "V" ) {
            let params = {
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "partNumber":         this.chProductComplaint.product.partNumber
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
        // this.saveChType().then( success => {
        //     if (success) {
        this.domain.setChType( this.chTypeDomain.currentSelectedRecord );
        this.chType = this.domain.getChType();
        this.updateRecordsToElementsRelation();
        let chType = this.chType.chType;
        let typeRev = this.chType.typeRev;
        let generalView = this.getViewWithoutDataSources( this.generalView );
        let complaintView = this.getViewWithoutDataSources( this.complaintView );
        let productInfoView = this.getViewWithoutDataSources( this.productInfoView );
        let productCommentView = this.getViewWithoutDataSources( this.productCommentView );
        let problemDescriptionView = this.getViewWithoutDataSources( this.problemDescriptionView );
        let CHDrawerView = this.getViewWithoutDataSources( this.CHDrawerView );

        let uiLayout = { "generalView": generalView, "complaintView": complaintView, "productInfoView": productInfoView, "productCommentView": productCommentView, "problemDescriptionView": problemDescriptionView, "CHDrawerView": CHDrawerView };
        let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.chType.chType,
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
        //     }
        // });
    }

    allocatedDeallocate () {
        angular.element( "#allocateDeallocate" ).modal( 'show' );
        if (!this.traceGridConfig) {
            this.traceGridConfig = this.getTraceGridConfig();
        }
        if (!this.assignGridConfig) {
            this.assignGridConfig = this.getAssignGridConfig();
        }
    }

    closeAllocateDeallocate () {
        //this.validateChProductComplaintData( () => {
        this.saveData();
        //}, () => {
        //} );
    }

    getSerialAssignGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chProductComplaintService.getSerialAssignGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowGrouping = false;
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
        gridConfig.width = "100%";
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onRowClick = ( e ) => {
            this.setDataToGlobalVar( e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
            this.setDataToGlobalVar( e );
            // }
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };
        gridConfig.columnChooser = {
            "visible": false,
            "enabled": false
        };

        gridConfig.showBorders = true;

        return gridConfig;
    }

    /* Assign grid */
    getAssignGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chProductComplaintService.getAssignGridColumns( this.vari[0] );
        gridConfig.height = 200;
        gridConfig.width = "100%";
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onRowClick = ( e ) => {
            this.setDataToGlobalVar( e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
            this.setDataToGlobalVar( e );
            // }
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };
        gridConfig.columnChooser = {
            "visible": false,
            "enabled": false
        };

        gridConfig.showBorders = true;

        return gridConfig;
    }

    setDataToGlobalVar ( e ) {
        this.moveData = e.component.getSelectedRowsData();
        this.eventObjFor = e;
    }

    moveTraceToAssign () {
        this.insertChSerialProduct( this.moveData );
    }

    moveAssignToTrace () {
        this.deleteChSerialProduct( this.moveData );
    }

    loadAllocateDeallocateTrace ( chSerialMasterListBasedOnLetterForTrace ) {
        this.traceGridData = [];
        if ( chSerialMasterListBasedOnLetterForTrace ) {
            for ( var i = 0; i < chSerialMasterListBasedOnLetterForTrace.length; i++ ) {
                let element = {
                    "chsn":            chSerialMasterListBasedOnLetterForTrace[i].chsn,
                    "chLetter":        this.chProductComplaint.product.chLetter,
                    "sn":              chSerialMasterListBasedOnLetterForTrace[i].sn,
                    "storedUid":       chSerialMasterListBasedOnLetterForTrace[i].storedUid,
                    "rawUid":          chSerialMasterListBasedOnLetterForTrace[i].rawUid,
                    "concatenatedUid": chSerialMasterListBasedOnLetterForTrace[i].concatenatedUid,
                    "businessUnit":    chSerialMasterListBasedOnLetterForTrace[i].businessUnit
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
                    "chsn":            chSerialMasterListBasedOnLetterForAssign[i].chsn,
                    "chLetter":        this.chProductComplaint.product.chLetter,
                    "sn":              chSerialMasterListBasedOnLetterForAssign[i].sn,
                    "storedUid":       chSerialMasterListBasedOnLetterForAssign[i].storedUid,
                    "rawUid":          chSerialMasterListBasedOnLetterForAssign[i].rawUid,
                    "concatenatedUid": chSerialMasterListBasedOnLetterForAssign[i].concatenatedUid,
                    "businessUnit":    chSerialMasterListBasedOnLetterForAssign[i].businessUnit
                };
                this.assignGridData.push( element );
            }
        }
        this.serialAssignGridData = this.assignGridData;
    }

    getAllocatedBasedOnLetterForProduct ( notUpdateViews ) {
        if ( this.chRecord.chSerials == 'T' || this.chRecord.chLotControlled == 'T' ) {
            let self = this;
            let params = {
                "chsn":         this.chRecord.chsn,
                "businessUnit": this.userData.businessUnit,
                "chLetter":     this.chProductComplaint.product.chLetter
            };
            this.chProductComplaintService.getAllocatedBasedOnLetterForProduct( params )
                .then( data => {
                    if ( data.message ) {
                        if (self.vari[0][data.message]) {
                            self.warningMessage = self.vari[0][data.message];
                        } else {
                            self.warningMessage = data.message;
                        }
                        angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                    } else {
                        if ( data.chSerialMasterList || data.chSerialMasterForUnassigned ) {
                            self.chSerialMasterListBasedOnLetterForAssign = data.chSerialMasterList;
                            self.chSerialMasterListBasedOnLetterForTrace = data.chSerialMasterForUnassigned;
                            this.autoAssignSerial = false;
                            if (self.chSerialMasterListBasedOnLetterForTrace.length == 1 && self.chSerialMasterListBasedOnLetterForAssign.length == 0 && self.domain.shouldAutoAllocateSerial) {
                                self.domain.shouldAutoAllocateSerial = false;
                                this.moveData = self.chSerialMasterListBasedOnLetterForTrace;
                                this.moveData[0].chLetter = this.chProductComplaint.product.chLetter;
                                this.autoAssignSerial = true;
                                this.autoAllocateExistingLetters();
                                this.insertChSerialProduct ( this.moveData );
                                self.chSerialMasterListBasedOnLetterForAssign = self.chSerialMasterListBasedOnLetterForTrace;
                                self.chSerialMasterListBasedOnLetterForTrace = [];
                            } else {
                                self.domain.shouldAutoAllocateSerial = false;
                            }
                            self.loadAllocateDeallocateAssign( self.chSerialMasterListBasedOnLetterForAssign );
                            self.loadAllocateDeallocateTrace( self.chSerialMasterListBasedOnLetterForTrace );
                        }
                    }
                    self.dataLoading = true;
                    self.updateQuantityBasedOnGrid();
                    if ( !notUpdateViews ) {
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

    autoAllocateExistingLetters() {
        if (this.chData.chProductComplaint && this.chData.chProductComplaint.length > 1
            && !this.preventAutoAllocateExistingLetters) {
            // The first letter is already included in the moveData array.
            for (let i = 1; i < this.chData.chProductComplaint.length; i++) {
                let chProductComplaint = this.chData.chProductComplaint[i];
                let tempMoveData = lodash.cloneDeep(this.moveData[0]);
                tempMoveData.chLetter = chProductComplaint.product.chLetter;
                this.moveData.push(tempMoveData);
            }
            this.preventAutoAllocateExistingLetters = true;
        }
    }

    insertChSerialProduct ( moveData ) {
        let self = this;
        let chSerialProductList = [];
        if ( moveData ) {
            for ( var i = 0; i < moveData.length; i++ ) {
                let element = {
                    "chsn":            moveData[i].chsn,
                    "chLetter":        moveData[i].chLetter,
                    "businessUnit":    moveData[i].businessUnit,
                    "sn":              moveData[i].sn,
                    "storedUid":       moveData[i].storedUid,
                    "rawUid":          moveData[i].rawUid,
                    "concatenatedUid": moveData[i].concatenatedUid
                };
                chSerialProductList.push( element );
            }
            let params = {
                "chSerialProductList": chSerialProductList
            };
            this.chProductComplaintService.saveChSerialProductPerLetterPerTracebility( params )
                .then( data => {
                    if ( data.message ) {
                        if (self.vari[0][data.message]) {
                            self.warningMessage = self.vari[0][data.message];
                        } else {
                            self.warningMessage = data.message;
                        }
                        angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                    } else {
                        this.getAllocatedBasedOnLetterForProduct( true );
                        this.moveData = [];
                        if (this.autoAssignSerial) {
                            this.closeAllocateDeallocate();
                        }
                    }
                } );
        }
    }

    deleteChSerialProduct ( moveData ) {
        let self = this;
        let chSerialProductList = [];
        if (moveData) {
            for ( var i = 0;i < moveData.length ; i++ ) {
                let element = {
                    "chsn":         moveData[i].chsn,
                    "chLetter":     moveData[i].chLetter,
                    "businessUnit": moveData[i].businessUnit,
                    "sn":           moveData[i].sn
                };
                chSerialProductList.push( element );
            }
            let params = {
                "chSerialProductList": chSerialProductList
            };
            this.chProductComplaintService.deleteChSerialProduct( params )
                .then( data => {
                    if ( data.message ) {
                        if (self.vari[0][data.message]) {
                            self.warningMessage = self.vari[0][data.message];
                        } else {
                            self.warningMessage = data.message;
                        }
                        angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                    } else {
                        this.getAllocatedBasedOnLetterForProduct( true );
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
            if (this.serialAssignGridData.length > 0) {
                this.chProductComplaint.product.lineQty = this.serialAssignGridData.length;
            } else {
                this.chProductComplaint.product.lineQty = 0;
            }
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
        this.chProductComplaint.product.commentsText = ( this.chProductComplaint.product.commentsText || '' ) + '\n' + ( this.standardDispoModalValue || '' );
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
                    this.chProductComplaint.product.attachmentGrp = this.commentAttachSettings.attachmentGrp = result.data;
                    this.chProductComplaint.product.isAttachmentRevised = 'T';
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
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData( e.data );
            }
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

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        if ( this.chRecord ) {
            switch ( eventType ) {
                case "stateChange":
                    $log.info( "goingtostate=", super.getGoingToState() );

                    if (event && this.domain.isChUpdating) {
                        doLogout = false;
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
                        break;
                    }

                    super.cleanup();
                    if ( ( !super.getGoingToState().includes( "app.complainthandling" ) || super.getGoingToState().includes( "app.complainthandling.chlist" ) ) && this.chRecord && this.chRecord.chsn ) {
                        super.unlockCh( this.chRecord.chsn );
                    }
                    this.domain.lockedByOther = false;
                    this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    doLogout = false;
                    break;
                case "tip:download":
                    if ( this.commentAttachSettings.viewingDoc || this.standardDispoAttachSettings.viewingDoc || this.problemAttachSettings.viewingDoc ) {
                        this.commentAttachSettings.viewingDoc = false;
                        this.standardDispoAttachSettings.viewingDoc = false;
                        this.problemAttachSettings.viewingDoc = false;
                        doLogout = true;
                    }
                    break;
                case "unloadHandler":
                    super.cleanup("unloadHandler");
                    break;
                case "tip:logout":
                    //this.validateChProductComplaintData( () => {
                    super.cleanup();
                    if ( this.chRecord && this.chRecord.chsn > 0 ) {
                        this.saveData( true );
                        super.unlockCh( this.chRecord.chsn );
                        this.domain.lockedByOther = false;
                        this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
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

    /**Used when WD status is disabled and while processing from WPD to WA */
    createCHApprovalGroup ( newWhoResp, approvalGroup ) {
        if ( newWhoResp ) {
            let params = {

                "chsn":                       this.chRecord.chsn,
                "chType":                     this.chType.typeCode,
                "enableApprovalByLocateCode": this.chType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 this.chRecord.chLocation,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "groupId":                    approvalGroup,
                "chWhoResp":                  newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup":      true,

            };
            this.createApproval( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    this.warningMessage = this.getVariMessage(message);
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

    openWorkOrderFindForm() {
        this.domain.findFormLoaded.tipworkorderfindform = true;
        this.timeout(() => {
            angular.element('#WorkOrderFind').modal('show');
            openWorkOrderFindForm(this);
        }, 0);
    }

    selectWorkOrderFind(selectedRow) {
        angular.element('#WorkOrderFind').modal('hide');
        this.chProductComplaint.product.workOrder = selectedRow.workOrder;
        this.chProductComplaint.product.partNumber = selectedRow.partNumber;
        this.chProductComplaint.product.project = selectedRow.project;
        this.chProductComplaint.product.contract = selectedRow.contract;
        this.workOrderModified();
    }

    insertPartNumber() {
        this.domain.findFormLoaded.tippartnumberfindform = true;
        this.timeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        this.chProductComplaint.product.partNumber = selectedRow[0].partNumber;
        this.chProductComplaint.product.partDescription = selectedRow[0].partDesc;
        this.loadPartNumberDetails();
        this.dataModified();
    }

    openManufacturingSiteFindForm() {
        if (!this.domain.isScreenReadOnly) {
            this.domain.findFormLoaded.tipmanufacturesitefindform = true;
            this.timeout(() => {
                angular.element('#manufacturerQuery').modal('show');
                openManufacturerFindForm(this);
            }, 0);
        }
    }

    manufacturerFindFormGridClickOK(rows) {
        angular.element('#manufacturerQuery').modal('hide');
        if (rows.length > 0) {
            this.chProductComplaint.product.manufactureSite = rows[0].manufacturer;
            this.dataModified();
        }
    }

    openLocationFindForm() {
        this.domain.findFormLoaded.tiplocationfindform = true;
        this.timeout(() => {
            angular.element('#locationQuery').modal('show');
            let params = {
                "moduleType": this.enums.MODULE_NAME.CH
            };
            openLocationFindForm(this, params);
        }, 0);
    }

    locationFindFormGridClickOK(selectedRow) {
        this.chProductComplaint.product.locateCode = selectedRow[0].locateCode;
        angular.element('#locationQuery').modal('hide');
    }

    openProjectFindForm() {
        this.domain.findFormLoaded.tipprojectfindform = true;
        this.timeout(() => {
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this);
        }, 0);
    }

    projectFindFormGridClickOK(selectedRow) {
        angular.element('#projectQuery').modal('hide');
        this.chProductComplaint.product.project = selectedRow[0].project;
        this.projectOrContractChanged('project');
    }

    openContractFindForm() {
        this.domain.findFormLoaded.tipcontractfindform = true;
        this.timeout(() => {
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        this.chProductComplaint.product.project = selectedRow[0].project;
        this.chProductComplaint.product.contract = selectedRow[0].contract;
        this.chProductComplaint.product.priorityRating = selectedRow[0].priorityRating;
        this.focusId = 'contract';
        this.doFocus('contract');
    }

    openSupPartFindForm() {
        this.domain.findFormLoaded.tipalternatepartfindform = true;
        this.timeout(() => {
            this.focusId = 'supplierPartNumber';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.chProductComplaint.product.partNumber);
        }, 0);
    }

    openMfgPartFindForm() {
        this.domain.findFormLoaded.tipalternatepartfindform = true;
        this.timeout(() => {
            this.focusId = 'mfgPartNumber';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.chProductComplaint.product.partNumber);
        }, 0);
    }

    alternatePartGridClickOK(selectedRow) {
        angular.element('#alternatePartQuery').modal('hide');
        if (this.focusId == 'supplierPartNumber') {
            this.chProductComplaint.product.supplierPartNumber = selectedRow.supplierPartNumber;
            this.dataModified();
        } else if (this.focusId == 'mfgPartNumber') {
            this.chProductComplaint.product.mfgPartNumber = selectedRow.mfgPartNumber;
            this.dataModified();
        }
    }

    openProgramFindForm() {
        this.domain.findFormLoaded.tipprogramfindform = true;
        this.timeout(() => {
            let findFormParams = {};
            findFormParams.moduleType = "CH";
            findFormParams.useChTypeToProgram = this.chType.useTypeToProgramRel;
            findFormParams.chType = this.chType.chType;
            angular.element('#programQuery').modal('show');
            openProgramFindForm(this, findFormParams);
        }, 0);
    }

    programFindFormGridClickOK(selectedRow) {
        angular.element('#programQuery').modal('hide');
        this.chProductComplaint.complaint.programCode = selectedRow[0].programCode;
        this.dataModified();
    }

    workOrderModified() {
        if (this.isFromChUIConfig) {
            return;
        }
        if (!this.dataLoading) {
            this.dataModified();
            if (this.chProductComplaint.product.workOrder) {
                let params = {
                    "workOrder":    this.chProductComplaint.product.workOrder,
                    "businessUnit": this.userData.businessUnit
                };
                this.chProductComplaintService.getWorkOrder(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessChDiscrep').modal('show');
                    } else if (data.workOrder) {
                        let workOrder = data.workOrder;
                        this.workOrder = workOrder;
                        this.dataLoading = true;
                        this.chProductComplaint.product.partNumber = workOrder.partNumber;
                        setTimeout(() => {
                            this.dataLoading = false;
                        }, 600);
                        this.loadPartNumberDetails(workOrder.partNumber);
                        this.dataModified();
                    } else {
                        this.chProductComplaint.product.partNumber = "";
                        this.chProductComplaint.product.project = "";
                        this.chProductComplaint.product.contract = "";
                        this.chProductComplaint.product.partDescription = "";
                        setTimeout(() => {
                            this.dataLoading = false;
                        }, 600);
                    }
                });
            }
        }
    }

    loadPartNumberDetails() {
        if (this.isFromChUIConfig) {
            return;
        }
        let params1 = {
            "partNumber":                  this.chProductComplaint.product.partNumber,
            "businessUnit":                this.userData.businessUnit,
            "fetchFlowableCustomElements": true
        };
        if (this.chProductComplaint.product.partNumber != null && this.chProductComplaint.product.partNumber != undefined && this.chProductComplaint.product.partNumber != "") {
            this.chProductComplaintService.getItemMaster(params1).then(data1 => {
                if (data1.message) {
                    this.warningMessage = this.vari[0][data1.data.message] ? this.vari[0][data1.data.message] : data1.data.message;
                    angular.element('#warningMessChDiscrep').modal('show');
                } else {
                    if (data1.itemMaster) {
                        let itemMaster = data1.itemMaster;
                        this.chProductComplaint.product.partDescription = itemMaster.partDesc;
                        if (data1.flowableCustomElements && data1.flowableCustomElements.length > 0) {
                            this.flowItemMasterCustomDataToChRecord(data1.flowableCustomElements);
                        }
                    }
                }
            });
        } else {
            this.chProductComplaint.product.partDescription = "";
        }
    }

    flowItemMasterCustomDataToChRecord(flowableCustomElementsData) {
        flowableCustomElementsData = flowableCustomElementsData.filter(customElement => this.customDataDivArray.includes(customElement.elementId));
        this.assignCustomDataToElement(flowableCustomElementsData, "G", true);
    }

    viewLetterList() {
        this.letterListGridConfig = this.getLetterListGridConfig();
        this.letterListGridData = [];
        angular.element('#letterList').modal('show');
        this.loadLetterList();
    }

    /* Letter List */
    getLetterListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chProductComplaintService.getLetterListGridColumns( this.vari[0] );
        gridConfig.height = 200;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.showBorders = true;
        return gridConfig;
    }

    loadLetterList() {
        let params = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "status":       'NEW'
        };
        this.chProductComplaintService.getChLetterList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.data.message] : data.data.message;
                angular.element('#warningMessChDiscrep').modal('show');
            } else {
                this.letterListGridData = data.chLetterList;
            }
        });
    }

    openStandardTextFind() {
        this.domain.findFormLoaded.tipstandardtextfindform = true;
        this.timeout(() => {
            angular.element('#standardTextQuery').modal('show');
            if (this.complaintVisible) {
                let copyToAttachmentDTO = {
                    "moduleType":    this.problemAttachSettings.moduleType,
                    "rStatus":       "A",
                    "businessUnit":  this.problemAttachSettings.businessUnit,
                    "attachmentGrp": this.problemAttachSettings.attachmentGrp
                };
                openStandardTextFindForm(this, this.userData.businessUnit, "appliesToChComplaint", copyToAttachmentDTO);
            } else {
                let copyToAttachmentDTO = {
                    "moduleType":    this.commentAttachSettings.moduleType,
                    "rStatus":       "A",
                    "businessUnit":  this.commentAttachSettings.businessUnit,
                    "attachmentGrp": this.commentAttachSettings.attachmentGrp
                };
                openStandardTextFindForm(this, this.userData.businessUnit, "appliesToChProduct", copyToAttachmentDTO);
            }
        }, 0);
    }

    standardTextFindFormGridClickOK ( memo, attachmentGrp, attachmentGrpUpdated ) {
        angular.element( '#standardTextQuery' ).modal( 'hide' );
        if (this.complaintVisible) {
            if ( this.chProductComplaint.complaint.eventProblemDescription ) {
                this.chProductComplaint.complaint.eventProblemDescription = this.chProductComplaint.complaint.eventProblemDescription + "\n" + memo;
            } else {
                this.chProductComplaint.complaint.eventProblemDescription = memo;
            }
            if (attachmentGrpUpdated) {
                this.problemAttachSettings.attachmentGrp = attachmentGrp;
                this.saveProblemAttachments(attachmentGrp);
            }
            this.updateProblemText();
        } else {
            if ( this.chProductComplaint.product.commentsText ) {
                this.chProductComplaint.product.commentsText = this.chProductComplaint.product.commentsText + "\n" + memo;
            } else {
                this.chProductComplaint.product.commentsText = memo;
            }
            if (attachmentGrpUpdated) {
                this.commentAttachSettings.attachmentGrp = attachmentGrp;
                this.saveCommentAttachments(attachmentGrp);
            }
            this.updateCommentsText();
        }
    }

    openworkSupervisorFindForm() {
        this.domain.findFormLoaded.tiploginidfindform = true;
        this.timeout(() => {
            angular.element( '#loginIdQuery' ).modal( 'show' );
            openLoginIdFindForm(this);
        }, 0);
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element( '#loginIdQuery' ).modal( 'hide' );
        this.chProductComplaint.product.workSupervisor = rows[0].loginId;
        this.dataModified();
    }

    getEditorConfigForStandardDisp() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.standardDispoModalValue',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    projectChanged() {
        if (this.isFromChUIConfig) {
            return;
        }
        this.projectOrContractChanged('project');
    }

    contractChanged() {
        if (this.isFromChUIConfig) {
            return;
        }
        this.projectOrContractChanged('contract');
    }

    projectOrContractChanged(field) {
        if (!this.projectList) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data => {
                data = data.data;
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }  else {
                    this.projectList = data.projectList;
                    this.updateProjectOrContractAssociatedFields(field);
                }
            });
        } else {
            this.updateProjectOrContractAssociatedFields(field);
        }
    }

    updateProjectOrContractAssociatedFields(field) {
        if (!this.isNullOrEmptyString(this.chProductComplaint.product[field])) {
            let index;
            if (field == "project") {
                index = this.projectList.findIndex(row => row.project == this.chProductComplaint.product.project);
            } else {
                index = this.projectList.findIndex(row => row.contract == this.chProductComplaint.product.contract);
            }
            if (index != -1) {
                this.chProductComplaint.product.project = this.projectList[index].project;
                if ((this.isNullOrEmptyString(this.projectList[index].contract) || this.projectList[index].contract.trim() == '') && !this.isNullOrEmptyString(this.chProductComplaint.product.contract) && field == 'project') {
                    this.messageDialogBoxService.show(this.getVariMessage("PROJECT_NOT_ASSOCIATED_WTIH_CONTRACT"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.chProductComplaint.product.contract = this.projectList[index].contract;
                        }
                    });
                } else {
                    this.chProductComplaint.product.contract = this.projectList[index].contract;
                }
                this.chProductComplaint.product.priorityRating = this.projectList[index].priorityRating;
                this.chProductComplaint.product.projectDesc = this.projectList[index].projectDesc;
            } else {
                this.chProductComplaint.product.priorityRating = null;
            }
        }
    }

    updateHeaderComplaintDate(chProductComplaint) {
        if (chProductComplaint && chProductComplaint.complaint) {
            this.parentScope.dateComplaint = this.dateToFrmtDate(chProductComplaint.complaint.dateOfIncident);
        }
    }

    userCanEditCurrentTab() {
        return this.complaintVisible ? this.userCanEditComplaintTab() : this.userCanEditProductTab();
    }

    userCanEditProductTab() {
        return this.userData.menuAccessMap.CHtsProduct503 && this.userData.menuAccessMap.CHtsProduct503.accessType == 'E';
    }

    userCanEditComplaintTab() {
        return this.userData.menuAccessMap.CHtsComplaint503 && this.userData.menuAccessMap.CHtsComplaint503.accessType == 'E';
    }

    productComplaintTabChanged(complaintVisible) {
        this.complaintVisible = complaintVisible;
    }

    setProductTabViewOnly() {
        this.setIsStatusViewOnly(true);
        $('#commentsText').attr('contenteditable', false);
        this.commentAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.productInfoView, this.productCommentView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    setComplaintTabViewOnly() {
        $('#eventProblemDescription').attr('contenteditable', false);
        this.problemAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.complaintView, this.problemDescriptionView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }
}

export default ChProductComplaintController;
