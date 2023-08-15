// LINT_TAG 22514B01F4C1CE6D1CC2DC577649E3FB587CEA0B06CFA394994DF4DD905FAC82

'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import NonconformanceController from '../nonconformance.controller';
import GridController, { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick, gridGetSelectedRowsDataAll, updateGridColumns } from '../../grid/grid.controller';
import NonconformanceGetRequestDto from '../../../common/dataservice/dataTransferObject/NonconformanceGetRequestDto';
import MemoRequestDto from '../../../common/dataservice/dataTransferObject/memoRequestDto';
import NcDispositionManagerSaveRequestDto from '../../../common/dataservice/dataTransferObject/ncDispositionManagerSaveRequestDto';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class ncDispositionController extends NonconformanceController {
    constructor ( ncDispositionService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $compile, $location, $timeout, nctypesetupdomain, messageDialogBoxService, notificationService, shopfloorexecutiondomain ) {
        super( 'ncDisposition', dataService, nonconformancedomain, ncDispositionService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService, shopfloorexecutiondomain );
        this.stateName = $state.current.name;
        this.siState = this.domain.getSiStateData();
        this.processClick = false;
        this.ncDispositionService = ncDispositionService;
        this.lookUp = {};
        this.ncScope = $scope;
        this.llBomListGridContainer = this.enums.LL_BOM_DISP_LIST_GRID_CONTAINER;
        this.llBomListGenericName = this.enums.LL_BOM_DISP_LIST_GENERIC_NAME;
        this.ncTypeListGridContainerFailChain = "ncTypeListGridContainerFailChain";
        this.standardDispoGridContainer = 'standardDispoGridContainer';
        this.serialAssignGridContainer = 'serialAssignGridContainer';
        this.traceGridContainer = 'traceGridContainer';
        this.assignGridContainer = 'assignGridContainer';
        this.loginIdContainer = 'loginIdContainer';
        this.dispositionManagerGridContainer = 'dispositionManagerGridContainer';
        this.dispositionManagerAuditGridContainer = 'dispositionManagerAuditGridContainer';
        this.isCreateApprovalGroup = false;
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        this.parentScope = $scope.$parent.$parent.vm;
        this.serialAssignGridData = [];
        this.screenPerm = this.userData.menuAccessMap.NCtsDisposition349 && this.userData.menuAccessMap.NCtsDisposition349.accessType == 'E';
        this.scope = {};
        this.location = $location;
        this.ncLineItem = {};
        this.scope.currentNumber = 0;
        this.isFirstLoad = false;
        this.taskPlanEnable = false;
        this.isFromNcUIConfig = false;
        this.isStandardTextUsed = false;
        this.detailTaskPlanReqChanged = false;
        if ( this.$state.current.name.includes('nctypesetupuiconfig') ) {
            this.isFromNcUIConfig = true;
            this.domain.clear();
            this.nctypesetupdomain = nctypesetupdomain;
            this.domain.setNcType( this.nctypesetupdomain.ncType );
            this.domain.ncTypeObject = this.nctypesetupdomain.ncType;
            this.setLanguageFromUiConfiguration();
        }
        this.domain.defaultContacts = [];
        this.traceGridData = [];
        this.assignGridData = [];
        this.userClickedOkayForNcInvestWarning = [];
        this.cannotDelete = true;
        this.isMutipleReceiverAttachedWithNC = false;
        this.textLoadedSet = new Set();
        this.investTextLoadedSet = new Set();
        this.hasDependency = true;
        this.messageDialogBoxService = messageDialogBoxService;

        // BEGIN FROM DISPOSITION MANAGER
        this.domain.isNcUpdating = false;

        this.fromIP = $stateParams.linkFromIP;
        this.fromWOStatus = $stateParams.linkFromWO;
        this.fromNCList = $stateParams.linkFromNCList;
        this.ipStateData = $stateParams.ipStateData;
        this.currentNumber = $stateParams.currentNumber;
        this.ncsn = $stateParams.ncsn;
        this.dispositionManagerIsIncomplete = true;
        this.ncDescriptionMemoIsReadOnly = true;
        this.actionNeededMemoIsReadOnly = true;
        this.actionTakenMemoIsReadOnly = true;
        this.dispositionManagerIsIncomplete = true;
        this.useDispositionManager = false;

        this.usePreviousDispositionRecord = false;
        this.previousDisposition = "";
        this.previousActionNeededMemo = "";
        this.previousActionTakenMemo = "";
        this.previousOriginalActionNeededMemo = "";
        this.previousOriginalActionTakenMemo = "";
        this.domain.dispositionManagerDispostionChanged = false;

        this.taskCodeMessage = this.vari[0].SELECTION_SETS_FLAGS_ON_GRID;

        this.defectCode = {};
        this.defectCodes = [ { "defectCodes": '', "defLongDesc": '' } ];
        this.dispositionCodes = [];
        this.isMultipleWorkOrderAttachedWithNC = false;
        this.isMultiWorkWithZeroSplit = false;
        this.isQtyReadOnly = false;
        this.isPrefillComment = false;
        this.taskTemplateModalOpened = false;

        this.getDefectCodes().then(data => {
            if (data && data.length) {
                for (let i = 0; i < data.length; i++) {
                    this.defectCodes.push(data[i]);
                }
            }
            this.defectCode = angular.merge({}, this.defectCodes[0]);
        });
        // END FROM DISPOSITION MANAGER

        this.setIsStatusViewOnly( false );
        this.loadData( this );

        this.updateProcessEnabled();

        $scope.$on( 'tip:logout', () => {
            $log.info( "ncDisposition tip:logout" );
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

        $scope.$on( 'CANCEL_DATA', () => {
            $log.info("CANCEL_DATA");
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on( 'NC_RECORD_SAVE', () => {
            // this.saveCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
            if (!this.useDispositionManager) {
                this.saveData().catch(() => {
                });
            } else {
                this.saveDataForDispositionManager();
            }
        } );
        //        $scope.$on( 'NC_RECORD_REVERSE', ( event, args ) => {
        //            self.reverseRecord( args.newNcStatus );
        //        } );
        $scope.$on( 'NC_RECORD_PROCESS', () => {
            // this.saveCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
            this.process();
        } );

        $scope.$on( 'NC_MODIFY_KEY_DATA_UPDATED', () => {
            this.getAllocatedBasedOnLetter();
        } );

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("NCDispositionId", displayAdminPane);

        $scope.$on('LANGUAGE_READY', function ( event ) {
            self.vari = self.dataService.returnLanguage();
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        });
        if ( self.vari ) {
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        }

        $scope.$on('ESCAPE_PRESSED_MODAL_CLOSED', function () {
            if (self.taskTemplateModalOpened) {
                self.taskTemplateModalOpened = false;
                self.moveToTaskPlan();
            }
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        if ($stateParams.reverse) {
            this.handleReverse();
        }
        this.acceptedWarning = false;
        this.saveParentDispositionData();
        this.forceNavigate = false;
        this.finishedLoadingDefDispDesc = true;
        this.firstLoad = true;
        this.domain.findFormLoaded.serialAssign = false;
        this.domain.findFormLoaded.partNumber = false;
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "nctypesetupdomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }

        updateGridColumns(this.serialAssignGridContainer, this.ncDispositionService.getSerialAssignGridColumns(this.vari[0]), this.timeout);
    }

    updateProcessEnabled () {
        this.domain.setProcessEnabled(!this.dispositionManagerIsIncomplete && this.domain.userHasEditAccess
                && this.ncRecord.ncStatus == 'WD' && this.screenPerm && this.ncPwAdmin.allowProcDis == 'T' && this.domain.relatedNcTypeAllowsEdit && !this.readOnlyForSupplierRestrictedUser);
    }

    saveParentDispositionData() {
        // if (this.domain.dispositionNeedsToBeSaved == true) {
        //     this.getSavedDispositionData();
        //     this.saveDispositionData();
        //     this.domain.dispositionNeedsToBeSaved = false;
        // }
        if (this.domain.childNcNotSaved == true) {
            let message = this.vari[0]["FAILURE_CHAIN_REQUIRED"];
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.domain.childNcNotSaved = false;
            this.getSavedDispositionData();
            this.domain.isNcUpdating = true;
        }
    }

    updateNcLineItem () {
        let currentNumber = 0;
        if (this.currentNumber && this.currentNumber > -1) {
            this.ncLineItem = this.getNCLine( this.currentNumber );
        } else {
            if (this.domain.currentSelectedLetter) {
                currentNumber = this.getCurrentSelectedLetterIndex();
            }
            this.ncLineItem = this.getNCLine( currentNumber );
        }
        this.populateCodes();
    }

    loadData ( self ) {
        if (this.ncsn) {
            let request = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           this.ncsn,
                "isNcViewOnly":   false,
                "securityGroups": this.userData.securityGroups,
            };
            this.ncDispositionService.getNcRecord(request)
                .then(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setNcData(data);
                        this.ncData = this.domain.getNcData();
                        this.ncData.nclines = this.sortByLetter(this.ncData.nclines, item => item.ncLetter);
                        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
                        this.domain.setNcType(this.ncType);
                        this.domain.ncTypeObject = this.ncType;
                        this.ncRecord = this.ncData.ncRecord;
                        this.updateNcLineItem();
                        super.setHeaderInfo( this.ncRecord, this.parentScope );
                        this.updateWithNcRecord(self.ncRecord); // TESTING THIS
                    }
                });
        }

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
        // }
        this.ncRecord = this.ncData.ncRecord;
        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        this.ncPwAdmin = this.domain.getPwadmin();
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }

        if (this.ncRecord) {
            this.useDispositionManager = this.ncType.activateDispositionManager === 'T' && this.ncRecord.ncSerials !== 'F' && this.ncRecord.ncQtyNc === 1;

            this.updateNcLineItem();

            // BEGIN FROM DISPOSITION MANAGER
            if (this.useDispositionManager) {
                this.serialNumber = this.ncData.serialMaster[0].serialNumber;
                let nonconformanceGetRequestDto = new NonconformanceGetRequestDto();
                nonconformanceGetRequestDto.businessUnit = this.userData.businessUnit;
                nonconformanceGetRequestDto.loginId = this.userData.loginId;
                nonconformanceGetRequestDto.ncsn = this.ncRecord.ncsn;
                this.getDispositionManagerData(nonconformanceGetRequestDto);
                this.getDispositionCodes(this.ncData.ncTypeObject.useDisToTypRel).then(data => {
                    if (data && data.length) {
                        for (let i = 0; i < data.length; i++) {
                            this.dispositionCodes.push(data[i]);
                        }
                    }
                });
            } else {
                this.dispositionManagerIsIncomplete = false;
            }
            // END FROM DISPOSITION MANAGER;
        }

        if (this.ncRecord) {
            this.updateWithNcRecord(this.ncRecord);
        }

        if ( ( self.ncRecord && self.ncRecord.ncsn ) || self.isFromNcUIConfig ) {
            self.activate();
        }

        if ( this.ncRecord && this.ncRecord.ncsn > 0 ) {
            let params = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.ncDispositionService.getNcMutipleReceivers( params ).then( data => {
                if ( data.message ) {
                    //Show Error or No?

                } else {
                    if ( data.ncMutipleReceiversList && data.ncMutipleReceiversList.length > 0 ) {
                        self.isMutipleReceiverAttachedWithNC = true;
                    } else {
                        self.isMutipleReceiverAttachedWithNC = false;
                    }
                }
            } );
        }

        if ( this.ncRecord && this.ncRecord.ncsn > 0 ) {
            let params = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit
            };

            this.dataService.getAssociatedWorkOrders(params).then(data => {
                if (data.data.message) {
                    //Show Error or No?

                } else {
                    if ( data.data.workOrderList && data.data.workOrderList.length > 0 ) {
                        self.isMultipleWorkOrderAttachedWithNC = true;
                    } else {
                        self.isMultipleWorkOrderAttachedWithNC = false;
                    }
                }
            });
        }

        if (this.ncLineItem.lineNumber > 0) {
            this.isPrefillComment = true;
        }

        this.ncStdDisElement = {
            "id":         "tancstddis",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardDispoModalValue"
        };
        setTimeout( function () {
            self.dataLoading = false;
        }, 250 );
    }

    activate () {
        super.activate();
        this.generateLetterList();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadNCDispositionData();
        this.addApprovalGrp = false;
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        let self = this;
        this.sortableOptionsNCDrawer = {
            "connectWith": '#NCDispositionId .tipitem',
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
            "connectWith": '#NCDispositionId .tipitem',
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
            "connectWith": '#NCDispositionId .tipitem',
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
            "connectWith": '#NCDispositionId .tipitem',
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

        this.sortableOptionsChildView = {
            "connectWith": '#NCDispositionId .tipitem',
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
        this.sortableOptionsPopupView = {
            "connectWith": '#NCDispositionId .tipitem',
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

        if ( !this.userData.isWebAdmin || !this.isFromNcUIConfig || this.userData.menuAccessMap.NCfrmNcType372.accessType != "E" ) {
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

    initAttachmentBars () {
        this.dispositionAttachSettings = {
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

        // BEGIN FROM DISPOSITION MANAGER
        this.ncDescriptionAttachSettings = {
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

        this.actionNeededAttachSettings = {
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

        this.actionTakenAttachSettings = {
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

        this.addLetterNcDescriptionAttachSettings = {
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

        this.actionNeededAuditAttachSettings = {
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

        this.actionTakenAuditAttachSettings = {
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

        this.closureAttachmentSettings = {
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
        // END FROM DISPOSITION MANAGER

        this.setupAttachBars( this.dispositionAttachSettings );
        this.setupAttachBars( this.standardDispoAttachSettings );
        this.setupAttachBars( this.investigationAttachSettings );

        // BEGIN FROM DISPOSITION MANAGER
        this.setupAttachBars( this.ncDescriptionAttachSettings );
        this.setupAttachBars( this.actionNeededAttachSettings );
        this.setupAttachBars( this.actionTakenAttachSettings );
        this.setupAttachBars( this.addLetterNcDescriptionAttachSettings );
        this.setupAttachBars( this.actionNeededAuditAttachSettings );
        this.setupAttachBars( this.actionTakenAuditAttachSettings );
        this.setupAttachBars( this.closureAttachmentSettings );
        this.setupAttachBars( this.ncTaskTemplateCodeAttachSettings );
        // END FROM DISPOSITION MANAGER
    }

    generateLetterList () {
        if ( !this.isFromNcUIConfig && this.ncRecord ) {
            this.letterList = this.sortByLetter(this.ncData.nclines, item => item.ncLetter).map(item => item.ncLetter);
            // this.letterList = [];
            // let i = 0;
            // let letter;
            // if ( this.ncData && this.ncData.nclines && this.ncData.nclines.length > 0 ) {
            //     let highestLetter = this.ncData.nclines[this.ncData.nclines.length - 1].ncLetter;
            //     do {
            //         letter = this.getLetterFromNumber( i );
            //         this.letterList.push( letter );
            //         i++;
            //     } while ( letter != highestLetter );
            // }
        }
    }

    assignViewDataSources ( generalView, subAssyView,  standardView, NCDrawerView, childView, popupView ) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( subAssyView );
        this.assignUILayoutDataSources( standardView );
        this.assignUILayoutDataSources( NCDrawerView );
        this.assignUILayoutDataSources( childView );
        this.assignUILayoutDataSources( popupView );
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

    dataModified () {
        if ( this.ncRecord.ncsn && !this.dataLoading && !this.navigateBtnClick ) {
            this.domain.isNcUpdating = true;
            //Lock the record
            if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                super.lockNc(this.ncRecord.ncsn);
            }
        }
        this.timeout(() => {
            this.navigateBtnClick = false;
        }, 200);
    }

    changeDisposition() {
        if (this.ncType.ncShowDisDesc == 'T' && this.ncLineItem.disposition != '') {
            this.getDispCodeDesc();
        }
        this.checkForTaskPlan = true;
        this.dataModified();
        if (this.ncLineItem.detailTaskPlanReq == 'F' || this.isNCDescriptionTaskPlanTextRequired(this.ncLineItem.detailTaskPlanReq, this.ncLineItem.disposition, this.ncTypeTaskPlanTemplates) ) {
            if (this.checkDispositionCodeTaskPlanRelExists(this.ncLineItem.disposition, this.ncTypeTaskPlanTemplates) == 'T') {
                this.ncLineItem.detailTaskPlanReq = 'T';
                this.enableDisableTaskPlanButton();
                this.ncLineItem.dispDescription = this.getNcDescText();
                this.ncLineItem.isTextRevised = 'T';
                this.detailTaskPlanReqChanged = true;
            }
        } else if (this.detailTaskPlanReqChanged) {
            this.ncLineItem.detailTaskPlanReq = 'F';
            this.enableDisableTaskPlanButton();
            if (this.ncLineItem.dispDescription && (this.ncLineItem.dispDescription.includes(this.vari[0].NC_DESCRIPTION_TASK_PLAN))) {
                this.ncLineItem.dispDescription = this.ncLineItem.dispDescription.replace(this.vari[0].NC_DESCRIPTION_TASK_PLAN, '');
                this.ncLineItem.dispDescription = this.ncLineItem.dispDescription.replace('<br>', '');
                this.ncLineItem.isTextRevised = 'T';
            }
            this.detailTaskPlanReqChanged = false;
        }
    }

    drilldownRevisedBy() {
        this.domain.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.ncLineItem.loginid, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    defaultUiFields () {
        this.NCDrawerView = [

        ];
        this.popupView = [

        ];
        this.generalView = [
            {
                "id":             "letterAndLine",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "ncLineItem",
                "bindValue":      "letterAndLine",
                "helpdoc_key":    "LETTER"
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "scope",
                "bindValue":      "highestLine",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":                      "loginId",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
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
            {
                "id":                "lineQty",
                "elementType":       "number",
                "displayLabelID":    "QUANTITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName":    "ncLineItem",
                "bindValue":         "lineQty",
                "drawRedBorder":     false,
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "QUANTITY"
            },
            {
                "id":                      "costOfQuality",
                "elementType":             "number",
                "displayLabelID":          "COST_OF_QUALITY",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName":          "ncLineItem",
                "bindValue":               "costOfQuality",
                "drawRedBorder":           false,
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   this.ncType.activateDispositionManager === 'F',
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "numMaxValue":             "99999999",
                "numMinValue":             "0",
                "maxlength":               8,
                "helpdoc_key":             "COST_OF_QUALITY"
            },
            {
                "id":                      "subtierSupplier",
                "elementType":             "dropdown",
                "displayLabelID":          "SUBTIER_SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "subtierSupplier",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "subtierSupplierList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       true,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUB_TIER_SUPPLIER"
            },
            {
                "id":                      "disposition",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "DISPOSITION_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "dispositions",
                "bindValue":               "disposition",
                "codePropertyName":        "disCode",
                "descriptionPropertyName": "disLongDesc",
                "ngChangeEventName":       "changeDisposition",
                "drawRedBorder":           false,
                "helpdoc_key":             "DISPOSITION_CODE"
            },
            {
                "id":                      "causeCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CAUSE_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "ncCauseCodes",
                "bindValue":               "causeCode",
                "codePropertyName":        "causeCode",
                "descriptionPropertyName": "causeLongDesc",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false,
                "helpdoc_key":             "CAUSE_CODE"
            },
            {
                "id":                "detailTaskPlanReq",
                "elementType":       "checkbox",
                "displayLabelID":    "TASK_PLAN_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        false,
                "width":             'col-xs-12 col-sm-6 col-md-6',
                "dataSourceName":    "ncLineItem",
                "ngChangeEventName": "enableDisableTaskPlanButton",
                "bindValue":         "detailTaskPlanReq",
                "helpdoc_key":       "DETAIL_TASK_PLANNING_REQUIRED_FOR_THIS_LINE_ITEM"
            },
            {
                "id":                "customerReportable",
                "elementType":       "checkbox",
                "displayLabelID":    "CUSTOMER_REPORTABLE",
                "isVisible":         true,
                "isReadOnly":        false,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName":    "ncLineItem",
                "ngChangeEventName": "dataModified",
                "bindValue":         "customerReportable",
                "helpdoc_key":       "CUSTOMER_REPORTABLE"
            }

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
                "id":                      "dispDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "INSTRUCTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "dispDescription",
                "attachmentSettingsName":  "dispositionAttachSettings",
                "attachmentSaveEventName": "saveDispositionAttachments",
                "ngChangeEventName":       "updateDispositionText",
                "drawRedBorder":           false,
                "zoomMemoEventName":       "openZoomMemoForm",
                "helpdoc_key":             "INSTRUCTIONS"
            },
            {
                "id":                      "ncInvestigation",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "INVESTIGATION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "ncInvestigation",
                "attachmentSettingsName":  "investigationAttachSettings",
                "attachmentSaveEventName": "saveInvestigationAttachments",
                "ngChangeEventName":       "updateInvestigationText",
                "drawRedBorder":           false,
                "zoomMemoEventName":       "openZoomMemoForm",
                "helpdoc_key":             "INVESTIGATION"
            },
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
                "helpdoc_key":    "SPLIT_FROM_NC_NUMBER"

            },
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

    loadNCDispositionData () {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the Nc Dispsotion information to the UI: Fields, grids and the Nc Dispsotion Objective attachment bar. */
    bindDataToScreen () {
        if ( !this.isFromNcUIConfig ) {
            if ( this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T' ) {
                this.loadSerialAssignGridWithData();
            }
            this.updateWithNcRecord(this.ncRecord);
            this.sortLines();
            if ( this.ncData.nclinesD && this.ncData.nclinesD.length > 0 ) {
                this.scope.highestLine = this.ncData.nclinesD[this.ncData.nclinesD.length - 1].letterAndLine;
                this.scope.lineNumber = this.ncData.nclinesD[this.ncData.nclinesD.length - 1].lineNumber;
                let currentNumber = 0;
                if (this.currentNumber && this.currentNumber > -1) {
                    this.ncLineItem = this.getNCLine( this.currentNumber );
                } else {
                    if (this.domain.currentSelectedLetter) {
                        currentNumber = this.getCurrentSelectedLetterIndex();
                    }
                    this.ncLineItem = this.getNCLine( currentNumber );
                }
                this.ncLineItemOrig = jQuery.extend( true, {}, this.ncLineItem );
                this.checkModifyNclineD();
                this.getAllocatedBasedOnLetter();
                this.getChildNc();
            } else {
                this.ncLineItem = {};
                this.scope.highestLine = '';
                this.scope.lineNumber = 0;
            }
            this.populateCodes();
        }
        // this.formatDate();
        this.loadUILayout();
    }

    getCurrentSelectedLetterIndex() {
        let index = 0;
        let letterLineList = this.ncData.nclinesD.map(elem => elem.letterAndLine);
        if (!this.domain.currentSelectedLine) {
            this.domain.currentSelectedLine = 1;
        }
        index = letterLineList.indexOf(this.domain.currentSelectedLetter + this.domain.currentSelectedLine.toString());
        return index;
    }

    populateCodes () {
        this.ncDomainData = this.domain.getNcData();
        if ( !super.objectIsEmpty( this.ncLineItem ) ) {
            this.ncLineItem.ncCauseCodes = [];
            if ( this.ncData.ncCauseCodes ) {
                this.ncLineItem.ncCauseCodes  = this.ncData.ncCauseCodes.filter(row => row.ncTrace === "T");
                this.ncLineItem.ncCauseCodes.sort((a, b) => (a.causeCode > b.causeCode) ? 1 : -1);
            }

            this.ncLineItem.dispositions = [];
            if ( this.ncData.ncPreDispCodes ) {
                this.ncLineItem.dispositions = this.ncData.ncPreDispCodes;
                this.ncLineItem.dispositions.sort((a, b) => (a.disCode > b.disCode) ? 1 : -1);
            }

            this.ncLineItem.subtierSupplierList = [];
            if ( this.ncDomainData && this.ncDomainData.subtierSuppliers ) {
                this.ncLineItem.subtierSupplierList.push( "" );
                for ( let i = 0; i < this.ncDomainData.subtierSuppliers.length; i++ ) {
                    this.ncLineItem.subtierSupplierList.push( this.ncDomainData.subtierSuppliers[i] );
                }
                this.ncLineItem.subtierSupplierList.sort();
            }

            //inactive code will not be in the list
            if (this.ncLineItem.causeCode) {
                let clauseCodeList = this.ncLineItem.ncCauseCodes.filter(row => row.causeCode === this.ncLineItem.causeCode);
                if (clauseCodeList.length == 0) {
                    this.ncLineItem.ncCauseCodes.push({ "causeCode": this.ncLineItem.causeCode });
                }
            }
            if (this.ncLineItem.disposition) {
                let dispositionList = this.ncLineItem.dispositions.filter(row => row.disCode === this.ncLineItem.disposition);
                if (dispositionList.length == 0) {
                    this.ncLineItem.dispositions.push({ "disCode": this.ncLineItem.disposition });
                }
            }
        }
    }

    setElementState ( element, readOnlyValue, validateValue, forceRequired, editWoRevValue ) {
        if ( readOnlyValue == 'T' || this.getIsStatusViewOnly() || this.readOnlyForSupplierRestrictedUser) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !( this.canEditThisStatus || ( editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse ) );
        }
        this.lookUpUIElementById[element].isViewOnlyUser = this.domain.userHasViewAccessNcType;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = ( readOnlyValue != 'T' ) && ( validateValue == 'V' || ( validateValue != 'D' && forceRequired == 'T' ) ) ? true : false;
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
            this.setElementState("costOfQuality", "F", "O", this.ncType.forceCostOfQuality);
            this.setElementState("disposition", "F", "O", this.ncType.fillDisWd, this.ncType.editDispOnDispTab);
            this.setElementState("causeCode", "F", "O", this.ncType.fillCcWd, this.ncType.editCauseOnDispTab);
            this.setElementState("subtierSupplier", "F", this.ncType.subtierSupplierValidate, "F");
            this.setElementState("dispDescription", "F", "O", "F", this.ncType.editDispInstOnDispTab);
            $('#dispDescription').attr('contenteditable', !this.lookUpUIElementById["dispDescription"].isReadOnly);
            this.setElementState("dispPn", this.ncType.lockDispPnFld, this.ncType.dispPnValidate, "F");
            this.setElementState("dispPnSn", this.ncType.lockDispSnFld, this.ncType.dispSnValidate, "F");
            this.setElementState("referenceDesignator", "F", this.ncType.dispRefDesigValidate, this.ncType.forceReferenceDesig);
            this.setElementState("customerReportable", "F", "O", "F", this.ncType.editReportableOnDispTab);
            if ( this.ncRecord ) {
                this.isNcNonTraceable = ( this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F' );
                if (!this.isMultiWorkWithZeroSplit) {
                    this.setElementState( "lineQty", !this.isNcNonTraceable ? 'T' : 'F', "O", "F" );
                }
            }

            let validate = "O";
            validate = (this.ncType.activateDis == 'T' || this.ncType.activateDispositionManager == 'T') ? "O" : (this.isFromNcUIConfig ? "O" : "D");
            this.setElementState("detailTaskPlanReq", (this.ncPwAdmin.allowEditTaskPlanReq == 'F') ? "T" : "F", validate, "F");
            // if ( validate == "O" && this.lookUpUIElementById.detailTaskPlanReq.dataSource ) {
            //     this.lookUpUIElementById.detailTaskPlanReq.dataSource.detailTaskPlanReq = this.ncType.activateTaskPlanningDis;
            // }

            let readOnly = (this.ncPwAdmin.allowEditInvestigation == "1") ? "T" : "F";
            validate = (this.ncPwAdmin.allowEditInvestigation == "1" || this.ncPwAdmin.allowEditInvestigation == "2") ? "O" : "D";
            this.setElementState("ncInvestigation", readOnly, validate, (this.ncType.mustEnterInvestigation == "P") ? "T" : "F", this.ncType.editInvestOnDispTab);
            $('#ncInvestigation').attr('contenteditable', !this.lookUpUIElementById["ncInvestigation"].isReadOnly);
            this.investigationAttachSettings.isViewOnly = readOnly === 'T' || this.investigationAttachSettings.isViewOnly;
            // if (this.ncType.activateTaskPlanningDis == 'F') {
            //     this.setElementState("detailTaskPlanReq", "F", "D", "F", "F");
            // }
            for (let i = 0; i < this.NCDrawerView.length; i++) {
                //this flag is needed to skip the validation of those which are moved to drawer
                this.lookUpUIElementById[this.NCDrawerView[i].id].isHidden = true;
            }
        } else {
            setTimeout(() => this.enableDisableFields(), 0);
        }

        if (this.ncRecord) {
            this.updateProcessEnabled();
        } else {
            this.domain.setProcessEnabled( false );
        }
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateNcType( scope ) {
        let self = scope;
        self.updateCustomElementValidations(self);
        self.ncType.forceCostOfQuality = self.lookUpUIElementById.costOfQuality.forceRequired ? "T" : "F";
        self.ncType.subtierSupplierValidate = self.lookUpUIElementById.subtierSupplier.validationType;
        self.ncType.dispPnValidate = self.lookUpUIElementById.dispPn.validationType;
        self.ncType.lockDispPnFld = self.lookUpUIElementById.dispPn.isLocked ? "T" : "F";
        self.ncType.dispSnValidate = self.lookUpUIElementById.dispPnSn.validationType;
        self.ncType.lockDispSnFld = self.lookUpUIElementById.dispPnSn.isLocked ? "T" : "F";
        self.ncType.dispRefDesigValidate = self.lookUpUIElementById.referenceDesignator.validationType;
        self.ncType.forceReferenceDesig = self.lookUpUIElementById.referenceDesignator.forceRequired ? "T" : "F";
        self.nctypesetupdomain.createNewDisable = true;
        self.nctypesetupdomain.deleteDisable = true;
        self.nctypesetupdomain.saveDataDisable = false;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.childView, this.popupView ];
        super.activateTypeCodeSetup( combinedArrayOfAllSection );
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.childView, this.popupView ];
        super.assignTypeCodeChangeEvent( combinedArrayOfAllSection, this.updateNcType );
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    openTaskPlanning () {
        $log.info( 'openTaskPlanning' );
        let self = this;
        this.saveData().then( () => {
            if (!this.taskTemplateModalOpened) {
                this.moveToTaskPlan();
            }
        } ).catch(() => {
        });
    }

    moveToTaskPlan() {
        let params = {
            "currentLetter":    this.ncLineItem.ncLetter,
            "fromState":        this.$state.current.name,
            "recordIsViewOnly": !(this.domain.userHasEditAccess && this.screenPerm && this.domain.relatedNcTypeAllowsEdit) || this.domain.lockedByOther,
            "lineNumber":       this.ncLineItem.lineNumber,
            "currentNumber":    this.scope.currentNumber,
            "currentDisp":      this.ncLineItem.disposition
        };
        // this.$state.go('app.nonconformance.nctaskplan', params);
        super.navigateToPage( 'nctaskplan', params );
    }

    process () {
        if (!this.useDispositionManager) {
            this.processClick = true;
            this.validateNclinesData(true).then(result => {
                this.saveData().then(() => {
                    if (this.validateQty()) {
                        this.processToNextNcStatus();
                    }
                }).catch(() => {
                });
            });
        } else {
            if (this.domain.isNcUpdating || this.originalActionNeededMemo !== this.actionNeededMemo || this.originalActionTakenMemo !== this.actionTakenMemo) {
                this.saveDispositionManager(getGridInstance(this.dispositionManagerGridContainer).getSelectedRowsData()[0]).then(data => {
                    this.processToNextNcStatus();
                });
            } else {
                let docRevision = this.getDocRevision(this.ncLineItem, this.ncData.nclinesD);
                this.saveCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber, null, docRevision).then(() => {
                    this.processToNextNcStatus();
                });
            }
        }
    }

    warningClickOk() {
        this.doFocus();
    }

    clickWarningYes () {
        if ( this.focusId == "ncInvestigation" ) {
            this.userClickedOkayForNcInvestWarning.push( this.currentLineIndex );
            this.lookUpUIElementById.ncInvestigation.drawRedBorder = false;
        }

        angular.element( '#warningMessYesNoNcDisp' ).modal( 'hide' );
        this.focusId = '';
        let onProcess = this.onProcess;
        this.validateNclinesDataWithoutMemos(onProcess).then( () => {
            this.saveData().then( () => {
                //Process => Do not forget to process when there are M validations
                if (onProcess) {
                    if (this.validateQty()) {
                        this.processToNextNcStatus();
                    }
                }
            } ).catch(() => {
            });
        }, () => {
        } );
    }

    clickWarningNo () {
        if ( this.focusId == "ncInvestigation" ) {
            let index = this.userClickedOkayForNcInvestWarning.indexOf( this.currentLineIndex );
            if ( index > -1 ) {
                this.userClickedOkayForNcInvestWarning.splice( index, 1 );
            }
        }

        angular.element( '#warningMessYesNoNcDisp' ).modal( 'hide' );
        this.doFocus();
    }

    doFocus () {
        if ( this.focusId ) { //set focus for validation.
            setTimeout(() => {
                $( '#' + this.focusId ).focus();
                this.focusId = "";
            }, 1);
        }
    }

    isRequired ( element, value, message ) {
        $log.info( "isValidField" );
        if ( this.lookUpUIElementById[element].isRequired && this.isNullOrEmpty( value ) ) {
            this.lookUpUIElementById[element].drawRedBorder = true;
            this.warningMessage = message + ": " + this.ncLineItem.ncLetter + this.ncLineItem.lineNumber;
            this.focusId = element;
            //angular.element( '#warningMessNcDisp' ).modal( 'show' );
            this.displayErrorMessage(this.warningMessage);
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById[element].drawRedBorder = false;
            return false;
        }
    }

    checkViewUpdate () {
        if ( this.scope.currentNumber != this.origIdx ) {
            this.updateViews();
        }
    }

    // Need memos loaded so we can do validation correctly
    preloadAllMemos () {
        var deferred = this.$q.defer();
        var promiseList = [];
        if (this.ncData.nclinesD) {
            for ( let i = 0; i < this.ncData.nclinesD.length; i++ ) {
                let promise = this.loadMemosForLine( i );
                promiseList.push( promise );
            }

            Promise.all( promiseList ).then( function () {
                deferred.resolve( [] );
            } );
        }
        return deferred.promise;
    }

    validateNclinesData (onProcess) {
        // $log.info("validateNclinesData");
        let deferred = this.$q.defer();
        this.origIdx = this.scope.currentNumber;
        let promise1 = this.preloadAllMemos();
        let promise2 = this.loadCustomElementsDataForValidation(this.ncData.nclinesD);
        Promise.all( [ promise1, promise2 ] ).then(() => {
            this.validateNclinesRequired(0, deferred, onProcess);
        }, () => {
            deferred.reject("nclines not valid");
        });

        return deferred.promise;
    }

    validateNclinesDataWithoutMemos (onProcess) {
        let deferred = this.$q.defer();
        this.origIdx = this.scope.currentNumber;
        setTimeout( () => {
            this.validateNclinesRequired( 0, deferred, onProcess );
        }, () => {
            deferred.reject( "nclines not valid" );
        }, 1 );
        return deferred.promise;
    }

    validateNclinesRequired (index, deferred, onProcess) {
        if (index < this.ncData.nclinesD.length) {
            this.scope.currentNumber = index;
            this.ncLineItem = this.getNCLine(index);
            this.populateCodes();

            if (this.isRequired("causeCode", this.ncLineItem.causeCode, this.vari[0].CAUSE_CODE_REQUIRED)) {
                this.checkModifyNclineD();
                deferred.reject('nclines not valid');
                return;
            }
            if (this.ncLineItem.causeCode && this.ncType.srCauseCodeUsedFromTab == 'D' && this.checkIfSupplierNeeded(this.ncLineItem, this.ncData.ncCauseCodes, "causeCode", "warningMessNcDisp")) {
                this.checkModifyNclineD();
                deferred.reject('nclines not valid');
                return;
            }
            if (this.isRequired("disposition", this.ncLineItem.disposition, this.vari[0].DISPOSITION_REQUIRED)) {
                this.checkModifyNclineD();
                deferred.reject('nclines not valid');
                return;
            }
            if (this.isRequired("costOfQuality", this.ncLineItem.costOfQuality, this.vari[0].COST_OF_QUALITY_REQUIRED)) {
                this.checkModifyNclineD();
                deferred.reject('nclines not valid');
                return;
            }
            if (this.isRequired("referenceDesignator", this.ncLineItem.referenceDesignator, this.vari[0].REFERENCE_DESIGNATOR_REQUIRED)) {
                this.checkModifyNclineD();
                deferred.reject('nclines not valid');
                return;
            }
            if (this.isRequired("dispDescription", this.ncLineItem.ncDesc, this.vari[0].NC_DISP_DESC_REQ)) {
                this.checkModifyNclineD();
                deferred.reject('nclines not valid');
                return;
            }
            if (this.ncType.frcCmpltDisPop == 'T' && this.ncLineItem.popupComplete == 'F') {
                this.warningMessage = this.getVariMessage("POPUP_IS_INCOMPLETE");
                //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                this.displayErrorMessage(this.warningMessage);
                this.checkModifyNclineD();
                deferred.reject('nclines not valid');
                return;
            }

            if ((this.ncType.allowZeroSplit == 'F' && this.isNullOrEmpty(this.ncData.nclinesD[index].lineQty))) {
                this.lookUpUIElementById.lineQty.drawRedBorder = true;
                this.warningMessage = this.vari[0].LINE_QTY_MUSTBE_GREATER_THAN_ZERO + ": " + this.ncData.nclinesD[index].letterAndLine;
                //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                this.displayErrorMessage(this.warningMessage);
                this.checkModifyNclineD();
                this.checkViewUpdate();
                deferred.reject('nclines not valid');
                return;
            }

            if (this.lookUpUIElementById.ncInvestigation.isVisible && !this.lookUpUIElementById.ncInvestigation.isHidden) {
                if (this.isRequired("ncInvestigation", this.ncLineItem.ncInvestigation, this.vari[0].NC_INVEST_REQUIRED)) {
                    this.checkModifyNclineD();
                    deferred.reject('nclines not valid');
                    return;
                } else if (this.ncType.mustEnterInvestigation == "M" && this.isNullOrEmpty(this.ncLineItem.ncInvestigation)) {
                    if (!this.userClickedOkayForNcInvestWarning.includes(index)) {
                        this.lookUpUIElementById.ncInvestigation.drawRedBorder = true;
                        this.warningMessage = this.vari[0].NC_INVEST_NOT_ENTERED + ": " + this.ncLineItem.letterAndLine;
                        this.currentLineIndex = index;
                        this.focusId = "ncInvestigation";
                        this.onProcess = onProcess;
                        angular.element('#warningMessYesNoNcDisp').modal('show');
                        this.checkModifyNclineD();
                        this.checkViewUpdate();
                        deferred.reject('nclines not valid');
                        return;
                    }
                }
            }

            let self = this;
            this.validData = true;
            this.focusId = "";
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
            this.childView.forEach(function (element) {
                self.isCustomElementValid(element);
            });
            this.popupView.forEach(function (element) {
                self.isCustomElementValid(element);
            });
            /* Custom Element validation ends */
            if (!this.validData) {
                angular.element( '#warningMessNcDisp' ).modal( 'show' );
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
                this.checkModifyNclineD();
                this.checkViewUpdate();
                deferred.reject('nclines not valid');
                return;
            } else {
                this.validateNclinesRequired(index + 1, deferred, onProcess);
            }
        } else {
            this.scope.currentNumber = this.origIdx;
            this.ncLineItem = this.getNCLine(this.scope.currentNumber);
            this.populateCodes();
            this.checkModifyNclineD();
            this.updateViews();
            this.getChildNc();
            deferred.resolve([]);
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
                        this.warningMessage = this.getVariMessage(data.message);
                        this.focusId = null;
                        angular.element('#warningMessNcDiscrep').modal('show');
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
                        this.warningMessage = message;
                        this.focusId = null;
                        angular.element('#warningMessNcDiscrep').modal('show');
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

    validateQty() {
        for (let i = 0; i < this.ncData.nclines.length; i++) {
            let nclinesDQtyTotal = 0;
            for (let j = 0; j < this.ncData.nclinesD.length; j++) {
                if (this.ncData.nclinesD[j].ncLetter == this.ncData.nclines[i].ncLetter) {
                    nclinesDQtyTotal = nclinesDQtyTotal + this.ncData.nclinesD[j].lineQty;
                }
            }

            if (!this.compareDecimalEqual(nclinesDQtyTotal, this.ncData.nclines[i].lineQty)) {
                this.warningMessage = this.vari[0].QTY_NOT_VALID_FOR_DIS + ' ' + this.ncData.nclines[i].ncLetter;
                //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                this.displayErrorMessage(this.warningMessage);
                return false;
            }
        }
        return true;
    }

    getDefaultContacts () {
        if ( this.ncRecord && this.ncRecord.ncSupplier ) {
            let self = this;
            let params = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     this.isNullOrEmpty( this.ncRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data => {
                if ( data.data.message ) {
                    self.warningMessage = self.vari[0].VIEW_PERSON_APPR_GRP;
                    //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                    self.displayErrorMessage(self.warningMessage);
                } else {
                    if ( data.data.contactList.length > 0 ) {
                        self.domain.defaultContacts[0] = data.data.contactList[0];
                        if ( data.data.contactList[1] ) {
                            self.domain.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            } );
        }
    }

    saveDispositionData(autoDisplayPopup) {
        return this.$q((resolve, reject) => {
            this.domain.saveDispositionCalled = true;
            let ncLineList = angular.copy(this.ncData.nclinesD);
            for (var i = 0; i < ncLineList.length; i++) {
                ncLineList[i].ndate = this.dateToFrmtDate(ncLineList[i].ndate);

                if (this.domain.isNcUpdating && this.ncLineItem.ncLetter == ncLineList[i].ncLetter && this.ncLineItem.lineNumber == ncLineList[i].lineNumber) {
                    ncLineList[i].isLetterUpdating = "T";
                }
            }
            let params = {
                "ncLineDList":       ncLineList,
                "ncsn":              this.ncRecord.ncsn,
                "businessUnit":      this.userData.businessUnit,
                "loginId":           this.userData.loginId,
                "overWriteTaskPlan": this.domain.savedOvrWriteTaskPlan
            };
            let currentLineD = angular.copy(this.ncLineItem);
            this.updateMemosTextForLetter();
            this.ncDispositionService.saveNcDisposition(params).then(data => {
                $log.info('Received: ', data);
                let message = data.message;
                this.domain.saveDispositionCalled = false;
                if (message && message != "FORCE_TO_CREATE_CHILD_NC") {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                        //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        this.displayErrorMessage(this.warningMessage);
                    }
                    resolve();
                } else {
                    let self = this;
                    if (data.ncLineCls) {
                        this.ncData.nclinesCls = data.ncLineCls;
                        this.domain.lineItemUpdated = true;
                    }

                    if (autoDisplayPopup) {
                        this.openPopup67();
                    }

                    this.setCustomElementsReadOnlyLogic(!data.ncLineDList || data.ncLineDList.length == 0);
                    let docRevision = this.getDocRevision(this.ncLineItem, data.ncLineDList);

                    this.saveCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber, null, docRevision).then(() => {
                        this.ncData.nclinesD = data.ncLineDList;
                        this.resetMemoTextFlags();
                        super.ncDataWasSaved();
                        self.dataLoading = true;
                        if ((this.scope.currentNumber && this.scope.currentNumber != -1) || this.scope.currentNumber == 0) {
                            this.ncLineItem = this.getNCLine(this.scope.currentNumber);
                        }
                        this.populateCodes();
                        this.domain.setNcData(this.ncData);
                        this.updateWithNcRecord(this.ncData.ncRecord);
                        if (!this.processClick) {
                            this.checkFromState();
                        }
                        this.textLoadedSet.clear();
                        this.investTextLoadedSet.clear();
                        this.forceProcessChildNc = false;
                        if (message == "FORCE_TO_CREATE_CHILD_NC") {
                            this.forceProcessChildNc = true;
                        } else {
                            this.checkModifyNclineD();
                            this.updateViews();
                            setTimeout(function () {
                                self.dataLoading = false;
                            }, 250);
                        }
                        if (currentLineD && !this.isNullOrEmpty(currentLineD.disposition) && this.checkForTaskPlan) {
                            this.checkAddTaskTemplate();
                        }
                        this.detailTaskPlanReqChanged = false;
                        resolve();
                    });
                }
            });
        });
    }

    setSavedDipositionData() {
        this.domain.ncRecordSaved = angular.copy(this.ncRecord);
        this.domain.ncDataSaved = angular.copy(this.ncData);
        this.domain.ncLineItemSaved = angular.copy(this.ncLineItem);
    }

    getSavedDispositionData() {
        this.ncRecord = angular.copy(this.domain.ncRecordSaved);
        this.ncData = angular.copy(this.domain.ncDataSaved);
        this.ncLineItem = angular.copy(this.domain.ncLineItemSaved);
        this.ncLineItemOrig = jQuery.extend( true, {}, this.domain.ncLineItemSaved );
    }

    saveData(cleanup, doValidateBOM = true, autoDisplayPopup) {
        let promise1;
        return this.$q((resolve, reject) => {
            let promise;
            if (!cleanup && doValidateBOM) {
                promise = this.validateBOM();
            } else {
                promise = this.$q.resolve([]);
            }
            let overWriteTaskPlan = false;
            this.showOverWriteTaskPlan = false;
            this.isSameDispositionCodeTaskPlanTemplates().then(()=>{
                promise1 = new Promise((resolve, reject) => {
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
                let promise2 = (!cleanup) ? this.saveConfigFromNcDisposition() : this.$q.resolve([]);
                Promise.all( [ promise, promise1, promise2 ] ).then(() => {
                    let ncLineList = angular.copy(this.ncData.nclinesD);
                    for (var i = 0; i < ncLineList.length; i++) {
                        ncLineList[i].ndate = this.dateToFrmtDate(ncLineList[i].ndate);
                    }
                    let params = {
                        "ncLineDList":       ncLineList,
                        "ncsn":              this.ncRecord.ncsn,
                        "businessUnit":      this.userData.businessUnit,
                        "loginId":           this.userData.loginId,
                        "overWriteTaskPlan": overWriteTaskPlan
                    };
                    let currentLineD = angular.copy(this.ncLineItem);
                    if (cleanup) {
                        super.saveAndCleanup(params, cleanup);
                        resolve([]);
                    } else {
                        this.domain.dispositionNeedsToBeSaved = false;
                        this.domain.savedOvrWriteTaskPlan = overWriteTaskPlan;
                        let tempLineD = currentLineD;
                        tempLineD.ndate = this.dateToFrmtDate(tempLineD.ndate);
                        let currentLineDList = [];
                        currentLineDList.push(tempLineD);
                        let paramsForChildNc = {
                            "ncLineDList":       currentLineDList,
                            "ncsn":              this.ncRecord.ncsn,
                            "businessUnit":      this.userData.businessUnit,
                            "loginId":           this.userData.loginId,
                            "overWriteTaskPlan": overWriteTaskPlan
                        };
                        this.dataService.getConfirmationChildNcSaving(paramsForChildNc)
                            .then( data => {
                                if (data.data.message == "FORCE_TO_CREATE_CHILD_NC") {
                                    this.forceNavigate = true;
                                    this.setSavedDipositionData();
                                    this.processChildNc();
                                    resolve([]);
                                } else {
                                    if (!this.domain.saveDispositionCalled) {
                                        this.saveDispositionData(autoDisplayPopup).then( () => {
                                            resolve([]);
                                        });
                                    }
                                }
                            });
                    }
                }).catch(() => {
                    reject([]);
                });
            });
        });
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
        && this.ncLineItemOrig.disposition != this.ncLineItem.disposition;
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
        this.taskPlanTemplates = this.ncDispositionService.getTaskPlanTemplate( request )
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
        gridConfig.columns = this.ncDispositionService.getTaskPlanGridTemplateUpperColumns( this.vari[0] );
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
        gridConfig.columns = this.ncDispositionService.getTaskPlanGridTemplateLowerColumns( this.vari[0] );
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
        var self = this;
        e.currentSelectedRowKeys.forEach( function ( rowData ) {
            let ncTaskTemplateCodeTextReqDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": self.userData.businessUnit
            };
            if ( ncTaskTemplateCodeTextReqDto.mtsn != null && ncTaskTemplateCodeTextReqDto.mtsn != 0 ) {
                self.ncDispositionService.getMemoText( ncTaskTemplateCodeTextReqDto )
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
                    let promise = self.ncDispositionService.getMemoText( ncTaskCodeTextReqDto )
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

        for ( var i = 0; i < selectedRows.length; i++ ) {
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
        let lineNumbers = [ this.ncLineItem.lineNumber ];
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

        return this.ncDispositionService.saveNcTaskPlans( request )
            .then( data => {
                $log.info( 'Received saveNcTaskPlans: ', data );
                let message = data.message;
                if ( message ) {
                    if ( message.indexOf( "exception" ) >= 0 ) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element( '#warningMessNcDisp' ).modal( 'show' );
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

    cancelTasksUsingTemplate() {
        this.taskTemplateModalOpened = false;
        if (this.forceProcessChildNc) {
            this.processChildNc();
        }
    }

    processChildNc() {
        angular.element( "#allocateDeallocate" ).modal( 'hide' );
        this.timeout(() => {
            this.domain.dispositionNeedsToBeSaved = true;
            if (this.ncType.childDocType != null && this.ncType.childDocType != "") {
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
                            let ncsn = this.ncData.ncRecord.ncsn;
                            let parentSerials = this.ncRecord.ncSerials;
                            this.ncData = this.domain.getNcData();
                            this.ncData.serialMaster = [];
                            // this.ncData.ncRecord = this.ncRecord;
                            let newNcRecord = {
                                "ncsn":                 0,
                                "ncnumber":             '',
                                "ncType":               this.ncType.childDocType,
                                "ncFailChain":          this.ncRecord.ncFailChain,
                                "ncFailChainLvl":       this.ncRecord.ncFailChainLvl,
                                "ncFactoryCode":        this.ncRecord.ncFactoryCode,
                                "ncLocation":           this.ncRecord.ncLocation,
                                "ncProgramcode":        this.ncRecord.ncProgramcode,
                                "customerNumber":       this.ncRecord.customerNumber,
                                "ncProject":            this.ncRecord.ncProject,
                                "ncContract":           this.ncRecord.ncContract,
                                "ncPriority":           this.ncRecord.ncPriority,
                                "modLinkFrom":          'NC',
                                "modLinkSn":            this.ncRecord.ncsn,
                                "originatingWorkOrder": this.ncRecord.workOrder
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
                                this.ncData.ncTypeObject = data.data.ncType;
                                this.ncType = data.data.ncType;
                                this.domain.setNcType(  this.ncType );
                                this.domain.ncTypeObject = this.ncType;
                                this.domain.isNcCreateInit = true;
                                this.dataService.tempNcType = this.ncType;
                                this.dataService.tempNcData = this.ncData;
                                this.domain.parentNcData = angular.copy(this.ncRecord);
                                this.dataService.tempNcData.ncLetter = this.ncLineItem.ncLetter;
                                this.dataService.tempNcData.lineNumber = this.ncLineItem.lineNumber;
                                this.dataService.tempNcData.lineQty = this.ncLineItem.lineQty;
                                this.dataService.childNcCreating = true;
                                this.dataService.priviousState = this.$state.current.name;
                                this.domain.stateToReturn = this.$state.current.name;
                                this.navigateToIdentification( null, true);
                            });
                        }
                    } );
            } else {
                this.openNcTypeModal();
            }
        });
    }

    getLlBomGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.ncDispositionService.getLlBomGridColumns(this.vari[0]);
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

        this.ncDispositionService.getNcTypeList( modLinkFrom, typeSrClass )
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
        $log.info( 'Submit NC type' );
        let dataGrid = getGridInstance( this.ncTypeListGridContainerFailChain );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        let pass = true;

        if ( selectedRows.length > 0 ) {
            if ( this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncsn ) {
                this.unlockNc( this.domain.getNcData().ncRecord.ncsn );
            }
            let ncType = selectedRows[0];
            this.domain.setSelectedListRow( null );
            this.domain.clear();
            angular.element( '#NcTypeList' ).modal( 'hide' );

            // WR-II-35481-0174.04, WR-II-35481-0174.05
            if ( this.domain.isShopFloorNc ) {
                if ( ncType.forceSerialUse == 'T' && ncType.invokeTraceControl != 'N' && this.domain.sfeWorkOrder.traceBySerialNumber == 'T' && this.domain.sfeWorkOrder.woSerialCount == 0 ) {
                    pass = false;
                    this.warningMessage = this.vari[0].NC_REQUIRES_SERIAL_NUMBERS;
                    angular.element ( '#warningMessNc' ).modal ( 'show' );
                }
            }
            if ( pass ) {
                this.domain.setNcType( ncType );
                this.domain.ncTypeObject = ncType;
                this.ncData = {};
                this.ncData.ncsn = 0;
                this.ncData.ncNumber = ncType.typeCode + "-NEW";
                this.ncData.ncStatus = "NEW";
                let newNcRecord = {
                    "ncsn":                 0,
                    "ncnumber":             ncType.typeCode + "-NEW",
                    "ncFailChain":          this.ncRecord.ncFailChain,
                    "ncFailChainLvl":       this.ncRecord.ncFailChainLvl,
                    "ncFactoryCode":        this.ncRecord.ncFactoryCode,
                    "ncLocation":           this.ncRecord.ncLocation,
                    "ncProgramcode":        this.ncRecord.ncProgramcode,
                    "customerNumber":       this.ncRecord.customerNumber,
                    "ncProject":            this.ncRecord.ncProject,
                    "ncContract":           this.ncRecord.ncContract,
                    "ncPriority":           this.ncRecord.ncPriority,
                    "ncType":               ncType.typeCode,
                    "modLinkFrom":          'NC',
                    "modLinkSn":            this.ncRecord.ncsn,
                    "originatingWorkOrder": this.ncRecord.workOrder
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
                    // this.ncType = data.data.ncType;
                    // this.ncTypeExt = data.data.ncTypeExt;
                    // this.domain.setNcType(  this.ncType );
                    // this.domain.ncTypeObject = this.ncType;
                    // this.domain.ncTypeExt = this.ncTypeExt;
                    this.domain.isNcCreateInit = true;
                    this.dataService.tempNcType = this.ncType;
                    this.dataService.tempNcData = this.ncData;
                    this.domain.parentNcData = angular.copy(this.ncRecord);
                    this.dataService.tempNcData.ncLetter = this.ncLineItem.ncLetter;
                    this.dataService.tempNcData.lineNumber = this.ncLineItem.lineNumber;
                    this.dataService.tempNcData.lineQty = this.ncLineItem.lineQty;
                    this.dataService.childNcCreating = true;
                    this.dataService.priviousState = this.$state.current.name;
                    this.domain.stateToReturn = this.$state.current.name;
                    this.navigateToIdentification( null, true);
                });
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

    saveDataForDispositionManager() {
        if ((this.domain.isNcUpdating)
            || (this.originalActionNeededMemo !== this.actionNeededMemo)
            || (this.originalActionTakenMemo !== this.actionTakenMemo)
            || (this.originalncDescriptionMemo !== this.ncDescription)) {
            let rows = getGridInstance(this.dispositionManagerGridContainer).getSelectedRowsData();
            if (rows.length > 0 && rows[0]) {
                if (rows[0].ncLine.length == 1) {
                    this.saveNcLine(getGridInstance(this.dispositionManagerGridContainer).getSelectedRowsData()[0]).then(data => {
                        super.unlockNc(this.ncRecord.ncsn);
                    });
                } else {
                    this.saveDispositionManager(getGridInstance(this.dispositionManagerGridContainer).getSelectedRowsData()[0]).then(data => {
                        super.unlockNc(this.ncRecord.ncsn);
                    });
                }
            }
        } else {
            super.unlockNc(this.ncRecord.ncsn);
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

    processToNextNcStatus () {
        this.nextStatusAssignee = null;
        let self = this;
        let params = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };
        this.ncDispositionService.getNextStatusAssignTo( params ).then( data => {
            if ( data.message ) {
                self.warningMessage = data.message;
                //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                self.displayErrorMessage(self.warningMessage);
            } else {
                if ( data.approvalGroup && data.approvalGroup.length > 0 ) {
                    self.nextStatusAssignee = data.approvalGroup;
                    if ( self.nextStatusAssignee === self.nextStatusAssignee.toLowerCase() ) {
                        self.ncRecord.ncWhoResp = self.nextStatusAssignee;
                        self.validateDispositionCodes();
                    } else {
                        params = {
                            "businessUnit":  self.userData.businessUnit,
                            "approvalGroup": self.nextStatusAssignee
                        };
                        self.ncDispositionService.getApprovalData( params )
                            .then( appData =>  {
                                if ( appData.message ) {
                                    if (self.vari[0][appData.message]) {
                                        self.warningMessage = self.vari[0][appData.message];
                                    } else {
                                        self.warningMessage = appData.message;
                                    }
                                    //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                                    self.displayErrorMessage(self.warningMessage);
                                } else {
                                    self.loginIdGridData = appData.loginIdList;
                                    if ( self.loginIdGridData && self.loginIdGridData.length > 0 ) {
                                        self.loginIdGridConfig = self.getLoginIdGridConfig();
                                        self.doValidateDispositionCodes = true;
                                        angular.element( '#loginIdModal' ).modal( 'show' );
                                    } else {
                                        self.ncRecord.ncWhoResp = appData.approvalGroup;
                                        self.nextStatusAssignee = null;
                                        self.validateDispositionCodes();
                                    }
                                }
                            } );
                    }
                } else {
                    self.validateDispositionCodes();
                }
            }
        } );
    }

    handleReverse () {
        let self = this;
        let nextStatusAssignee = self.ncRecord.ncWhoResp;
        if (nextStatusAssignee === nextStatusAssignee.toLowerCase()) {
            self.ncRecord.ncWhoResp = nextStatusAssignee;
        } else {
            let params = {
                "businessUnit":  self.userData.businessUnit,
                "approvalGroup": nextStatusAssignee
            };
            self.ncDispositionService.getApprovalData(params)
                .then(appData => {
                    if (appData.message) {
                        if (self.vari[0][appData.message]) {
                            self.warningMessage = self.vari[0][appData.message];
                        } else {
                            self.warningMessage = appData.message;
                        }
                        //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                        self.displayErrorMessage(self.warningMessage);
                    } else {
                        self.loginIdGridData = appData.loginIdList;
                        if (self.loginIdGridData && self.loginIdGridData.length > 0) {
                            self.loginIdGridConfig = self.getLoginIdGridConfig();
                            self.doValidateDispositionCodes = false;
                            angular.element('#loginIdModal').modal('show');
                        } else {
                            self.ncRecord.ncWhoResp = appData.approvalGroup;
                            super.setHeaderInfo( this.ncRecord, this.parentScope );
                            this.domain.isNcUpdating = true;
                            super.saveNcData(this.ncRecord);
                        }
                    }
                });
        }
    }

    loginIdModalClickOk () {
        let dataGrid = getGridInstance( this.loginIdContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        if (selectedRows) {
            this.ncRecord.ncWhoResp = selectedRows[0].loginid;
            angular.element( '#loginIdModal' ).modal( 'hide' );
            if (this.doValidateDispositionCodes) {
                this.validateDispositionCodes();
            } else {
                super.setHeaderInfo( this.ncRecord, this.parentScope );
                this.domain.isNcUpdating = true;
                super.saveNcData(this.ncRecord);
            }
        }
    }

    validateDispositionCodes() {
        let params = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "ncnumber":     this.ncRecord.ncnumber,
        };
        this.ncDispositionService.getNcValidateDispositionCodes( params )
            .then( data =>  {
                if ( data.message ) {
                    if (data.message == "DISPOSITION_PREVENT_CLOSURE_ON_WD") {
                        let warningMessage = this.vari[0].DISPOSITION_PREVENT_CLOSURE_ON_WD;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.acceptedWarning = true;
                                    this.processToNextStatus();
                                }
                            });
                    } else {
                        this.warningMessage = this.getVariMessage(data.message);
                        //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                        this.displayErrorMessage(this.warningMessage);
                    }
                } else {
                    this.processToNextStatus();
                }
            } );
    }

    loginIdModalClickCancel () {
        this.assignToTemp = null;
        angular.element( '#loginIdModal' ).modal( 'hide' );
    }

    processToNextStatus () {
        $log.info( 'processToNextNcStatus' );
        let self = this;
        let params = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "ncType":                     this.ncType.typeCode,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation ? this.ncRecord.ncLocation : "",
            // "isCreateApprovalGroup":      false,
            "isInternalUser":             this.internalUser,
            "ncWhoResp":                  this.ncRecord.ncWhoResp,
            "userAcceptedAllWarnings":    this.acceptedWarning
            // "apprGroup":                  this.nextStatusAssignee ? this.nextStatusAssignee : null
        };
        this.ncDispositionService.processToNextNcStatus( params )
            .then( data => {
                if ( data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    self.warningMessage = self.vari[0][data.message];
                    if ( !self.warningMessage ) {
                        self.warningMessage = self.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                    }
                    //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                    self.displayErrorMessage(self.warningMessage);
                } else if (data.message && data.message.includes(self.vari[0].A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                    self.warningMessage = data.message;
                    self.displayErrorMessage(self.warningMessage);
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
                        self.ncDispositionService.getNcRecord( reqParams )
                            .then( ncData => {
                                if ( ncData.message ) {
                                    this.warningMessage = ncData.message;
                                    //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                                    this.displayErrorMessage(this.warningMessage);
                                } else {
                                    self.domain.setNcData( ncData );
                                    self.ncRecord = ncData.ncRecord;
                                    this.updateNcLineItem();
                                    this.updateWithNcRecord(this.ncRecord);
                                    if ( self.userData.restrictSupplier ) {
                                        self.getDefaultContacts();
                                    }
                                    // self.eraseRedBorders();
                                    self.changeState();
                                }
                            } );
                    }
                }
            } );
    }

    createNCApprovalGroup ( newWhoResp, approvalGroup ) {
        if ( newWhoResp ) {
            let self = this;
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
                "userAcceptedAllWarnings":    this.acceptedWarning

            };
            this.createApproval( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    if ( message.indexOf( "exception" ) >= 0 ) {
                        self.warningMessage = message;
                    } else {
                        self.warningMessage = self.vari[0][message];
                    }
                    //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                    self.displayErrorMessage(self.warningMessage);
                } else {
                    angular.element( '#findAssigneeModel' ).modal( 'hide' );
                    self.ncData.ncRecord = data.ncRecord;
                    self.ncRecord = data.ncRecord;
                    // this.updateNcLineItem();
                    super.setHeaderInfo( self.ncRecord, self.parentScope );
                    // this.$state.go('app.nonconformance.ncapprovals', {}, {reload: 'app.nonconformance.ncapprovals'});
                    super.navigateToPage( 'ncapprovals', {}, true );
                }
            } );
        }
    }

    createApproval ( params ) {
        return this.dataService.processToNextNcStatus( params ).then( result => result.data );
    }

    changeState () {
        this.clearSelectedLetterAndLine();
        if ( this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS' ) {
            // this.$state.go('app.nonconformance.ncclosure');
            super.navigateToPage( 'ncclosure' );
        } else if ( this.ncRecord.ncStatus == 'WA' ) {
            // this.$state.go('app.nonconformance.ncapprovals');
            super.navigateToPage( 'ncapprovals' );
        } else if ( this.ncRecord.ncStatus == 'WCA' ) {
            // this.$state.go('app.nonconformance.nccausecorrectiveaction');
            super.navigateToPage( 'nccausecorrectiveaction' );
        }
    }

    getLineQtyForInsertingLine ( letter ) {
        let lineQtyTemp = 0;
        let nclineQty = 0;
        for ( let i = 0; i < this.ncData.nclinesD.length; i++ ) {
            if ( this.ncData.nclinesD[i].ncLetter == letter ) {
                lineQtyTemp = lineQtyTemp + this.ncData.nclinesD[i].lineQty;
            }
        }
        for ( let i = 0; i < this.ncData.nclines.length; i++ ) {
            if ( this.ncData.nclines[i].ncLetter == letter ) {
                nclineQty = this.ncData.nclines[i].lineQty;
                break;
            }
        }
        let lineQty = nclineQty - lineQtyTemp;
        return ((lineQty >= 0) ? lineQty : 0);
    }

    getNcLineForInsertingLine ( letter ) {
        for ( let i = 0; i < this.ncData.nclines.length; i++ ) {
            if ( this.ncData.nclines[i].ncLetter == letter ) {
                return this.ncData.nclines[i];
            }
        }
        return {};
    }

    getNcLineCaCoForInsertingLine ( letter ) {
        if (this.ncData.nclinesCaCo) {
            let caCoLine = this.ncData.nclinesCaCo.filter(row => row.ncLetter == letter);
            return caCoLine.length > 0 ? caCoLine[0] : {};
        }
        return {};
    }

    getCauseCodeForInsertingLine ( letter ) {
        let causeCode = null;
        if ( this.ncData.nclinesCaCo ) {
            for ( let i = 0; i < this.ncData.nclinesCaCo.length; i++ ) {
                if ( this.ncData.nclinesCaCo[i].ncLetter == letter ) {
                    causeCode = this.ncData.nclinesCaCo[i].caCode;
                    break;
                }
            }
        }
        if ( !causeCode ) {
            for ( let i = 0; i < this.ncData.nclines.length; i++ ) {
                if ( this.ncData.nclines[i].ncLetter == letter ) {
                    causeCode = this.ncData.nclines[i].causeCode;
                    break;
                }
            }
        }

        return causeCode;
    }

    getNextLineNumber ( letter ) {
        if ( this.isNullOrEmpty( this.ncData.nclinesD ) ) {
            return 1;
        } else {
            let lineNumber = 0;
            for ( let i = 0; i < this.ncData.nclinesD.length; i++ ) {
                if ( this.ncData.nclinesD[i].ncLetter == letter ) {
                    if ( lineNumber < this.ncData.nclinesD[i].lineNumber ) {
                        lineNumber = this.ncData.nclinesD[i].lineNumber;
                    }
                }
            }
            return ++lineNumber;
        }
    }

    getInsertIndex () {
        if ( this.isNullOrEmpty( this.ncData.nclinesD ) ) {
            return 0;
        } else {
            let index = this.ncData.nclinesD.length - 1;
            for ( let i = 0; i < this.ncData.nclinesD.length; i++ ) {
                if ( this.ncData.nclinesD[i].ncLetter == this.selectedLetter ) {
                    index = i;
                }
            }
            return ++index;
        }
    }

    getLetterLineIndex ( letterAndLine ) {
        let index = 0;
        for ( let i = 0; i < this.ncData.nclinesD.length; i++ ) {
            if ( this.ncData.nclinesD[i].letterAndLine == letterAndLine ) {
                index = i;
            }
        }
        return index;
    }

    getHighestLine () {
        if ( this.isNullOrEmpty( this.ncData.nclinesD ) ) {
            return '';
        } else {
            let highestLine = this.ncData.nclinesD[this.ncData.nclinesD.length - 1].letterAndLine;
            return highestLine;
        }
    }

    setActiveRecord ( index, autoDisplayPopup) {
        $log.info( 'setActiveRecord' );
        this.userClickedOkayForNcInvestWarning = [];
        if ( !this.isNullOrEmpty( this.ncData.nclinesD ) && index != this.scope.currentNumber && index >= 0 && index < this.ncData.nclinesD.length ) {
            //Adding in screen view only flag for onNotificationArrived not setting child variables.
            if (this.domain.lockedByOther) {
                this.setScreenViewOnly(false);
            }
            // No need to hit the server if we can't edit the data
            if ( this.isStatusViewOnly ) {
                this.ncLineItem = this.getNCLine( index );
                this.populateCodes();
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
                this.checkModifyNclineD();
                this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
                this.domain.currentSelectedLine = this.ncLineItem.lineNumber;
                this.getAllocatedBasedOnLetter();
                this.getChildNc();
                this.updateViews();
            } else {
                this.saveData(false, true, autoDisplayPopup).then( () => {
                    this.ncLineItem = this.getNCLine( index );
                    this.populateCodes();
                    this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
                    this.checkModifyNclineD();
                    this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
                    this.domain.currentSelectedLine = this.ncLineItem.lineNumber;
                    this.getAllocatedBasedOnLetter();
                    this.getChildNc();
                    this.updateViews();
                } ).catch(() => {
                });
            }
        }
    }

    clickPrevious () {
        this.navigateBtnClick = true;
        this.setActiveRecord( this.scope.currentNumber - 1 );
    }

    clickNext () {
        this.navigateBtnClick = true;
        this.setActiveRecord( this.scope.currentNumber + 1 );
    }

    clickFirst () {
        this.navigateBtnClick = true;
        this.setActiveRecord( 0 );
    }

    clickLast () {
        this.navigateBtnClick = true;
        this.setActiveRecord( this.ncData.nclinesD.length - 1 );
    }

    clickAdd () {
        $log.info( 'clickAdd' );
        if (this.letterList.length > 1) {
            angular.element( '#letterSelect' ).modal( 'show' );
        } else {
            this.selectedLetter  = this.letterList[0];
            if (this.ncData.nclinesD && this.ncData.nclinesD.length > 0) {
                this.saveData().then(() => {
                    this.addLetter();
                }).catch(() => {
                });
            } else {
                this.addLetter();
            }
        }
    }

    clickAddLetter () {
        $log.info('clickAddLeter');
        angular.element('#letterSelect').modal('hide');
        this.dataModified();
        let self = this;
        if (this.ncData.nclinesD && this.ncData.nclinesD.length > 0) {
            this.saveData().then(() => {
                self.addLetter();
            }).catch(() => {
            });
        } else {
            self.addLetter();
        }
    }

    navigateToChildNc() {
        if (!this.domain.isShopFloorNc && this.ncLineItem.childDocNcsn) {
            this.$state.go('app.nonconformance.ncidentification', { "ncsn": this.ncLineItem.childDocNcsn, "stateToReturn": this.$state.current.name });
        } else if (this.ncLineItem.childDocNcsn) {
            this.$state.go('app.shopfloorexecution.sfenonconformance.sfencidentification', { "ncsn": this.ncLineItem.childDocNcsn, "stateToReturn": this.$state.current.name });
        }
    }

    handleDefaultDispositionDesc(dispositionDesc) {
        let params = {
            "shortDesc":    dispositionDesc,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        return this.ncDispositionService.getStandardDispositionList(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warningMessNcDiscrep').modal('show');
            } else {
                let dispositionDataListGridData = data.dispositionRecordList;
                return this.getStandardDispoMemoText(dispositionDataListGridData[0]).then(()=>{
                    this.actuallyAppendStandardDispo('R').then(()=>{
                        this.isStandardTextUsed = true;
                        this.ncLineItem.dispMtsn = dispositionDataListGridData[0].standDispMtsn || 0;
                        this.handleNcLineLoad();
                        if (!this.autoAssignSerial && this.serialAssignGridData && this.serialAssignGridData.length > 0) {
                            this.updateQuantityBasedOnGrid();
                        }
                        this.finishedLoadingDefDispDesc = true;
                    });
                });
            }
        });
    }

    addLetter() {
        this.finishedLoadingDefDispDesc = false;
        // this.scope.currentNumber = this.scope.currentNumber != -1 ? this.getNumberFromLetter(this.scope.letterHighest) + 1 : 0;
        let lineNum = this.getNextLineNumber(this.selectedLetter);
        if (this.isMultipleWorkOrderAttachedWithNC && lineNum > 1) {
            if (this.domain.ncType.allowZeroSplit != 'T') {
                this.warningMessage = this.vari[0].NC_LETTER_CANNOT_BE_SPLIT_WHEN_MULTIPLE_WORK_ORDER;
                this.displayErrorMessage(this.warningMessage);
                return;
            } else {
                this.isMultiWorkWithZeroSplit = true;
                this.setElementState( "lineQty", 'T', "O", "F" );
            }
        } else {
            this.isMultiWorkWithZeroSplit = false;
            this.setElementState( "lineQty", !this.isNcNonTraceable ? 'T' : 'F', "O", "F" );
        }
        let lineQty = this.getLineQtyForInsertingLine(this.selectedLetter);
        if (lineQty == 0 && this.domain.ncType.allowZeroSplit != 'T' ) {
            this.warningMessage = this.vari[0].LINE_QTY_MUSTBE_GREATER_THAN_ZERO + ": " + this.selectedLetter + lineNum.toString();
            this.displayErrorMessage(this.warningMessage);
            return;
        }
        let causeCodeToFill = this.getCauseCodeForInsertingLine(this.selectedLetter);
        let ncLineForInsertingLetter = this.getNcLineForInsertingLine(this.selectedLetter);
        let disposition = ncLineForInsertingLetter.disposition;
        let dispPn = ncLineForInsertingLetter.dispPn;
        let dispPnSn = ncLineForInsertingLetter.dispPnSn;
        let referenceDesignator = ncLineForInsertingLetter.referenceDesignator;
        let subtierSupplier = ncLineForInsertingLetter.subtierSupplier;
        this.checkForTaskPlan = true;
        this.ncLineItem =
            {
                "attachmentGrp":              0,
                "attachmentGrpInvestigation": 0,
                "businessUnit":               this.userData.businessUnit,
                "causeCode":                  causeCodeToFill,
                "childDocNcsn":               0,
                "costOfQuality":              0,
                "detailTaskPlanReq":          this.detailTaskPlanReqValue(disposition),
                //this.ncType.activateDis == 'T' ? this.ncType.activateTaskPlanningDis : 'F',
                "disposition":                disposition,
                "dispMtsn":                   0,
                "dispPn":                     dispPn,
                "dispPnSn":                   dispPnSn,
                "dresp":                      null,
                "investigationMtsn":          0,
                "isAttachmentRevised":        'F',
                "isInvestAttachmentRevised":  'F',
                "isInvestTextRevised":        'F',
                "isLetterDeleted":            'F',
                "isPopupRevised":             'F',
                "isTextRevised":              'F',
                "lineNumber":                 lineNum,
                "lineQty":                    (this.ncRecord.ncSerials != 'T' && this.ncRecord.ncLotControlled != 'T') ? lineQty : 0,
                "loginid":                    null,
                "ncsn":                       this.ncRecord.ncsn,
                "ncLetter":                   this.selectedLetter,
                "ncLetterOrd":                0,
                "ndate":                      null,
                "popupComplete":              'F',
                "referenceDesignator":        referenceDesignator,
                "revision":                   1,
                "routeCode":                  null,
                "splitToNumber":              null,
                "subtierSupplier":            subtierSupplier,
                "letterAndLine":              this.selectedLetter + lineNum.toString(),
                "dispDescription":            '',
                "ncInvestigation":            '',
                "customerReportable":         'T'
            };

        this.getAllocatedBasedOnLetter().then(() => {
            this.populateCodes();
            this.setNcLineItemFieldsIncaseLost(causeCodeToFill, disposition, dispPn, dispPnSn, referenceDesignator, subtierSupplier);
            if (this.shouldLoadDefaultDispositionText()) {
                this.handleDefaultDispositionDesc(this.ncType.dispositionDesc);
            } else {
                let isAutoDisplayPopup67 = this.ncType ? (this.ncType.frcDsplyDisPop == 'T' && this.ncRecord.ncStatus == 'WD' && this.ncType.typeDisPopup == 67) : false;
                this.handleNcLineLoad(isAutoDisplayPopup67);
                this.finishedLoadingDefDispDesc = true;
            }
            if (this.isNCDescriptionTaskPlanTextRequired(this.ncLineItem.detailTaskPlanReq, this.ncLineItem.disposition, this.ncTypeTaskPlanTemplates)) {
                this.ncLineItem.dispDescription = this.getNcDescText();
                this.ncLineItem.isTextRevised = 'T';
            }
            if( this.firstLoad) {
                this.updateNcLineItem();
                this.firstLoad = false;
            }
        });
    }

    shouldLoadDefaultDispositionText() {
        return this.ncType && this.ncType.dispositionDesc;
    }

    handleNcLineLoad(autoDisplayPopup) {
        if (this.ncData.nclinesD && this.ncData.nclinesD == 0) {
            this.ncData.nclinesD.push(this.ncLineItem);
        } else {
            this.ncData.nclinesD.splice(this.getInsertIndex(), 0, this.ncLineItem);
        }

        this.sortLines();
        this.customElementData = {};
        if ( this.ncType.ncShowDisDesc == 'T' && this.ncLineItem.disposition != '') {
            this.getDispCodeDesc();
        }
        // this.ncData.nclinesD.push(this.ncLineItem);
        // this.scope.letterHighest = this.ncLineItem.ncLetter;
        this.scope.highestLine = this.getHighestLine();
        let index = this.getLetterLineIndex(this.ncLineItem.letterAndLine);
        this.setActiveRecord(index, autoDisplayPopup);

        if (this.ncLineItem.lineNumber > 0) {
            this.isPrefillComment = true;
        }

        if (this.isFirstLoad) {
            this.determineCanEditThisStatus();
            this.enableDisableFields();
            this.isFirstLoad = false;
        }
        this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
        this.domain.currentSelectedLine = this.ncLineItem.lineNumber;
    }

    setNcLineItemFieldsIncaseLost(causeCodeToFill, disposition, dispPn, dispPnSn, referenceDesignator, subtierSupplier) {
        this.ncLineItem.causeCode = causeCodeToFill;
        this.ncLineItem.disposition = disposition;
        this.ncLineItem.dispPn = dispPn;
        this.ncLineItem.dispPnSn = dispPnSn;
        this.ncLineItem.referenceDesignator = referenceDesignator;
        this.ncLineItem.subtierSupplier = subtierSupplier;
    }

    getDispCodeDesc() {
        for (var i = 0; i < this.ncData.ncPreDispCodes.length; i++) {
            if (this.ncData.ncPreDispCodes[i].disCode == this.ncLineItem.disposition) {
                this.ncLineItem.dispDescription = ( this.ncLineItem.dispDescription || '' ) + '\n' + 
                ((this.ncData.ncCaCodes[i] && this.ncData.ncCaCodes[i].disLongDesc) ? this.ncData.ncCaCodes[i].disLongDesc: '' || '' );
            }
        }
        this.ncLineItem.isTextRevised = 'T';
    }

    clickDelete () {
        // $log.info('clickDelete');
        // if (this.isNullOrEmpty(this.ncData.nclinesD)) {
        //     //display warning
        //     return;
        // }
        // // let index = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
        if (!this.canDelete) {
            this.warningMessage = this.vari[0].CAN_NOT_DELETE_NC_LETTER;
            angular.element('#warningMessNcDisp').modal('show');
        } else {
            angular.element('#warningMessYesNoNcDispDelete').modal('show');
        }
    }

    clickWarningYesDelete() {
        angular.element( '#warningMessYesNoNcDispDelete' ).modal( 'hide' );
        if ( this.scope.currentNumber > -1 ) {
            this.dataModified();
            let index = this.scope.currentNumber;
            this.ncData.nclinesD.splice( index, 1 );
            index = index - 1;
            this.scope.highestLine = this.getHighestLine();
            this.ncLineItem = this.getNCLine( index );
            this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
            this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
            this.domain.currentSelectedLine = this.ncLineItem.lineNumber;
            this.checkModifyNclineD();
            this.getAllocatedBasedOnLetter();
            this.getChildNc();
            this.updateViews();
            this.saveData(false, false);
            this.enableDisableFields();
            this.populateCodes();
            if (this.ncLineItem.lineNumber > 0) {
                this.isPrefillComment = true;
            } else {
                this.isPrefillComment = false;
            }
        }
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.ncLineItem = this.ncData.nclinesD[this.scope.currentNumber] = jQuery.extend( true, {}, this.ncLineItemOrig );
        this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
        this.checkModifyNclineD();
        this.getChildNc();
        this.updateViews();
        this.populateCodes();
        this.detailTaskPlanReqChanged = false;
    }

    checkModifyNclineD() {
        if (this.ncLineItem) {
            this.hasDependency = true;
            this.enableDisableFields();
            let params = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit,
                "ncLetter":     this.ncLineItem.ncLetter,
                "lineNumber":   this.ncLineItem.lineNumber
            };
            this.ncDispositionService.checkModifyNclineD(params).then(data => {
                this.hasDependency = !data.modifiable;
                this.canDelete = data.allowDelete;
                this.enableDisableFields();
            });
        }
    }

    sortLines () {
        if (!this.isNullOrEmpty(this.ncData.nclinesD)) {
            this.ncData.nclinesD.splice(0, this.ncData.nclinesD.length, ...this.sortByLetter(this.ncData.nclinesD, item => item.letterAndLine));
        }
    }

    getNCLine ( index ) {
        //this.resetMemoTextFlags();
        if ( index > -1 ) {
            if ( this.ncData.nclinesD && this.ncData.nclinesD.length > 0 ) {
                this.scope.currentNumber = index;
                this.cannotDelete = this.getCannotDelete( index );
                return this.ncData.nclinesD[index];
                // for (let i = 0; i < this.ncData.nclinesD.length; i++) {
                //     if (this.ncData.nclinesD[i].letterAndLine === letterAndLine) {
                //         return this.ncData.nclinesD[i];
                //     }
                // }
            }
        }
        this.cannotDelete = true;
        this.scope.currentNumber = -1;
        return {};
    }

    getCannotDelete ( index ) {
        let higherExists = false;
        let ncLetter = this.ncData.nclinesD[index].ncLetter;
        let lineNumber = this.ncData.nclinesD[index].lineNumber;
        for ( let i = index; i < this.ncData.nclinesD.length; i++ ) {
            if ( this.ncData.nclinesD[i].ncLetter == ncLetter ) {
                if ( this.ncData.nclinesD[i].lineNumber > lineNumber ) {
                    higherExists = true;
                    break;
                }
            }
        }

        return this.isStatusViewOnly || higherExists;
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

    // BEGIN FROM DISPOSITION MANAGER
    getNcLetterData(ncLineData) {
        return ncLineData.ncLetter === this.dispositionManagerData.ncLetter;
    }

    getNumberFromLetter(letter) {
        if (!letter) {
            return -1;
        }
        if (letter.length > 1) {
            return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
        } else {
            return letter.charCodeAt(0) - 65;
        }
    }

    getLetterOrd(letter) {
        if (!letter) {
            return -1;
        }
        if (letter.length > 1) {
            return (letter.charCodeAt(0) * 100) + letter.charCodeAt(1);
        } else {
            return letter.charCodeAt(0);
        }
    }

    getHighestNCLineFromDM () {
        if (this.ncData.ncline && this.ncData.ncline.length > 0) {
            let largestNCLineIndex = 0;
            for (let i = 0; i < this.ncData.ncline.length; i++) {
                if (this.getNumberFromLetter(this.ncData.ncline[i].ncLetter) > this.getNumberFromLetter(this.ncData.ncline[largestNCLineIndex].ncLetter)) {
                    largestNCLineIndex = i;
                }
            }
            return jQuery.extend(true, {}, this.ncData.ncline[largestNCLineIndex]);
        }
        return {};
    }
    // END FROM DISPOSITION MANAGER

    getHighestNCLine () {
        if ( this.ncData.nclinesD && this.ncData.nclinesD.length > 0 ) {
            return this.ncData.nclinesD[this.ncData.nclinesD.length - 1];
        }
        return {};
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.ncLineItemOrig = jQuery.extend( true, {}, this.ncLineItem );
        this.enableDisableTaskPlanButton();
        // this.formatDate();
        this.populateCodes();
        this.dispositionAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrp;
        this.investigationAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrpInvestigation;
        let promise1 = this.loadMemosForLine( this.scope.currentNumber );
        promise1.then(() => {
            this.assignViewDataSources( this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.childView, this.popupView );
        } );
    }

    updateMemosTextForLetter () {
        if ( this.ncLineItem.isTextRevised == 'T' ) {
            this.domain.setMemoText( this.ncLineItem.dispMtsn, this.ncLineItem.dispDescription );
        }
        if ( this.ncLineItem.isInvestTextRevised == 'T' ) {
            this.domain.setMemoText( this.ncLineItem.investigationMtsn, this.ncLineItem.ncInvestigation );
        }
    }

    loadMemosForLine ( lineIndex) {
        var deferred = this.$q.defer();
        if ( lineIndex > -1 && this.ncData.nclinesD.length > lineIndex ) {
            let promise1 = this.loadMemoTextForLetter( lineIndex );
            let promise2 = this.loadInvestMemoTextForLetter( lineIndex );
            Promise.all( [ promise1, promise2 ] ).then( function () {
                deferred.resolve( [] );
            } );
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    loadMemoTextForLetter ( lineIndex ) {
        var deferred = this.$q.defer();
        if (!this.textLoadedSet.has(lineIndex)) {
            this.textLoadedSet.add(lineIndex);
            let self = this;
            let memoTextReqDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         this.ncData.nclinesD[lineIndex].dispMtsn,
                "businessUnit": this.userData.businessUnit
            };

            if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                let memoText = this.domain.getMemoText(memoTextReqDto.mtsn);
                if (memoText != null) {
                    this.ncData.nclinesD[lineIndex].dispDescription = memoText;
                    deferred.resolve([]);
                } else {
                    return this.ncDispositionService.getMemoText(memoTextReqDto)
                        .then(data => {
                            if (data && data.text !== null && data.text !== "") {
                                self.ncData.nclinesD[lineIndex].dispDescription = data.text;
                                self.domain.setMemoText(memoTextReqDto.mtsn, data.text);
                            }
                            deferred.resolve([]);
                        });
                }
            } else {
                this.ncData.nclinesD[lineIndex].dispDescription = '';
                deferred.resolve([]);
            }
        } else {
            deferred.resolve([]);
        }
        return deferred.promise;
    }

    loadInvestMemoTextForLetter ( lineIndex ) {
        var deferred = this.$q.defer();
        if (!this.investTextLoadedSet.has(lineIndex)) {
            this.investTextLoadedSet.add(lineIndex);
            let self = this;
            // Investigation Description
            let memoTextReqDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         this.ncData.nclinesD[lineIndex].investigationMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                let memoText = this.domain.getMemoText(memoTextReqDto.mtsn);

                if (memoText != null) {
                    if (memoText !== "") {
                        this.ncData.nclinesD[lineIndex].ncInvestigation = memoText;
                    }
                    deferred.resolve([]);
                } else {
                    return this.ncDispositionService.getMemoText(memoTextReqDto)
                        .then(data => {
                            if (data && data.text !== null && data.text !== "") {
                                self.ncData.nclinesD[lineIndex].ncInvestigation = data.text;
                                self.domain.setMemoText(memoTextReqDto.mtsn, data.text);
                            }
                            deferred.resolve([]);
                        });
                }
            } else {
                this.ncData.nclinesD[lineIndex].ncInvestigation = '';
                deferred.resolve([]);
            }
        } else {
            deferred.resolve([]);
        }
        return deferred.promise;
    }

    saveDispositionAttachments ( attachmentGrp ) {
        this.ncLineItem.attachmentGrp = attachmentGrp;
        this.ncLineItem.isAttachmentRevised = 'T';
        this.dataModified();
    }

    saveInvestigationAttachments ( attachmentGrp ) {
        this.ncLineItem.attachmentGrpInvestigation = attachmentGrp;
        this.ncLineItem.isInvestAttachmentRevised = 'T';
        this.dataModified();
    }

    updateDispositionText () {
        console.log( "updateDispositionText" );
        this.ncLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    updateInvestigationText () {
        console.log( "updateInvestigationText" );
        this.ncLineItem.isInvestTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        if ( this.ncData.nclinesD ) {
            for ( let i = 0; i < this.ncData.nclinesD.length; i++ ) {
                this.ncData.nclinesD[i].isTextRevised = 'F';
                this.ncData.nclinesD[i].isAttachmentRevised = 'F';
                this.ncData.nclinesD[i].isInvestTextRevised = 'F';
                this.ncData.nclinesD[i].isInvestAttachmentRevised = 'F';
            }
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly (canEditThisStatus) {
        this.setIsStatusViewOnly( true, canEditThisStatus );
        this.dispositionAttachSettings.isViewOnly = true;
        this.standardDispoAttachSettings.isViewOnly = true;
        this.investigationAttachSettings.isViewOnly = true;
        $('#dispDescription').attr('contenteditable', false);
        $('#ncInvestigation').attr('contenteditable', false);
        setTimeout(()=>{
            if (this.customDataDivArray) {
                this.customDataDivArray.map(e =>{
                    $("#" + e).attr('contenteditable', false);
                });
            }
        });
        let combinedArrayOfAllSection = [ this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.childView, this.popupView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
        this.isQtyReadOnly = true;
    }

    setIsStatusViewOnly ( disabled, canEditThisStatus ) {
        this.domain.setProcessEnabled( !disabled );
        if (!canEditThisStatus) {
            this.isStatusViewOnly = disabled;
        }
        if (this.isStatusViewOnly) {
            if (this.ncRecord && this.ncRecord.ncsn > 0 && !this.domain.lockedByOther) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        }
    }

    getIsStatusViewOnly () {
        return this.isStatusViewOnly || super.objectIsEmpty( this.ncLineItem );
    }

    // /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout () {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements(!this.ncData.nclinesD || this.ncData.nclinesD.length == 0);
        let supplierRestrictionReadOnlyPromise = this.setReadOnlyFlagForSupplierRestrictedUser();
        Promise.all( [ loadCustomElementPromise, supplierRestrictionReadOnlyPromise ] ).then( () => {
            console.log(`LOADED CUSTOM ELEMENTS`);
            let ncType = this.ncType.typeCode;
            let typeRev = this.ncType.typeRev;
            let self = this;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     ncType,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout( params ).then( result => {
                if ( result && angular.isString( result.layoutObject ) ) {
                    let uiLayoutObj = angular.fromJson( result.layoutObject );
                    if ( uiLayoutObj ) {
                        $log.info( "Loading custom layout from server" );
                        let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.subAssyView, uiLayoutObj.standardView, uiLayoutObj.NCDrawerView, uiLayoutObj.childView, uiLayoutObj.popupView ] );
                        let allDefaultElements = super.createAndLoadLookUpMap( [ self.generalView, self.subAssyView, self.standardView, self.NCDrawerView, self.childView, self.popupView ] );
                        if ( uiLayoutObj.generalView ) {
                            self.generalView = self.mergeUiLayout( uiLayoutObj.generalView, self.generalView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.subAssyView ) {
                            this.subAssyView = this.mergeUiLayout( uiLayoutObj.subAssyView, this.subAssyView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.standardView ) {
                            self.standardView = self.mergeUiLayout( uiLayoutObj.standardView, self.standardView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.NCDrawerView ) {
                            self.NCDrawerView = self.mergeUiLayout( uiLayoutObj.NCDrawerView, self.NCDrawerView, allSavedElements, allDefaultElements );
                            this.originalNCDrawerView = [];
                            this.NCDrawerView.forEach(drawerRecord => {
                                this.originalNCDrawerView.push(drawerRecord);
                            });
                        }
                        if ( uiLayoutObj.childView ) {
                            self.childView = self.mergeUiLayout( uiLayoutObj.childView, self.childView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.popupView ) {
                            self.popupView = self.mergeUiLayout( uiLayoutObj.popupView, self.popupView, allSavedElements, allDefaultElements );
                        }
                    }
                } else {
                    $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + ncType );
                    if ( result && result.message ) {
                        $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                }
                self.assignViewDataSources( self.generalView, self.subAssyView, self.standardView, self.NCDrawerView, self.childView, self.popupView );
                let combinedArrayOfAllSection = [ self.generalView, self.subAssyView, self.standardView, self.NCDrawerView, self.childView, self.popupView ];
                this.disableIconsForViewOnlyUsers(combinedArrayOfAllSection);
                self.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
                this.resetMemoTextFlags();
                self.determineCanEditThisStatus();
                if ( self.isNullOrEmpty( self.ncData.nclinesD ) ) {
                    self.isFirstLoad = true;
                }
                self.enableDisableFields();

                if (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly()) {
                    this.setScreenViewOnly(false);
                }

                if (this.ncRecord && this.ncRecord.ncsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.ncRecord.ncsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element('#warningMessNcDisp').modal('show');
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly(false);
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    angular.element('#warningMessNcDisp').modal('show');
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
                    this.setScreenViewOnly(true);
                }
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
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
        this.childView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.popupView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    determineCanEditThisStatus() {
        super.setHeaderInfo(this.ncRecord, this.parentScope);
        if (this.isFromNcUIConfig) {
            this.setIsStatusViewOnly(true);
            this.isFromNcUIConfig = true;
            this.scope.highestLine = '';
        } else {
            let userCanEdit = (this.domain.userHasEditAccess && this.ncRecord && this.ncRecord.ncStatus
                                && !this.ncData.recordAlreadyLocked && this.screenPerm && this.domain.relatedNcTypeAllowsEdit);
            this.canEditWithoutReverse = false;
            this.canEditThisStatus = false;
            if (userCanEdit) {
                this.canEditThisStatus = (this.ncRecord.ncStatus == "WD");
                if (!this.canEditThisStatus) {
                    switch (this.ncRecord.ncStatus) {
                        case "VD":
                            this.canEditWithoutReverse = false;
                            break;
                        case "CLS":
                            this.canEditWithoutReverse = (this.ncPwAdmin.alwEditWoRevCls == 'T') ? true : false;
                            break;
                        default:
                            this.canEditWithoutReverse = (this.ncPwAdmin.alwEditWoRev == 'T') ? true : false;
                    }
                }
            }
            let canEditThisStatus = (this.ncRecord.ncStatus == "WD" || this.canEditWithoutReverse);
            if (!userCanEdit || !this.canEditThisStatus || (this.domain.isNCOnHold()) || this.readOnlyForSupplierRestrictedUser ) {
                this.setScreenViewOnly(canEditThisStatus);
            } else {
                this.setIsStatusViewOnly(false);
            }
        }
    }

    validatePartNum () {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        if ( ncType.dispPnValidate == "V" ) {
            let params = {
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "partNumber":         this.ncLineItem.dispPn
            };
            this.ncDispositionService.validatePartNum( params )
                .then( data =>{
                    if ( data.message ) {
                        this.warningMessage = this.vari[0][data.message];
                        this.lookUpUIElementById.dispPn.drawRedBorder = true;
                        angular.element( '#warningMessNcDiscrep' ).modal( 'show' );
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
        let childView = this.getViewWithoutDataSources( this.childView );
        let popupView = this.getViewWithoutDataSources( this.popupView );

        let uiLayout = { "generalView": generalView, "subAssyView": subAssyView, "standardView": standardView, "NCDrawerView": NCDrawerView, "childView": childView, "popupView": popupView };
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
        super.saveUILayout( params ).then( result => {
            if ( result.message ) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                this.displayErrorMessage(this.warningMessage);
            }
        } );
        //     }
        // });
    }

    allocatedDeallocate () {
        angular.element( "#allocateDeallocate" ).modal( 'show' );
        this.traceGridConfig = this.getTraceGridConfig();
        this.assignGridConfig = this.getAssignGridConfig();
        this.resetSplitFlags();
    }

    closeAllocateDeallocate () {
        this.saveData(false, false);
    }

    getSerialAssignGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncDispositionService.getSerialAssignGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false,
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
        gridConfig.paging = {
            "pageSize": 10
        };
        // gridConfig.onCellClick = (e) => {
        //     if (e.data  && (this.isQtyReadOnly || this.ncRecord.ncSerials == 'T') ) {
        //         e.component.columnOption("quantity", "allowEditing", false);
        //     } else if ( e.data ) {
        //         e.component.columnOption("quantity", "allowEditing", true);
        //     } else {
        //         e.component.columnOption("quantity", "allowEditing", false);
        //     }
        //     e.component.columnOption("serialNumber", "allowEditing", false);
        //     e.component.columnOption("lotCode", "allowEditing", false);
        //     e.component.columnOption("heatCode", "allowEditing", false);
        //     e.component.columnOption("dateCode", "allowEditing", false);

        //     let recIndex = this.serialAssignGridData.indexOf(e.data);
        //     e.component.selectRowsByIndexes(recIndex);
        // };

        // gridConfig.onRowUpdating = (e) => {
        //     $log.info('onRowUpdating', e);
        //     e.cancel = true;
        //     if (!e.newData.quantity || e.newData.quantity < 1) {
        //         this.messageDialogBoxService.show(this.vari[0].QUANTITY_CANNOT_BE_LESS_THAN_OR_EQUAL_TO_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK);
        //         e.component.cancelEditData();
        //         this.qtyError = true;
        //         return;
        //     } else if (e.newData.quantity > this.ncRecord.ncQtyNc) {
        //         this.messageDialogBoxService.show(this.vari[0].QUANTITY_NC_FOR_DEFECT_LINE_CANNOT_EXCEED_THE_TOTAL_NONCONFORMING_FOR_THE_DOCUMENT, this.enums.MESSAGE_DIALOG_BOX.OK);
        //         e.component.cancelEditData();
        //         this.qtyError = true;
        //         return;
        //     }
        //     // else if (e.newData.quantity > e.oldData.quantity) {
        //     //     this.messageDialogBoxService.show(this.vari[0].QUANTITY_CANNOT_BE_GREATER_THAN_ORIGINAL_QUANTITY, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     //     e.component.cancelEditData();
        //     //     this.qtyError = true;
        //     //     return;
        //     // }
        //     else {
        //         this.qtyError = false;
        //         e.cancel = false;
        //     }
        // };
        // gridConfig.onEditingStart = (e) => {
        //     $log.info('onEditingStart', e);
        //     this.saveCancelQtyDisable = false;
        //     // this.dataModified();
        // };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    loadSerialAssignGridWithData () {
        this.saveCancelQtyDisable = true;
        this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        this.serialAssignGridData = [];
    }

    /* Trace grid */
    getTraceGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncDispositionService.getTraceGridColumns( this.vari[0] );
        gridConfig.height = 400;
        gridConfig.selection = {
            "mode": 'multiple'
        };

        let dataGrid = getGridInstance(this.traceGridContainer);
        dataGrid.refresh();

        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if (keys.length > 0) {
                this.enableDisableSplitButton(keys[0]);
            } else {
                this.isSplitDisabled = true;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClickForTrace', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setDataToGlobalVar( e );
                var keys = e.component.getSelectedRowKeys();
                if (keys.length > 0) {
                    this.enableDisableSplitButton(keys[0]);
                } else {
                    this.isSplitDisabled = true;
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.setDataToGlobalVar( e );
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
            var keys = e.component.getSelectedRowKeys();
            if (keys.length > 0) {
                this.enableDisableSplitButton(keys[0]);
            } else {
                this.isSplitDisabled = true;
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.columnChooser = {
            "visible": false,
            "enabled": false
        };
        return gridConfig;
    }

    /* Assign grid */
    getAssignGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncDispositionService.getAssignGridColumns( this.vari[0] );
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
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.columnChooser = {
            "visible": false,
            "enabled": false
        };
        return gridConfig;
    }

    // BEGIN FROM DISPOSITION MANAGER
    getDispositionManagerGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.columns = this.ncDispositionService.getNcDispositionManagerColumns( this.vari[0] );
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 350;
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('NcDispositionManager::onSelectionChanged e', e);
            this.selectedDisposition = e.selectedRowsData[0];

            getGridInstance(this.dispositionManagerGridContainer).saveEditData();
            $log.info('onSelectionChanged: selected data', this.selectedDisposition);
            if (e.currentDeselectedRowKeys.length > 0 && this.domain.isNcUpdating == true) {
                const deselectedRow = e.currentDeselectedRowKeys[0];
                $log.info('onSelectionChanged away from: ', e.currentDeselectedRowKeys);
                if (deselectedRow.ncLine.length == 1) {
                    this.saveNcLine(deselectedRow);
                } else {
                    this.saveDispositionManagerData(deselectedRow);
                }
            }
            const data = this.selectedDisposition;
            if (data) {
                this.usePreviousDispositionRecord = true;
                this.previousDisposition = this.dispositionCode;
                this.previousActionNeededMemo = this.actionNeededMemo;
                this.previousActionTakenMemo = this.actionTakenMemo;
                this.previousOriginalActionNeededMemo = this.originalActionNeededMemo;
                this.previousOriginalActionTakenMemo = this.originalActionTakenMemo;
                this.previousActionNeededAttachmentGrp = this.actionNeededAttachSettings.attachmentGrp;
                this.previousActionTakenAttachmentGrp = this.actionTakenAttachSettings.attachmentGrp;
                this.updateMemoFields(data);
                this.dispositionCode = data.disposition;
                this.disableDisposition = ((data.ncLine.length == 1) ||
                    (data.taskCode == "A" && data.actionCompleteBool) ||
                    (data.taskCode == "I" && data.inspectionCompleteBool) ||
                    (data.taskCode == "B" && data.actionCompleteBool && data.inspectionCompleteBool) ||
                    this.ncRecord.ncStatus != 'WD' ||
                    !this.domain.userHasEditAccess ||
                    !this.domain.relatedNcTypeAllowsEdit);
            }

            this.domain.isNcUpdating = false;
        };
        gridConfig.onEditingStart = (e) => {
            e.cancel = true;
            if (this.currentRowIsReadOnly) {
                e.cancel = true;
            } else {
                if (this.ncRecord.ncStatus == 'WD' && this.domain.userHasEditAccess && this.domain.relatedNcTypeAllowsEdit) {
                    if (e.column.dataField === 'inspectionCompleteBool' && (e.data.taskCode === 'B' || e.data.taskCode === 'I') && this.ncPwAdmin.allowMarkDispInspectComp == 'T') {
                        e.cancel = false;
                    }
                    if (e.column.dataField === 'actionCompleteBool' && (e.data.taskCode === 'B' || e.data.taskCode === 'A') && this.ncPwAdmin.allowMarkDispActionComp == 'T') {
                        e.cancel = false;
                    }
                }
            }
        };
        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data") {
                if (e.column.dataField === 'inspectionCompleteBool') {
                    if (e.data.taskCode === 'B' || e.data.taskCode === 'I') {
                        e.cellElement.addClass('ge-blue-background');
                    } else {
                        e.cellElement.empty();
                    }
                }
                if (e.column.dataField === 'actionCompleteBool') {
                    if (e.data.taskCode === 'B' || e.data.taskCode === 'A') {
                        e.cellElement.addClass('ge-blue-background');
                    } else {
                        e.cellElement.empty();
                    }
                }
            }
        };
        gridConfig.onRowUpdated = (e) => {
            $log.info('updating row');
            this.domain.isNcUpdating = true;
        };
        gridConfig.onCellClick = (clickedCell) => {
            $log.info('NcDispositionManagerController::onCellClick', clickedCell);
            if (clickedCell.rowType !== 'data') {
                return;
            }

            var currentRow = clickedCell.component.getSelectedRowKeys()[0];

            if (currentRow && (clickedCell.data.ncLine !== currentRow.ncLine)) {
                clickedCell.component.selectRows(clickedCell.key);
            }

            const column = clickedCell.column;
            const dataField = column.dataField;
            const data = clickedCell.data;
            if (dataField !== 'actionCompleteBool' && dataField !== 'inspectionCompleteBool') {
                return;
            }

            //if ((dataField == 'actionCompleteBool' /* && !data.actionCompleteIsEditable */) || !this.domain.userHasEditAccess || this.currentRowIsReadOnly) {
            if (dataField === 'actionCompleteBool' && (!this.domain.userHasEditAccess || this.currentRowIsReadOnly || !this.domain.relatedNcTypeAllowsEdit)) {
                $log.info('action complete checkbox is NOT editable');
                return;
            } else {
                $log.info('action complete checkbox is are editable');
            }

            //if ((dataField == 'inspectionCompleteBool' /* && !data.inspectionCompleteIsEditable */) || !this.domain.userHasEditAccess || this.currentRowIsReadOnly) {
            if (dataField === 'inspectionCompleteBool' && (!this.domain.userHasEditAccess || this.currentRowIsReadOnly || !this.domain.relatedNcTypeAllowsEdit)) {
                $log.info('inspection complete checkbox is NOT editable');
                return;
            } else {
                $log.info('inspection complete checkbox is are editable');
            }

            if (angular.equals(dataField, 'inspectionCompleteBool')) {
                if (data.taskCode === 'B' || data.taskCode === 'I') {
                    if (clickedCell.data.inspectionCompleteBool) {
                        clickedCell.data.inspectionComplete = 'T';
                        if (clickedCell.data.inspectionComplete !== clickedCell.data.inspectionCompleteOriginal) {
                            clickedCell.data.inspectedBy = this.$state.$current.locals.globals.userService.userData.loginId;
                            clickedCell.data.updateDateInspected = true;
                        } else {
                            clickedCell.data.updateDateInspected = false;
                        }
                    } else {
                        clickedCell.data.dateInspected = null;
                        clickedCell.data.inspectedBy = '';
                        clickedCell.data.inspectionComplete = 'F';
                    }
                    this.setProcessButton();
                } else {
                    clickedCell.data.inspectionCompleteBool = false;
                    this.setProcessButton();
                }
            } else if (angular.equals(dataField, 'actionCompleteBool')) {
                if (data.taskCode === 'B' || data.taskCode === 'A') {
                    if (clickedCell.data.actionCompleteBool) {
                        clickedCell.data.actionComplete = 'T';
                        if (clickedCell.data.actionComplete !== clickedCell.data.actionCompleteOriginal) {
                            clickedCell.data.actionCompletedBy = this.$state.$current.locals.globals.userService.userData.loginId;
                            clickedCell.data.updateDateActionCompleted = true;
                        } else {
                            clickedCell.data.updateDateActionCompleted = false;
                        }
                    } else {
                        clickedCell.data.dateActionCompleted = null;
                        clickedCell.data.actionCompletedBy = '';
                        clickedCell.data.actionComplete = 'F';
                    }
                    this.setProcessButton();
                } else {
                    clickedCell.data.actionCompleteBool = false;
                    this.setProcessButton();
                }
            } else {
                $log.info('Not processing cellclick for dataField: ', dataField);
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady( e );
            const selectedRowKeys = e.component.getSelectedRowKeys();
            if (selectedRowKeys == undefined || selectedRowKeys.length === 0) {
                e.component.selectRowsByIndexes(0);
            }
            $log.info('selected row data', e.component.getSelectedRowsData()[0]);
            const data = e.component.getSelectedRowsData()[0];
            this.loadNonGridFields(data);
        };
        return gridConfig;
    }

    getDispositionManagerAuditGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.columns = this.ncDispositionService.getNcDispositionManagerAuditColumns( this.vari[0] );
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 190;
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged e', e);
            this.selectedDisposition = e.selectedRowsData[0];

            const data = this.selectedDisposition;
            if (data) {
                this.updateAuditMemoFields(data);
            }
        };
        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data") {
                if (e.column.dataField === 'inspectionCompleteBool') {
                    //if (e.data.inspectionCompleteIsEditable) {
                    e.cellElement.addClass('ge-blue-background');
                    //} else {
                    //    e.cellElement.empty();
                    //}
                }
                if (e.column.dataField === 'actionCompleteBool') {
                    //if (e.data.actionCompleteIsEditable) {
                    e.cellElement.addClass('ge-blue-background');
                    //} else {
                    //    e.cellElement.empty();
                    //}
                }
            }
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReadyAudit', e);
            const selectedRowKeys = e.component.getSelectedRowKeys();
            if (selectedRowKeys == undefined || selectedRowKeys.length === 0) {
                e.component.selectRowsByIndexes(0);
            }
            $log.info('selected row data', e.component.getSelectedRowsData()[0]);
            const data = e.component.getSelectedRowsData()[0];
            if (data) {
                this.updateAuditMemoFields(data);
            }
        };
        return gridConfig;
    }

    updateAuditMemoFields(data) {
        //Action Needed Memo
        const actionNeededMemoRequest = new MemoRequestDto();
        actionNeededMemoRequest.mtsn = data.actionNeededMtsn || 0;
        actionNeededMemoRequest.moduleType = 'NC';
        actionNeededMemoRequest.businessUnit = this.userData.businessUnit;

        this.dataService.getMemoAudit(actionNeededMemoRequest)
            .then(result => {
                this.actionNeededMemoTextAudit = result.data.text;
                $log.info('actionNeededMemoAudit', [ actionNeededMemoRequest, result ]);
            });
        this.actionNeededAttachSettings.attachmentGrp = data.attachmentGrpActionNeeded;

        //Action Taken Memo
        const actionTakenMemoRequest = new MemoRequestDto();
        actionTakenMemoRequest.mtsn = data.actionTakenMtsn || 0;
        actionTakenMemoRequest.moduleType = 'NC';
        actionTakenMemoRequest.businessUnit = this.userData.businessUnit;

        this.dataService.getMemoAudit(actionTakenMemoRequest)
            .then(result => {
                this.actionTakenMemoTextAudit = result.data.text;
                $log.info('actionTakenMemoAudit', [ actionTakenMemoRequest, result ]);
            });
        this.actionTakenAttachSettings.attachmentGrp = data.attachmentGrpActionTaken;
    }

    setProcessButton() {
        this.dispositionManagerIsIncomplete = false;
        this.ncDispositionManagerData.forEach(c => {
            if (c.ncLine) {
                if ((c.ncLine.length == 1) ||
                    (c.taskCode == "A" && !c.actionCompleteBool) ||
                    (c.taskCode == "I" && !c.inspectionCompleteBool) ||
                    (c.taskCode == "B" && !(c.actionCompleteBool && c.inspectionCompleteBool))) {
                    this.dispositionManagerIsIncomplete = true;
                }
            }
        });
        this.updateProcessEnabled();
    }

    getDefectCodes() {
        const ncRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        return this.ncDispositionService.getDefectCodes(ncRequestDTO);
    }

    getDispositionManagerData(nonconformanceGetRequestDto) {
        this.ncDispositionService.getDispositionManagerData(nonconformanceGetRequestDto).then(response => {
            if (response.message) {
                this.userMessage = response.message;
                angular.element('#userMessage').modal('show');
            }

            this.ncDispositionManagerData = response;
            this.setProcessButton();

            this.dispositionManagerGridConfig = this.getDispositionManagerGridConfig();
            this.dispositionManagerAuditGridConfig = this.getDispositionManagerAuditGridConfig();
            this.initAttachmentBars();

            //var request = new NonconformanceGetRequestDto();
            //request.ncsn = response.ncsn;
            //request.ncnumber = response.ncnumber;
            //request.loginId = this.userData.loginId;
            //request.businessUnit = this.userData.businessUnit;

            if (!this.domain.userHasEditAccess || !this.domain.relatedNcTypeAllowsEdit) {
                this.ncDescriptionAttachSettings.isViewOnly = true;
                this.actionNeededAttachSettings.isViewOnly = true;
                this.actionTakenAttachSettings.isViewOnly = true;
            }
        });
    }

    updateDefectCodeFromSelect() {
        $log.info("defect code", this.defectCode.defectCodes);
        let defectDesc = "";
        for (let i = 0; i < this.defectCodes.length; i++) {
            if (this.defectCodes[i].defectCodes === this.defectCode.defectCodes) {
                defectDesc = this.defectCodes[i].defLongDesc;
                break;
            }
        }
        this.defectCode.defLongDesc = defectDesc;
    }

    getDispositionCodes(useDisToTypRel) {
        const ncRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "useRelation":  useDisToTypRel,
            "typeCode":     this.ncData.ncType
        };
        return this.ncDispositionService.getDispositionCodes(ncRequestDTO);
    }

    addLetterButtonClick() {
        this.addLetterNcDescriptionAttachSettings.attachmentGrp = 0;
        this.defectCode = angular.merge({}, this.defectCodes[0]);
        this.defectQty = 0;
        this.addLetterNcDescription = null;
        this.letterHighest = this.getHighestNCLineFromDM().ncLetter;
        this.scope.currentNumber = this.scope.currentNumber != -1 ? this.getNumberFromLetter(this.letterHighest) + 1 : 0;
        this.tempHighestLetter = this.getLetterFromNumber(this.scope.currentNumber);
    }

    addLetterOkClick() {
        this.ncLineItem =
        {
            "ncsn":                0,
            "ncLetter":            this.tempHighestLetter,
            "revision":            0,
            "businessUnit":        this.userData.businessUnit,
            "defectCode":          this.defectCode.defectCodes,
            "loginid":             this.userData.loginId,
            "defectQty":           this.defectQty,
            "description":         this.addLetterNcDescription,
            "nclineMtsn":          0,
            "attachmentGrp":       this.addLetterNcDescriptionAttachSettings.attachmentGrp,
            "dispPn":              null,
            "dispPnSn":            null,
            "modLinkFrom":         '',
            "defectLocation":      '',
            "modLinkSN":           0,
            "referenceDesignator": '',
            "serials":             [],
            "isTextRevised":       'T',
            "lineQty":             1
        };
        this.ncLineItem.serials.push(this.serialNumber);

        this.ncData.serialCreate.push({
            "ncsn":         1,
            "ncLetter":     this.tempHighestLetter,
            "ncTransactSN": 0,
            "businessUnit": this.userData.businessUnit,
            "quantity":     1,
            "serialNumber": this.serialNumber
        });

        this.populateCodes();

        this.ncData.ncline.push(jQuery.extend(true, {}, this.ncLineItem));
        this.letterHighest = this.ncLineItem.ncLetter;
        this.saveExistingNCData(this.ncData, false);

        const dispositionSaveRequest = new NcDispositionManagerSaveRequestDto();
        dispositionSaveRequest.ncsn = this.ncData.ncsn;
        dispositionSaveRequest.ncLetter = this.tempHighestLetter;
        dispositionSaveRequest.ncLine = this.tempHighestLetter;
        dispositionSaveRequest.businessUnit = this.userData.businessUnit;
        dispositionSaveRequest.actionComplete = "F";
        dispositionSaveRequest.inspectionComplete = "F";
        dispositionSaveRequest.revision = 0;
        dispositionSaveRequest.attachmentGrpActionNeeded = 0;
        dispositionSaveRequest.attachmentGrpActionTaken = 0;
        dispositionSaveRequest.whoModified = this.userData.loginId;
        this.insertDispositionManagerData(dispositionSaveRequest);
    }

    saveExistingNCData(data, cleanup) {
        let dataToSave = angular.copy(data);
        if (dataToSave && dataToSave.ncRecord && dataToSave.ncRecord.ncDateCreat) {
            dataToSave.ncRecord.ncDateCreat = this.dateToFrmtDateDetailed(dataToSave.ncRecord.ncDateCreat);
        }
        if (dataToSave && dataToSave.ncRecord && dataToSave.ncRecord.dateModified) {
            dataToSave.ncRecord.dateModified = this.dateToFrmtDateDetailed(dataToSave.ncRecord.dateModified);
        }
        if (dataToSave && dataToSave.ncRecord && dataToSave.ncRecord.dueDate) {
            dataToSave.ncRecord.dueDate = this.dateToFrmtDate(dataToSave.ncRecord.dueDate);
        }
        $log.info('saveExistingNCData: beginning', data);
        if (!cleanup) {
            return this.ncDispositionService.saveExistingNonConformance(dataToSave, cleanup).then(data1 => {
                $log.info('saveExistingNCData: end', data1);
                super.ncDataWasSaved();
                let reqParams = {
                    "ncnumber":       this.ncRecord.ncnumber,
                    "loginId":        this.userData.loginId,
                    "businessUnit":   this.userData.businessUnit,
                    "ncsn":           this.ncRecord.ncsn,
                    "siteCode":       this.ncRecord.siteCode,
                    "supplierNumber": this.ncRecord.ncSupplier,
                    "securityGroups": this.userData.securityGroups
                };
                this.ncDispositionService.getNcRecord(reqParams)
                    .then(ncData => {
                        if (ncData.message) {
                            this.warningMessage = ncData.message;
                            //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                            this.displayErrorMessage(this.warningMessage);
                        } else {
                            this.domain.setNcData(ncData);
                            this.ncData = ncData;
                            this.ncRecord = ncData.ncRecord;
                            this.updateWithNcRecord(this.ncRecord);
                            this.determineCanEditThisStatus();
                            this.enableDisableFields();
                            if (this.userData.restrictSupplier) {
                                this.getDefaultContacts();
                            }
                        }
                    });
                //this.ncData = data1;
            });
        } else {
            return this.ncDispositionService.saveExistingNonConformance(dataToSave, cleanup);
        }
    }

    addDispositionButtonClick() {
        this.ncLetters = [];
        this.ncData.ncline.forEach(c => {
            this.ncLetters.push(c);
        });
        this.ncLetter = angular.merge({}, this.ncLetters[0]).ncLetter;
        this.updateNcLineFromSelect();
        this.taskCode = "A";
    }

    addDisposition() {
        this.ncDispositionData =
        {
            "ncsn":         this.ncData.ncsn,
            "ncLetter":     this.ncLetter,
            "lineNumber":   this.ncLetterLine,
            "businessUnit": this.userData.businessUnit,
            "disposition":  this.ncData.ncTypeObject.dfltDispMngDispCode,
            "ncTransactSn": this.ncData.serialMaster[0].transactSn,
            "whoModified":  this.userData.loginId,
            "ncLetterOrd":  this.getLetterOrd(this.ncLetter)
        };

        this.ncDispositionService.insertDisposition(this.ncDispositionData);

        const dispositionSaveRequest = new NcDispositionManagerSaveRequestDto();
        dispositionSaveRequest.ncsn = this.ncData.ncsn;
        dispositionSaveRequest.ncLetter = this.ncLetter;
        dispositionSaveRequest.ncLine = this.ncLetter + this.ncLetterLine;
        dispositionSaveRequest.businessUnit = this.userData.businessUnit;
        dispositionSaveRequest.actionComplete = "F";
        dispositionSaveRequest.inspectionComplete = "F";
        dispositionSaveRequest.attachmentGrpActionNeeded = 0;
        dispositionSaveRequest.attachmentGrpActionTaken = 0;
        dispositionSaveRequest.whoModified = this.userData.loginId;
        dispositionSaveRequest.lineNumber = this.ncLetterLine;
        dispositionSaveRequest.taskCode = this.taskCode;
        dispositionSaveRequest.disposition = this.ncData.ncTypeObject.dfltDispMngDispCode;
        if (this.ncLetterLine == 1) {
            dispositionSaveRequest.revision = 1;
            this.updateDispositionLine(dispositionSaveRequest);
        } else {
            dispositionSaveRequest.revision = 0;
            this.insertDispositionManagerData(dispositionSaveRequest);
        }
    }

    updateNcLineFromSelect() {
        this.ncLetterLine = 0;
        this.ncDispositionManagerData.forEach(c => {
            if ((c.ncLetter == this.ncLetter) && (c.lineNumber != null) && (c.lineNumber > this.ncLetterLine)) {
                this.ncLetterLine = c.lineNumber;
            }
        });
        this.ncLetterLine = this.ncLetterLine + 1;
    }

    updateDispositionCodeFromSelect() {
        this.domain.isNcUpdating = true;
        this.domain.dispositionManagerDispostionChanged = true;
    }

    insertDispositionManagerData(dto) {
        return this.ncDispositionService.insertDispositionManagerData(dto)
            .then(data => {
                this.ncDispositionManagerData = data;
                this.setProcessButton();
            });
    }

    updateDispositionLine(dto) {
        return this.ncDispositionService.updateDispositionLine(dto)
            .then(data => {
                this.ncDispositionManagerData = data;
                this.setProcessButton();
            });
    }

    getDescriptionSettings(ncLetter) {
        this.descriptionMtsn = 0;
        this.descriptionAttachGrp = 0;
        this.ncData.ncline.forEach(c =>{
            if (c.ncLetter === ncLetter) {
                this.descriptionMtsn = c.nclineMtsn;
                this.descriptionAttachGrp = c.attachmentGrp;
            }
        });
    }

    loadNonGridFields(data) {
        if (data && !this.domain.isNcUpdating) {
            this.dispositionCode = data.disposition;
            this.updateMemoFields(data);
        }
    }

    updateMemoFields(data) {
        this.ncDescriptionMemoIsReadOnly = data.ncLine.length != 1;
        this.ncDescriptionAttachSettings.isViewOnly = this.ncDescriptionMemoIsReadOnly;
        this.actionNeededMemoIsReadOnly = ((data.ncLine.length == 1) ||
            (data.taskCode == "A" && data.actionCompleteBool) ||
            (data.taskCode == "I" && data.inspectionCompleteBool) ||
            (data.taskCode == "B" && data.actionCompleteBool && data.inspectionCompleteBool));
        this.actionNeededAttachSettings.isViewOnly = this.actionNeededMemoIsReadOnly;
        this.actionTakenMemoIsReadOnly = this.actionNeededMemoIsReadOnly;
        this.actionTakenAttachSettings.isViewOnly = this.actionTakenMemoIsReadOnly;
        //Action Needed Memo
        const actionNeededMemoRequest = new MemoRequestDto();
        actionNeededMemoRequest.rStatus = 'A';
        actionNeededMemoRequest.mtsn = data.actionNeededMtsn || 0;
        actionNeededMemoRequest.moduleType = 'NC';
        actionNeededMemoRequest.businessUnit = this.userData.businessUnit;

        this.dataService.getMemo(actionNeededMemoRequest)
            .then(result => {
                this.actionNeededMemo = this.originalActionNeededMemo = result.data.text;
                $log.info('actionNeededMemo', [ actionNeededMemoRequest, result ]);
            });
        this.actionNeededAttachSettings.attachmentGrp = data.attachmentGrpActionNeeded;

        //Action Taken Memo
        const actionTakenMemoRequest = new MemoRequestDto();
        actionTakenMemoRequest.rStatus = 'A';
        actionTakenMemoRequest.mtsn = data.actionTakenMtsn || 0;
        actionTakenMemoRequest.moduleType = 'NC';
        actionTakenMemoRequest.businessUnit = this.userData.businessUnit;

        this.dataService.getMemo(actionTakenMemoRequest)
            .then(result => {
                this.actionTakenMemo = this.originalActionTakenMemo = result.data.text;
                $log.info('actionTakenMemo', [ actionTakenMemoRequest, result ]);
            });
        this.actionTakenAttachSettings.attachmentGrp = data.attachmentGrpActionTaken;

        //Nc Description Memo
        this.getDescriptionSettings(data.ncLetter);
        const ncDescriptionMemoRequest = new MemoRequestDto();
        ncDescriptionMemoRequest.rStatus = 'A';
        ncDescriptionMemoRequest.mtsn = this.descriptionMtsn || 0;
        ncDescriptionMemoRequest.moduleType = 'NC';
        ncDescriptionMemoRequest.businessUnit = this.userData.businessUnit;

        this.dataService.getMemo(ncDescriptionMemoRequest)
            .then(result => {
                this.ncDescription = this.originalNcDescriptionMemo = result.data.text;
                $log.info('ncDescriptionMemo', [ ncDescriptionMemoRequest, result ]);
            });
        this.ncDescriptionAttachSettings.attachmentGrp = this.descriptionAttachGrp;
    }

    saveAndUnlock(cleanup) {
        $log.info('saveAndUnlock');
        if ((this.domain.isNcUpdating)
            || (this.originalActionNeededMemo !== this.actionNeededMemo)
            || (this.originalActionTakenMemo !== this.actionTakenMemo)
            || (this.originalNcDescriptionMemo !== this.ncDescription)) {
            if (getGridInstance(this.dispositionManagerGridContainer).getSelectedRowsData()[0].ncLine.length == 1) {
                this.saveNcLine(getGridInstance(this.dispositionManagerGridContainer).getSelectedRowsData()[0], cleanup);
            } else {
                this.saveDispositionManager(getGridInstance(this.dispositionManagerGridContainer).getSelectedRowsData()[0], cleanup);
            }
            if (!cleanup) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        } else {
            if (!cleanup) {
                super.unlockNc(this.ncRecord.ncsn);
            } else {
                this.saveDispositionManager(getGridInstance(this.dispositionManagerGridContainer).getSelectedRowsData()[0], cleanup);
            }
        }
    }

    saveNcLine(data, cleanup) {
        $log.info('saveNcLine');
        this.ncData.ncline.forEach(c =>{
            if (c.ncLetter === data.ncLetter) {
                c.description = this.ncDescription;
                c.isTextRevised = this.originalNcDescriptionMemo !== this.ncDescription ? 'T' : 'F';
                c.attachmentGrp = this.ncDescriptionAttachSettings.attachmentGrp;
            }
        });
        return this.saveExistingNCData(this.ncData, cleanup).then(() => {
            let docRevision = this.getDocRevision(this.ncLineItem, this.ncData.nclinesD);
            return this.saveCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber, null, docRevision);
        });
    }

    saveDispositionManagerData(rowData) {
        $log.info('saveDispositionManagerData');
        this.saveDispositionManager(rowData).then(data => {
            this.ncDispositionManagerData = data;
        });
    }

    saveDispositionManager(data, cleanup) {
        return this.saveNcLine(data, cleanup).then(() => {
            let dispositionCode = this.usePreviousDispositionRecord ? this.previousDisposition : this.dispositionCode;
            let actionNeededMemo = this.usePreviousDispositionRecord ? this.previousActionNeededMemo : this.actionNeededMemo;
            let actionTakenMemo = this.usePreviousDispositionRecord ? this.previousActionTakenMemo : this.actionTakenMemo;
            let originalActionNeededMemo = this.usePreviousDispositionRecord ? this.previousOriginalActionNeededMemo : this.originalActionNeededMemo;
            let originalActionTakenMemo = this.usePreviousDispositionRecord ? this.previousOriginalActionTakenMemo : this.originalActionTakenMemo;
            let actionNeededAttachmentGrp = this.usePreviousDispositionRecord ? this.previousActionNeededAttachmentGrp : this.actionNeededAttachSettings.attachmentGrp;
            let actionTakenAttachmentGrp = this.usePreviousDispositionRecord ? this.previousActionTakenAttachmentGrp : this.actionTakenAttachSettings.attachmentGrp;
            let dispositionChanged = this.domain.dispositionManagerDispostionChanged;
            const dispositionSaveRequest = new NcDispositionManagerSaveRequestDto();
            dispositionSaveRequest.loginId = this.userData.loginId;
            dispositionSaveRequest.ncsn = data.ncsn;
            dispositionSaveRequest.ncLine = data.ncLine;
            dispositionSaveRequest.businessUnit = this.userData.businessUnit;
            dispositionSaveRequest.actionComplete = data.actionComplete;
            dispositionSaveRequest.actionCompletedBy = data.actionCompletedBy;
            dispositionSaveRequest.inspectionComplete = data.inspectionComplete;
            dispositionSaveRequest.inspectedBy = data.inspectedBy;
            dispositionSaveRequest.attachmentGrpActionNeeded = actionNeededAttachmentGrp;
            dispositionSaveRequest.attachmentGrpActionTaken = actionTakenAttachmentGrp;
            dispositionSaveRequest.whoModified = this.userData.loginId;
            dispositionSaveRequest.disposition = dispositionCode;
            dispositionSaveRequest.revision = data.revision + 1;
            dispositionSaveRequest.actionNeededText = actionNeededMemo;
            dispositionSaveRequest.actionTakenText = actionTakenMemo;
            dispositionSaveRequest.actionNeededMtsn = data.actionNeededMtsn;
            dispositionSaveRequest.actionTakenMtsn = data.actionTakenMtsn;
            dispositionSaveRequest.isActionNeededTextRevised = originalActionNeededMemo !== actionNeededMemo ? 'T' : 'F';
            dispositionSaveRequest.isActionTakenTextRevised = originalActionTakenMemo !== actionTakenMemo ? 'T' : 'F';
            dispositionSaveRequest.updateDateActionCompleted = data.updateDateActionCompleted;
            dispositionSaveRequest.updateDateInspected = data.updateDateInspected;
            dispositionSaveRequest.dateActionCompleted = data.dateActionCompleted;
            dispositionSaveRequest.dateInspected = data.dateInspected;
            this.usePreviousDispositionRecord = false;
            this.domain.dispositionManagerDispostionChanged = false;
            console.log(`DISPOSITION SAVE REQUEST: ${JSON.stringify(dispositionSaveRequest)}`);
            return this.ncDispositionService.saveDispositionManager(dispositionSaveRequest, cleanup).then(data => {
                let message = data.message;
                if (message && message == "FORCE_TO_CREATE_CHILD_NC" && dispositionChanged) {
                    this.processChildNc();
                }
                return data.dispositionManagerList;
            });
        });
    }

    saveNcDescriptionAttachments(attachmentGrp) {
        this.saveNcLine(getGridInstance(this.dispositionManagerGridContainer).getSelectedRowsData()[0]);
    }

    saveActionNeededAttachments(attachmentGrp) {
        this.saveData(getGridInstance(this.dispositionManagerGridContainer).getSelectedRowsData()[0]);
    }

    saveActionTakenAttachments(attachmentGrp) {
        this.saveData(getGridInstance(this.dispositionManagerGridContainer).getSelectedRowsData()[0]);
    }

    auditTrailButtonClick() {
        var nonconformanceGetRequestDto = new NonconformanceGetRequestDto();

        nonconformanceGetRequestDto.businessUnit = this.userData.businessUnit;
        nonconformanceGetRequestDto.loginId = this.userData.loginId;
        nonconformanceGetRequestDto.ncsn = this.ncRecord.ncsn;
        this.getAuditTrailData(nonconformanceGetRequestDto);
    }

    getAuditTrailData(nonconformanceGetRequestDto) {
        this.ncDispositionService.getDispositionManagerAuditData(nonconformanceGetRequestDto).then(response => {
            if (response[0].message) {
                this.warningMessage = this.vari[0][response[0].message] ? this.vari[0][response[0].message] : response[0].message;
                //angular.element('#warningMessNcDisp').modal('show');
                this.displayErrorMessage(this.warningMessage);
            } else {
                this.ncDispositionManagerAuditData = response;
            }
        });
    }
    // END FROM DISPOSITION MANAGER

    setDataToGlobalVar ( e ) {
        this.moveData = e.component.getSelectedRowsData();
        this.eventObjFor = e;
    }

    moveTraceToAssign () {
        this.insertNcSerialDisp( this.moveData );
    }

    moveAssignToTrace () {
        this.getTransSn(this.moveData);
        if (this.ncSerialClsList && this.ncSerialClsList.length > 0 && this.moveData && this.moveData.length > 0) {
            for (let k = 0; k < this.ncSerialClsList.length; k++) {
                if ( this.moveDataTransSn.includes(this.ncSerialClsList[k].ncTransactSn)) {
                    this.warningMessage = this.vari[0].TRACEABILITY_ALLOCATED_TO_SERIAL_NC_LETTER_CLOSURE;
                    angular.element('#warningMessNcDisp').modal('show');
                    return;
                }
            }
        }
        this.deleteNcSerialDisp(this.moveData);
    }

    getTransSn(selectedRowData) {
        this.moveDataTransSn = selectedRowData ? selectedRowData.map(function (snElement) {
            return snElement.ncTransactSn;
        }) : [];
    }

    loadAllocateDeallocateTrace ( ncSerialMasterListBasedOnLetterForTrace ) {
        this.traceGridData = [];
        if ( ncSerialMasterListBasedOnLetterForTrace ) {
            for ( var i = 0; i < ncSerialMasterListBasedOnLetterForTrace.length; i++ ) {
                let element = {
                    "ncsn":         ncSerialMasterListBasedOnLetterForTrace[i].ncsn,
                    "ncLetter":     this.ncLineItem.ncLetter,
                    "serialNumber": ncSerialMasterListBasedOnLetterForTrace[i].sn,
                    "lotCode":      ncSerialMasterListBasedOnLetterForTrace[i].lotCode,
                    "dateCode":     ncSerialMasterListBasedOnLetterForTrace[i].dateCode,
                    "heatCode":     ncSerialMasterListBasedOnLetterForTrace[i].heatCode,
                    "businessUnit": ncSerialMasterListBasedOnLetterForTrace[i].businessUnit,
                    "quantity":     ncSerialMasterListBasedOnLetterForTrace[i].quantity,
                    "ncTransactSn": ncSerialMasterListBasedOnLetterForTrace[i].ncTransactSn
                };
                this.traceGridData.push( element );
            }
        }
    }

    loadAllocateDeallocateAssign ( ncSerialMasterListBasedOnLetterForAssign ) {
        this.assignGridData = [];
        if ( ncSerialMasterListBasedOnLetterForAssign ) {
            for ( var i = 0; i < ncSerialMasterListBasedOnLetterForAssign.length; i++ ) {
                let element = {
                    "ncsn":         ncSerialMasterListBasedOnLetterForAssign[i].ncsn,
                    "ncLetter":     this.ncLineItem.ncLetter,
                    "serialNumber": ncSerialMasterListBasedOnLetterForAssign[i].sn,
                    "lotCode":      ncSerialMasterListBasedOnLetterForAssign[i].lotCode,
                    "dateCode":     ncSerialMasterListBasedOnLetterForAssign[i].dateCode,
                    "heatCode":     ncSerialMasterListBasedOnLetterForAssign[i].heatCode,
                    "businessUnit": ncSerialMasterListBasedOnLetterForAssign[i].businessUnit,
                    "quantity":     ncSerialMasterListBasedOnLetterForAssign[i].quantity,
                    "ncTransactSn": ncSerialMasterListBasedOnLetterForAssign[i].ncTransactSn
                };
                this.assignGridData.push( element );
            }
        }
        this.serialAssignGridData = this.assignGridData;
        this.originalSerialAssignGridData = angular.copy(this.serialAssignGridData);
    }

    getAllocatedBasedOnLetter ( notUpdateViews ) {
        var deferred = this.$q.defer();
        if ( this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T' ) {
            let self = this;
            let params = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "ncLetter":     this.ncLineItem.ncLetter,
                "lineNumber":   this.ncLineItem.lineNumber
            };
            this.ncDispositionService.getAllocatedBasedOnLetter( params )
                .then( data => {
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        if ( data.ncSerialMasterList || data.ncSerialMasterForUnassigned ) {
                            self.ncSerialMasterListBasedOnLetterForAssign = data.ncSerialMasterList;
                            self.ncSerialMasterListBasedOnLetterForTrace = data.ncSerialMasterForUnassigned;
                            self.ncSerialClsList = data.ncSerialClsList;
                            this.autoAssignSerial = false;
                            if ( notUpdateViews ) {
                                self.ncRecord.notUpdateViews = true;    //Prevent auto assign 1 serial to letter if it's deleted previously in current session
                            }
                            if (self.ncSerialMasterListBasedOnLetterForTrace.length == 1 && self.ncSerialMasterListBasedOnLetterForAssign.length == 0 && !self.ncRecord.notUpdateViews ) {
                                this.moveData = self.ncSerialMasterListBasedOnLetterForTrace;
                                this.moveData[0].ncLetter = this.ncLineItem.ncLetter;
                                this.autoAssignSerial = true;
                                self.ncRecord.notUpdateViews = false;
                                self.ncLineItem.lineQty = 1;
                                this.insertNcSerialDisp( this.moveData );
                                self.ncSerialMasterListBasedOnLetterForAssign = self.ncSerialMasterListBasedOnLetterForTrace;
                                self.ncSerialMasterListBasedOnLetterForTrace = [];
                            }
                            self.loadAllocateDeallocateAssign( self.ncSerialMasterListBasedOnLetterForAssign );
                            self.loadAllocateDeallocateTrace( self.ncSerialMasterListBasedOnLetterForTrace );
                        }
                    }
                    if ( !this.autoAssignSerial && this.finishedLoadingDefDispDesc) {
                        self.updateQuantityBasedOnGrid();
                    }
                    if ( notUpdateViews ) {
                        //empty block
                    } else {
                        self.updateViews();
                    }
                    deferred.resolve();
                } );
        } else {
            this.updateViews();
            deferred.resolve();
        }
        return deferred.promise;
    }

    insertNcSerialDisp ( moveData ) {
        let ncSerailDispList = [];
        let self = this;
        if (moveData) {
            for ( var i = 0; i < moveData.length; i++ ) {
                let element = {
                    "ncsn":         moveData[i].ncsn,
                    "ncLetter":     moveData[i].ncLetter,
                    "businessUnit": moveData[i].businessUnit,
                    "ncTransactSn": moveData[i].ncTransactSn,
                    "quantity":     moveData[i].quantity,
                    "lineNumber":   this.ncLineItem.lineNumber
                };
                ncSerailDispList.push( element );
            }
            let params = {
                "ncSerialDispList": ncSerailDispList
            };
            this.ncDispositionService.saveNcSerialDispPerLetterPerTracebility( params )
                .then( data => {
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        self.getAllocatedBasedOnLetter(  );
                        self.moveData = [];
                        // if (this.autoAssignSerial) {
                        //     this.closeAllocateDeallocate ();
                        // }
                    }
                });
        }
    }

    deleteNcSerialDisp ( moveData ) {
        let ncSerailDispList = [];
        let self = this;
        if (moveData) {
            for ( var i = 0; i < moveData.length; i++ ) {
                let element = {
                    "ncsn":         moveData[i].ncsn,
                    "ncLetter":     moveData[i].ncLetter,
                    "businessUnit": moveData[i].businessUnit,
                    "ncTransactSn": moveData[i].ncTransactSn,
                    "quantity":     moveData[i].quantity,
                };
                ncSerailDispList.push( element );
            }
            let params = {
                "ncSerialDispList": ncSerailDispList
            };
            this.ncDispositionService.deleteNcSerialDisp( params )
                .then( data => {
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        self.getAllocatedBasedOnLetter( true );
                        self.moveData = [];
                    }
                });
        }
    }

    updateQuantityBasedOnGrid () {
        let self = this;
        if ( this.serialAssignGridData ) {
            this.dataLoading = true;
            let quantity = 0;
            for ( let i = 0; i < this.serialAssignGridData.length; i++ ) {
                quantity = quantity + this.serialAssignGridData[i].quantity;
            }
            //Sometime lineqty gets changed by the save response of previous request. Hence make another request to save data with new quantity
            if (this.ncLineItem.lineQty != quantity) {
                this.ncLineItem.lineQty = this.roundDecimal(quantity);
                this.saveData(false, false);
            }
            this.updateViews();
            setTimeout( function () {
                self.dataLoading = false;
            }, 250 );
        }
    }

    showStandardDispo () {
        this.standardDispoGridConfig = this.getStandardDispoGridConfig();
        // this.dataService.getStandardDispData(false,'')
        let useFactory = ( this.ncType.useFctryStdDsp && this.ncType.useFctryStdDsp == 'T' ) ? true : false;
        let self = this;
        this.dataService.getStandardDispData( useFactory, useFactory ? this.ncRecord.ncFactoryCode : '' )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    self.$state.go( 'error', { "data": data.message } );
                } else {
                    self.standardDispoGridData = data.data.standardDisp;
                }
            } );
        angular.element( '#standardDispoSelect' ).modal( 'show' );
    }

    getStandardDispoGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncDispositionService.getStandardDispoGridColumns( this.vari[0] );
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
        $log.info( 'getStandardDispoMemo()', angular.toJson( selectedRowData ) );
        let self = this;
        let standardDispoMemoReqDto = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standardDispMtsn || selectedRowData.standDispMtsn,
            "businessUnit": selectedRowData.businessUnit
        };

        let memoTextPromise = Promise.resolve();
        if ( standardDispoMemoReqDto.mtsn != null && standardDispoMemoReqDto.mtsn != 0 ) {
            memoTextPromise = this.ncDispositionService.getMemoText( standardDispoMemoReqDto )
                .then( data => {
                    self.standardDispoModalValue = data.text;
                } );
        } else {
            this.standardDispoModalValue = '';
        }
        this.standardDispoAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardDispoAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
        return memoTextPromise;
    }

    appendStandardDispo() {
        let currentText = angular.copy(this.ncLineItem.dispDescription || "");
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
            let self = this;
            var copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardDispoAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardDispoAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardDispoAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.dispositionAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.dispositionAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.dispositionAttachSettings.attachmentGrp;

            responsePromise = this.dataService.copyAttachments( copyAttachmentsDTO )
                .then( result => {
                    self.ncLineItem.attachmentGrp = self.dispositionAttachSettings.attachmentGrp = result.data;
                    self.ncLineItem.isAttachmentRevised = 'T';
                } );
        }
        switch (appendOrReplace) {
            case "A":
                this.ncLineItem.dispDescription = ( this.ncLineItem.dispDescription  || '' ) + '\n' + ( this.standardDispoModalValue || '' );
                break;
            case "R":
                this.ncLineItem.dispDescription =  ( this.standardDispoModalValue || '' );
                break;
            default:
                break;
        }
        this.updateDispositionText();
        return responsePromise;
    }

    getLoginIdGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncDispositionService.getLoginIdGridColumns( this.vari[0] );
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

    navBack() {
        if (this.fromWOStatus && this.$state.current.name.indexOf('app.nonconformance') == -1) {
            this.$state.go('app.shopfloorexecution.sfeorderstatus', {});
        } else {
            //            if(this.fromIP){
            //                this.navigateBackToIP(this.ipStateData);
            //            } else {
            this.navigateToPage( 'nclist' );
            //            }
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
                this.ncLineItem = this.ncData.nclinesD[this.scope.currentNumber] = jQuery.extend( true, {}, this.ncLineItemOrig );
                this.populateCodes();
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
                case "stateChange":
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
                        if (!this.isFromNcUIConfig && this.ncRecord && this.ncRecord.ncsn &&
                                !this.continueWithoutSaving && this.domain.isNcUpdating && !this.forceNavigate) {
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
                    if (this.useDispositionManager) {
                        this.saveAndUnlock(false);
                    } else {
                        // this.saveData(false, false);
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
                    }
                    this.domain.lockedByOther = false;
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    break;
                case "tip:download":
                    if ( this.dispositionAttachSettings.viewingDoc || this.standardDispoAttachSettings.viewingDoc ) {
                        this.dispositionAttachSettings.viewingDoc = false;
                        this.standardDispoAttachSettings.viewingDoc = false;
                        doLogout = false;
                    }
                    break;
                case "unloadHandler":
                    super.cleanup("unloadHandler");
                    break;
                case "tip:logout":
                    super.cleanup();
                    if (this.useDispositionManager) {
                        this.saveAndUnlock(false);
                    } else {
                        if ( this.ncRecord && this.ncRecord.ncsn > 0 ) {
                            this.saveData( true );
                            super.unlockNc(this.ncRecord.ncsn, true);
                            if (this.ncRecord) {
                                this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                            }
                        }
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    insertPartNumber () {
        this.domain.findFormLoaded.partNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPartNumberFindForm( this, true );
        }, 0);
    }

    partNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.ncLineItem.dispPn = selectedRow[0].partNumber;
        this.dataModified();
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    displayErrorMessage ( message ) {
        this.warningMessage = message;
        angular.element( '#warningMessNcDisp' ).modal( 'show' );
    }

    getChildNc() {
        if (!this.ncLineItem.childNc && this.ncLineItem.childDocNcsn) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.ncLineItem.businessUnit,
                "ncsn":         this.ncLineItem.childDocNcsn
            };
            this.ncDispositionService.getNcRecord(params).then( data => {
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

    // Split Functionality

    resetSplitFlags() {
        this.isSplitDisabled = true;
        this.splitQty = null;
    }

    isCurrentRowSerialized(rowData) {
        return !this.isNullOrEmpty(rowData.serialNumber);
    }

    enableDisableSplitButton(rowData) {
        this.isSplitDisabled = true;
        if (rowData.quantity > 0 && !this.isCurrentRowSerialized(rowData)) {
            this.isSplitDisabled = false;
        }
    }

    splitClick() {
        let seletctedData = getGridInstance(this.traceGridContainer).getSelectedRowsData();
        if (seletctedData) {
            if (seletctedData.length == 0) {
                //select 1
                let warningMessage = this.vari[0].PLEASE_SELECT_SINGLE_ROW_TO_PERFORM_SPLIT;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (seletctedData.length > 1) {
                // select only one row
                let warningMessage = this.vari[0].PLEASE_SELECT_ONLY_SINGLE_ROW_TO_PERFORM_SPLIT;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (seletctedData.length == 1) {
                if (this.validSplitQty(seletctedData[0])) {
                    this.performSplit(seletctedData[0]);
                }
            }
        } else {
            let warningMessage = this.vari[0].PLEASE_SELECT_SINGLE_ROW_TO_PERFORM_SPLIT;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    validSplitQty(seletctedRow) {
        let isQtyValid = true;
        if (this.splitQty == null || this.splitQty <= 0) {
            let warningMessage = this.vari[0].SPLIT_QTY_CANNOT_BE_LESS_THAN_OR_EQUAL_TO_ZERO;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isQtyValid = false;
        } else if (this.splitQty >= seletctedRow.quantity ) {
            let warningMessage = this.vari[0].SPLIT_QTY_MUST_BE_LESS_THAN_THE_QUANTITY_OF_ROW_BEING_SPLIT;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isQtyValid = false;
        }
        return isQtyValid;
    }

    performSplit(seletctedRow) {
        let copyOfRow = angular.copy(seletctedRow);
        copyOfRow.quantity = this.splitQty;
        copyOfRow.ncTransactSn = 0;
        seletctedRow.quantity = seletctedRow.quantity - this.splitQty;
        // this.traceGridData.push(copyOfRow);
        this.saveSplitDataToDb(copyOfRow, seletctedRow);
    }

    saveSplitDataToDb(newTraceRow, existingTraceRow ) {
        let params = {
            "businessUnit":     this.ncRecord.businessUnit,
            "newTraceRow":      newTraceRow,
            "existingTraceRow": existingTraceRow,
            "ncsn":             this.ncRecord.ncsn,
            "ncLetter":         this.ncLineItem.ncLetter
        };
        params.newTraceRow.transactSn = params.newTraceRow.ncTransactSn;
        params.existingTraceRow.transactSn = params.existingTraceRow.ncTransactSn;
        this.ncDispositionService.performSplitTraceability(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] || data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.serialMaster && data.serialMaster.length > 0) {
                    this.domain.ncData.serialMaster = data.serialMaster;
                }
                this.getAllocatedBasedOnLetter(true);
                this.moveData = [];
            }
        });
    }

    // Save Serial Grid Qty Edit
    // saveQtyEditClick() {
    //     getGridInstance(this.serialAssignGridContainer).saveEditData().then(() =>{
    //         if (this.validateQtyForSaving()) {
    //             let dataToSave = angular.copy(this.serialAssignGridData);
    //             dataToSave.forEach(function(elem) {
    //                 elem.transactSn = elem.ncTransactSn;
    //             });
    //             let params = {
    //                 "businessUnit":        this.ncRecord.businessUnit,
    //                 "traceGridDataToSave": dataToSave,
    //                 "screenName":          "NC_DISP",
    //                 "ncLetter":            this.ncLineItem.ncLetter,
    //                 "ncsn":                this.ncRecord.ncsn
    //             };
    //             this.dataService.updateNcTraceQty(params).then(data =>{
    //                 if (data.data.message) {
    //                     this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
    //                     this.serialAssignGridData = angular.copy(this.originalSerialAssignGridData);
    //                     this.saveCancelQtyDisable = true;
    //                     this.qtyError = false;
    //                     // super.ncDataWasSaved();
    //                 } else {
    //                     this.saveCancelQtyDisable = true;
    //                     this.qtyError = false;
    //                     // super.ncDataWasSaved();
    //                     this.originalSerialAssignGridData = angular.copy(this.serialAssignGridData);
    //                     this.updateQuantityBasedOnGrid();
    //                     this.saveData(false, false);
    //                 }
    //             });
    //         }
    //     });
    // }

    // cancelQtyEditChanges() {
    //     this.serialAssignGridData = angular.copy(this.originalSerialAssignGridData);
    //     this.saveCancelQtyDisable = true;
    //     this.qtyError = false;
    // }

    // validateQtyForSaving() {
    //     // if (this.checkUpdatingQty()) {
    //     for (let i = 0;i < this.serialAssignGridData.length;i++) {
    //         if (!this.serialAssignGridData[i].quantity || this.serialAssignGridData[i].quantity <= 0) {
    //             this.messageDialogBoxService.show(this.vari[0].QUANTITY_CANNOT_BE_LESS_THAN_OR_EQUAL_TO_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK);
    //             this.serialAssignGridData = angular.copy(this.originalSerialAssignGridData);
    //             this.saveCancelQtyDisable = true;
    //             // super.ncDataWasSaved();
    //             return false;
    //         } else if (this.qtyError) {
    //             this.saveCancelQtyDisable = true;
    //             // super.ncDataWasSaved();
    //             return false;
    //         }
    //     }
    //     return true;

    // else {
    //     this.messageDialogBoxService.show(this.vari[0].THE_SUM_OF_DISPOSITION_QTY_FOR_CURRENT_LETTER_MUST_BE_EQUAL_TO_CRATE_QTY_FOR_THIS_LETTER, this.enums.MESSAGE_DIALOG_BOX.OK);
    //     this.serialAssignGridData = angular.copy(this.originalSerialAssignGridData);
    //     this.saveCancelQtyDisable = true;
    // }
    // }

    // checkUpdatingQty() {
    //     let createLetterLine = this.ncData.nclines.filter(line => line.ncLetter == this.ncLineItem.ncLetter);
    //     let createLetterQty = createLetterLine[0].lineQty;

    //     let currentLetterDList = this.ncData.nclinesD.filter(line => line.ncLetter == this.ncLineItem.ncLetter);
    //     let currentLetterTotalQty = 0;
    //     for (let i = 0;i < currentLetterDList.length;i++) {
    //         currentLetterTotalQty = currentLetterTotalQty + currentLetterDList[i].lineQty;
    //     }
    //     if (currentLetterTotalQty != createLetterQty) {
    //         return false;
    //     }
    //     return true;
    // }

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

    getEditorConfigForNcDesc() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.domain.isNcUpdating = true;
                }
            });
        };
        editorConfig.readOnly = 'vm.ncDescriptionMemoIsReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.ncDescription',
            "readOnly": 'vm.ncDescriptionMemoIsReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForActionNeededMemo() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.domain.isNcUpdating = true;
                }
            });
        };
        editorConfig.readOnly = 'vm.actionNeededMemoIsReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.actionNeededMemo',
            "readOnly": 'vm.actionNeededMemoIsReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForActionTakenMemo() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.domain.isNcUpdating = true;
                }
            });
        };
        editorConfig.readOnly = 'vm.actionTakenMemoIsReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.actionTakenMemo',
            "readOnly": 'vm.actionTakenMemoIsReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForAddLetterNcDescription() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.addLetterNcDescription',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForActionNeededMemoAudit() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.actionNeededMemoTextAudit',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForActionTakenMemoAudit() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.actionTakenMemoTextAudit',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openClosureComments() {
        this.closureCommentsModel = "";
        this.closureAttachmentSettings.attachmentGrp = 0;
        angular.element('#closureCommentModel').modal('show');

        let params = {
            "businessUnit": this.ncLineItem.businessUnit,
            "ncsn":         this.ncLineItem.ncsn,
            "ncLetter":     this.ncLineItem.ncLetter,
            "lineNumber":   this.ncLineItem.lineNumber
        };
        this.ncDispositionService.getNcClsLetter( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    if (data && data.nclineCls) {
                        this.closureAttachmentSettings.attachmentGrp = data.nclineCls.attachmentGrp;
                        this.closureAttachmentSettings.businessUnit = data.nclineCls.businessUnit;
                        let params1 = {
                            "moduleType":   "NC",
                            "rStatus":      "A",
                            "mtsn":         data.nclineCls.closeMtsn,
                            "businessUnit": data.nclineCls.businessUnit
                        };
                        if ( params1.mtsn != null && params1.mtsn != 0 ) {
                            this.ncDispositionService.getMemoText(params1).then(data1 => {
                                if ( data1.message ) {
                                    this.$state.go( 'error', { "data": data1.message } );
                                } else {
                                    this.closureCommentsModel = data1.text;
                                }
                            });
                        }
                    }
                }
            } );
    }

    saveClosureComments() {
        angular.element('#closureCommentModel').modal('hide');
        this.ncLineItem.closureComments = this.closureCommentsModel;
        this.ncLineItem.closureCommentsEdited = true;
        this.ncLineItem.clsAttachmentGrp = this.closureAttachmentSettings.attachmentGrp;
        this.saveData();
    }

    cancelClosureComments() {
        this.ncLineItem.closureCommentsEdited = false;
    }

    saveClosureAttachment(attach) {
        this.closureAttachmentSettings.attachmentGrp = attach;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.closureCommentsModel',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    cancleDisable() {
        let isDisable = !this.userData.menuAccessMap || this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V' || this.userData.menuAccessMap.NCtsDisposition349.accessType == 'V'
            || this.readOnlyForSupplierRestrictedUser || this.domain.lockedByOther;
        return isDisable;
    }

    traceableHistoryClick() {
        let params = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "ncLetter":     this.ncLineItem.ncLetter,
            "lineNumber":   this.ncLineItem.lineNumber
        };
        this.ncDispositionService.getAllocatedBasedOnLetter( params )
            .then( data => {
                if ( data.message ) {
                    this.warningMessage = data.message;
                    //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                    this.displayErrorMessage(this.warningMessage);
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
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   lang.LOT_CODE
            },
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
            // {
            //     "alignment": 'center',
            //     "dataField": 'lotCode',
            //     "dataType":  'string',
            //     "caption":   lang.LOT_CODE
            // },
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
        if (!this.ncRecord || (this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F')) {
            return true;
        }
        let states = [ "NEW", "SPR", "WPD" ];
        if (states.includes(this.ncRecord.ncStatus)) {
            return true;
        }

        return false;
    }

    expendOrHideSubAssyPanel() {
        if (this.ncLineItem && (this.ncLineItem.referenceDesignator || this.ncLineItem.dispPn || this.ncLineItem.dispPnSn)) {
            $('#subAssayCollapse').collapse('show');
        } else {
            this.getCollapsiblePanelState(this.messageDialogBoxService, '#subAssayCollapse', this.enums.NC_DISPOSITION_SUBASSY_PANEL);
        }
    }

    isEligibleToInitUpdateConfigFromDisposition(ncType, ncLineItem) {
        let dispCodeList = lodash.get(ncLineItem, 'dispositions', []);
        return this.isEligibleToInitUpdateTC(ncLineItem, dispCodeList) && lodash.get(ncType, 'allowConfigUpdateWd', null) == 'T';
    }

    saveConfigFromNcDisposition() {
        this.domain.updateConfigFromModalPromise = this.$q.defer();
        let ncType = this.ncType;
        let ncLineItem = this.ncLineItem;
        if (this.isEligibleToInitUpdateConfigFromDisposition(ncType, ncLineItem)) {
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
    detailTaskPlanReqValue(disposition) {
        return this.ncType.activateDispositionManager == 'T' ? "F" : ((this.ncType.activateTaskPlanningDis === 'T') ? 'T'
            : this.checkDispositionCodeTaskPlanRelExists(disposition, this.ncTypeTaskPlanTemplates));
    }

    allowNavNextLine() {
        if ( !this.isNullOrEmpty( this.ncData.nclinesD )
        && (this.scope.currentNumber != null || this.scope.currentNumber != undefined)
        && this.ncData.nclinesD.length - 1 > this.scope.currentNumber
        && !this.isFromNcUIConfig ) {
            return false;
        }
        return true;
    }

    allowNavPreviousLine() {
        if ( !this.isNullOrEmpty( this.ncData.nclinesD )
        && (this.scope.currentNumber != null || this.scope.currentNumber != undefined)
        && this.scope.currentNumber > 0
        && !this.isFromNcUIConfig ) {
            return false;
        }
        return true;
    }
    getNcDescText() {
        let desc = '';

        if (this.ncLineItem.dispDescription && this.ncLineItem.dispDescription.includes(this.vari[0].NC_DESCRIPTION_TASK_PLAN)) {
            return this.ncLineItem.dispDescription;
        }
        desc = (this.ncLineItem.dispDescription) ? (this.ncLineItem.dispDescription +  '<br>') : '';
        desc += this.vari[0].NC_DESCRIPTION_TASK_PLAN;

        return desc;
    }
}

export default ncDispositionController;
