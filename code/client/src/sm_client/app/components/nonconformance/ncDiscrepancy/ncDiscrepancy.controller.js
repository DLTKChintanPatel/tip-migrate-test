// LINT_TAG 69317846800FB11E617A8EEABD8B99982CF2F97524AD299CC75818F87AE6212E
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import NonconformanceController from '../nonconformance.controller';
import GridController, { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick, gridGetSelectedRowsDataAll, updateGridColumns } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openCorrectiveActionFindForm } from '../../common/correctiveActionFindForm/correctiveActionFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';

class ncDiscrepancyController extends NonconformanceController {
    constructor ( ncDiscrepancyService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $compile, $location, $timeout, nctypesetupdomain, messageDialogBoxService, notificationService, shopfloorexecutiondomain ) {
        super( 'ncDiscrepancy', dataService, nonconformancedomain, ncDiscrepancyService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService, shopfloorexecutiondomain  );
        this.stateName = $state.current.name;
        this.$stateParams = $stateParams;
        this.domain = nonconformancedomain;
        this.ncScope = $scope;
        this.$compile = $compile;
        this.ncDiscrepancyService = ncDiscrepancyService;
        this.domain.stateToReturn =  this.domain.stateToReturn ? this.domain.stateToReturn : $stateParams.stateToReturn;
        if ( this.domain.getSiStateData() ) {
            this.siState = this.domain.getSiStateData();
        } else {
            this.siState = this.$state.previousState.name;
        }
        if ( this.$state.previousState.name.includes("sfetestinspectnccreate")) {
            this.domain.stateToReturn = "app.shopfloorexecution.sfetestinspect.sfetestinspectcreate";
        } else if (this.$state.previousState.name.includes("testinspectnccreate")) {
            this.domain.stateToReturn = "app.testinspect.testinspectcreate";
        }

        this.screenPermNew = (this.userData.menuAccessMap.NCtsCreatePreNew349 && this.userData.menuAccessMap.NCtsCreatePreNew349.accessType == 'E');
        this.screenPermSpr = (this.userData.menuAccessMap.NCtsCreatePreSupRvw349 && this.userData.menuAccessMap.NCtsCreatePreSupRvw349.accessType == 'E');
        this.screenPermWpd = (this.userData.menuAccessMap.NCtsCreatePrePredis349 && this.userData.menuAccessMap.NCtsCreatePrePredis349.accessType == 'E');
        this.screenPermWca = (this.userData.menuAccessMap.NCtsCauseCorrect349 && this.userData.menuAccessMap.NCtsCauseCorrect349.accessType == 'E');
        this.screenPermWd = (this.userData.menuAccessMap.NCtsDisposition349 && this.userData.menuAccessMap.NCtsDisposition349.accessType == 'E');

        this.lookUp = {};
        this.llBomListGridContainer = this.enums.LL_BOM_LIST_GRID_CONTAINER;
        this.llBomListGenericName = this.enums.LL_BOM_LIST_GENERIC_NAME;
        this.ncTypeListGridContainerFailChain = "ncTypeListGridContainerFailChain";
        this.standardDispoGridContainer = 'standardDispoGridContainer';
        this.serialAssignGridContainer = 'serialAssignGridContainer';
        this.traceGridContainer = 'traceGridContainer';
        this.assignGridContainer = 'assignGridContainer';
        this.loginIdContainer = 'loginIdContainer';
        this.parentScope = $scope.$parent.$parent.vm;
        this.serialAssignGridData = [];
        this.location = $location;
        this.scope = {};
        this.ncLineItem = {};
        this.scope.currentNumber = -1;
        this.scope.letterHighest = '';
        this.selectLlBom = () => {};
        this.taskPlanEnable = true;
        this.taskPlanHide = false;
        this.processClick = false;
        this.currentNumber = $stateParams.currentNumber;
        // this.isProcessVisible = true;
        this.isFromNcUIConfig = false;
        if ( this.$state.current.name.includes('nctypesetupuiconfig') ) {
            this.isFromNcUIConfig = true;
            this.domain.clear();
            this.nctypesetupdomain = nctypesetupdomain;
            this.domain.setNcType( this.nctypesetupdomain.ncType );
            this.domain.ncTypeObject = this.nctypesetupdomain.ncType;
            this.setLanguageFromUiConfiguration();
        }
        this.creatingNC = false;
        this.caChanged = new Set();
        this.oldCaValues = new Map();
        this.userClickedOkayForNcDescWarning = [];
        this.userClickedOkayForNcInvestWarning = [];
        this.domain.defaultContacts = [];
        this.traceGridData = [];
        this.assignGridData = [];
        this.internalUser = this.userData.restrictSupplier ? false : true;
        this.textLoadedSet = new Set();
        this.investTextLoadedSet = new Set();
        this.hasDependency = true;
        this.divIdIndex = 1;
        this.initAttachmentBars();
        if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" || this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate" ||  this.siState == "app.testinspect.testinspectnccreate") {
            this.domain.setNcData( this.dataService.getNcData() );
            this.domain.setSiStateData( this.siState );
            this.domain.setSelectedListRow( this.dataService.getNcData().ncRecord );
            this.domain.selectedListRow.isNcViewOnly = false;
            let foundNCRecord = this.domain.currentGridResults.find(item => item.ncsn == this.dataService.getNcData().ncRecord.ncsn);
            if (!foundNCRecord) {
                this.domain.currentGridResults.push(lodash.cloneDeep(this.dataService.getNcData().ncRecord));
            }
        } else if ( this.$state.previousState.name == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult" || this.$state.previousState.name == "app.ipinspect.ipinspectresult") {
            this.domain.setNcData( this.$stateParams.ncData );
            let ncType = lodash.get(this.$stateParams, 'ncData.ncTypeObject', this.domain.getNcType());
            this.domain.setNcType(ncType);
            this.domain.setSelectedListRow( this.domain.getNcData().ncRecord );
            if (this.domain.selectedListRow) {
                this.domain.selectedListRow.isNcViewOnly = false;
            }
        }

        this.setIsStatusViewOnly( false );
        this.loadData( this );
        this.canEditWithoutReverse = false;
        this.canEditThisStatus = false;
        this.isQtyReadOnly = false;

        $scope.$on( 'tip:logout', () => {
            $log.info( "ncDiscrepancy tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if (doLogout && window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
                this.samlUserLogout();
            } else if (doLogout) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
        let self = this;
        $scope.$on( 'NC_RECORD_CHANGED', () => {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            // Activate not needed, state.go reloads the page & data already
            // this.activate();
        } );

        $scope.$on( 'RECORD_CHANGED', function () {
            //Called from UI config tab of NC Type Setup
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        } );

        $scope.$on( 'NC_MODIFY_KEY_DATA_UPDATED', () => {
            this.getAllocatedBasedOnLetter();
        } );

        $scope.$on( 'NC_RECORD_SAVE', () => {
            // self.saveCustomElementsData(self.ncLineItem.ncLetter);
            //this.validateNclinesData().then( () => {
            self.saveData().catch(() => {
            });
            //}, () => {
            //} );
        } );

        $scope.$on( 'CANCEL_DATA', () => {
            $log.info("CANCEL_DATA");
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on( 'NC_RECORD_PROCESS', () => {
            self.process();
        } );

        this.ncStdDisElement = {
            "id":         "tancstddis",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardDispoModalValue"
        };

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("NCDiscrepancyParentId", displayAdminPane);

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
        this.acceptedWarning = false;
        this.forceNavigate = false;
        this.domain.isNcUpdating = false;
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "nctypesetupdomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }

        updateGridColumns(this.serialAssignGridContainer, this.ncDiscrepancyService.getSerialAssignGridColumns(this.vari[0]), this.timeout);
    }

    loadData ( self ) {
        // No need to check where it came from, ncList always loads current record
        self.dataLoading = true;
        // if(this.dataService.childNcCreating != undefined && !this.dataService.childNcCreating){
        //     this.ncType = this.dataService.tempNcType;
        //     this.domain.setNcType(this.ncType);
        //     this.ncData = this.dataService.tempNcData;
        // }else{
        this.ncData = this.domain.getNcData();
        this.getNcTypeTaskPlanTemplates().then(ncTypeTaskPlanTemplates => {
            this.ncTypeTaskPlanTemplates = ncTypeTaskPlanTemplates;
        });
        this.ncData.nclines = this.sortByLetter(this.ncData.nclines, item => item.ncLetter);
        // }nc
        this.ncRecord = this.ncData.ncRecord;
        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        this.ncPwAdmin = this.domain.getPwadmin();
        this.oldCaValues.clear();
        if (this.ncData && this.ncData.nclines) {
            for ( let i = 0; i < this.ncData.nclines.length; i++ ) {
                this.oldCaValues.set( i, this.ncData.nclines[i].canumber );
                this.ncData.nclines[i].isTextRevised = 'F';
                this.ncData.nclines[i].isInvestTextRevised = 'F';
                this.ncData.nclines[i].isAttachmentRevised = 'F';
                this.ncData.nclines[i].isInvestAttachmentRevised = 'F';

                if (this.shouldUpdateAttachmentFromDiffModules(this.ncData.nclines[i])) {
                    this.standardDispoAttachSettings.businessUnit = this.ncData.nclines[i].businessUnit;
                    this.standardDispoAttachSettings.attachmentGrp = this.ncData.nclines[i].attachmentGrp || 0;
                }
            }
        }

        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        if ( ( self.ncRecord && self.ncRecord.ncsn ) || self.isFromNcUIConfig ) {
            self.activate();
        }
        setTimeout( function () {
            self.dataLoading = false;
        }, 250 );
    }

    shouldUpdateAttachmentFromDiffModules(record) {
        return !this.isNullOrEmpty(record.modLinkSn) && !this.isNullOrEmpty(record.ncDesc) && !this.isNullOrEmpty(record.attachmentGrp) && record.attachmentGrp > 0 && record.modLinkSn > 0;
    }

    activate () {
        super.activate();
        this.initUISortingOptions();
        this.loadNCDiscrepancyData();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        let self = this;
        this.sortableOptionsNCDrawer = {
            "connectWith": '#NCDiscrepancyParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                super.checkValidationType(this.NCDrawerView, this.receiving, this.updateNcType, this);
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#NCDiscrepancyParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                if ( this.receiving ) {
                    this.generalView.map( function ( i ) {
                        if ( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateNcType( self );
                        }
                        return i.id;
                    } );
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsSubAssyView = {
            "connectWith": '#NCDiscrepancyParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                if ( this.receiving ) {
                    this.subAssyView.map( function ( i ) {
                        if ( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateNcType( self );
                        }
                        return i.id;
                    } );
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsStandardView = {
            "connectWith": '#NCDiscrepancyParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                if ( this.receiving ) {
                    this.standardView.map( function ( i ) {
                        if ( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateNcType( self );
                        }
                        return i.id;
                    } );
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsPopupView = {
            "connectWith": '#NCDiscrepancyParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                if ( this.receiving ) {
                    this.popupView.map( function ( i ) {
                        if ( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateNcType( self );
                        }
                        return i.id;
                    } );
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsChildView = {
            "connectWith": '#NCDiscrepancyParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                if ( this.receiving ) {
                    this.childView.map( function ( i ) {
                        if ( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateNcType( self );
                        }
                        return i.id;
                    } );
                    this.receiving = false;
                }
            }
        };
        if ( !this.userData.isWebAdmin || !this.isFromNcUIConfig || this.userData.menuAccessMap.NCfrmNcType372.accessType != "E") {
            this.sortableOptionsNCDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
            this.sortableOptionsSubAssyView = {
                "disabled": true
            };
            this.sortableOptionsStandardView = {
                "disabled": true
            };
            this.sortableOptionsPopupView = {
                "disabled": true
            };
            this.sortableOptionsChildView = {
                "disabled": true
            };
        }
    }

    limitByNCQty() {
        if (this.isFromNcUIConfig) {
            return;
        }
        let limit = this.ncRecord.ncQtyNc;
        if ( this.ncLineItem.lineQty > limit) {
            this.ncLineItem.lineQty = limit;
        }
        if ( isNaN(this.ncLineItem.lineQty) || this.ncLineItem.lineQty < 0 ) {
            this.ncLineItem.lineQty = null;
        }
        if ( this.ncLineItem.defectQty < this.ncLineItem.lineQty) {
            this.ncLineItem.defectQty = this.ncLineItem.lineQty;
        }
        if ( isNaN(this.ncLineItem.defectQty) || this.ncLineItem.defectQty < 0 ) {
            this.ncLineItem.defectQty = null;
        }
    }

    initAttachmentBars () {
        this.discrepancyAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.standardDispoAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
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
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.causeAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.caAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.ncTaskTemplateCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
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
        this.setupAttachBars( this.causeAttachmentSettings );
        this.setupAttachBars( this.caAttachmentSettings );
        this.setupAttachBars( this.ncTaskTemplateCodeAttachSettings );
    }

    assignViewDataSources ( generalView, subAssyView,  standardView, NCDrawerView, popupView, childView) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( subAssyView );
        this.assignUILayoutDataSources( standardView );
        this.assignUILayoutDataSources( NCDrawerView );
        this.assignUILayoutDataSources( popupView );
        this.assignUILayoutDataSources( childView );
    }

    dataModified () {
        if ( this.ncRecord && this.ncRecord.ncsn && !this.dataLoading && !this.isStatusViewOnly) {
            this.domain.isNcUpdating = true;
            //Lock the record
            if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                super.lockNc(this.ncRecord.ncsn);
            }
        }
    }

    defectCodeModified() {
        this.dataModified();
        if ( this.ncType.ncShowDefDesc == 'T' && this.ncLineItem.defectCode != '' ) {
            this.getDefectCodeDesc();
        }
    }

    causeCodeModified() {
        this.dataModified();
        if ( this.ncType.ncShowCcDesc == 'T' && this.ncLineItem.causeCode != '' ) {
            this.getCauseCodeDesc();
        }
    }

    drilldownRevisedBy () {
        this.domain.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.ncLineItem.loginid, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    defaultUiFields () {
        this.NCDrawerView = [
            {
                "id":                      "responsibleUser",
                "elementType":             "lowercasesearchableinput",
                "displayLabelID":          "RESPONSIBLE_USER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "responsibleUser",
                "ngClickEventName":        "openResponsibleUserFindForm",
                "ngChangeEventName":       "dataModified",
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               8,
                "helpdoc_key":             "RESPONSIBLE_USER"
            }
        ];
        this.popupView = [];
        this.generalView = [
            {
                "id":             "ncLetter",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "ncLineItem",
                "bindValue":      "ncLetter",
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
                "id":                      "defectCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "DEFECT_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "ncDefectCodes",
                "bindValue":               "defectCode",
                "codePropertyName":        "defectCode",
                "descriptionPropertyName": "defLongDesc",
                "ngChangeEventName":       "defectCodeModified",
                "drawRedBorder":           false,
                "helpdoc_key":             "DEFECT_CODE"
            },

            {
                "id":                "lineQty",
                "elementType":       "number",
                "displayLabelID":    "QUANTITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "dataSourceName":    "ncLineItem",
                "bindValue":         "lineQty",
                "drawRedBorder":     false,
                "numMinValue":       0,
                "ngBlurEventName":   "limitByNCQty",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "QUANTITY"
            },
            {
                "id":                      "defectQty",
                "elementType":             "number",
                "displayLabelID":          "DEFECT_QTY",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "defectQty",
                "drawRedBorder":           false,
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "numMinValue":             0,
                "ngBlurEventName":         "limitByNCQty",
                "helpdoc_key":             "DEFECT_QTY"
            },
            {
                "id":                      "disposition",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "PREDISPOSITION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "ncPreDispCodes",
                "bindValue":               "disposition",
                // "inputBindValue":    "preDispCodeDescription",
                "codePropertyName":        "disCode",
                "descriptionPropertyName": "disLongDesc",
                "ngChangeEventName":       "changeDisposition",
                "drawRedBorder":           false,
                "helpdoc_key":             "PREDISPOSITION"
            },
            {
                "id":                      "defectLocation",
                "elementType":             "dropdown",
                "displayLabelID":          "DEFECT_LOCATION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "defectLocation",
                "ngChangeEventName":       "defectLocationChanged",
                "dropdownselection":       "ncDefectLocations",
                "drawRedBorder":           false,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   this.ncType.activateDispositionManager === 'F',
                "isLookupIconVisible":     this.ncType.activateDispositionManager === 'F',
                "isNullIconVisible":       this.ncType.activateDispositionManager === 'F',
                "isValidationIconVisible": this.ncType.activateDispositionManager === 'F',
                "helpdoc_key":             "DEFECT_LOCATION"
            },
            {
                "id":                      "causeCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CAUSE_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "ncCauseCodes",
                "bindValue":               "causeCode",
                //"inputBindValue":    "causeCodeDescription",
                "codePropertyName":        "causeCode",
                "descriptionPropertyName": "causeLongDesc",
                "ngChangeEventName":       "causeCodeModified",
                "drawRedBorder":           false,
                "helpdoc_key":             "CAUSE_CODE"
            },
            {
                "id":                      "processCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "PROCESS_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "ncProcessCodes",
                "bindValue":               "processCode",
                //"inputBindValue":    "processCodeDescription",
                "codePropertyName":        "processCode",
                "descriptionPropertyName": "processDesc",
                "ngChangeEventName":       "processCodeChanged",
                "drawRedBorder":           false,
                "helpdoc_key":             "PROCESS_CODE"
            },
            {
                "id":                    "canumber",
                "elementType":           "searchableinput",
                "displayLabelID":        "CANUMBER",
                "isVisible":             true,
                "isReadOnly":            true,
                "dataSourceName":        "ncLineItem",
                "bindValue":             "canumber",
                "ngChangeEventName":     "handleCaChange",
                "ngClickEventName":      "handleCaSearch",
                "externalLinkEventName": "navigateToCorrectiveAction",
                "showSearch":            false,
                "helpdoc_key":           "CA_NUMBER"
            },
            {
                "id":                "detailTaskPlanReq",
                "elementType":       "checkbox",
                "displayLabelID":    "TASK_PLAN_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        false,
                "ngChangeEventName": "enableDisableTaskPlanButton",
                "dataSourceName":    "ncLineItem",
                "bindValue":         "detailTaskPlanReq",
                "helpdoc_key":       "TASK_PLAN_REQUIRED"
            },
            {
                "id":                      "loginid",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "loginid",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRevisedBy",
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "ndate",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "ncLineItem",
                "bindValue":      "ndate",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
        ];

        this.subAssyView = [
            {
                "id":                      "dispPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "ncLineItem",
                "ngBlurEventName":         "validatePartNum",
                "bindValue":               "dispPn",
                "ngClickEventName":        "insertPartNumber",
                "ngChangeEventName":       "dataModified",
                "ngEnterEventName":        "handleNcLineItemPartNumberBarcode",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PART_NUMBER"
            },
            {
                "id":                "dispPnSn",
                "elementType":       "input",
                "displayLabelID":    "SERIAL_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "ncLineItem",
                "bindValue":         "dispPnSn",
                "ngChangeEventName": "dataModified",
                "ngEnterEventName":  "handleNcLineItemSerialNumberBarcode",
                "isLockIconVisible": true,
                "helpdoc_key":       "SERIAL_NUMBERS_NC"
            },
            {
                "id":                    "referenceDesignator",
                "elementType":           "input",
                "displayLabelID":        "REFERENCE_NUMBER",
                "isVisible":             true,
                "isReadOnly":            false,
                "dataSourceName":        "ncLineItem",
                "cssClass":              'uppercase',
                "bindValue":             "referenceDesignator",
                "ngChangeEventName":     "dataModified",
                "isRequiredIconVisible": this.ncType.activateDispositionManager === 'F',
                "helpdoc_key":           "REFERENCE_DESIGNATOR"
            },
        ];

        this.standardView = [
            {
                "id":                      "ncDesc",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "NC_DESC",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "ncDesc",
                "attachmentSettingsName":  "discrepancyAttachSettings",
                "attachmentSaveEventName": "saveDiscrepancyAttachments",
                "ngChangeEventName":       "updateDiscrepancyText",
                "drawRedBorder":           false,
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NC_DESC"
            },
            {
                "id":                      "ncInvestigation",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "INVESTIGATION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "ncInvestigation",
                "attachmentSettingsName":  "investigationAttachSettings",
                "attachmentSaveEventName": "saveInvestigationAttachments",
                "ngChangeEventName":       "updateInvestigationText",
                "drawRedBorder":           false,
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INVESTIGATION"
            },
            {
                "id":             "splitToNcnumber",
                "elementType":    "input",
                "displayLabelID": "SPLIT_TO_NCNUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "dataSourceName": "ncLineItem",
                "bindValue":      "splitToNcnumber",
                "helpdoc_key":    "SPLIT_TO_NCNUMBER"
            },
            {
                "id":             "splitFromNcnumber",
                "elementType":    "input",
                "displayLabelID": "SPLIT_FROM_NC_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "dataSourceName": "ncLineItem",
                "bindValue":      "splitFromNcnumber",
                "helpdoc_key":    "SPLIT_FROM_NC_NUMBER"
            }
        ];

        this.childView = [
            {
                "id":             "childNcStatus",
                "elementType":    "input",
                "displayLabelID": "STATUS",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "dataSourceName": "ncLineItem.childNc",
                "bindValue":      "ncStatus",
                "helpdoc_key":    "NC_STATUS"
            },
            {
                "id":             "ncWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "dataSourceName": "ncLineItem.childNc",
                "bindValue":      "ncWhoResp",
                "helpdoc_key":    "ASSIGNED_TO"
            },
            {
                "id":                    "childNcsn",
                "elementType":           "input",
                "displayLabelID":        "CHILD_NC",
                "isVisible":             true,
                "isReadOnly":            true,
                "isRequired":            false,
                "dataSourceName":        "ncLineItem",
                "bindValue":             "childDocNcsn",
                "externalLinkEventName": "navigateToChildNc",
                "helpdoc_key":           "NC_CHILD_NUMBER"
            }
        ];

        if (this.isFromNcUIConfig && this.nctypesetupdomain) {
            [ ...this.generalView,
                ...this.subAssyView,
                ...this.standardView,
                ...this.childView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "nctypesetupdomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    handleNcLineItemPartNumberBarcode () {
        this.handleBarcode( this.ncLineItem.dispPn,
            value => {
                this.ncLineItem.dispPn = value;
            },
            value => {
                this.ncLineItem.dispPnSn = value;
            } );
    }

    handleNcLineItemSerialNumberBarcode () {
        this.handleBarcode( this.ncLineItem.dispPnSn,
            value => {
                this.ncLineItem.dispPn = value;
            },
            value => {
                this.ncLineItem.dispPnSn = value;
            } );
    }

    handleCaChange () {
        if ( this.scope.currentNumber >= 0 && this.scope.currentNumber < this.ncData.nclines.length ) {
            this.caChanged.add( this.scope.currentNumber );
            this.dataModified();
        }
    }

    // handleCaRemove () {
    //     if ( this.scope.currentNumber >= 0 && this.scope.currentNumber < this.ncData.nclines.length && this.ncLineItem.canumber ) {
    //         this.ncLineItem.canumber = null;
    //         this.caChanged.add( this.scope.currentNumber );
    //         this.validateNclinesData().then( () => {
    //             this.saveData();
    //         }, () => {
    //         } );
    //     }
    // }

    handleCaSearch () {
        this.domain.findFormLoaded.correctiveAction = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element( '#correctiveActionQuery' ).modal( 'show' );
            if ( this.ncType.useTypeToCaTypeRel === 'T' ) {
                openCorrectiveActionFindForm( this, 'NC', this.ncType.typeCode );
            } else {
                openCorrectiveActionFindForm( this, 'NC', null );
            }
        }, 0);
    }

    correctiveActionFindFormGridClickOK ( row ) {
        if ( row && row.canumber && this.ncLineItem ) {
            this.ncLineItem.canumber = row.canumber;
            this.caChanged.add( this.scope.currentNumber );
            this.dataModified();
            this.disableCaGenerate();
        }
    }

    loadDefectCodes () {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        let promise = null;
        this.inactiveDefectCode = null;
        if ( ncType ) {
            if ( ncType.useDefectLocRel == "T" ) {
                promise = this.loadDefectCodeBasedOnDefLocation();
            } else if ( ncType.useProcessToDefect == "T" ) {
                promise = this.loadDefectCodeBasedOnProc();
            } else if ( ncType.useDefToTypeRel == "T" ) {
                promise = this.loadDefectCodeBasedOnNcType();
            } else if ( ncType.useFactoryToDef == "T") {
                promise = this.loadDefectCodeBasedOnFactoryCode();
            } else {
                promise = Promise.resolve();
            }
        }
        return promise.then(() => this.updateDefectCodeIfInactive());
    }

    loadDefectCodeBasedOnFactoryCode() {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        if (ncType && ncType.useFactoryToDef == "T" && this.ncRecord.ncFactoryCode) {
            let req = {
                "businessUnit": this.userData.businessUnit,
                "factoryCode":  this.ncRecord.ncFactoryCode
            };
            return this.dataService.getDefectCodeBasedOnFactoryForNc(req)
                .then(data => {
                    if (data.data.message) {
                        this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.doFocus();
                        });
                    } else if (data.data.defectCodeList && data.data.defectCodeList.length > 0) {
                        this.ncData.ncDefectCodes = data.data.defectCodeList;
                        this.prepateDefectCodes();
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    loadDefectCodeBasedOnDefLocation () {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        if (ncType && ncType.useDefectLocRel == "T" && this.ncLineItem.defectLocation ) {
            let req = {
                "defectLocation": this.ncLineItem.defectLocation,
                "businessUnit":   this.userData.businessUnit
            };
            return this.ncDiscrepancyService.getDefectCodeBasedOnDefLocationForNc( req )
                .then( data =>{
                    if ( data.message ) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            this.doFocus();
                        });
                    } else {
                        this.ncData.ncDefectCodes = data.defectCodeList;
                        this.prepateDefectCodes();
                    }
                } );
        } else {
            return Promise.resolve();
        }
    }

    loadDefectCodeBasedOnProc () {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        if ( ncType && ncType.useProcessToDefect == "T" && this.ncLineItem.processCode ) {
            let req = {
                "processCode":  this.ncLineItem.processCode,
                "businessUnit": this.userData.businessUnit
            };
            return this.ncDiscrepancyService.getDefectCodesBasedOnProcCodeForNc( req )
                .then( data =>{
                    if ( data.message ) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            this.doFocus();
                        });
                    } else {
                        this.ncData.ncDefectCodes = data.defectCodeList;
                        this.prepateDefectCodes();
                    }
                } );
        } else {
            return Promise.resolve();
        }
    }

    loadDefectCodeBasedOnNcType() {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        if ( ncType && ncType.useDefToTypeRel == "T" ) {
            let req = {
                "loginid":      this.userData.loginId,
                "typeCode":     this.ncType.typeCode,
                "businessUnit": this.userData.businessUnit,
                "useRerlation": ncType.useDefToTypeRel
            };
            return this.dataService.getDefectCodeBasedOnType( req ).then(result => result.data)
                .then( data =>{
                    if ( data.message ) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            this.doFocus();
                        });
                    } else {
                        this.ncData.ncDefectCodes = data.defectCodeList;
                        this.prepateDefectCodes();
                    }
                } );
        } else {
            return Promise.resolve();
        }
    }

    loadNCDiscrepancyData () {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen () {
        if ( this.isFromNcUIConfig == false ) {
            // this.ncDiscrepancyData = this.domain.getNcData();
            if ( this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T' ) {
                this.loadSerialAssignGridWithData();
            }
            this.updateWithNcRecord(this.ncRecord);
            let currentNumber = 0;
            if (this.currentNumber && this.currentNumber > -1) {
                this.ncLineItem = this.getNCLine( this.currentNumber );
            } else {
                if (this.domain.currentSelectedLetter) {
                    currentNumber = this.getNumberFromLetter(this.domain.currentSelectedLetter);
                }
                this.ncLineItem = this.getNCLine( currentNumber );
                if (this.objectIsEmpty(this.ncLineItem)) {
                    currentNumber = 0;
                    this.ncLineItem = this.getNCLine(currentNumber);
                }
            }
            this.checkModifyNcline();
            this.getChildNc();
            // this.formatDate();
            if ( !this.objectIsEmpty( this.ncLineItem ) ) {
                if (this.currentNumber && this.currentNumber > -1) {
                    this.scope.currentNumber = this.currentNumber;
                } else {
                    this.scope.currentNumber = currentNumber;
                }
                this.scope.letterHighest = this.getHighestNCLine().ncLetter;
                this.ncLineItemOrig = jQuery.extend( true, {}, this.ncLineItem );
                this.getAllocatedBasedOnLetter();
            }
        }
        // this.formatDate();
        this.loadUILayout();
    }

    getChildNc() {
        if (!this.ncLineItem.childNc && this.ncLineItem.childDocNcsn) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.ncLineItem.businessUnit,
                "ncsn":         this.ncLineItem.childDocNcsn
            };
            this.ncDiscrepancyService.getNcRecord(params).then( data => {
                $log.info("getNcRecord result: ", data);
                if (data.message) {
                    let message = this.getVariMessage(data.message);
                    this.displayErrorMessage(message);
                } else {
                    this.ncLineItem.childNc = data.ncRecord;
                    this.loadUILayout();
                }
            });
        }
    }

    populateCodes () {
        if ( !super.objectIsEmpty( this.ncLineItem ) ) {
            this.ncLineItem.ncDefectCodes = [];
            if ( this.ncData.ncDefectCodes ) {
                this.prepateDefectCodes();
            }
            this.ncLineItem.ncProcessCodes = [];
            if ( this.ncData.processCodes ) {
                this.ncLineItem.ncProcessCodes = this.ncData.processCodes;
                this.ncLineItem.ncProcessCodes.sort((a, b) => (a.processCode > b.processCode) ? 1 : -1);
            }

            this.ncLineItem.ncCauseCodes = [];
            if ( this.ncData.ncCauseCodes ) {
                this.ncLineItem.ncCauseCodes = this.ncData.ncCauseCodes.filter(row => row.ncTrace === "T");
                this.ncLineItem.ncCauseCodes.sort((a, b) => (a.causeCode > b.causeCode) ? 1 : -1);
            }

            this.ncLineItem.ncPreDispCodes = [];
            if ( this.ncData.ncPreDispCodes ) {
                this.ncLineItem.ncPreDispCodes = this.ncData.ncPreDispCodes;
                this.ncLineItem.ncPreDispCodes.sort((a, b) => (a.disCode > b.disCode) ? 1 : -1);
            }

            this.ncLineItem.ncDefectLocations = [];
            if ( this.ncData.ncDefectLocation ) {
                for ( let i = 0; i < this.ncData.ncDefectLocation.length; i++ ) {
                    this.ncLineItem.ncDefectLocations.push( this.ncData.ncDefectLocation[i].defectLocation );
                }
                this.ncLineItem.ncDefectLocations.sort();
            }

            //inactive code will not be in the list
            if (this.ncLineItem.causeCode) {
                let clauseCodeList = this.ncLineItem.ncCauseCodes.filter(row => row.causeCode === this.ncLineItem.causeCode);
                if (clauseCodeList.length == 0) {
                    this.ncLineItem.ncCauseCodes.push({ "causeCode": this.ncLineItem.causeCode });
                }
            }
            if (this.ncLineItem.disposition) {
                let dispositionList = this.ncLineItem.ncPreDispCodes.filter(row => row.disCode === this.ncLineItem.disposition);
                if (dispositionList.length == 0) {
                    this.ncLineItem.ncPreDispCodes.push({ "disCode": this.ncLineItem.disposition });
                }
            }
            if (this.ncLineItem.defectLocation) {
                let defectLocList = this.ncLineItem.ncDefectLocations.filter(row => row.defectLocation === this.ncLineItem.defectLocation);
                if (defectLocList.length == 0) {
                    this.ncLineItem.ncDefectLocations.push(this.ncLineItem.defectLocation );
                }
            }
            if (this.ncLineItem.defectCode) {
                let defectList = this.ncLineItem.ncDefectCodes.filter(row => row.defectCode === this.ncLineItem.defectCode);
                if (defectList.length == 0) {
                    this.ncLineItem.ncDefectCodes.push({ "defectCode": this.ncLineItem.defectCode });
                }
            }
            if (this.ncLineItem.processCode) {
                let processList = this.ncLineItem.ncProcessCodes.filter(row => row.processCode === this.ncLineItem.processCode);
                if (processList.length == 0) {
                    this.ncLineItem.ncProcessCodes.push({ "processCode": this.ncLineItem.processCode });
                }
            }
        }
    }

    enableDisableTaskPlanButton () {
        if ( !super.objectIsEmpty( this.ncLineItem ) && this.ncLineItem.detailTaskPlanReq == 'T' ) {
            this.taskPlanEnable = true;
            this.ncLineItem.deleteTaskPlans = false;
            this.dataModified();
        } else {
            if (this.ncLineItem.detailTaskPlanReq == 'F' && this.ncLineItemOrig.detailTaskPlanReq == 'T') {
                let warningMessage = this.vari[0].WARN_CLEAR_TASK_PLANS;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.taskPlanEnable = false;
                            this.ncLineItem.deleteTaskPlans = true;
                            this.dataModified();
                        } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            this.ncLineItem.detailTaskPlanReq = "T";
                        }
                    });
            } else {
                this.taskPlanEnable = false;
                this.dataModified();
            }
        }
    }

    setElementState(element, readOnlyValue, validateValue, forceRequired, editWoRevValue) {
        // this.lookUpUIElementById[element].isReadOnly = (readOnlyValue == 'T' || this.getIsStatusViewOnly())? true : false;
        if (readOnlyValue == 'T' || (this.ncRecord && ((this.ncRecord.ncStatus == 'NEW' && !this.screenPermNew)
                || (this.ncRecord.ncStatus == 'WPD' && !this.screenPermWpd) || (this.ncRecord.ncStatus == 'SPR' && !this.screenPermSpr)
                || (this.getIsStatusViewOnly() && !(element == "canumber" && (this.ncRecord.ncStatus == 'WCA' || this.ncRecord.ncStatus == 'WD')))))
                || this.readOnlyForSupplierRestrictedUser) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            let canEditCaNumber = (element === "canumber" && this.userCanEdit
                    && ((this.ncRecord.ncStatus == 'WCA' && this.screenPermWca) || (this.ncRecord.ncStatus == 'WD' && this.screenPermWd)));
            this.lookUpUIElementById[element].isReadOnly = !(this.canEditThisStatus || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse) || canEditCaNumber);
        }
        this.lookUpUIElementById[element].isViewOnlyUser = this.domain.userHasViewAccessNcType;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].validationType = validateValue;
        //If field is disabled then move that field to side drawer instead of hiding it completely
        if ( validateValue == 'D' ) {
            let alreadyHidden = false;
            for (let i = 0; i < this.NCDrawerView.length; i++) {
                let hiddenElement = this.NCDrawerView[i];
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
                this.subAssyView = this.subAssyView.filter(function(el) {
                    return el.id != element;
                });
                this.standardView = this.standardView.filter(function(el) {
                    return el.id != element;
                });
                this.childView = this.childView.filter(function(el) {
                    return el.id != element;
                });
                this.popupView = this.popupView.filter(function(el) {
                    return el.id != element;
                });
                this.NCDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        if (this.lookUpUIElementById) {
            this.setElementState("defectQty", "F", "O", this.ncType.forceDefectQty);
            this.setElementState("defectLocation", this.ncType.lockDefLocFld, this.ncType.defLocValidate, this.ncType.forceDefectLoc);
            this.setElementState("dispPn", this.ncType.lockDispPnFld, this.ncType.dispPnValidate, "F");
            this.setElementState("dispPnSn", this.ncType.lockDispSnFld, this.ncType.dispSnValidate, "F");
            this.setElementState("referenceDesignator", "F", this.ncType.dispRefDesigValidate, this.ncType.forceReferenceDesig);
            this.setElementState("ncDesc", "F", "O", (this.ncType.mustEnterNonconformDesc == "P") ? "T" : "F", this.ncType.editNcDescOnCreateTab);
            this.setElementState("responsibleUser", this.isFromNcUIConfig ? "T" : "F", this.ncType.validateResponsibleUser, this.ncType.validateResponsibleUser == "V" ? "T" : "F", "F");
            $('#ncDesc').attr('contenteditable', !this.lookUpUIElementById["ncDesc"].isReadOnly);

            // user can't edit Qty if it's traceable, they need to use allocate/deallocate screen
            // however a line qty is ALWAYS required
            if ( this.ncRecord ) {
                this.isNcNonTraceable = ( this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F' );
                let lineQtyReadOnly = this.isNcNonTraceable == false ? "T" : "F";
                this.setElementState("lineQty", lineQtyReadOnly, "O", "F");
                this.lookUpUIElementById.lineQty.isRequired = true;

                let validate = "O";
                validate = (this.ncType.activateDis == 'T'
                    || ((this.domain.ncType.activateTaskPlanningDis == "T" || this.ncLineItem.detailTaskPlanReq === 'T') && this.ncRecord.ncStatus == 'WPD')
                    || this.ncType.activateDispositionManager == 'T') ? "O" : "D";
                if (this.ncRecord.ncStatus == "WD") {
                    this.setElementState("detailTaskPlanReq", (this.ncPwAdmin.allowEditTaskPlanReq == 'F') ? "T" : "F", 'F', "D", "F");
                } else {
                    this.setElementState("detailTaskPlanReq", (this.ncPwAdmin.allowEditTaskPlanReq == 'F') ? "T" : "F", 'F', validate, "F");
                    if (this.ncType.activateDis == 'T' && (this.ncRecord.ncStatus == 'SPR' || this.ncRecord.ncStatus == 'WPD')) {
                        this.lookUpUIElementById.detailTaskPlanReq.isVisible = false;
                    } else  if (this.ncLineItem.detailTaskPlanReq === 'T' && this.isNCDescriptionTaskPlanTextRequired(this.ncLineItem.detailTaskPlanReq, this.ncLineItem.disposition, this.ncTypeTaskPlanTemplates)
                        && this.isVisibleDetailTaskPlanReq() && !(this.ncType.activatePre === 'T' && this.ncType.activateTaskPlanningDis === 'T')) {
                        this.ncLineItem.ncDesc = this.getNcDescText();
                        this.ncLineItem.isTextRevised = 'T';
                    } else if (this.ncLineItem.ncDesc && (this.ncLineItem.ncDesc.includes(this.vari[0].NC_DESCRIPTION_TASK_PLAN) || this.ncLineItem.ncDesc === this.vari[0].NC_DESCRIPTION_TASK_PLAN)) {
                        this.ncLineItem.ncDesc = this.ncLineItem.ncDesc.replace(this.vari[0].NC_DESCRIPTION_TASK_PLAN, '');
                        this.ncLineItem.isTextRevised = 'T';
                    }
                }

                // if (validate == "O") {
                //     this.lookUpUIElementById.detailTaskPlanReq.dataSource.detailTaskPlanReq = this.ncType.activateTaskPlanningDis;
                // }

                let readOnly = (this.ncPwAdmin.allowEditInvestigation == "1") ? "T" : "F";
                validate = (this.ncPwAdmin.allowEditInvestigation == "1" || this.ncPwAdmin.allowEditInvestigation == "2") ? "O" : "D";
                this.setElementState("ncInvestigation", readOnly, validate, (this.ncType.mustEnterInvestigation == "P") ? "T" : "F", this.ncType.editInvestOnCreateTab);
                $('#ncInvestigation').attr('contenteditable', !this.lookUpUIElementById["ncInvestigation"].isReadOnly);
                this.investigationAttachSettings.isViewOnly = readOnly === 'T' || this.investigationAttachSettings.isViewOnly;
                if ((this.ncRecord.ncStatus != 'WCL') && (this.ncRecord.ncStatus != 'CLS') && (this.ncRecord.ncStatus != 'WA') && (this.ncRecord.ncStatus != 'VD')) {
                    let allowCaNumberEdit = (this.ncType.allowCaAssociation === 'T') ;
                    this.setElementState("canumber", allowCaNumberEdit ? 'F' : 'T', 'O', 'F');
                    this.lookUpUIElementById.canumber.showSearch = !this.lookUpUIElementById.canumber.isReadOnly;
                    this.lookUpUIElementById.canumber.showRemove = allowCaNumberEdit && this.domain.userHasEditAccess && this.ncRecord && this.ncRecord.ncStatus
                                                                        && !this.ncData.recordAlreadyLocked && this.domain.relatedNcTypeAllowsEdit;
                }
                // if (this.ncType.activateTaskPlanningDis == 'F') {
                //     this.setElementState("detailTaskPlanReq", "F", "D", "F", "F");
                // }

                switch (this.ncRecord.ncStatus) {
                    case "NEW":
                        this.setElementState("causeCode", "F", "O", this.ncType.fillCcNew, this.ncType.editCauseOnCreateTab);
                        this.setElementState("defectCode", "F", "O", this.ncType.fillDefNew, this.ncType.editDefectOnCreateTab);
                        this.setElementState("disposition", "F", "O", this.ncType.fillDisNew, this.ncType.editDispOnCreateTab);
                        this.setElementState("processCode", "F", "O", this.ncType.fillPcNew, this.ncType.editProcessOnCreateTab);
                        this.setElementState("defectLocation", this.ncType.lockDefLocFld, "O", this.ncType.fillDefLocNew, this.ncType.editDefectLocOnCreateTab);
                        this.setElementState("detailTaskPlanReq", "F", this.ncType.activateDis === 'T' ? "D" : "O", "F", "F");
                        break;
                    case "SPR":
                        this.setElementState("causeCode", "F", "O", this.ncType.fillCcSpr, this.ncType.editCauseOnCreateTab);
                        this.setElementState("defectCode", "F", "O", this.ncType.fillDefSpr, this.ncType.editDefectOnCreateTab);
                        this.setElementState("disposition", "F", "O", this.ncType.fillDisSpr, this.ncType.editDispOnCreateTab);
                        this.setElementState("processCode", "F", "O", this.ncType.fillPcSpr, this.ncType.editProcessOnCreateTab);
                        this.setElementState("defectLocation", this.ncType.lockDefLocFld, "O", this.ncType.fillDefLocSpr, this.ncType.editDefectLocOnCreateTab);
                        break;
                    // case "WPD":
                    default:
                        this.setElementState("causeCode", "F", "O", this.ncType.fillCcWpd, this.ncType.editCauseOnCreateTab);
                        this.setElementState("defectCode", "F", "O", this.ncType.fillDefWpd, this.ncType.editDefectOnCreateTab);
                        this.setElementState("disposition", "F", "O", this.ncType.fillDisWpd, this.ncType.editDispOnCreateTab);
                        this.setElementState("processCode", "F", "O", this.ncType.fillPcWpd, this.ncType.editProcessOnCreateTab);
                        this.setElementState("defectLocation", this.ncType.lockDefLocFld, "O", this.ncType.fillDefLocWpd, this.ncType.editDefectLocOnCreateTab);
                        break;
                    // default:
                    //     this.setElementState("causeCode", "T", "O", "F");
                    //     this.setElementState("defectCode", "T", "O", "F");
                    //     this.setElementState("disposition", "T", "O", "F");
                    //     this.setElementState("processCode", "T", "O", "F");
                    //     break;
                }
            }
        } else {
            setTimeout(() => this.enableDisableFields());
        }
        if (this.ncRecord) {
            if (this.readOnlyForSupplierRestrictedUser) {
                this.domain.setProcessEnabled(false);
            } else if ( this.ncPwAdmin.allowProcPre == 'T' && this.ncRecord.ncStatus == 'WPD' && this.screenPermWpd ) {
                this.domain.setProcessEnabled( true );
            } else if ( this.ncPwAdmin.allowProcPre != 'T' && this.ncRecord.ncStatus == 'WPD' ) {
                this.domain.setProcessEnabled( false );
            }
        }
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateNcType( scope ) {
        $log.info("updateNcType");
        let self = scope;
        self.updateCustomElementValidations(self);
        self.ncType.forceDefectQty = self.lookUpUIElementById.defectQty.forceRequired ? "T" : "F";
        self.ncType.defLocValidate = self.lookUpUIElementById.defectLocation.validationType;
        self.ncType.lockDefLocFld = self.lookUpUIElementById.defectLocation.isLocked ? "T" : "F";
        self.ncType.forceDefLoc = self.lookUpUIElementById.defectLocation.forceRequired ? "T" : "F";
        self.ncType.dispPnValidate = self.lookUpUIElementById.dispPn.validationType;
        self.ncType.lockDispPnFld = self.lookUpUIElementById.dispPn.isLocked ? "T" : "F";
        self.ncType.dispSnValidate = self.lookUpUIElementById.dispPnSn.validationType;
        self.ncType.lockDispSnFld = self.lookUpUIElementById.dispPnSn.isLocked ? "T" : "F";
        self.ncType.dispRefDesigValidate = self.lookUpUIElementById.referenceDesignator.validationType;
        self.ncType.forceReferenceDesig = self.lookUpUIElementById.referenceDesignator.forceRequired ? "T" : "F";
        self.ncType.validateResponsibleUser = self.lookUpUIElementById.responsibleUser.validationType;
        self.nctypesetupdomain.createNewDisable = true;
        self.nctypesetupdomain.deleteDisable = true;
        self.nctypesetupdomain.saveDataDisable = false;

        self.disableValidationIconForResponsibleUserInDrawer(self);
    }

    disableValidationIconForResponsibleUserInDrawer(self) {
        if (self.isFromNcUIConfig) {
            let responsibleUserElement = self.NCDrawerView.filter(element => element.id == "responsibleUser");
            if (responsibleUserElement.length > 0) {
                self.lookUpUIElementById.responsibleUser.isValidationIconDisabled = true;
                self.ncType.validateResponsibleUser = "O";
                self.setElementState("responsibleUser", "T", self.ncType.validateResponsibleUser, self.ncType.validateResponsibleUser == "V" ? "T" : "F", "F");
            } else {
                self.lookUpUIElementById.responsibleUser.isValidationIconDisabled = false;
            }
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.popupView, this.childView ];
        super.activateTypeCodeSetup( combinedArrayOfAllSection );
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.popupView, this.childView ];
        super.assignTypeCodeChangeEvent( combinedArrayOfAllSection, this.updateNcType );
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    openTaskPlanning () {
        this.validateNclinesData().then(() => {
            let savePromise = this.saveData();
            savePromise.then( () => {
                let params = {
                    "currentLetter":    this.ncLineItem.ncLetter,
                    "fromState":        this.$state.current.name,
                    "recordIsViewOnly": this.getIsStatusViewOnly(),
                    "lineNumber":       1,
                    "currentNumber":    this.scope.currentNumber
                };
                // this.$state.go('app.nonconformance.nctaskplan', params);
                super.navigateToPage( 'nctaskplan', params );
            } ).catch(() => {
            });
        }, () => {
        } );
    }

    getDefaultContacts () {
        if ( this.ncRecord && this.ncRecord.ncSupplier ) {
            let params = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     this.isNullOrEmpty( this.ncRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data =>{
                if ( data.data.message ) {
                    this.messageDialogBoxService.show("VIEW_PERSON_APPR_GRP", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        this.doFocus();
                    });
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

    isAutomaticProcessToClose() {
        if ( this.ncRecord && this.ncType
            && this.ncRecord.ncStatus === 'NEW'
            && !this.isNullOrUndefined(this.ncType.autoCloseBelowExtendedCost)
            && !this.isNullOrUndefined(this.ncRecord.partExtendedCost)
            && (this.ncType.autoCloseBelowExtendedCost > this.ncRecord.partExtendedCost)
        ) {
            let msg = this.vari[0].THIS_NONCONFORMANCE_WILL_BE_AUTOMATICALLY_CLOSED;
            return this.messageDialogBoxService
                .show(msg, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(res => res == this.enums.MESSAGE_DIALOG_BOX.YES);
        }
        return Promise.resolve(false);
    }

    process () {
        this.processClick = true;
        // this.saveCustomElementsData(this.ncLineItem.ncLetter);
        this.validateNclinesData(true).then( () => {
            this.saveData().then( () => {
                this.validateQty().then( () => {
                    this.isAutomaticProcessToClose().then(res => {
                        this.processToNextNcStatus(res);
                    });
                }, () => {
                } );
            } ).catch(() => {
            });
        }, () => {
        } );
    }

    clickWarningYes () {
        if ( this.focusId == "ncDesc" ) {
            this.userClickedOkayForNcDescWarning.push( this.currentLineIndex );
            this.lookUpUIElementById.ncDesc.drawRedBorder = false;
        } else if ( this.focusId == "ncInvestigation" ) {
            this.userClickedOkayForNcInvestWarning.push( this.currentLineIndex );
            this.lookUpUIElementById.ncInvestigation.drawRedBorder = false;
        }

        angular.element( '#warningMessYesNoNcDiscrep' ).modal( 'hide' );
        this.focusId = '';
        let onProcess = this.onProcess;
        this.validateNclinesDataWithoutMemos(onProcess).then( () => {
            this.saveData().then( () => {
                //Process => Do not forget to process when there are M validations
                if (onProcess) {
                    this.validateQty().then( () => {
                        this.isAutomaticProcessToClose().then(res => {
                            this.processToNextNcStatus(res);
                        });
                    }, () => {
                    } );
                }
            } ).catch(() => {
            });
        }, () => {
        } );
    }

    clickWarningNo () {
        if ( this.focusId == "ncDesc" ) {
            let index = this.userClickedOkayForNcDescWarning.indexOf( this.currentLineIndex );
            if ( index > -1 ) {
                this.userClickedOkayForNcDescWarning.splice( index, 1 );
            }
        } else if ( this.focusId == "ncInvestigation" ) {
            let index = this.userClickedOkayForNcInvestWarning.indexOf( this.currentLineIndex );
            if ( index > -1 ) {
                this.userClickedOkayForNcInvestWarning.splice( index, 1 );
            }
        }

        angular.element( '#warningMessYesNoNcDiscrep' ).modal( 'hide' );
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
        if ( this.lookUpUIElementById[element].isRequired && (((typeof value != 'string') && this.isNullOrEmpty( value )) || ((typeof value == 'string') && this.isNullOrEmpty( this.stripTagsAndWhitespaceFromHTML(value) )) )) {
            this.lookUpUIElementById[element].drawRedBorder = true;
            let warningMessage = message + ": " + this.ncLineItem.ncLetter;
            this.focusId = element;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                this.doFocus();
            });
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
            let warningMessage = message + ": " + this.ncLineItem.ncLetter;
            this.focusId = element;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                this.doFocus();
            });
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
        for ( let i = 0; i < this.ncData.nclines.length;i++ ) {
            let promise = this.loadMemosForLine( i );
            promiseList.push( promise );
        }

        Promise.all( promiseList ).then( function () {
            deferred.resolve( [] );
        } );
        return deferred.promise;
    }

    validateNclinesData (onProcess) {
        // $log.info("validateNclinesData");
        let deferred = this.$q.defer();
        // this.saveCustomElementsData(this.ncLineItem.ncLetter).then(() => {
        this.origIdx = this.scope.currentNumber;
        let promise1 = this.preloadAllMemos();
        let promise2 = this.loadCustomElementsDataForValidation(this.ncData.nclines);
        Promise.all( [ promise1, promise2 ] ).then( () => {
            this.validateNclinesRequired( 0, deferred, onProcess );
        }, () => {
            deferred.reject( "nclines not valid" );
        } );
        // });
        return deferred.promise;
    }

    validateNclinesDataWithoutMemos (onProcess) {
        let deferred = this.$q.defer();
        // this.saveCustomElementsData(this.ncLineItem.ncLetter).then(() => {
        this.origIdx = this.scope.currentNumber;
        setTimeout( () => {
            this.validateNclinesRequired( 0, deferred, onProcess );
        }, () => {
            deferred.reject( "nclines not valid" );
        }, 1 );
        // });
        return deferred.promise;
    }

    validateNclinesRequired ( index, deferred, onProcess ) {
        let self = this;
        this.validData = true;
        this.focusId = "";
        if ( index < this.ncData.nclines.length ) {
            this.scope.currentNumber = index;
            this.ncLineItem = this.getNCLine( index );

            if ( this.isRequired( "causeCode", this.ncLineItem.causeCode, this.vari[0].CAUSE_CODE_REQUIRED ) ) {
                this.checkModifyNcline();
                deferred.reject( "nclines validation failed" );
                return;
            }
            if ( this.isRequired( "defectCode", this.ncLineItem.defectCode, this.vari[0].DEFECT_CODE_REQUIRED ) ) {
                this.checkModifyNcline();
                deferred.reject( "nclines validation failed" );
                return;
            }
            if ( this.isRequired( "disposition", this.ncLineItem.disposition, this.vari[0].PREDISPOSITION_REQUIRED ) ) {
                this.checkModifyNcline();
                deferred.reject( "nclines validation failed" );
                return;
            }
            if ( this.isRequired( "processCode", this.ncLineItem.processCode, this.vari[0].PROCESS_CODE_REQUIRED ) ) {
                this.checkModifyNcline();
                deferred.reject( "nclines validation failed" );
                return;
            }
            if ( this.isRequired( "defectLocation", this.ncLineItem.defectLocation, this.vari[0].DEFECT_LOC_REQUIRED ) ) {
                this.checkModifyNcline();
                deferred.reject( "nclines validation failed" );
                return;
            }
            if ( this.isRequired( "dispPn", this.ncLineItem.dispPn, this.vari[0].NC_PART_NUMBER_REQUIRED ) ) {
                this.checkModifyNcline();
                deferred.reject( "nclines validation failed" );
                return;
            }
            if ( this.isRequired( "referenceDesignator", this.ncLineItem.referenceDesignator, this.vari[0].REFERENCE_DESIGNATOR_REQUIRED ) ) {
                this.checkModifyNcline();
                deferred.reject( "nclines validation failed" );
                return;
            }
            if ( this.isRequired( "responsibleUser", this.ncLineItem.responsibleUser, this.vari[0].RESPONSIBLE_USER_REQUIRED ) ) {
                this.checkModifyNcline();
                deferred.reject( "nclines validation failed" );
                return;
            }
            if ( this.isRequiredQty( "lineQty", this.ncLineItem.lineQty, this.vari[0].QUANTITY_REQUIRED ) ) {
                this.checkModifyNcline();
                deferred.reject( "nclines validation failed" );
                return;
            }
            if ( this.isRequiredQty( "defectQty", this.ncLineItem.defectQty, this.vari[0].DEFECT_QTY_REQUIRED ) ) {
                this.checkModifyNcline();
                deferred.reject( "nclines validation failed" );
                return;
            }

            if ( this.lookUpUIElementById.defectQty.isRequired && this.ncLineItem.defectQty < this.ncLineItem.lineQty ) {
                this.lookUpUIElementById.defectQty.drawRedBorder = true;
                let warningMessage = this.vari[0].DEFECT_QTY_MUST_BE_MORE_EQUAL_TO_LINE + ": " + this.ncLineItem.ncLetter;
                this.focusId = "defectQty";
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    this.doFocus();
                });
                this.checkModifyNcline();
                this.checkViewUpdate();
                deferred.reject( "nclines validation failed" );
                return;
            }

            if ( this.isRequired( "ncDesc", this.ncLineItem.ncDesc, this.vari[0].NC_DISC_DESC_NOT_ENTERED ) ) {
                deferred.reject( "nclines validation failed" );
                return;
            } else if ( this.ncType.mustEnterNonconformDesc == "M" && this.isNullOrEmpty( this.stripTagsAndWhitespaceFromHTML(this.ncLineItem.ncDesc) ) ) {
                if ( !this.userClickedOkayForNcDescWarning.includes( index ) ) {
                    this.lookUpUIElementById.ncDesc.drawRedBorder = true;
                    this.warningMessage = this.vari[0].NC_DESC_NOT_ENTERED + ": " + this.ncLineItem.ncLetter;
                    this.currentLineIndex = index;
                    this.focusId = "ncDesc";
                    this.onProcess = onProcess;
                    angular.element( '#warningMessYesNoNcDiscrep' ).modal( 'show' );
                    this.checkModifyNcline();
                    this.checkViewUpdate();
                    deferred.reject( "nclines validation failed" );
                    return;
                }
            }

            if ( this.lookUpUIElementById.ncInvestigation.isVisible ) {
                if ( this.isRequired( "ncInvestigation", this.ncLineItem.ncInvestigation, this.vari[0].NC_INVEST_REQUIRED ) ) {
                    deferred.reject( "nclines validation failed" );
                    return;
                } else if ( this.ncType.mustEnterInvestigation == "M" && this.isNullOrEmpty( this.stripTagsAndWhitespaceFromHTML(this.ncLineItem.ncInvestigation) ) ) {
                    if ( !this.userClickedOkayForNcInvestWarning.includes( index ) ) {
                        this.lookUpUIElementById.ncInvestigation.drawRedBorder = true;
                        this.warningMessage = this.vari[0].NC_INVEST_NOT_ENTERED + ": " + this.ncLineItem.ncLetter;
                        this.currentLineIndex = index;
                        this.focusId = "ncInvestigation";
                        this.onProcess = onProcess;
                        angular.element( '#warningMessYesNoNcDiscrep' ).modal( 'show' );
                        this.checkModifyNcline();
                        this.checkViewUpdate();
                        deferred.reject( "nclines validation failed" );
                        return;
                    }
                }
            }

            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            this.generalView.forEach(function (element) {
                self.isCustomElementValid(element);
            });
            this.subAssyView.forEach(function (element) {
                self.isCustomElementValid(element);
            });
            this.standardView.forEach(function (element) {
                self.isCustomElementValid(element);
            });
            this.popupView.forEach(function (element) {
                self.isCustomElementValid(element);
            });
            this.childView.forEach(function (element) {
                self.isCustomElementValid(element);
            });
            if (!this.validData) {
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.ncLine);
                this.checkModifyNcline();
                this.checkViewUpdate();
                deferred.reject( "Custom elements validation failed" );
                return;
            }
            /* Custom Element validation ends */

            if ( this.ncLineItem.canumber && this.lookUpUIElementById.canumber.isVisible && !this.lookUpUIElementById.canumber.readOnly ) {
                let params = {
                    "caNumber":     this.ncLineItem.canumber,
                    "businessUnit": this.userData.businessUnit
                };
                if ( this.ncType.useTypeToCaTypeRel === 'T' ) {
                    params.ncTypeToLimitTo = this.ncType.typeCode;
                }
                this.ncDiscrepancyService.verifyCorrectiveAction( params ).then( data => {
                    if ( !data.found ) {
                        this.lookUpUIElementById.canumber.drawRedBorder = true;
                        let warningMessage = this.vari[0].CA_NUMBER_NOT_FOUND + ": " + this.ncLineItem.ncLetter;
                        this.focusId = "canumber";
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            this.doFocus();
                        });
                        this.checkModifyNcline();
                        this.checkViewUpdate();
                        deferred.reject( "nclines validation failed" );
                        return;
                    } else if ( this.ncType.useTypeToCaTypeRel === 'T' && !data.inNcTypeToCaTypeRelation ) {
                        this.lookUpUIElementById.canumber.drawRedBorder = true;
                        let warningMessage = this.vari[0].CA_TYPE_FOR_CA_NUMBER_NOT_IN_REL + ": " + this.ncLineItem.ncLetter;
                        this.focusId = "canumber";
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            this.doFocus();
                        });
                        this.checkModifyNcline();
                        this.checkViewUpdate();
                        deferred.reject( "nclines validation failed" );
                        return;
                    } else {
                        this.validateNclinesRequired( index + 1, deferred, onProcess );
                    }
                } );
            } else {
                this.validateNclinesRequired( index + 1, deferred, onProcess );
            }
        } else {
            // let previousLetter = angular.copy(this.ncLineItem.ncLetter);
            this.scope.currentNumber = this.origIdx;
            this.ncLineItem = this.getNCLine( this.scope.currentNumber );
            // if( previousLetter != this.ncLineItem.ncLetter ) {
            this.loadCustomElementsData(this.ncLineItem.ncLetter);
            // }
            this.checkModifyNcline();
            this.updateViews();
            this.getChildNc();
            deferred.resolve( [] );
        }
    }

    validateBOM () {
        return this.$q((resolve, reject) => {
            if ((this.ncRecord.workOrder || this.ncRecord.ncPn) && this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.useRefdesigCompFromBom === 'T' && (this.ncLineItem.dispPn || this.ncLineItem.referenceDesignator)) {
                let params = {
                    "workOrder":           this.ncRecord.workOrder,
                    "partNumber":          this.ncRecord.ncPn,
                    "partRev":             this.ncRecord.ncPnRev,
                    "compPartNumber":      this.ncLineItem.dispPn,
                    "referenceDesignator": this.ncLineItem.referenceDesignator,
                    "businessUnit":        this.ncRecord.businessUnit
                };
                this.dataService.getTraceableBOMDrilldown(params).then(result => {
                    let data = result.data;
                    if (data.message) {
                        this.focusId = null;
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            this.doFocus();
                        });
                        reject('component part number/reference designator validation failed');
                    } else if ((params.compPartNumber || params.referenceDesignator) && data.snBOMLowerList.length == 0) {
                        let message = this.vari[0].COMPONENT_PART_NUMBER_REFERENCE_DESIGNATOR_SELECTED_DOES_NOT_APPEAR_IN_THE_LOWER_BOM_HIERARCHY;
                        if (params.compPartNumber && !params.referenceDesignator) {
                            message = message.replace('%1%', params.compPartNumber);
                        } else if (params.referenceDesignator && !params.compPartNumber) {
                            message = message.replace('%1%', params.referenceDesignator);
                        } else {
                            message = message.replace('%1%', params.compPartNumber + ' / ' + params.referenceDesignator);
                        }
                        this.focusId = null;
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        reject('component part number/reference designator validation failed');
                    } else {
                        if (data.snBOMLowerList.length > 1) {
                            this.openLlBomModal(data.snBOMLowerList).then((rowsData) => {
                                if (rowsData.length > 0) {
                                    this.ncLineItem.dispPn = rowsData[0].llPartNumber;
                                    this.ncLineItem.referenceDesignator = rowsData[0].llRefDesignator;
                                    resolve([]);
                                }
                            });
                        } else {
                            this.ncLineItem.dispPn = data.snBOMLowerList[0].llPartNumber;
                            this.ncLineItem.referenceDesignator = data.snBOMLowerList[0].llRefDesignator;
                            resolve([]);
                        }
                    }
                });
            } else {
                resolve([]);
            }
        });
    }

    validateQty () {
        let deferred = this.$q.defer();
        let nclinesQtyTotal = 0;
        if ( this.ncRecord.ncSerials != 'T' ) {
            //Do this for lot controlled and non serialized
            for ( let i = 0; i < this.ncData.nclines.length;i++ ) {
                nclinesQtyTotal = nclinesQtyTotal + this.ncData.nclines[i].lineQty;
            }

            //TWJ-8783 issue: NC qty with more than two decimal points are not processing
            //NP: changed the way quantities were being compared
            //reference taken from https://randomascii.wordpress.com/2012/02/25/comparing-floating-point-numbers-2012-edition/
            //similar code change in ncClosure.controller.js
            // let epsilon = Number.EPSILON;
            // let qtyDifference = Math.abs(nclinesQtyTotal - this.ncRecord.ncQtyNc);
            // let largestQty = Math.max(Math.abs(nclinesQtyTotal), Math.abs(this.ncRecord.ncQtyNc));

            // if (qtyDifference <= largestQty * epsilon) {
            //     deferred.resolve( [] );
            // } else {
            //     this.messageDialogBoxService.show("QTY_DO_NOT_MATCH", this.enums.MESSAGE_DIALOG_BOX.OK);
            //     deferred.reject( "qty not valid" );
            // }

            // nclinesQtyTotal = Math.round((nclinesQtyTotal + Number.EPSILON) * 100) / 100;
            // TWJ-8783 - Nc Quantity with more than two decimal points are not processing.
            // TWJ-9488 - Incorrect NC message, above implementation of floating point comparison ( commented ) would fail if nclineQuantity is > ncQtyNc.
            // which is a valid case as there can be multiple defects on a part. Must only check if the amount is less than the total nonconformance amount.
            let A = Math.round(nclinesQtyTotal * 100000);
            let B = Math.round(this.ncRecord.ncQtyNc * 100000);
            if ( A < B ) {
                this.messageDialogBoxService.show("QTY_DO_NOT_MATCH", this.enums.MESSAGE_DIALOG_BOX.OK);
                deferred.reject( "qty not valid" );
            } else {
                deferred.resolve( [] );
            }
        } else if ( this.ncRecord.ncSerials == 'T' ) {
            //Do this for serialized
            let params = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit
            };
            this.ncDiscrepancyService.validateSerialAllotment( params )
                .then( data =>{
                    if ( data.message ) {
                        let message = this.vari[0].SERIAL_NUMBER_AVAILABLE_AND_NOT_ALLOCATED;
                        message = message.replace("%1%", data.avaliableSerialNums);
                        message = message.replace("%2%", data.unassignedSerialNums);
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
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
    setSavedDiscrepancyData() {
        this.domain.ncRecordSaved = angular.copy(this.ncRecord);
        this.domain.ncDataSaved = angular.copy(this.ncData);
        this.domain.ncLineItemSaved = angular.copy(this.ncLineItem);
    }
    saveData ( cleanup, doValidateBOM = true, notUpdateViews ) {
        var deferred = this.$q.defer();
        let self = this;

        if ( this.ncRecord.ncsn && this.ncData.nclines.length > 0 ) {
            let promise1;
            if (!cleanup && doValidateBOM) {
                promise1 = this.validateBOM();
            } else {
                promise1 = this.$q.resolve([]);
            }
            let promise3;
            let overWriteTaskPlan = false;
            this.showOverWriteTaskPlan = false;
            this.isSameDispositionCodeTaskPlanTemplates().then(()=>{
                promise3 = new Promise((resolve, reject) => {
                    if (this.showOverWriteTaskPlan) {
                        let warningMessage = this.vari[0].NC_DISP_TASK_PLAN_OVERWRITE;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    overWriteTaskPlan = true;
                                    resolve();
                                } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                                    this.checkForTaskPlan = false;
                                    resolve();
                                }
                            });
                    } else {
                        resolve();
                    }
                });
                let promise2 = (!cleanup) ? this.saveConfigFromNcDiscrepancy() : this.$q.resolve([]);
                Promise.all([ promise1, promise2, promise3 ]).then(() => {
                    let ncLineList = angular.copy(this.ncData.nclines);
                    for (let i = 0; i < ncLineList.length; i++) {
                        ncLineList[i].ndate = this.dateToFrmtDate(ncLineList[i].ndate);
                        // ncLineList[i].ncDesc = this.removeHeadAndBodyTagsFromHTML(ncLineList[i].ncDesc);
                        // ncLineList[i].ncInvestigation = this.removeHeadAndBodyTagsFromHTML(ncLineList[i].ncInvestigation);
                        if (ncLineList[i].ncDesc) {
                            ncLineList[i].ncDesc = ncLineList[i].ncDesc.replace(new RegExp("&lt;blank&gt;", 'g'), "<blank>");
                        }
                        if (this.domain.isNcUpdating && this.ncLineItem.ncLetter == ncLineList[i].ncLetter) {
                            ncLineList[i].isLetterUpdating = "T";
                        }
                    }
                    let params = {
                        "ncLineList":        ncLineList,
                        "ncsn":              this.ncRecord.ncsn,
                        "businessUnit":      this.userData.businessUnit,
                        "loginId":           this.userData.loginId,
                        "overWriteTaskPlan": overWriteTaskPlan
                    };
                    let currentLine = lodash.cloneDeep(this.ncLineItem);
                    if (cleanup) {
                        super.saveAndCleanup(params, cleanup);
                        deferred.resolve([]);
                    } else {
                        this.domain.dispositionNeedsToBeSaved = false;
                        this.domain.savedOvrWriteTaskPlan = overWriteTaskPlan;
                        let tempLine = currentLine;
                        tempLine.ndate = this.dateToFrmtDate(tempLine.ndate);
                        let currentLineList = [];
                        currentLineList.push(tempLine);
                        let paramsForChildNc = {
                            "ncLineList":        currentLineList,
                            "ncsn":              this.ncRecord.ncsn,
                            "businessUnit":      this.userData.businessUnit,
                            "loginId":           this.userData.loginId,
                            "overWriteTaskPlan": overWriteTaskPlan
                        };
                        this.dataService.getConfirmationChildNcSavingForDiscrepancy(paramsForChildNc)
                            .then( data => {
                                if (data.data.message == "FORCE_TO_CREATE_CHILD_NC") {
                                    this.forceNavigate = true;
                                    this.setSavedDiscrepancyData();
                                    this.saveDiscrepancyData(ncLineList, overWriteTaskPlan, currentLine, notUpdateViews).then( () => {
                                        this.processChildNc();
                                        deferred.resolve([]);
                                    });
                                } else {
                                    this.saveDiscrepancyData(ncLineList, overWriteTaskPlan, currentLine, notUpdateViews).then( () => {
                                        deferred.resolve([]);
                                    });
                                }
                            });
                    }
                }).catch(() => {
                    deferred.reject([]);
                });
            });
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    saveDiscrepancyData(ncLineList, overWriteTaskPlan, currentLine, notUpdateViews) {
        return this.$q((resolve, reject) => {
            let self = this;
            let params = {
                "ncLineList":        ncLineList,
                "ncsn":              this.ncRecord.ncsn,
                "businessUnit":      this.userData.businessUnit,
                "loginId":           this.userData.loginId,
                "overWriteTaskPlan": overWriteTaskPlan
            };
            this.updateMemosTextForLetter();
            this.ncDiscrepancyService.saveNcDiscrepancy(params)
                .then(data => {
                    $log.info('Received: ', data);
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                        resolve();
                    } else {
                        if (data.ncLineC) {
                            this.ncData.nclinesCaCo = data.ncLineC;
                        }
                        let docRevision = this.getDocRevision(this.ncLineItem, data.ncLineList);

                        self.saveCustomElementsData(self.ncLineItem.ncLetter, null, null, docRevision).then(() => {
                            self.ncData.nclines = data.ncLineList;
                            self.ncLineItem = self.getNCLine(self.scope.currentNumber);
                            self.resetMemoTextFlags();
                            this.domain.lineItemUpdated = true;
                            super.ncDataWasSaved();
                            this.checkModifyNcline();
                            this.caChanged.forEach(index => {
                                if (index < self.ncData.nclines.length) {
                                    let line = self.ncData.nclines[index];
                                    let oldCaNumber = this.oldCaValues.get(index) || null;
                                    let newCaNumber = line.canumber || null;
                                    if (oldCaNumber != newCaNumber) {
                                        let params2 = {
                                            "oldCaNumber":  oldCaNumber,
                                            "oldCaSn":      null,
                                            "caNumber":     newCaNumber,
                                            "caSn":         null,
                                            "modLinkFrom":  'NC',
                                            "modLinkSn":    this.ncRecord.ncsn,
                                            "modLinkNum":   this.ncRecord.ncnumber,
                                            "isMaster":     'F',
                                            "businessUnit": this.userData.businessUnit,
                                            "loginId":      this.userData.loginId
                                        };
                                        this.ncDiscrepancyService.insertCaLinkedDocument(params2);
                                    }
                                }
                            });
                            this.caChanged.clear();
                            this.oldCaValues.clear();
                            for (let i = 0; i < this.ncData.nclines.length; i++) {
                                this.oldCaValues.set(i, this.ncData.nclines[i].canumber);
                            }
                            self.dataLoading = true;
                            this.textLoadedSet.clear();
                            this.investTextLoadedSet.clear();
                            if (!notUpdateViews) {
                                self.updateViews();
                            }
                            setTimeout(function () {
                                self.dataLoading = false;
                            }, 250);
                            if (!self.processClick) {
                                self.checkFromState();
                            }
                            if (currentLine && !this.isNullOrEmpty(currentLine.disposition) && this.checkForTaskPlan) {
                                this.checkAddTaskTemplate().then( () => {
                                    resolve();
                                });
                            } else {
                                resolve();
                            }
                        });
                    }
                });
        });
    }

    processChildNc() {
        let self = this;
        this.domain.dispositionNeedsToBeSaved = true;
        if (this.ncType.childDocType != null &&  this.ncType.childDocType != "") {
            let params = {
                "typeCode":     this.ncType.childDocType,
                "businessUnit": this.userData.businessUnit,
                "typeRev":      0
            };
            this.dataService.nonconformanceGetNcType(params)
                .then( data => {
                    $log.info( 'Received: ', data.data );
                    if ( data.data.message ) {
                        this.$state.go( 'error', { "data": data.data.message } );
                    } else {
                        this.initiateChildNC( data.data.ncType, '', this.ncType.childDocType );
                    }
                });
        } else {
            this.openNcTypeModal();
        }
    }

    getLlBomGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.ncDiscrepancyService.getLlBomGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.selectLlBom();
            }
        };
        gridConfig.onCellClick = (e) => {
            e.component.selectRows(e.key, false);
        };
        gridConfig.onSelectionChanged = (e) => {
            this.llBomModalOkEnabled = (e.selectedRowKeys.length > 0);
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.llBomListGridContainer, this.llBomListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.llBomListGridContainer, this.llBomListGenericName, gridConfig, this.vari[0], this.qyeryButton);
        };
        return gridConfig;
    }

    openLlBomModal (llBoms) {
        return this.$q((resolve, reject) => {
            this.selectLlBom = () => {
                angular.element('#LlBomList').modal('hide');
                resolve(getGridInstance(this.llBomListGridContainer).getSelectedRowKeys());
            };
            this.llBomModalOkEnabled = false;
            if (!this.llBomListGridConfig) {
                this.llBomListGridConfig = this.getLlBomGridConfig(this);
            }
            this.llBomListGridData = angular.copy(llBoms);
            angular.element('#LlBomList').modal('show');
        });
    }

    openNcTypeModal() {
        // let parentScope = this.$scope.$parent.$parent.vm;
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs( this.ncTypeListGridContainerFailChain );
        this.ncTypeListGridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.createChildNc();
            }
        };
        let typeSrClass = this.domain.isShopFloorNc ? "P" : "";
        let modLinkFrom = "NC";

        this.ncDiscrepancyService.getNcTypeList( modLinkFrom, typeSrClass )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.ncTypeListGridData = data.ncTypeList;
                    // for (let i = 0; i < this.ncTypeListGridData.length; i++) {
                    //     if (this.ncTypeListGridData[i].typeCode == this.ncRecord.ncType) {
                    //         this.ncTypeListGridData.splice(i, 1);
                    //         break;
                    //     }
                    // }
                    angular.element( '#NcTypeList' ).modal( 'show' );
                }
            } );
    }

    createChildNc () {
        let self = this;
        $log.info( 'Submit NC type' );
        let dataGrid = getGridInstance( self.ncTypeListGridContainerFailChain );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        let pass = true;

        if ( selectedRows.length > 0 ) {
            if ( self.domain.getNcData().ncRecord && self.domain.getNcData().ncRecord.ncsn ) {
                self.unlockNc( self.domain.getNcData().ncRecord.ncsn );
            }
            let ncType = selectedRows[0];
            self.domain.setSelectedListRow( null );
            self.domain.clear();
            angular.element( '#NcTypeList' ).modal( 'hide' );

            // WR-II-35481-0174.04, WR-II-35481-0174.05
            if ( self.domain.isShopFloorNc ) {
                if ( ncType.forceSerialUse == 'T' && ncType.invokeTraceControl != 'N' && self.domain.sfeWorkOrder.traceBySerialNumber == 'T' && self.domain.sfeWorkOrder.woSerialCount == 0 ) {
                    pass = false;
                    self.warningMessage = self.vari[0].NC_REQUIRES_SERIAL_NUMBERS;
                    angular.element ( '#warningMessNc' ).modal ( 'show' );
                }
            }
            if ( pass ) {
                this.initiateChildNC(ncType, ncType.typeCode + "-NEW", ncType.typeCode);
            }
        }
    }
    loadPartNumberDetails(ncRecord) {
        if (ncRecord.ncPn) {
            let params = {
                "partNumber":   ncRecord.ncPn,
                "businessUnit": this.userData.businessUnit
            };
            return this.dataService.getItemMaster(params).then(data => {
                if (data.data.itemMaster) {
                    this.partInfoFromItemMaster(ncRecord, data.data.itemMaster);
                }
            });
        } else {
            return this.$q.resolve([]);
        }
    }

    initiateChildNC( ncType, ncNumber, ncTypeCode) {
        let self = this;
        let ncsn = this.ncData.ncRecord.ncsn;
        let parentSerials = this.ncRecord.ncSerials;
        this.ncData = {};
        this.ncData.serialMaster = [];
        let newNcRecord = {
            "ncsn":                 0,
            "ncnumber":             ncNumber,
            "ncFailChain":          self.ncRecord.ncFailChain,
            "ncFailChainLvl":       self.ncRecord.ncFailChainLvl,
            "ncFactoryCode":        self.ncRecord.ncFactoryCode,
            "ncLocation":           self.ncRecord.ncLocation,
            "ncProgramcode":        self.ncRecord.ncProgramcode,
            "customerNumber":       self.ncRecord.customerNumber,
            "ncProject":            self.ncRecord.ncProject,
            "ncContract":           self.ncRecord.ncContract,
            "ncPriority":           self.ncRecord.ncPriority,
            "ncType":               ncTypeCode,
            "modLinkFrom":          'NC',
            "modLinkSn":            self.ncRecord.ncsn,
            "originatingWorkOrder": self.ncRecord.workOrder
        };
        this.ncData.ncRecord = newNcRecord;
        if (this.ncLineItem.dispPn) {
            this.ncData.ncPn = this.ncLineItem.dispPn;
            this.ncData.ncRecord.ncPn = this.ncLineItem.dispPn;
        }
        if (this.ncLineItem.dispPnSn) {
            this.ncData.ncLineDCompSerialNum = this.ncLineItem.dispPnSn;
            this.ncData.ncRecord.ncLineDCompSerialNum = this.ncLineItem.dispPnSn;
        }
        this.loadPartNumberDetails(this.ncData.ncRecord).then(() => {
            this.domain.setNcData(this.ncData);
            this.ncData.ncTypeObject = ncType;
            this.ncType = ncType;
            this.domain.setNcType(this.ncType);
            this.domain.ncTypeObject = this.ncType;
            this.domain.isNcCreateInit = true;
            this.dataService.tempNcType = this.ncType;
            this.dataService.tempNcData = this.ncData;
            this.domain.parentNcData = angular.copy(this.ncRecord);
            this.dataService.tempNcData.ncLetter = this.ncLineItem.ncLetter;
            this.dataService.tempNcData.lineNumber = this.ncLineItem.lineNumber;
            self.dataService.tempNcData.lineQty = self.ncLineItem.lineQty;
            this.dataService.childNcCreating = true;
            this.dataService.priviousState = this.$state.current.name;
            this.domain.stateToReturn = this.$state.current.name;
            this.navigateToIdentification(null, true);
        });
    }
    partInfoFromItemMaster (ncRecord, rec) {
        ncRecord.ncBuyer = rec.partBuyer;
        ncRecord.ncPn = rec.partNumber;
        ncRecord.ncPnDesc = rec.partDesc;
        ncRecord.planner = rec.partPlanner;
        /**
         * Only if there is no workorder or receiver number or PO
         */
        if (!ncRecord.workOrder && !ncRecord.ncRecNum  && !ncRecord.ncPo) {
            ncRecord.ncPnRev = rec.partRevision;
        }
        ncRecord.ncCommodity = rec.commRefNum;
        ncRecord.ncModelNumber = rec.modelNumber;
        ncRecord.ncPartCriticality = rec.partCriticalityCode;
        ncRecord.partFamily = rec.partFamily;
        ncRecord.mslLevel = rec.mslLevel;
        ncRecord.unitOfMeasure = rec.unitOfMeasure;
        ncRecord.productGroup = rec.prodGroup;
        ncRecord.productSubgroup = rec.productSubgroup;
        ncRecord.ncEndItemSn = rec.endingSerialNumber;
        ncRecord.ncDrawNum = rec.drawingNumber;
        ncRecord.ncPnCost = rec.partStdCost;
        if (ncRecord.ncQtyNc && ncRecord.ncPnCost) {
            ncRecord.partExtendedCost = ncRecord.ncPnCost * ncRecord.ncQtyNc;
        } else {
            ncRecord.partExtendedCost = null;
        }
        ncRecord.ncSerials = rec.traceBySerialNumber;
        if (rec.traceByLotCode == 'T' || rec.traceByHeatCode == 'T' || rec.traceByDateCode == 'T') {
            ncRecord.ncLotControlled = 'T';
        } else {
            ncRecord.ncLotControlled = 'F';
        }
    }
    checkFromState () {
        if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" ) {
            this.$state.go( 'app.sourceinspection.sourceresults' );
        }
        // else if ( this.siState == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult" ) {
        //     this.$state.go( 'app.shopfloorexecution.sfeipinspect.sfeipinspectresult' );
        // }
        // else if ( this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate" ) {
        //     this.$state.go( 'app.shopfloorexecution.sfetestinspect.sfetestinspectcreate' );
        // }
    }

    processToNextNcStatus (isAutoClose) {
        let self = this;
        let params = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };
        this.ncDiscrepancyService.getNextStatusAssignTo( params ).then( data => {
            if ( data.message ) {
                self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.approvalGroup && data.approvalGroup.length > 0 ) {
                    self.nextStatusAssignee = data.approvalGroup;
                    if ( self.nextStatusAssignee === self.nextStatusAssignee.toLowerCase() ) {
                        self.ncRecord.ncWhoResp = self.nextStatusAssignee;
                        self.processToNextStatus(isAutoClose);
                    } else {
                        params = {
                            "businessUnit":  self.userData.businessUnit,
                            "approvalGroup": self.nextStatusAssignee
                        };
                        self.ncDiscrepancyService.getApprovalData( params )
                            .then( result => {
                                if ( result.message ) {
                                    self.messageDialogBoxService.show(result.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    self.loginIdGridData = result.loginIdList;
                                    if ( self.loginIdGridData && self.loginIdGridData.length > 0 ) {
                                        self.loginIdGridConfig = self.getLoginIdGridConfig();
                                        angular.element( '#loginIdModal' ).modal( 'show' );
                                    } else {
                                        self.ncRecord.ncWhoResp = result.approvalGroup;
                                        self.processToNextStatus(isAutoClose);
                                    }
                                }
                            } );
                    }
                } else {
                    self.processToNextStatus(isAutoClose);
                }
            }
        } );
    }

    loginIdModalClickOk () {
        this.ncRecord.ncWhoResp = this.assignToTemp;
        angular.element( '#loginIdModal' ).modal( 'hide' );
        this.processToNextStatus();
    }

    loginIdModalClickCancel () {
        this.assignToTemp = null;
        angular.element( '#loginIdModal' ).modal( 'hide' );
    }

    processToNextStatus (isAutoClose) {
        let self = this;
        let params = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation ? this.ncRecord.ncLocation : "",
            "loginId":                    this.userData.loginId,
            "ncWhoResp":                  this.ncRecord.ncWhoResp,
            "userAcceptedAllWarnings":    this.acceptedWarning,
            "autoClose":                  isAutoClose
        };
        this.ncDiscrepancyService.processToNextNcStatus( params )
            .then( data =>{
                if ( data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    if (data.message == "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                        this.warningMessage = this.vari[0].DISPOSITION_PREVENT_CLOSURE_ON_WCL;
                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.acceptedWarning = true;
                                this.processToNextStatus(isAutoClose);
                            }
                        });
                    } else if (data.message && data.message.includes(self.vari[0].A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                        self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.message && data.message == "RESPONSIBLE_USER_REQUIRED") {
                        let warningMessage = this.vari[0].RESPONSIBLE_USER_REQUIRED;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                                setTimeout(() => {
                                    $('#responsibleUser').focus();
                                }, 500);
                            }
                        });
                    } else if (data.message && data.message == "RESPONSIBLE_USER_INVALID") {
                        let warningMessage = this.vari[0].RESPONSIBLE_USER_INVALID;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.acceptedWarning = true;
                                this.processToNextStatus(isAutoClose);
                            } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                                setTimeout(() => {
                                    $('#responsibleUser').focus();
                                }, 500);
                            }
                        });
                    } else {
                        let warningMessage = self.vari[0][data.message];
                        if ( !warningMessage ) {
                            warningMessage = self.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                        }
                        self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.ncScope.$emit("SET_WARNING_MESS", this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED);
                        angular.element('#warningMess').modal('show');
                    }
                    if ( data.isCreateApprovalGroup ) {
                        self.domain.findFormLoaded.reassign = true;
                        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                            self.isCreateApprovalGroup = data.isCreateApprovalGroup;
                            let supplierRestObj = self.getRestrictSupplierParamInfoObj(self, self.ncRecord.ncSupplier, self.ncRecord.siteCode, self.domain.supplierRestrictionObj.supplierRestricted, true, true);
                            openPersonApprovalGroupModal( self, "NC_APPROVALS", false, false, supplierRestObj);
                        }, 0);
                    } else {
                        let reqParams = {
                            "ncnumber":       data.ncRecord.ncnumber,
                            "loginId":        self.userData.loginId,
                            "businessUnit":   self.userData.businessUnit,
                            "ncsn":           data.ncRecord.ncsn,
                            "siteCode":       data.ncRecord.siteCode,
                            "supplierNumber": data.ncRecord.ncSupplier,
                            "securityGroups": self.userData.securityGroups
                        };
                        self.ncDiscrepancyService.getNcRecord( reqParams )
                            .then( ncData => {
                                if ( ncData.message ) {
                                    self.messageDialogBoxService.show(ncData.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    self.domain.setNcData( ncData );
                                    self.ncRecord = ncData.ncRecord;
                                    self.updateNcLineItem();
                                    self.updateWithNcRecord(self.ncRecord);
                                    // this.eraseRedBorders();
                                    self.domain.setHighestLetter( self.scope.letterHighest );
                                    if ( self.ncRecord.ncStatus == 'SPR' || self.ncRecord.ncStatus == 'WPD' ) {
                                        this.clearSelectedLetterAndLine();
                                        // this.$state.go('app.nonconformance.ncdiscrepancy', {}, {reload: true});
                                        let isAutoDisplayPopup75 = self.ncType ? (self.ncType.frcDsplyPrePop == 'T' && self.ncRecord.ncStatus == 'WPD' && self.ncType.typePrePopup == 75) : false;
                                        super.navigateToPage( 'ncdiscrepancy', { "autoDisplayPopup75": isAutoDisplayPopup75 }, true );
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
        $log.info ( 'changeState from ' + this.ncRecord.ncStatus );
        this.clearSelectedLetterAndLine();
        if ( this.ncRecord.ncStatus == 'WCA' ) {
            // this.$state.go('app.nonconformance.nccausecorrectiveaction');
            super.navigateToPage( 'nccausecorrectiveaction' );
        } else if ( this.ncRecord.ncStatus == 'WD' && this.ncPwAdmin.allowViewWdPriorToWcl == 'F' ) {
            super.navigateToPage( 'ncidentification' );
        } else if ( this.ncRecord.ncStatus == 'WD' ) {
            // this.$state.go('app.nonconformance.ncdisposition');
            super.navigateToPage( 'ncdisposition' );
        } else if ( this.ncRecord.ncStatus == 'WA' ) {
            // this.$state.go('app.nonconformance.ncdiscrepancy', {}, {reload: true});
            super.navigateToPage( 'ncapprovals', {}, true );
        } else if ( this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS' ) {
            // this.$state.go('app.nonconformance.ncclosure');
            super.navigateToPage( 'ncclosure' );
        }
    }

    setActiveRecord ( index ) {
        this.scope.currentNumber = index;
        this.userClickedOkayForNcDescWarning = [];
        this.userClickedOkayForNcInvestWarning = [];

        //Adding in screen view only flag for onNotificationArrived not setting child variables.
        if (this.domain.lockedByOther) {
            this.setScreenViewOnly(false);
        }

        // No need to hit the server if we can't edit the data
        if ( this.isStatusViewOnly ) {
            this.ncLineItem = this.getNCLine( index );
            this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
            this.domain.currentSelectedLine = "";
            this.loadCustomElementsData(this.ncLineItem.ncLetter);
            this.checkModifyNcline();
            this.getAllocatedBasedOnLetter();
            this.getChildNc();
        } else {
            // this.saveDataWhenNavigateLatters().then(data => {
            //this.validateNclinesData( () => {
            this.saveData(null, true, true).then( () => {
                this.ncLineItem = this.getNCLine( index );
                this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
                this.domain.currentSelectedLine = "";
                this.loadCustomElementsData(this.ncLineItem.ncLetter);
                this.checkModifyNcline();
                this.getAllocatedBasedOnLetter();
                this.getChildNc();
            } ).catch(() => {
            });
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
            this.messageDialogBoxService.show("MAX_NC_LINES", this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.dataModified();

        //this.validateNclinesData().then( () => {
        this.saveData().then( () => {
            this.addLine();
        } ).catch(() => {
        });
        //}, () => {
        //} );
    }

    canDeleteLetter () {
        return this.canEditThisStatus && this.scope.currentNumber > -1 && !this.readOnlyForSupplierRestrictedUser;
    }

    handleDefaultDiscrepanyDesc(discrepancyDesc) {
        let params = {
            "shortDesc":    discrepancyDesc,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        return this.ncDiscrepancyService.getStandardDispositionList(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMessNcDiscrep').modal('show');
                } else {
                    let dispositionDataListGridData = data.dispositionRecordList;
                    return this.getStandardDispoMemoText(dispositionDataListGridData[0])
                        .then(() => {
                            this.actuallyAppendStandardDispo('R').then(()=>{
                                if (this.autoAssignSerial) {
                                    this.closeAllocateDeallocate();
                                }
                            });
                        });
                }
            });
    }

    addLine () {
        this.scope.currentNumber = this.scope.currentNumber != -1 ? this.getNumberFromLetter( this.scope.letterHighest ) + 1 : 0;
        let lineQty = this.getLineQtyBasedOnTraceability();
        this.ncLineItem =
            {
                "ncsn":                       this.ncRecord.ncsn,
                "ncLetter":                   this.getLetterFromNumber( this.scope.currentNumber ),
                "lineQty":                    lineQty,
                "causeCode":                  '',
                "disposition":                '',
                "defectCode":                 '',
                "nclineMtsn":                 0,
                "loginid":                    null,
                "ndate":                      null,
                "canumber":                   '',
                "ncLetterOrd":                0,
                "popupComplete":              'F',
                "defectQty":                  lineQty,
                "attachmentGrp":              0,
                "businessUnit":               this.userData.businessUnit,
                "defectLocation":             '',
                "complainCode":               '',
                "revision":                   1,
                "isTextRevised":              'F',
                "dispPn":                     '',
                "dispPnSn":                   '',
                "childDocNcsn":               0,
                "processCode":                '',
                "isPopupRevised":             'F',
                "isAttachmentRevised":        'F',
                "detailTaskPlanReq":          'F',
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
                "ncDesc":                     '',
                "ncInvestigation":            '',
                "responsibleUser":            null
            };
        if ( this.ncType.autofillNcdescWithSummary == 'T' && this.ncLineItem.ncLetter == 'A' ) {
            this.ncLineItem.ncDesc = angular.copy(this.ncRecord.ncSummary);
            this.ncLineItem.isTextRevised = 'T';
            this.ncLineItem.addLineAuto = true;
        }
        if ( this.ncType.autofillNcdescWithSummary == 'T' && this.ncLineItem.defectCode != '' ) {
            this.getDefectCodeDesc();
        }

        if (this.shouldLoadDefaultDiscrepancyText()) {
            this.handleDefaultDiscrepanyDesc(this.ncType.discrepancyDesc);
        }

        if ( this.ncType.forceCcPre ) {
            this.ncLineItem.causeCode = this.ncType.forceCcPre;
        }
        if ( this.ncType.forceDisPre ) {
            this.ncLineItem.disposition = this.ncType.forceDisPre;
        }
        if ( this.ncType.forceProcessPre ) {
            this.ncLineItem.processCode = this.ncType.forceProcessPre;
        }
        this.causeCommentsModel = "";
        this.caCommentsModel = "";
        this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
        this.domain.currentSelectedLine = "";
        this.ncData.nclines.push( this.ncLineItem );
        this.scope.letterHighest = this.ncLineItem.ncLetter;
        this.customElementData = {};
        this.loadCustomElementsData(this.ncLineItem.ncLetter);
        this.checkModifyNcline();
        this.getAllocatedBasedOnLetter();
        this.updateViews();
        this.creatingNC = false;
        this.domain.isNcUpdating = true;
    }

    shouldLoadDefaultDiscrepancyText () {
        return this.ncType && this.ncType.discrepancyDesc
            && ((!this.isNullOrEmpty(this.ncData.modLinkSn) && this.ncLineItem.ncDesc == "")
            || this.isNullOrEmpty(this.ncData.modLinkSn));
    }

    getLineQtyBasedOnTraceability() {
        if (this.creatingNC) {
            if ( this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F' && this.ncRecord.ncQtyNc == 1) {
                return 1;
            }
        }
        return 0;
    }

    getDefectCodeDesc() {
        for (var i = 0; i < this.ncData.ncDefectCodes.length; i++) {
            if (this.ncData.ncDefectCodes[i].defectCode == this.ncLineItem.defectCode) {
                this.ncLineItem.ncDesc = ( this.ncLineItem.ncDesc || '' ) + '\n' + ( this.ncData.ncDefectCodes[i].defLongDesc || '' );
            }
        }
        this.ncLineItem.isTextRevised = 'T';
    }

    getCauseCodeDesc() {
        for (var i = 0; i < this.ncData.ncCauseCodes.length; i++) {
            if (this.ncData.ncCauseCodes[i].causeCode == this.ncLineItem.causeCode) {
                this.ncLineItem.causeCodeDescription = ( this.ncLineItem.causeCodeDescription || '' ) + '\n' + ( this.ncData.ncCauseCodes[i].causeLongDesc || '' );
            }
        }
        this.ncLineItem.isTextRevised = 'T';
    }

    clickDelete () {
        $log.info( 'clickDelete' );
        if ( this.scope.currentNumber != this.getNumberFromLetter( this.scope.letterHighest ) ) {
            this.messageDialogBoxService.show("LETTER_DELETE_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        for ( let nclineD of this.ncData.nclinesD ) {
            if ( this.ncLineItem.ncLetter === nclineD.ncLetter ) {
                this.messageDialogBoxService.show("NC_MATCHING_DISCREPANCY_LETTER", this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        if ( this.scope.currentNumber > -1 ) {
            this.messageDialogBoxService.show("YOU_ARE_DELETING_AN_ITEM_FROM_THIS_NONCONFORMANCE", this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.dataModified();
                        this.ncData.nclines.splice( this.scope.currentNumber, 1 );
                        if ( this.scope.currentNumber > 0 ) {
                            this.scope.currentNumber--;
                        }
                        this.ncLineItem = this.getNCLine( this.scope.currentNumber );
                        this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
                        this.domain.currentSelectedLine = "";
                        this.loadCustomElementsData(this.ncLineItem.ncLetter);
                        this.scope.letterHighest = this.getHighestNCLine().ncLetter ? this.getHighestNCLine().ncLetter : '';
                        this.checkModifyNcline();
                        this.updateViews();
                        this.saveData(false, false);
                        this.serialAssignGridData = [];
                        this.getAllocatedBasedOnLetter();
                        this.enableDisableFields();
                    }
                });
        }
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.ncLineItem = this.ncData.nclines[this.scope.currentNumber] = jQuery.extend( true, {}, this.ncLineItemOrig );
        this.loadCustomElementsData(this.ncLineItem.ncLetter);
        this.checkModifyNcline();
        this.updateViews();
        this.getChildNc();
        this.disableCaGenerate();
    }

    checkModifyNcline() {
        if (this.ncLineItem) {
            this.hasDependency = true;
            this.enableDisableFields();
            let params = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit,
                "ncLetter":     this.ncLineItem.ncLetter
            };
            this.ncDiscrepancyService.checkModifyNcline(params).then(data => {
                this.hasDependency = !data.modifiable;
                this.enableDisableFields();
                this.disableCaGenerate();
            });
        } else {
            setTimeout(() => this.checkModifyNcline(), 0);
        }
    }

    getNCLine ( index ) {
        // this.resetMemoTextFlags();
        if ( index > -1 ) {
            if ( this.ncData.nclines && this.ncData.nclines.length > 0 ) {
                this.scope.currentNumber = index;
                if (index >= this.ncData.nclines.length) {
                    console.log(`currentNumber ${index} out of range!`);
                }
                return this.ncData.nclines[index];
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

    getHighestNCLine () {
        if ( this.ncData.nclines && this.ncData.nclines.length > 0 ) {
            let largestNCLineIndex = 0;
            for ( let i = 0; i < this.ncData.nclines.length; i++ ) {
                if ( this.getNumberFromLetter( this.ncData.nclines[i].ncLetter ) > this.getNumberFromLetter( this.ncData.nclines[largestNCLineIndex].ncLetter ) ) {
                    largestNCLineIndex = i;
                }
            }
            return this.ncData.nclines[largestNCLineIndex];
        }
        return {};
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.ncLineItemOrig = jQuery.extend( true, {}, this.ncLineItem );
        // this.formatDate();
        this.enableDisableTaskPlanButton();
        this.populateCodes();
        let defectPromise = this.loadDefectCodes();

        this.discrepancyAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrp;
        this.investigationAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrpInvestigation;
        let memoPromise = this.loadMemosForLine( this.scope.currentNumber );
        Promise.all([ defectPromise, memoPromise ]).then(() => {
            this.assignViewDataSources( this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.popupView, this.childView );
        });
    }

    updateMemosTextForLetter () {
        for ( let i = 0; i < this.ncData.nclines.length; i++ ) {
            if ( this.ncData.nclines[i].isTextRevised == 'T' ) {
                this.domain.setMemoText( this.ncData.nclines[i].nclineMtsn, this.ncData.nclines[i].ncDesc );
            }
            if ( this.ncData.nclines[i].isInvestTextRevised == 'T' ) {
                this.domain.setMemoText( this.ncData.nclines[i].investigationMtsn, this.ncData.nclines[i].ncInvestigation );
            }
        }
    }

    loadMemosForLine ( lineIndex ) {
        var deferred = this.$q.defer();
        if ( lineIndex > -1 && this.ncData.nclines.length > lineIndex ) {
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
            // Nonconformance Description
            let memoTextReqDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         this.ncData.nclines[lineIndex].nclineMtsn,
                "businessUnit": this.userData.businessUnit
            };

            // if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            if (this.ncData.nclines[lineIndex].isTextRevised !== 'T') {
                let memoText = this.domain.getMemoText( memoTextReqDto.mtsn );

                if ( this.ncData.nclines[lineIndex].nclineMtsn !== 0 && memoText != null ) {
                    this.ncData.nclines[lineIndex].ncDesc = memoText;
                    deferred.resolve( [] );
                } else {
                    return this.ncDiscrepancyService.getMemoText( memoTextReqDto )
                        .then( data => {
                            if ( data && data.text !== null && data.text !== "" ) {
                                if ( data.memoHtml ) {
                                    data.memoHtml =  data.memoHtml.replace(new RegExp("<blank>", 'g'), "&lt;blank&gt;");
                                }
                                this.ncData.nclines[lineIndex].ncDesc = data.memoHtml;
                                this.domain.setMemoText( memoTextReqDto.mtsn, data.memoHtml );
                            }
                            deferred.resolve( [] );
                        } );
                }
            } else {
                if ( !this.creatingNC ) {
                    if ( this.ncType.autofillNcdescWithSummary == 'T' && this.ncLineItem.ncLetter == 'A' && !this.ncData.nclines[lineIndex].ncDesc) {
                        this.ncData.nclines[lineIndex].ncDesc = this.ncRecord.ncSummary;
                        this.ncData.nclines[lineIndex].isTextRevised = 'T';
                    }
                    // } else {
                    //     this.ncData.nclines[lineIndex].ncDesc = '';
                    // }
                } else {
                    this.ncData.nclines[lineIndex].ncDesc = this.ncLineItem.ncDesc ? this.ncLineItem.ncDesc : '';
                }
                deferred.resolve( [] );
            }
        } else {
            if ( this.ncData.nclines[lineIndex].nclineMtsn == 0 ) {
                this.ncData.nclines[lineIndex].ncDesc = this.ncLineItem.ncDesc ? this.ncLineItem.ncDesc : '';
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
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         this.ncData.nclines[lineIndex].investigationMtsn,
                "businessUnit": this.userData.businessUnit
            };

            // if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            if (this.ncData.nclines[lineIndex].isInvestTextRevised !== 'T' && memoTextReqDto.mtsn && memoTextReqDto.mtsn != 0) {
                let memoText = this.domain.getMemoText( memoTextReqDto.mtsn );

                if ( memoText != null ) {
                    if ( memoText !== "" ) {
                        this.ncData.nclines[lineIndex].ncInvestigation = memoText;
                    }
                    deferred.resolve( [] );
                } else {
                    return this.ncDiscrepancyService.getMemoText( memoTextReqDto )
                        .then( data => {
                            if ( data && data.text !== null && data.text !== "" ) {
                                this.ncData.nclines[lineIndex].ncInvestigation = data.memoHtml;
                                this.domain.setMemoText( memoTextReqDto.mtsn, data.memoHtml );
                            }
                            deferred.resolve( [] );
                        } );
                }
            } else {
                // if ( !this.creatingNC && this.ncData.nclines[lineIndex].ncInvestigation === null ) {
                //     this.ncData.nclines[lineIndex].ncInvestigation = '';
                // }
                deferred.resolve( [] );
            }
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    saveDiscrepancyAttachments ( attachmentGrp ) {
        this.ncLineItem.attachmentGrp = attachmentGrp;
        this.ncLineItem.isAttachmentRevised = 'T';
        this.dataModified();
    }

    saveInvestigationAttachments ( attachmentGrp ) {
        this.ncLineItem.attachmentGrpInvestigation = attachmentGrp;
        this.ncLineItem.isInvestAttachmentRevised = 'T';
        this.dataModified();
    }

    updateDiscrepancyText () {
        this.ncLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    updateInvestigationText () {
        this.ncLineItem.isInvestTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        if ( this.ncData.nclines ) {
            for ( let i = 0; i < this.ncData.nclines.length; i++ ) {
                this.ncData.nclines[i].isTextRevised = this.ncData.nclines[i].addLineAuto ? this.ncData.nclines[i].isTextRevised : 'F';
                this.ncData.nclines[i].isAttachmentRevised = 'F';
                this.ncData.nclines[i].isInvestTextRevised = 'F';
                this.ncData.nclines[i].isInvestAttachmentRevised = 'F';
                this.ncData.nclines[i].addLineAuto = false;
            }
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly (canEditThisStatus) {
        this.setIsStatusViewOnly( true, canEditThisStatus );
        this.discrepancyAttachSettings.isViewOnly = true;
        this.standardDispoAttachSettings.isViewOnly = true;
        this.investigationAttachSettings.isViewOnly = true;
        $('#ncDesc').attr('contenteditable', false);
        $('#ncInvestigation').attr('contenteditable', false);
        setTimeout(()=>{
            if (this.customDataDivArray) {
                this.customDataDivArray.map(e =>{
                    $("#" + e).attr('contenteditable', false);
                });
            }
        });
        let combinedArrayOfAllSection = [ this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.popupView, this.childView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
        this.isQtyReadOnly = true;
    }

    setIsStatusViewOnly ( disabled, canEditThisStatus ) {
        if (!canEditThisStatus) {
            this.isStatusViewOnly = disabled;
        }
        this.domain.setProcessEnabled( !disabled );
        if (this.isStatusViewOnly) {
            if (this.ncRecord && this.ncRecord.ncsn > 0) {
                super.unlockNc(this.ncRecord.ncsn);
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
        let supplierRestrictionReadOnlyPromise = this.setReadOnlyFlagForSupplierRestrictedUser();
        Promise.all( [ loadCustomElementPromise, supplierRestrictionReadOnlyPromise ] ).then( () => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     this.ncType.typeCode,
                "typeRev":      this.ncType.typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout( params ).then( result =>{
                if ( result && angular.isString( result.layoutObject ) ) {
                    let uiLayoutObj = angular.fromJson( result.layoutObject );
                    if ( uiLayoutObj ) {
                        $log.info( "Loading custom layout from server" );
                        let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.subAssyView, uiLayoutObj.standardView, uiLayoutObj.NCDrawerView, uiLayoutObj.popupView, uiLayoutObj.childView ] );
                        let allDefaultElements = super.createAndLoadLookUpMap( [ this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.popupView, this.childView ] );
                        if ( uiLayoutObj.generalView ) {
                            this.generalView = this.mergeUiLayout( uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.subAssyView ) {
                            this.subAssyView = this.mergeUiLayout( uiLayoutObj.subAssyView, this.subAssyView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.standardView ) {
                            this.standardView = this.mergeUiLayout( uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.NCDrawerView ) {
                            this.NCDrawerView = this.mergeUiLayout( uiLayoutObj.NCDrawerView, this.NCDrawerView, allSavedElements, allDefaultElements );
                            this.originalNCDrawerView = [];
                            this.NCDrawerView.forEach(drawerRecord => {
                                this.originalNCDrawerView.push(drawerRecord);
                            });
                        }
                        if ( uiLayoutObj.popupView ) {
                            this.popupView = this.mergeUiLayout( uiLayoutObj.popupView, this.popupView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.childView ) {
                            this.childView = this.mergeUiLayout( uiLayoutObj.childView, this.childView, allSavedElements, allDefaultElements );
                        }
                    }
                } else {
                    $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + this.ncType.typeCode );
                    if ( result && result.message ) {
                        $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                }
                this.assignViewDataSources( this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.popupView, this.childView );
                let combinedArrayOfAllSection = [ this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.popupView, this.childView ];
                this.disableIconsForViewOnlyUsers(combinedArrayOfAllSection);
                this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
                this.resetMemoTextFlags();
                super.setHeaderInfo( this.ncRecord, this.parentScope );
                if ( this.isFromNcUIConfig ) {
                    this.setScreenViewOnly( true );
                    this.scope.letterHighest = '';
                    this.isPopup75ModalReadOnly =  true;
                } else {
                    let usrStatEdit;
                    switch (this.ncRecord.ncStatus) {
                        case "NEW":
                            usrStatEdit = this.screenPermNew ? true : false;
                            this.canEditThisStatus = usrStatEdit;
                            break;
                        case "SPR":
                            usrStatEdit = this.screenPermSpr ? true : false;
                            this.canEditThisStatus = usrStatEdit;
                            break;
                        case "WPD":
                            usrStatEdit = this.screenPermWpd ? true : false;
                            this.canEditThisStatus = usrStatEdit;
                            break;
                        default:
                            usrStatEdit = true;
                            this.canEditThisStatus = false;
                            break;
                    }
                    this.userCanEdit = ( this.domain.userHasEditAccess && usrStatEdit && this.ncRecord && this.ncRecord.ncStatus && !this.ncData.recordAlreadyLocked && this.domain.relatedNcTypeAllowsEdit );
                    this.canEditWithoutReverse = false;
                    if ( this.userCanEdit ) {
                        if ( !this.canEditThisStatus ) {
                            switch ( this.ncRecord.ncStatus ) {
                                case "VD":
                                    this.canEditWithoutReverse = false;
                                    break;
                                case "CLS":
                                    this.canEditWithoutReverse = ( this.ncPwAdmin.alwEditWoRevCls == 'T' ) ? true : false;
                                    break;
                                default:
                                    this.canEditWithoutReverse = ( this.ncPwAdmin.alwEditWoRev == 'T' ) ? true : false;
                            }
                        }
                    }
                    let canEditThisStatus = usrStatEdit && this.canEditWithoutReverse;
                    if ( !this.userCanEdit || !this.canEditThisStatus || (this.domain.isNCOnHold()) || this.readOnlyForSupplierRestrictedUser ) {
                        this.setScreenViewOnly(canEditThisStatus);
                    }

                    this.isPopup75ModalReadOnly = !this.domain.userHasEditAccess || !this.canEditThisStatus || !this.ncRecord || !this.ncRecord.ncStatus || this.ncData.recordAlreadyLocked
                    || ( this.userData.restrictSupplier && !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, this.ncRecord.ncWhoResp, this.enums.MODULE_NAME.NC ) )
                    || (this.domain.isNCOnHold())
                    || (this.ncRecord.ncStatus == "NEW" || this.ncRecord.ncStatus == "SPR" || this.ncRecord.ncStatus == "WCA" || this.ncRecord.ncStatus == "CLS"
                    || ((this.ncRecord.ncStatus == "WD" || this.ncRecord.ncStatus == "WA" || this.ncRecord.ncStatus == "WCL") && (this.ncPwAdmin.alwEditWoRev == 'F' || this.ncType.editPopupWoReverseWpd == 'F'))
                    || !this.domain.relatedNcTypeAllowsEdit);
                    if (this.$stateParams.autoDisplayPopup75) {
                        this.openPopup75();
                    }
                }
                this.enableDisableFields();
                this.disableCaGenerate();

                //Auto add letter if not letter exist and user has permission to create a letter
                if ( this.objectIsEmpty( this.ncLineItem ) ) {
                    //Create one if no letter exist
                    this.scope.currentNumber = -1;
                    if (this.canEditThisStatus && this.ncRecord && this.ncRecord.ncStatus != 'VD') {
                        this.creatingNC = true;
                        this.clickAdd();
                    }
                }

                if (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly()) {
                    this.setScreenViewOnly(false);
                    this.canEditThisStatus = false;
                }

                if (this.ncRecord && this.ncRecord.ncsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.ncRecord.ncsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else if (data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly(false);
                                if (data.lockedBy != this.userData.loginId) {
                                    let warningMessage = this.generateRecordLockInfoMessage(data);
                                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                if (this.notificationService) {
                                    this.notificationService.subscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                                }
                            }
                        }
                    });
                }
                if ( this.isFromNcUIConfig ) {
                    this.uiConfigSetup(); //Only for NcType maintenance
                } else if (this.ncLineItem) {
                    this.loadCustomElementsData(this.ncLineItem.ncLetter);
                }
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                this.expendOrHideSubAssyPanel();
            } );
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.subAssyView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.popupView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.childView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    validatePartNum () {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        if ( ncType.dispPnValidate == "V" ) {
            let params = {
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "partNumber":         this.ncLineItem.dispPn
            };
            this.ncDiscrepancyService.validatePartNum( params )
                .then( data =>{
                    if ( data.message ) {
                        this.lookUpUIElementById.dispPn.drawRedBorder = true;
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } );
        }
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        // this.saveNcType().then( success => {
        //     if (success) {
        this.domain.setNcType(this.nctypesetupdomain.ncType);
        this.domain.ncTypeObject = this.nctypesetupdomain.ncType;
        this.ncType = this.domain.ncData.ncTypeObject ? this.domain.ncData.ncTypeObject : this.domain.getNcType();
        this.updateRecordsToElementsRelation();
        let ncType = this.ncType.typeCode;
        let typeRev = this.ncType.typeRev;
        let generalView = this.getViewWithoutDataSources( this.generalView );
        let subAssyView = this.getViewWithoutDataSources( this.subAssyView );
        let standardView = this.getViewWithoutDataSources( this.standardView );
        let NCDrawerView = this.getViewWithoutDataSources( this.NCDrawerView );
        let popupView = this.getViewWithoutDataSources( this.popupView );
        let childView = this.getViewWithoutDataSources( this.childView );
        let uiLayout = { "generalView": generalView, "subAssyView": subAssyView, "standardView": standardView, "NCDrawerView": NCDrawerView, "popupView": popupView, "childView": childView };
        let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     ncType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result =>{
            if ( result.message ) {
                let warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } );
        //     }
        // });
    }

    allocatedDeallocate () {
        angular.element( "#allocateDeallocate" ).modal( 'show' );
        this.serialsMovedToAssignedList = [];
        this.serialsMovedToUnAssignedList = [];
        this.origAssignGridData = angular.copy(this.assignGridData);
        this.origTraceGridData = angular.copy(this.traceGridData);
        this.traceGridConfig = this.getTraceGridConfig();
        this.assignGridConfig = this.getAssignGridConfig();
        getGridInstance(this.traceGridContainer).refresh();
        getGridInstance(this.assignGridContainer).refresh();
    }

    clickAllocateDeallocateModalSave() {
        this.deleteNcSerialCreate(this.serialsMovedToUnAssignedList).then(() => {
            this.insertNcSerialCreate(this.serialsMovedToAssignedList, true);
        });
    }

    closeAllocateDeallocate () {
        //this.validateNclinesData( () => {
        this.saveData(false, false);
        //}, () => {
        //} );
    }

    getSerialAssignGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncDiscrepancyService.getSerialAssignGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            var dataGrid = getGridInstance(this.serialAssignGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig.onCellClick = (e) => {
            if (e.data && (this.isQtyReadOnly || this.ncRecord.ncSerials == 'T') ) {
                e.component.columnOption("quantity", "allowEditing", false);
            } else if ( e.data) {
                e.component.columnOption("quantity", "allowEditing", true);
            } else {
                e.component.columnOption("quantity", "allowEditing", false);
            }
            e.component.columnOption("serialNumber", "allowEditing", false);
            e.component.columnOption("lotCode", "allowEditing", false);
            e.component.columnOption("heatCode", "allowEditing", false);
            e.component.columnOption("dateCode", "allowEditing", false);

            let recIndex = this.serialAssignGridData.indexOf(e.data);
            e.component.selectRowsByIndexes(recIndex);
        };

        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
            e.cancel = true;
            if (!e.newData.quantity || e.newData.quantity < 1) {
                this.messageDialogBoxService.show(this.vari[0].QUANTITY_CANNOT_BE_LESS_THAN_OR_EQUAL_TO_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK);
                e.component.cancelEditData();
                this.qtyError = true;
                return;
            } else if (e.newData.quantity > this.ncRecord.ncQtyNc) {
                this.messageDialogBoxService.show(this.vari[0].QUANTITY_NC_FOR_DEFECT_LINE_CANNOT_EXCEED_THE_TOTAL_NONCONFORMING_FOR_THE_DOCUMENT, this.enums.MESSAGE_DIALOG_BOX.OK);
                e.component.cancelEditData();
                this.qtyError = true;
                return;
            } else {
                this.qtyError = false;
                e.cancel = false;
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            this.saveCancelQtyDisable = false;
            // this.dataModified();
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
        this.saveCancelQtyDisable = true;
        this.qtyError = false;
        this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        this.serialAssignGridData = [];
    }

    /* Trace grid */
    getTraceGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncDiscrepancyService.getTraceGridColumns( this.vari[0] );
        gridConfig.height = 400;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClickForTrace', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setDataToGlobalVar( e );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.setDataToGlobalVar( e );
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
        gridConfig.columns = this.ncDiscrepancyService.getAssignGridColumns( this.vari[0] );
        gridConfig.height = 400;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClickForAssign', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setDataToGlobalVar( e );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.setDataToGlobalVar( e );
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
        this.serialsMovedToAssignedList.push(...this.moveData);
        this.getTransSn(this.moveData);
        //remove the serial from unassigned list as it is now moved to assigned list
        this.serialsMovedToUnAssignedList = this.serialsMovedToUnAssignedList.filter(record => !this.moveDataTransSn.includes(record.ncTransactSn));
        //Move row from trace grid to assign grid
        this.moveSerialAssignRow(this.traceGridData, this.assignGridData, this.moveData);
    }

    moveAssignToTrace () {
        this.getTransSn(this.moveData);
        if (this.ncSerialDispList && this.ncSerialDispList.length > 0 && this.moveData && this.moveData.length > 0) {
            for (let k = 0; k < this.ncSerialDispList.length; k++) {
                if ( this.moveDataTransSn.includes(this.ncSerialDispList[k].ncTransactSn)) {
                    this.messageDialogBoxService.show("TRACEABILITY_ALLOCATED_TO_SERIAL_NC_LETTER", this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
            }
        }
        this.serialsMovedToUnAssignedList.push(...this.moveData);
        //remove the serial from assigned list as it is now moved to unassigned list
        this.serialsMovedToAssignedList = this.serialsMovedToAssignedList.filter(record => !this.moveDataTransSn.includes(record.ncTransactSn));
        //Move row from assign grid to trace grid
        this.moveSerialAssignRow(this.assignGridData, this.traceGridData, this.moveData);
    }

    moveSerialAssignRow(fromGrid, toGrid, serialRows) {
        if (serialRows && serialRows.length > 0 && fromGrid && fromGrid.length > 0 && toGrid) {
            let selectedTransactSns = serialRows.map(serialRecord => serialRecord.ncTransactSn);
            let toBeRemovedSerialRows = fromGrid.filter(serialRecord => selectedTransactSns.includes(serialRecord.ncTransactSn));
            this.removedSerialAssignRowsFromGrid(fromGrid, toBeRemovedSerialRows);
            toGrid.push(...toBeRemovedSerialRows);
        }
    }

    removedSerialAssignRowsFromGrid(gridData, toBeRemovedSerialRows) {
        if (toBeRemovedSerialRows && toBeRemovedSerialRows.length > 0 && gridData && gridData.length > 0) {
            toBeRemovedSerialRows.forEach(serialRow => {
                gridData.splice(gridData.findIndex(record => record.ncTransactSn == serialRow.ncTransactSn), 1);
            });
        }
    }

    clickAllocateDeallocateModalCancel() {
        this.assignGridData = angular.copy(this.origAssignGridData);
        this.traceGridData = angular.copy(this.origTraceGridData);
    }

    getTransSn(selectedRowData) {
        this.moveDataTransSn = selectedRowData ? selectedRowData.map(function (snElement) {
            return snElement.ncTransactSn;
        }) : [];
    }

    loadAllocateDeallocateTrace ( ncSerialMasterListBasedOnLetterForTrace ) {
        this.traceGridData = [];
        this.createSerialAssignDataAndPushToGrid(this.traceGridData, ncSerialMasterListBasedOnLetterForTrace);
    }

    loadAllocateDeallocateAssign ( ncSerialMasterListBasedOnLetterForAssign ) {
        this.assignGridData = [];
        this.createSerialAssignDataAndPushToGrid(this.assignGridData, ncSerialMasterListBasedOnLetterForAssign);
        this.serialAssignGridData = angular.copy(this.assignGridData);
        this.originalSerialAssignGridData = angular.copy(this.serialAssignGridData);
    }

    createSerialAssignDataAndPushToGrid(gridData, ncSerialMasterList) {
        if ( ncSerialMasterList ) {
            for ( var i = 0; i < ncSerialMasterList.length; i++ ) {
                let element = {
                    "ncsn":         ncSerialMasterList[i].ncsn,
                    "ncLetter":     this.ncLineItem.ncLetter,
                    "serialNumber": ncSerialMasterList[i].sn,
                    "lotCode":      ncSerialMasterList[i].lotCode,
                    "dateCode":     ncSerialMasterList[i].dateCode,
                    "heatCode":     ncSerialMasterList[i].heatCode,
                    "businessUnit": ncSerialMasterList[i].businessUnit,
                    "quantity":     ncSerialMasterList[i].quantity,
                    "ncTransactSn": ncSerialMasterList[i].ncTransactSn
                };
                gridData.push( element );
            }
        }
    }

    getAllocatedBasedOnLetter ( notUpdateViews ) {
        let deferred = this.$q.defer();
        if ( (this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T') && this.ncLineItem.ncLetter) {
            let self = this;
            let params = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "ncLetter":     this.ncLineItem.ncLetter
            };
            this.ncDiscrepancyService.getAllocatedBasedOnLetter( params )
                .then( data => {
                    if ( data.message ) {
                        // blank
                    } else {
                        if ( data.ncSerialMasterList || data.ncSerialMasterForUnassigned ) {
                            self.ncSerialMasterListBasedOnLetterForAssign = data.ncSerialMasterList;
                            self.ncSerialMasterListBasedOnLetterForTrace = data.ncSerialMasterForUnassigned;
                            self.ncSerialDispList = data.ncSerialDispList;
                            this.autoAssignSerial = false;
                            if ( notUpdateViews ) {
                                self.ncRecord.notUpdateViews = true;    //Prevent auto assign 1 serial to letter if it's deleted previously in current session
                            }
                            if (self.ncSerialMasterListBasedOnLetterForTrace.length == 1 && self.ncSerialMasterListBasedOnLetterForAssign.length == 0 && !self.ncRecord.notUpdateViews) {
                                this.moveData = self.ncSerialMasterListBasedOnLetterForTrace;
                                this.moveData[0].ncLetter = this.ncLineItem.ncLetter;
                                this.autoAssignSerial = true;
                                self.ncRecord.notUpdateViews = false;
                                this.insertNcSerialCreate ( this.moveData );
                                self.ncSerialMasterListBasedOnLetterForAssign = self.ncSerialMasterListBasedOnLetterForTrace;
                                self.ncSerialMasterListBasedOnLetterForTrace = [];
                            }
                            self.loadAllocateDeallocateAssign( self.ncSerialMasterListBasedOnLetterForAssign );
                            self.loadAllocateDeallocateTrace( self.ncSerialMasterListBasedOnLetterForTrace );
                        }
                    }
                    self.dataLoading = true;
                    self.updateQuantityBasedOnGrid();
                    if ( notUpdateViews ) {
                        //blank
                    } else {
                        self.updateViews();
                    }
                    setTimeout( function () {
                        self.dataLoading = false;
                    }, 250 );
                    deferred.resolve();
                } );
        } else {
            deferred.resolve();
            this.updateViews();
        }
        return deferred.promise;
    }

    insertNcSerialCreate ( moveData, closeAllocateDeallocate ) {
        let ncSerailCreateList = [];
        if ( moveData ) {
            for ( var i = 0; i < moveData.length; i++ ) {
                let element = {
                    "ncsn":         moveData[i].ncsn,
                    "ncLetter":     moveData[i].ncLetter,
                    "businessUnit": moveData[i].businessUnit,
                    "ncTransactSn": moveData[i].ncTransactSn,
                    "quantity":     moveData[i].quantity,
                };
                ncSerailCreateList.push( element );
            }
        }
        let params = {
            "ncSerailCreateList": ncSerailCreateList
        };
        this.ncDiscrepancyService.saveNcSerialCreatePerLetterPerTracebility( params )
            .then( data => {
                if ( data.message ) {
                    //blank
                } else {
                    this.getAllocatedBasedOnLetter(  ).then(() => {
                        this.moveData = [];
                        if ((this.autoAssignSerial && !this.shouldLoadDefaultDiscrepancyText()) || closeAllocateDeallocate) {
                            this.closeAllocateDeallocate();
                        }
                    });
                }
            } );
    }

    deleteNcSerialCreate ( moveData ) {
        let deferred = this.$q.defer();
        let ncSerailCreateList = [];
        if (moveData && moveData.length > 0) {
            for ( var i = 0;i < moveData.length ; i++ ) {
                let element = {
                    "ncsn":         moveData[i].ncsn,
                    "ncLetter":     moveData[i].ncLetter,
                    "businessUnit": moveData[i].businessUnit,
                    "ncTransactSn": moveData[i].ncTransactSn,
                    "quantity":     moveData[i].quantity,
                };
                ncSerailCreateList.push( element );
            }
            let params = {
                "ncSerailCreateList": ncSerailCreateList
            };
            this.ncDiscrepancyService.deleteNcSerialCreate( params )
                .then( data => {
                    if ( data.message ) {
                        //blank
                    } else {
                        this.getAllocatedBasedOnLetter( true );
                        this.moveData = [];
                    }
                    deferred.resolve();
                } );
        } else {
            deferred.resolve();
        }
        return deferred.promise;
    }

    updateQuantityBasedOnGrid () {
        if ( this.serialAssignGridData && (this.ncRecord.ncSerials === 'T' || this.ncRecord.ncLotControlled === 'T') ) {
            let quantity = 0;
            for ( let i = 0; i < this.serialAssignGridData.length ; i++ ) {
                quantity = quantity + this.serialAssignGridData[i].quantity;
            }

            quantity = this.roundDecimal(quantity);
            this.ncLineItem.lineQty = quantity;
            if (!this.ncLineItem.defectQty) {    //If defect quantity is populated, then don't update programetically. Let user update it.
                this.ncLineItem.defectQty = quantity;
            }
            // this.updateViews();
        }
    }

    showStandardDispo () {
        this.standardDispoGridConfig = this.getStandardDispoGridConfig();
        this.standardDispoGridData = [];
        this.standardDispoModalValue = '';

        let useFactory = ( this.ncType.useFctryStdDsp && this.ncType.useFctryStdDsp == 'T' ) ? true : false;
        this.dataService.getStandardDispData( useFactory, useFactory ? this.ncRecord.ncFactoryCode : '' )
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
        gridConfig.columns = this.ncDiscrepancyService.getStandardDispoGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let keys = e.component.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                this.getStandardDispoMemoText( keys[0] );
            }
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
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standardDispMtsn || selectedRowData.standDispMtsn,
            "businessUnit": selectedRowData.businessUnit
        };

        let memoTextPromise = Promise.resolve();
        if ( standardDispoMemoReqDto.mtsn != null && standardDispoMemoReqDto.mtsn != 0 ) {
            memoTextPromise = this.ncDiscrepancyService.getMemoText( standardDispoMemoReqDto )
                .then( data => {
                    this.standardDispoModalValue = data.text;
                } );
        } else {
            this.standardDispoModalValue = '';
        }
        this.standardDispoAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardDispoAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
        return memoTextPromise;
    }

    appendStandardDispo() {
        let currentText = angular.copy(this.ncLineItem.ncDesc || "" );
        currentText = currentText.replace(/<[^>]*>/g, '');
        if (currentText && this.standardDispoModalValue) {
            angular.element("#appendReplaceModal").modal("show");
        } else if (!this.standardDispoModalValue) {
            this.actuallyAppendStandardDispo('C');
        } else {
            this.actuallyAppendStandardDispo('R');
        }
    }

    actuallyAppendStandardDispo (appendOrReplace) {
        let responsePromise = Promise.resolve();
        if ( this.standardDispoAttachSettings.attachmentGrp != 0 ) {
            var copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardDispoAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardDispoAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardDispoAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.discrepancyAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.discrepancyAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp;

            responsePromise = this.dataService.copyAttachments( copyAttachmentsDTO )
                .then( result => {
                    this.ncLineItem.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp = result.data;
                    this.ncLineItem.isAttachmentRevised = 'T';
                } );
        }

        switch (appendOrReplace) {
            case "A":
                this.ncLineItem.ncDesc = ( this.ncLineItem.ncDesc  || '' ) + '\n' + ( this.standardDispoModalValue || '' );
                break;
            case "R":
                this.ncLineItem.ncDesc =  ( this.standardDispoModalValue || '' );
                break;
            default:
                break;
        }
        this.updateDiscrepancyText();
        return responsePromise;
    }

    getLoginIdGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncDiscrepancyService.getLoginIdGridColumns( this.vari[0] );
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

    contWithoutSave() {
        this.continueWithoutSaving = true;
        angular.element('#warnOnUnSavedData').modal('hide');
        if (this.goingToStateWithoutSaving) {
            cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.domain.isNcUpdating = false;
                this.domain.isNcCreating = false;
                this.domain.isNcCreateInit = false;
                this.ncLineItem = this.ncData.nclines[this.scope.currentNumber] = jQuery.extend( true, {}, this.ncLineItemOrig );
                if (this.ncRecord.ncsn) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                }
                this.timeout(() => {
                    this.$state.go(this.goingToStateWithoutSaving, {});
                }, 100);
            });
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        if ( this.ncRecord ) {
            switch ( eventType ) {
                case "stateChange": {
                    if (event) {
                        // Done button is enabled and User is not allowed to change state without clicking the Done button.
                        if (this.canClickDone() && !this.domain.isDoneButtonClicked && this.ncRecord && this.ncRecord.ncsn
                            && (this.invalidGoingToStateForSFETestInspection() || this.invalidGoingToStateForSNTestInspection())) {
                            event.preventDefault();
                            let message = this.getVariMessage("PLEASE_COMPLETE_THE_NONCONFORMANCE_PROCESS_BY_HITTING_DONE_BUTTON");
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            break;
                        }
                        //warn user if data is not saved
                        if (!this.isFromNcUIConfig && this.ncRecord && this.ncRecord.ncsn && !this.continueWithoutSaving && this.domain.isNcUpdating && !this.forceNavigate) {
                            this.goingToStateWithoutSaving = super.getGoingToState();
                            event.preventDefault();
                            doLogout = false;
                            this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                            angular.element('#warnOnUnSavedData').modal('show');
                            break;
                        }
                    }
                    super.cleanup();
                    $log.info( "goingtostate=", super.getGoingToState() );
                    // this.saveData();
                    let isFromSfeIp = this.domain.previousState && this.domain.previousState.url == "/sfeipinspectresult";
                    if (((!super.getGoingToState().includes("app.nonconformance") && !super.getGoingToState().includes("app.shopfloorexecution.sfenonconformance"))
                            || super.getGoingToState().includes("app.nonconformance.nclist") || super.getGoingToState().includes("app.shopfloorexecution.sfenonconformance.sfenclist"))
                        && this.ncRecord && this.ncRecord.ncsn && !isFromSfeIp) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        this.domain.stateToReturn = null;
                        this.domain.previousState = null;
                    } else {
                        // this.updateMemosTextForLetter();
                    }
                    this.domain.lockedByOther = false;
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    break;
                }
                case "tip:download":
                    if ( this.discrepancyAttachSettings.viewingDoc || this.standardDispoAttachSettings.viewingDoc || this.investigationAttachSettings.viewingDoc ) {
                        this.discrepancyAttachSettings.viewingDoc = false;
                        this.standardDispoAttachSettings.viewingDoc = false;
                        this.investigationAttachSettings.viewingDoc = false;
                        doLogout = true;
                    }
                    break;
                case "unloadHandler":
                    super.cleanup("unloadHandler");
                    break;
                case "tip:logout":
                    //this.validateNclinesData( () => {
                    super.cleanup();
                    if ( this.ncRecord && this.ncRecord.ncsn > 0 ) {
                        this.saveData( true );
                        super.unlockNc(this.ncRecord.ncsn, true);
                        if (this.ncRecord) {
                            this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                        }
                    }
                    doLogout = false;
                    //}, () => {
                    //} );
                    break;
            }
        }
        // if (eventType === "stateChange" && this.ncRecord) {
        //     super.cleanup();
        //     $log.info("goingtostate=", super.getGoingToState());
        //     // this.saveData();
        //     if ((!super.getGoingToState().includes("app.nonconformance") || super.getGoingToState().includes("app.nonconformance.nclist")) && this.ncRecord.ncsn) {
        //         super.unlockNc(this.ncRecord.ncsn);
        //     }
        //     doLogout = false;
        // }

        return doLogout;
    }

    // Part Number tab

    insertPartNumber () {
        this.domain.findFormLoaded.partNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPartNumberFindForm( this, true );
        }, 0);
    }

    partNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (this.isFromPopup75) {
            this.fillPartNumberInPopup75(selectedRow[0]);
        } else {
            this.ncLineItem.dispPn = selectedRow[0].partNumber;
        }
    }

    openResponsibleUserFindForm() {
        this.domain.findFormLoaded.responsibleUser = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this);
        }, 0);
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.domain.findFormLoaded.responsibleUser) {
            this.ncLineItem.responsibleUser = rows[0].loginId;
            this.domain.findFormLoaded.responsibleUser = false;
        }
        this.dataModified();
    }

    /**Used when WD status is disabled and while processing from WPD to WA */
    createNCApprovalGroup ( newWhoResp, approvalGroup ) {
        if ( newWhoResp ) {
            let params = {

                "ncsn":                       this.ncRecord.ncsn,
                "ncType":                     this.ncType.typeCode,
                "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 this.ncRecord.ncLocation,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "groupId":                    approvalGroup ? approvalGroup : newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup":      true,
                "ncWhoResp":                  newWhoResp,

            };
            this.createApproval( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    angular.element( '#findAssigneeModel' ).modal( 'hide' );
                    this.ncData.ncRecord = data.ncRecord;
                    this.ncRecord = data.ncRecord;
                    super.setHeaderInfo( this.ncRecord, this.parentScope );
                    super.navigateToPage('ncapprovals', {}, true );
                }
            } );
        }
    }

    createApproval ( params ) {
        return this.dataService.processToNextNcStatus( params ).then( result => result.data );
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    navigateToCorrectiveAction() {
        if (this.getUserCanViewPage(this, this.userData.menuAccessMap.CAfrmCaProcess1)) {
            let casn = this.getSnFromNumber(this.ncLineItem.canumber);
            this.$state.go('app.correctiveaction.caidentification', { "casn": casn, "caReturnState": this.$state.current.name });
        } else {
            this.messageDialogBoxService.show("NOT_AUTHORIZED_CA_NEW", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openPopup75() {
        this.initializePopup75AndLoadData();
        angular.element("#popUp75Modal").modal("show");
    }

    initializePopup75AndLoadData() {
        this.isPopup75ModalReadOnly = false;
        this.popUp75PnList = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectFindForm = false;
        this.newRec = 0;

        this.popUp75SerialNumContainer = this.enums.POP_UP_75_SERIAL_NUM_CONTAINER;
        this.popUp75SerialNumGridConfig = this.getPopup75SerialNumGridConfig();
        this.popUp75SerialNumList = [];

        this.popUp75PnContainer = this.enums.POP_UP_75_PN_CONTAINER;
        this.popUp75PnGenericName = this.enums.POP_UP_75_PN_GENERIC_NAME;
        this.popUp75PnGridConfig = this.getPopup75PnGridConfig();

        this.loadPopup75PnData();
        this.getNcSerialMaster();
    }

    getPopup75SerialNumGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getPopup75SerialNumGridColumns(this.vari[0]);
        gridConfig.height = 250;
        gridConfig.scrolling = {
            "mode": 'infinte'
        };
        gridConfig.showBorders = true;

        return gridConfig;
    }

    getPopup75PnGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getPopup75GridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 250;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.popUp75PnList[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.popUp75PnList.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.popUp75PnList[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.isPopup75ModalReadOnly ) {
                self.disableDeleteButton = true;
                e.component.columnOption("partNumber", "allowEditing", false);
                e.component.columnOption("serialNumber", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("partNumber", "allowEditing", true);
                e.component.columnOption("serialNumber", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.popUp75PnList.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.popUp75PnList.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.ncTracePopupDetailPk = e.data.ncTracePopupDetailPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.popUp75PnList);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'partNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.partNumber) {
                            container.append(`${options.data.partNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isPopup75ModalReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPnFindFormForPopup75(${options.rowIndex})"></i>`)(self.ncScope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.partNumber,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.relationDataEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.sPopup75ModalReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openPnFindFormForPopup75(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.ncScope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].PLEASE_ENTER_VALID_PART_NUMBER
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "partNumber") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.partNumber = args.value ? args.value.toUpperCase() : "";
            //         self.relationDataEdited = true;
            //     };
            // }
            if (e.dataField == "serialNumber") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.serialNumber = args.value ? args.value.toUpperCase() : "";
                    self.relationDataEdited = true;
                };
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.popUp75PnContainer, self.popUp75PnGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.popUp75PnContainer, self.popUp75PnGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }

    loadPopup75PnData() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "ncsn":         this.ncRecord.ncsn,
        };
        this.dataService.getNcPopup75Data(params)
            .then(data => {
                $log.info('popUp75PnList: ', data);
                if (data.data.message) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gDllFormsRec = data.data.gDllFormsRec;
                    this.popup75ObjHeader = data.data.ncTracePopupHeader;
                    this.popup75Obj = data.data.popup75InfoObj;
                    this.popUp75PnList = data.data.popUp75PnList || [];
                    getGridInstance(this.popUp75PnContainer).refresh();
                }
            });
    }

    getNcSerialMaster() {
        let params = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.ncRecord.businessUnit,
        };

        this.dataService.getNcSerialMaster(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // this.ncSerialCreateList = data.data.ncSerialCreateList;
                this.popUp75SerialNumList =  data.data.ncSerialMasterList || [];
            }
        });
    }

    addPopup75Relation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "partNumber":           "",
            "partNumberDesc":       "",
            "serialNumber":         "",
            "businessUnit":         this.userData.businessUnit,
            "ncTracePopupDetailPk": 0,
            "whoModified":          "",
            "dateModified":         null,
            "ncsn":                 this.ncRecord.ncsn,
            "poupId":               0
        };
        this.popUp75PnList.push(params);
        this.selectedRelationIndex = this.popUp75PnList.length - 1;
        this.selectedRelation = this.popUp75PnList[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.popUp75PnContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteNcPopup75PnRelation() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.modelClickYes();
                }
            });
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "ncTracePopupDetailInfo": [],
            "ncsn":                   this.popup75ObjHeader.ncsn,
            "businessUnit":           this.popup75ObjHeader.businessUnit,
            "isDeleting":             true
        };
        params.ncTracePopupDetailInfo.push(this.selectedRelation);
        this.dataService.saveUpdateNcPopup75DetailData(params).then(data => {
            if (data.data.message) {
                let warningMessage = data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.popUp75PnList.splice(this.selectedRelationIndex, 1);
                if (this.popUp75PnList.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.popUp75PnList[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.popUp75PnList[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.popUp75PnContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.popUp75PnList = data.data.popUp75PnList;
                getGridInstance(this.popUp75PnContainer).refresh();
            }
        });
    }

    saveUpdateNcPopup75PnRelation() {
        // this.relationDataEdited = false;
        // this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        if (!this.selectedRelation.partNumber || !this.selectedRelation.serialNumber) {
            let warningMessage = (!this.selectedRelation.partNumber) ? this.vari[0].PLEASE_ENTER_VALID_PART_NUMBER : this.vari[0].PLEASE_ENTER_SERIAL_NUMBER;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.setParamOnError();
        } else {
            let params = {
                "ncTracePopupDetailInfo": [ this.selectedRelation ],
                "ncsn":                   this.popup75ObjHeader.ncsn,
                "businessUnit":           this.popup75ObjHeader.businessUnit,
                "isDeleting":             false
            };
            this.dataService.saveUpdateNcPopup75DetailData(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "PLEASE_ENTER_VALID_PART_NUMBER") {
                        let warningMessage = this.vari[0].PLEASE_ENTER_VALID_PART_NUMBER;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.ncTracePopupDetailPk != 0) {
                            this.loadPopup75PnData();
                        }
                    } else {
                        let warningMessage = result.data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.popUp75PnList = result.data.popUp75PnList;
                    getGridInstance(this.popUp75PnContainer).refresh();
                }
            });
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.popUp75PnList.splice(this.selectedRelationIndex, 1);
            if (this.popUp75PnList.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.popUp75PnList[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.popUp75PnList[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.popUp75PnContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.popUp75PnList[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    //Find Form Start
    openPnFindFormForPopup75(index) {
        this.isFromPopup75 = true;
        let datagrid = getGridInstance(this.popUp75PnContainer);
        this.gridKey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.popUp75PnList);
        this.oldRecord = this.gridKey;
        this.insertPartNumber();
    }

    fillPartNumberInPopup75(data) {
        this.gridKey.partNumber = data.partNumber;
        this.gridKey.partNumberDesc = data.partDesc;
        this.gridKey.businessUnit = this.userData.businessUnit;
        this.gridKey.whoModified = this.userData.loginId;
        this.gridKey.dateModified = null;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }
    //Find Form End

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    getPopup75SerialNumGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'sn',
                "caption":      lang.TRACEABLE_SERIAL_NUMBER,
                "allowEditing": false
            }
        ];
        return columns;
    }

    getPopup75GridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.DETAIL_SUBCOMPONENT_PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang.SERIAL_NUMBER,
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "caption":      lang.PART_DESCRIPTION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'partCritDesc',
                "caption":      lang.PART_CRITICALITY_DESC,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false
            }
        ];
        return columns;
    }

    // Save Serial Grid Qty Edit
    saveQtyEditClick() {
        getGridInstance(this.serialAssignGridContainer).saveEditData().then(() =>{
            if (this.validateQtyForSaving()) {
                let dataToSave = angular.copy(this.serialAssignGridData);
                dataToSave.forEach(function(elem) {
                    elem.transactSn = elem.ncTransactSn;
                });
                let params = {
                    "businessUnit":        this.ncRecord.businessUnit,
                    "traceGridDataToSave": dataToSave,
                    "screenName":          "NC_DESC",
                    "ncLetter":            this.ncLineItem.ncLetter,
                    "ncsn":                this.ncRecord.ncsn
                };
                this.dataService.updateNcTraceQty(params).then(data =>{
                    if (data.data.message) {
                        this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.serialAssignGridData = angular.copy(this.originalSerialAssignGridData);
                        this.saveCancelQtyDisable = true;
                        this.qtyError = false;
                        // super.ncDataWasSaved();
                    } else {
                        this.saveCancelQtyDisable = true;
                        this.qtyError = false;
                        // super.ncDataWasSaved();
                        this.originalSerialAssignGridData = angular.copy(this.serialAssignGridData);
                        this.updateQuantityBasedOnGrid();
                        this.saveData(false, false);
                    }
                });
            }
        });
    }

    cancelQtyEditChanges() {
        this.serialAssignGridData = angular.copy(this.originalSerialAssignGridData);
        this.saveCancelQtyDisable = true;
        this.qtyError = false;
        // super.ncDataWasSaved();
    }

    validateQtyForSaving() {
        for (let i = 0;i < this.serialAssignGridData.length;i++) {
            if (!this.serialAssignGridData[i].quantity || this.serialAssignGridData[i].quantity <= 0) {
                this.messageDialogBoxService.show(this.vari[0].QUANTITY_CANNOT_BE_LESS_THAN_OR_EQUAL_TO_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.serialAssignGridData = angular.copy(this.originalSerialAssignGridData);
                this.saveCancelQtyDisable = true;
                // super.ncDataWasSaved();
                return false;
            } else if (this.qtyError) {
                // this.serialAssignGridData = angular.copy(this.originalSerialAssignGridData);
                this.saveCancelQtyDisable = true;
                // super.ncDataWasSaved();
                return false;
            }
        }
        return true;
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

    openWcaComments() {
        this.wcaCommentsModel = "";
        this.causeAttachmentSettings.attachmentGrp = 0;
        this.caAttachmentSettings.attachmentGrp = 0;
        angular.element('#wcaCommentModel').modal('show');

        let params = {
            "businessUnit": this.ncLineItem.businessUnit,
            "ncsn":         this.ncLineItem.ncsn,
            "ncLetter":     this.ncLineItem.ncLetter,
        };
        this.ncDiscrepancyService.getNcCaCoLetter( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    if (data && data.nclineC) {
                        this.causeAttachmentSettings.attachmentGrp = data.nclineC.attachGrpCause;
                        this.caAttachmentSettings.attachmentGrp = data.nclineC.attachGrpCa;
                        let params1 = {
                            "moduleType":   "NC",
                            "rStatus":      "A",
                            "mtsn":         data.nclineC.causeMtsn,
                            "businessUnit": data.nclineC.businessUnit
                        };
                        if ( params1.mtsn != null && params1.mtsn != 0 ) {
                            this.ncDiscrepancyService.getMemoText(params1).then(data1 => {
                                if ( data1.message ) {
                                    this.$state.go( 'error', { "data": data1.message } );
                                } else {
                                    this.causeCommentsModel = data1.text;
                                }
                            });
                        }
                        let params2 = {
                            "moduleType":   "NC",
                            "rStatus":      "A",
                            "mtsn":         data.nclineC.correctMtsn,
                            "businessUnit": data.nclineC.businessUnit
                        };
                        if ( params2.mtsn != null && params2.mtsn != 0 ) {
                            this.ncDiscrepancyService.getMemoText(params2).then(data1 => {
                                if ( data1.message ) {
                                    this.$state.go( 'error', { "data": data1.message } );
                                } else {
                                    this.caCommentsModel = data1.text;
                                }
                            });
                        }
                    }
                }
            } );
    }

    saveWcaComments() {
        angular.element('#wcaCommentModel').modal('hide');
        this.ncLineItem.causeCommentText = this.causeCommentsModel;
        this.ncLineItem.caCommentText = this.caCommentsModel;
        this.ncLineItem.wcaCommentsEdited = true;
        this.ncLineItem.attachGrpCause = this.causeAttachmentSettings.attachmentGrp;
        this.ncLineItem.attachGrpCa = this.caAttachmentSettings.attachmentGrp;
        this.saveData();
    }

    cancelWcaComments() {
        this.ncLineItem.wcaCommentsEdited = false;
    }

    saveCauseAttachment(attach) {
        this.causeAttachmentSettings.attachmentGrp = attach;
    }

    saveCaAttachment(attach) {
        this.caAttachmentSettings.attachmentGrp = attach;
    }

    getEditorConfigCa() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.causeCommentsModel',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigCo() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.caCommentsModel',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    disableCaGenerate() {
        if (this.ncLineItem && !this.isNullOrEmpty(this.ncLineItem.canumber)) {
            this.domain.hasCanumber = true;
        } else {
            this.domain.hasCanumber = false;
        }
    }

    traceableHistoryClick() {
        let params = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "ncLetter":     this.ncLineItem.ncLetter,
            "lineNumber":   this.ncLineItem.lineNumber
        };
        this.ncDiscrepancyService.getAllocatedBasedOnLetter( params )
            .then( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data.ncSerialMasterList) {
                        this.openTraceableHistory(data.ncSerialMasterList);
                    }
                }
            } );
    }

    openTraceableHistory( serialList ) {
        this.ncTraceableHistoryFilterPart = false;
        this.ncTraceableHistoryFilterDisp = false;
        this.ncTraceableHistoryGridContainer = this.enums.NC_TRACEABLE_HISTORY_GRID_CONTAINER;
        this.ncTraceableHistoryGenericName = this.enums.NC_TRACEABLE_HISTORY_GRID_GENERIC_NAME;
        this.ncTraceableHistoryGridConfig = this.getNcTraceableHistoryGridConfigs(this.ncTraceableHistoryGridContainer);
        let sn = [];
        let lotCode = [];
        let dateCode = [];
        let heatCode = [];
        let traceCode = [];
        if (serialList.length == 0) {
            let warningMessage = this.vari[0].NO_NC_TRACEABLE_HISTORY_FOR_ITEM;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        for (var i = 0;i < serialList.length;i++) {
            if (serialList[i].sn != undefined && serialList[i].sn != null && serialList[i].sn != "") {
                sn.push(serialList[i].sn);
            }
            if (serialList[i].lotCode != undefined && serialList[i].lotCode != null && serialList[i].lotCode != "") {
                lotCode.push(serialList[i].lotCode);
            }
            if (serialList[i].dateCode != undefined && serialList[i].dateCode != null && serialList[i].dateCode != "") {
                dateCode.push(serialList[i].dateCode);
            }
            if (serialList[i].heatCode != undefined && serialList[i].heatCode != null && serialList[i].heatCode != "") {
                heatCode.push(serialList[i].heatCode);
            }
            if (serialList[i].traceCode != undefined && serialList[i].traceCode != null && serialList[i].traceCode != "") {
                traceCode.push(serialList[i].traceCode);
            }
        }
        let params = {
            "businessUnit": this.ncRecord.businessUnit,
            "partNumber":   this.ncRecord.ncPn,
            "sn":           sn,
            "lotCode":      lotCode,
            "dateCode":     dateCode,
            "heatCode":     heatCode,
            "traceCode":    traceCode
        };
        this.dataService.getNcTraceableHistory(params).then(data =>{
            if (data.data.message) {
                let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ncTraceableHistoryData = data.data.traceList || [];
                if (!data.data.traceList || data.data.traceList.length == 0) {
                    let warningMessage = this.vari[0].NO_NC_TRACEABLE_HISTORY_FOR_ITEM;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    angular.element('#NcTraceableHistory').modal('show');
                }
            }
        });
    }

    getNcTraceableHistoryGridConfigs(containerName) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getNcTraceableHistoryGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch (e.jQueryEvent.key) {
                case "Escape":
                    e.handled = true;
                    angular.element('#NcTraceableHistory').modal('hide');
                    break;
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, containerName, self.ncTraceableHistoryGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.ncTraceableHistoryGridContainer, self.ncTraceableHistoryGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getNcTraceableHistoryGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'ncnumber',
                "dataType":     'string',
                "caption":      lang.NC_NUMBER,
                "cellTemplate": (container, options) => {
                    if (options.data.ncnumber) {
                        container.append(`${options.data.ncnumber} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-hide="'${options.data.ncnumber}' == vm.ncRecord.ncnumber" ng-click="vm.openNonconformance(${options.rowIndex})"></i>`)(this.ncScope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "dataType":  'string',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'ncWhoResp',
                "dataType":  'string',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'assignToFullName',
                "dataType":  'string',
                "caption":   lang.ASSIGNED_TO_NAME
            },
            {
                "alignment": 'center',
                "dataField": '',
                "dataType":  'string',
                "caption":   lang.ASSIGNEE_DEPARTMENT
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCreat',
                "dataType":  'string',
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'ncSummary',
                "dataType":  'string',
                "caption":   lang.SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'ncPn',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "dataType":  'string',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'ncPartCriticality',
                "dataType":  'string',
                "caption":   lang.PART_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": '',
                "dataType":  'string',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": 'center',
                "dataField": 'authorFullName',
                "dataType":  'string',
                "caption":   lang.AUTHOR_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'ncSupplier',
                "dataType":  'string',
                "caption":   lang.SM_SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "dataType":  'string',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ncBuyer',
                "dataType":  'string',
                "caption":   lang.BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "dataType":  'string',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'ncRecNum',
                "dataType":  'string',
                "caption":   lang.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncPo',
                "dataType":  'string',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncLn',
                "dataType":  'string',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncCommodity',
                "dataType":  'string',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ncFactoryCode',
                "dataType":  'string',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ncLocation',
                "dataType":  'string',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ncContract',
                "dataType":  'string',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'ncProject',
                "dataType":  'string',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'ncPriority',
                "dataType":  'string',
                "caption":   lang.PRIORITY_RAITING
            },
            {
                "alignment": 'center',
                "dataField": 'ncProgramcode',
                "dataType":  'string',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ncType',
                "dataType":  'string',
                "caption":   lang.NC_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'ncTypeRev',
                "dataType":  'string',
                "caption":   lang.NC_TYPE_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.NC_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'ncLotQty',
                "dataType":  'string',
                "caption":   lang.LOT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'ncQtyNc',
                "dataType":  'string',
                "caption":   lang.QUANTITY_NC
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "dataType":  'string',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "dataType":  'string',
                "caption":   lang.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "dataType":  'string',
                "caption":   lang.PROCESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "dataType":  'string',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'string',
                "caption":   lang.DATE_NEXT_ESCALATION_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "dataType":  'string',
                "caption":   lang.LAST_ESCALATION_ID
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "dataType":  'string',
                "caption":   lang.NCSN
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "dataType":  'string',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCca',
                "dataType":  'string',
                "caption":   lang.DATE_CAUSE
            },
            {
                "alignment": 'center',
                "dataField": 'ncDatePre',
                "dataType":  'string',
                "caption":   lang.DATE_PREDISPOSITIONED
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateDis',
                "dataType":  'string',
                "caption":   lang.DATE_DISPOSITIONED
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateAppr',
                "dataType":  'string',
                "caption":   lang.DATE_APPROVED
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCls',
                "dataType":  'string',
                "caption":   lang.DATE_CLOSED
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'string',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  'string',
                "caption":   lang.DATE_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'ncDrawNum',
                "dataType":  'string',
                "caption":   lang.DRAWING_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncEndItemSn',
                "dataType":  'string',
                "caption":   lang.END_ITEM_SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "dataType":  'string',
                "caption":   lang.OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'assocReceiverAdded',
                "dataType":  'string',
                "caption":   lang.PRODUCTION_RECEIVING_OR_COMPLAINT
            },
            {
                "alignment": 'center',
                "dataField": 'ncDocumentPriority',
                "dataType":  'string',
                "caption":   lang.NC_DOCUMENT_PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'customerNcnumber',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncReferenceDoc',
                "dataType":  'string',
                "caption":   lang.REFERENCE_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'fracasIdentifier',
                "dataType":  'string',
                "caption":   lang.FRACAS_IDENTIFIER
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'lotCode',
            //     "dataType":  'string',
            //     "caption":   lang.LOT_CODE
            // },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "dataType":  'string',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "dataType":  'string',
                "caption":   lang.PRODUCT_SUBGROUP
            },
            {
                "alignment": 'center',
                "dataField": 'newNcLetter',
                "dataType":  'string',
                "caption":   lang.NEW + " - " + lang.NC_LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'newLineQty',
                "caption":   lang.NEW + " - " + lang.LINE_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'newDefectQty',
                "dataType":  'string',
                "caption":   lang.NEW + " - " + lang.DEFECT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'newCauseCode',
                "dataType":  'string',
                "caption":   lang.NEW + " - " + lang.CAUSE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'newDisposition',
                "dataType":  'string',
                "caption":   lang.NEW + " - " + lang.DISPOSITION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'newDefectCode',
                "dataType":  'string',
                "caption":   lang.NEW + " - " + lang.DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'newDefectDesc',
                "dataType":  'string',
                "caption":   lang.NEW + " - " + lang.DEFECT_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'newProcessCode',
                "dataType":  'string',
                "caption":   lang.NEW + " - " + lang.PROCESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'newProcessDesc',
                "dataType":  'string',
                "caption":   lang.NEW + " - " + lang.PROCESS_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'newDispPn',
                "dataType":  'string',
                "caption":   lang.NEW + " - " + lang.SUBASSY_COMPONENT_PART
            },
            {
                "alignment": 'center',
                "dataField": 'newDispPnSn',
                "dataType":  'string',
                "caption":   lang.NEW + " - " + lang.SUBASSY_SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'newChildDocNcsn',
                "dataType":  'string',
                "caption":   lang.NEW + " - " + lang.NC_CHILD_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'newDefectLocation',
                "dataType":  'string',
                "caption":   lang.NEW + " - " + lang.DEFECT_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'newComplaintCode',
                "dataType":  'string',
                "caption":   lang.NEW + " - " + lang.COMPLAINT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'newCaNumber',
                "dataType":  'string',
                "caption":   lang.NEW + " - " + lang.CA_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'wdNcLetter',
                "dataType":  'string',
                "caption":   lang.WD + " - " + lang.NC_LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'wdLineNumber',
                "dataType":  'string',
                "caption":   lang.WD + " - " + lang.LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'wdLineQty',
                "caption":   lang.WD + " - " + lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'wdDisposition',
                "dataType":  'string',
                "caption":   lang.WD + " - " + lang.DISPOSITION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'wdDispDesc',
                "dataType":  'string',
                "caption":   lang.WD + " - " + lang.DISPOSITION_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'wdCauseCode',
                "dataType":  'string',
                "caption":   lang.WD + " - " + lang.CAUSE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'wdCostOfQuality',
                "dataType":  'string',
                "caption":   lang.WD + " - " + lang.COST_OF_QUALITY
            },
            {
                "alignment": 'center',
                "dataField": 'wdRouteCode',
                "dataType":  'string',
                "caption":   lang.WD + " - " + lang.ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'wdDispPn',
                "dataType":  'string',
                "caption":   lang.WD + " - " + lang.SUBASSY_COMPONENT_PART
            },
            {
                "alignment": 'center',
                "dataField": 'wdDispPnSn',
                "dataType":  'string',
                "caption":   lang.WD + " - " + lang.SUBASSY_SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'wdReferenceDesignator',
                "dataType":  'string',
                "caption":   lang.WD + " - " + lang.REFERENCE_DESIGNATOR
            },
            {
                "alignment": 'center',
                "dataField": 'sn',
                "dataType":  'string',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "dataType":  'string',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "dataType":  'string',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "dataType":  'string',
                "caption":   lang.TRACE_CODE
            },
        ];
        return columns;
    }

    toggleFilterPartNum() {
        let dataGrid = getGridInstance( this.ncTraceableHistoryGridContainer );
        if (this.ncTraceableHistoryFilterPart) {
            dataGrid.columnOption("ncPn", {
                "sortOrder": "desc"
            });
        } else {
            dataGrid.columnOption("ncPn", "sortOrder", undefined);
        }
    }

    toggleFilterByDisp() {
        let dataGrid = getGridInstance( this.ncTraceableHistoryGridContainer );
        if (this.ncTraceableHistoryFilterDisp) {
            dataGrid.columnOption("wdDisposition", {
                "sortOrder": "desc"
            });
        } else {
            dataGrid.columnOption("wdDisposition", "sortOrder", undefined);
        }
    }
    openNonconformance(rowIndex) {
        let row = this.getFilteredLinkedDocumentData()[rowIndex];
        let ncsn = this.getSnFromNumber(row.ncnumber);
        if (ncsn && ncsn != this.ncRecord.ncsn) {
            angular.element('#NcTraceableHistory').modal('hide');
            this.$state.go('app.nonconformance.ncidentification', { "ncsn": ncsn, "stateToReturn": this.$state.current.name, "parentncsn": this.ncRecord.ncsn });
        }
    }

    getFilteredLinkedDocumentData () {
        let dataGrid = getGridInstance(this.ncTraceableHistoryGridContainer);
        if ( dataGrid ) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };
            let query = DevExpress.data.query(this.ncTraceableHistoryData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    disableTraceHist() {
        if (this.ncRecord && this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F') {
            return true;
        }
        let states = [ "NEW", "SPR", "WPD" ];
        if (this.ncRecord && states.includes(this.ncRecord.ncStatus)) {
            return true;
        }

        return false;
    }

    defectLocationChanged() {
        this.loadDefectCodeBasedOnDefLocation();
        this.dataModified();
    }

    processCodeChanged() {
        this.loadDefectCodeBasedOnProc();
        this.dataModified();
    }

    expendOrHideSubAssyPanel() {
        if (this.ncLineItem && (this.ncLineItem.referenceDesignator || this.ncLineItem.dispPn || this.ncLineItem.dispPnSn)) {
            $('#subAssayCollapse').collapse('show');
        } else {
            this.getCollapsiblePanelState(this.messageDialogBoxService, '#subAssayCollapse', this.enums.NC_DISCREPANCY_SUBASSY_PANEL);
        }
    }

    isEligibleToInitUpdateConfigFromDiscrepancy(ncType, ncLineItem) {
        let dispCodeList = lodash.get(ncLineItem, 'ncPreDispCodes', []);
        return this.isEligibleToInitUpdateTC(ncLineItem, dispCodeList) && lodash.get(ncType, 'allowConfigUpdateNew', null) == 'T';
    }

    saveConfigFromNcDiscrepancy() {
        this.domain.updateConfigFromModalPromise = this.$q.defer();
        let ncType = this.ncType;
        let ncLineItem = this.ncLineItem;
        if (this.isEligibleToInitUpdateConfigFromDiscrepancy(ncType, ncLineItem)) {
            let serialList = this.ncSerialMasterListBasedOnLetterForAssign.map(item => item.sn);
            let ncPartNumber = lodash.get(this, 'domain.ncData.ncPn');
            let subAssyPartNum = lodash.get(ncLineItem, 'dispPn');
            let subAssySerialNum = lodash.get(ncLineItem, 'dispPnSn');
            this.initiateUpdateConfiguration(serialList, ncPartNumber, subAssyPartNum, subAssySerialNum);
        } else {
            this.domain.updateConfigFromModalPromise.resolve([]);
        }
        return this.domain.updateConfigFromModalPromise.promise;
    }

    prepateDefectCodes() {
        if (this.ncData && this.ncData.ncDefectCodes) {
            this.ncLineItem.ncDefectCodes = this.ncData.ncDefectCodes;
            this.ncLineItem.ncDefectCodes.forEach(code => code.disabled = false);
            this.ncLineItem.ncDefectCodes.sort((a, b) => (a.defectCode > b.defectCode) ? 1 : -1);
        }
    }

    updateDefectCodeIfInactive() {
        if (this.lineItemDefectCodeNotInDropdown()) {
            let params = {
                "defectCode":   this.ncLineItem.defectCode,
                "businessUnit": this.ncLineItem.businessUnit,
                "rStatus":      "I"
            };
            return this.ncDiscrepancyService.getInactiveDefectCode(params)
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.defectRecord) {
                        this.inactiveDefectCode = data.defectRecord;
                        this.inactiveDefectCode.disabled = true;
                        this.ncLineItem.ncDefectCodes.push(this.inactiveDefectCode);
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    lineItemDefectCodeNotInDropdown() {
        return this.ncLineItem.defectCode &&
            this.ncLineItem.ncDefectCodes.findIndex(code => code.defectCode == this.ncLineItem.defectCode) == -1;
    }
    detailTaskPlanReqValue(disposition) {
        if (!this.isVisibleDetailTaskPlanReq()) return 'F';
        return (this.ncType.activatePre === 'T' && this.ncType.activateTaskPlanningDis === 'T') ? 'T'
            : (this.ncType.activateDis === 'F' && this.checkDispositionCodeTaskPlanRelExists(disposition, this.ncTypeTaskPlanTemplates) === 'T') ? 'T' : 'F';
    }
    changeDisposition() {
        this.ncLineItem.detailTaskPlanReq = this.detailTaskPlanReqValue(this.ncLineItem.disposition);
        if (this.ncLineItem.detailTaskPlanReq === 'T'
        && this.isNCDescriptionTaskPlanTextRequired(this.ncLineItem.detailTaskPlanReq, this.ncLineItem.disposition, this.ncTypeTaskPlanTemplates)
        && !(this.ncType.activatePre === 'T' && this.ncType.activateTaskPlanningDis === 'T'))  {
            this.ncLineItem.ncDesc = this.getNcDescText();
            this.ncLineItem.isTextRevised = 'T';
        } else if (this.ncLineItem.ncDesc && (this.ncLineItem.ncDesc.includes(this.vari[0].NC_DESCRIPTION_TASK_PLAN) || this.ncLineItem.ncDesc === this.vari[0].NC_DESCRIPTION_TASK_PLAN)) {
            this.ncLineItem.ncDesc = this.ncLineItem.ncDesc.replace(this.vari[0].NC_DESCRIPTION_TASK_PLAN, '');
            this.ncLineItem.isTextRevised = 'T';
        }
        this.checkForTaskPlan = (this.ncLineItem.detailTaskPlanReq === 'T');
        this.dataModified();
    }
    isSameDispositionCodeTaskPlanTemplates () {
        let sameDispositionCodeTaskPlanTemplatePromise = Promise.resolve();
        if (this.shouldCheckDispositionTaskPlanTemplates()) {
            let oldDispTaskPlansPromise = this.getTaskPlanTemplates(this.ncLineItemOrig.disposition);
            let currDispTaskPlansPromise = this.getTaskPlanTemplates(this.ncLineItem.disposition);

            sameDispositionCodeTaskPlanTemplatePromise = Promise.all([ oldDispTaskPlansPromise, currDispTaskPlansPromise ])
                .then(([ oldDispTaskPlans, currDispTaskPlans ]) => {
                    if (this.shouldCompareTaskPlanTemplates(oldDispTaskPlans, currDispTaskPlans)) {
                        let taskPlanMatchFound = true;
                        oldDispTaskPlans.forEach(oldtaskPlanTemplates => {
                            taskPlanMatchFound = taskPlanMatchFound
                                && currDispTaskPlans.some((currTaskPlanTemplates) => {
                                    return this.compareTaskPlanTemplates(oldtaskPlanTemplates, currTaskPlanTemplates);
                                });
                        });
                        this.showOverWriteTaskPlan = !taskPlanMatchFound;
                    }
                });
        }
        return sameDispositionCodeTaskPlanTemplatePromise;
    }

    shouldCheckDispositionTaskPlanTemplates () {
        return this.ncLineItemOrig &&  !this.isNullOrEmpty(this.ncLineItemOrig.disposition)
        && this.ncLineItem && !this.isNullOrEmpty(this.ncLineItem.disposition)
        && this.ncLineItemOrig.disposition != this.ncLineItem.disposition && this.ncLineItem.detailTaskPlanReq === 'T';
    }

    shouldCompareTaskPlanTemplates (oldDispTaskPlans, currDispTaskPlans) {
        return oldDispTaskPlans && oldDispTaskPlans.length > 0 && currDispTaskPlans && currDispTaskPlans.length > 0;
    }

    compareTaskPlanTemplates (oldtaskPlanTemplates, currTaskPlanTemplates) {
        return angular.equals(oldtaskPlanTemplates, currTaskPlanTemplates);
    }

    checkAddTaskTemplate() {
        this.taskPlanTemplates = [];
        this.taskPlanTemplateLower = [];
        this.taskPlanTemplateUpperGridContainer = 'taskPlanTemplateUpperGridContainer';
        this.taskPlanTemplateLowerGridContainer = 'taskPlanTemplateLowerGridContainer';
        this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
        this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
        let request = {
            "ncType":       this.ncRecord.ncType,
            "disposition":  this.ncLineItem.disposition,
            "businessUnit": this.userData.businessUnit
        };
        return this.taskPlanTemplates = this.ncDiscrepancyService.getTaskPlanTemplate( request )
            .then( data => {
                $log.info( 'Received: taskPlanTemplates', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    //check greater then 1, if one it auto assigns.
                    if (data.taskPlanTemplates && data.taskPlanTemplates.length > 1 && data.typeTemplateRel && this.ncLineItem.disposition && this.ncLineItem.disposition != null && this.ncLineItem.detailTaskPlanReq == 'T' && data.typeTemplateRel == true) {
                        this.taskPlanTemplates = data.taskPlanTemplates;
                        this.taskTemplateModalOpened = true;
                        angular.element( '#taskPlanTemplateSelect' ).modal( 'show' );
                    }
                    this.checkForTaskPlan = false;
                }
            } );
    }

    getTaskPlanTemplateUpperGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncDiscrepancyService.getTaskPlanGridTemplateUpperColumns( this.vari[0] );
        gridConfig.height = 250;
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let rows = gridGetSelectedRowsDataAll( this.taskPlanTemplateUpperGridContainer );
                this.taskPlanTemplateLower = rows[0].ncTaskPlanTemplateLower;
            }
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncDiscrepancyService.getTaskPlanGridTemplateLowerColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = getGridInstance( this.taskPlanTemplateLowerGridContainer );
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                let ncTaskCodeRowData = e.component.getSelectedRowsData( 0 )[0];
                $log.info( 'onContentRead Template', ncTaskCodeRowData );
                if ( ncTaskCodeRowData ) {
                    this.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let ncTaskCodeRowData = e.data;
                this.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged Template', e );
            this.loadNcTaskTemplateCodeMemoText( e );
        };

        return gridConfig;
    }

    getEditorConfigForTemplateSelect() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.ncTaskTemplateCodeText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    loadNcTaskTemplateCodeMemoText ( e ) {
        let self = this;
        e.currentSelectedRowKeys.forEach( function ( rowData ) {
            let ncTaskTemplateCodeTextReqDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": self.userData.businessUnit
            };
            if ( ncTaskTemplateCodeTextReqDto.mtsn != null && ncTaskTemplateCodeTextReqDto.mtsn != 0 ) {
                self.ncDiscrepancyService.getMemoText( ncTaskTemplateCodeTextReqDto )
                    .then( data => {
                        rowData.ncTaskCodeText = data.text;
                        self.ncTaskTemplateCodeText = data.text;
                    } );
            } else {
                self.ncTaskTemplateCodeText = '';
                rowData.ncTaskCodeText = '';
            }
        } );
    }

    insertTasksUsingTemplate() {
        $log.info( 'insertTask Template' );
        angular.element( '#taskPlanTemplateSelect' ).modal( 'hide' );
        let lastSequence = 0;
        let selectedRowsCopy = angular.copy(this.taskPlanTemplateLower);
        this.updateAttachmentAndMemoText(selectedRowsCopy, lastSequence);
        this.taskTemplateModalOpened = false;
    }

    updateAttachmentAndMemoText( selectedRows, lastSequence ) {
        var promiseList = [];
        let self = this;
        selectedRows.forEach( function ( rowData ) {
            if (rowData.attachGrpTaskPlan) {
                var copyAttachmentsDTO = {
                    "copyFromAttachmentDTO": {},
                    "copyToAttachmentDTO":   {}
                };
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'NC';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = rowData.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = rowData.attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'NC';
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = self.userData.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;
                let promise = self.dataService.copyAttachments( copyAttachmentsDTO )
                    .then( result => {
                        rowData.attachGrpTaskPlan = result.data;
                    } );
                promiseList.push(promise);
            }
        } );
        selectedRows.forEach( function ( rowData ) {
            if (rowData.taskPlanMtsn) {
                let ncTaskCodeTextReqDto = {
                    "moduleType":   "NC",
                    "rStatus":      "A",
                    "mtsn":         rowData.taskPlanMtsn,
                    "businessUnit": rowData.businessUnit
                };
                if ( ncTaskCodeTextReqDto.mtsn != null && ncTaskCodeTextReqDto.mtsn != 0 ) {
                    let promise = self.ncDiscrepancyService.getMemoText( ncTaskCodeTextReqDto )
                        .then( data => {
                            rowData.ncTaskCodeText = data.text;
                        } );
                    promiseList.push(promise);
                } else {
                    rowData.ncTaskCodeText = '';
                }
            }
        } );
        Promise.all( promiseList ).then( function () {
            self.insertTask( selectedRows, lastSequence );
        } );
    }

    insertTask ( selectedRows, lastSequence ) {
        this.ncTaskPlanGridData = [];
        if ( !selectedRows ) {
            return;
        }

        for ( let i = 0; i < selectedRows.length; i++ ) {
            let taskObject = {
                "index":                   0,
                "assignTo":                selectedRows[i].assignTo ? selectedRows[i].assignTo : null,
                "attachGrpTaskPlan":       selectedRows[i].attachGrpTaskPlan,
                "attachGrpResult":         0,
                "businessUnit":            this.userData.businessUnit,
                "completedBy":             null,
                "dateActionDue":           null,
                "dateCompleted":           null,
                "dateExtended":            null,
                "dateInspected":           null,
                "dateModified":            null,
                "escsn":                   null,
                "extendedBy":              null,
                "inspectedBy":             null,
                "inspectComplete":         "F",
                "inspectCompleteBool":     false,
                "isResultTextRevised":     "F",
                "isTaskPlanTextRevised":   selectedRows[i].ncTaskCodeText ? "T" : "F",
                "lastEscLoginid":          null,
                "lineNumber":              this.ncLineItem.lineNumber ? this.ncLineItem.lineNumber : 1,
                "ncsn":                    this.ncRecord.ncsn,
                "ncLetter":                this.ncLineItem.ncLetter ? this.ncLineItem.ncLetter : 'A',
                "ncLetterOrd":             0,
                "nextEscDate":             null,
                "parentTpsn":              0,
                "predecessorId":           0,
                "resultMtsn":              0,
                "revision":                1,
                "skillLevel":              selectedRows[i].skillLevel,
                "taskCode":                selectedRows[i].taskCode,
                "taskComplete":            "F",
                "taskCompleteBool":        false,
                "taskDesc":                selectedRows[i].taskDesc,
                "taskId":                  1,
                "taskPlanMtsn":            0,
                "taskSequence":            ++lastSequence,
                "tpsn":                    0,
                "whoModified":             this.userData.loginId,
                "resultsText":             '',
                "taskPlanText":            selectedRows[i].ncTaskCodeText,
                "taskPlanType":            selectedRows[i].taskPlanType,
                "isEditable":              true,
                "preventPriorTaskEditSeq": selectedRows[i].preventPriorTaskEditSeq
            };
            this.ncTaskPlanGridData.push( taskObject );
        }
        this.saveTaskPlans();
    }

    saveTaskPlans () {
        let ncLettersList = [ this.ncLineItem.ncLetter ];
        let lineNumbers = [ 1 ];
        $log.info( 'saveTaskPlans' );
        let request = {
            "businessUnit": this.userData.businessUnit,
            "ncsn":         this.ncRecord.ncsn,
            "loginId":      this.userData.loginId,
            "ncTaskPlans":  this.ncTaskPlanGridData,
            "ncStatus":     this.ncRecord.ncStatus,
            "ncPwadmin":    this.ncPwadmin,
            "letters":      ncLettersList,
            "lineNumbers":  lineNumbers
        };

        return this.ncDiscrepancyService.saveNcTaskPlans( request )
            .then( data => {
                $log.info( 'Received saveNcTaskPlans: ', data );
                let message = data.message;
                if ( message ) {
                    if ( message.indexOf( "exception" ) >= 0 ) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.ncData.ncRecord = data.ncRecord;
                    this.domain.setNcData(this.ncData);
                    this.updateNcLineItem();
                    this.updateWithNcRecord(this.ncData.ncRecord);
                    if (this.forceProcessChildNc) {
                        this.processChildNc();
                    } else {
                        this.moveToTaskPlan();
                    }
                }
            } );
    }
    updateNcLineItem () {
        if (this.currentNumber && this.currentNumber > -1) {
            this.ncLineItem = this.getNCLine( this.currentNumber );
        } else {
            if (this.scope.currentNumber > -1) {
                this.ncLineItem = this.getNCLine( this.scope.currentNumber );
            }
        }
        this.populateCodes();
    }

    cancelTasksUsingTemplate() {
        this.taskTemplateModalOpened = false;
        if (this.forceProcessChildNc) {
            this.processChildNc();
        }
    }
    moveToTaskPlan() {
        let params = {
            "currentLetter":    this.ncLineItem.ncLetter,
            "fromState":        this.$state.current.name,
            "recordIsViewOnly": !(this.domain.userHasEditAccess && this.screenPerm && this.domain.relatedNcTypeAllowsEdit) || this.domain.lockedByOther,
            "lineNumber":       1,
            "currentNumber":    this.scope.currentNumber,
            "currentDisp":      this.ncLineItem.disposition
        };
        super.navigateToPage( 'nctaskplan', params );
    }
    isVisibleDetailTaskPlanReq() {
        let isVisible = lodash.get(this.lookUpUIElementById, "detailTaskPlanReq.isVisible", false);
        lodash.forEach(this.NCDrawerView, (element) => {
            if (element.id === 'detailTaskPlanReq') {
                isVisible = false;
            }
        });
        return isVisible;
    }

    allowNavNextLine() {
        if ( !this.isNullOrEmpty( this.ncData.nclines )
        && (this.scope.currentNumber != null || this.scope.currentNumber != undefined)
        && this.ncData.nclines.length - 1 > this.scope.currentNumber
        && !this.isFromNcUIConfig ) {
            return false;
        }
        return true;
    }

    allowNavPreviousLine() {
        if ( !this.isNullOrEmpty( this.ncData.nclines )
        && (this.scope.currentNumber != null || this.scope.currentNumber != undefined)
        && this.scope.currentNumber > 0
        && !this.isFromNcUIConfig ) {
            return false;
        }
        return true;
    }
    navigateToChildNc() {
        if (!this.domain.isShopFloorNc && this.ncLineItem.childDocNcsn) {
            this.$state.go('app.nonconformance.ncidentification', { "ncsn": this.ncLineItem.childDocNcsn, "stateToReturn": this.$state.current.name });
        } else if (this.ncLineItem.childDocNcsn) {
            this.$state.go('app.shopfloorexecution.sfenonconformance.sfencidentification', { "ncsn": this.ncLineItem.childDocNcsn, "stateToReturn": this.$state.current.name });
        }
    }
    getNcDescText() {
        let desc = '';
        if (this.ncType.activateDis === 'F') {
            if (this.ncLineItem.ncDesc && this.ncLineItem.ncDesc.includes(this.vari[0].NC_DESCRIPTION_TASK_PLAN)) {
                return this.ncLineItem.ncDesc;
            }
            desc = (this.ncLineItem.ncDesc) ? (this.ncLineItem.ncDesc +  '<br>') : '';
            desc += this.vari[0].NC_DESCRIPTION_TASK_PLAN;
        } else {
            desc = this.vari[0].NC_DESCRIPTION_TASK_PLAN;
        }
        return desc;
    }
}

export default ncDiscrepancyController;
