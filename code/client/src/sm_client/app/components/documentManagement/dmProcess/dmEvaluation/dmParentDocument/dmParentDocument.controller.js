// LINT_TAG 56BD7481A12CE9A05EFC0B8E88D7F0F1C6C6C822D0A55C20C85DD63846D9A37E
'use strict';
import $log from 'hlog';
//import dmProcessController from '../../dmProcess.controller';
import dmEvaluationController from '../dmEvaluation.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig,
    updateGridColumns } from '../../../../grid/grid.controller';
// import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
// import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
// import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openProgramFindForm } from '../../../../common/programFindForm/programFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openDepartmentFindForm } from '../../../../common/departmentFindForm/departmentFindForm.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openZoomMemoForm } from '../../../../common/zoomMemoForm/zoomMemoForm.controller';
import { openDMCategoryFindForm } from '../../../../common/dmCategoryFindForm/dmCategoryFindForm.controller';
import { openProductGroupFindForm } from '../../../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openkeywordFindForm } from '../../../../common/keywordFindForm/keywordFindForm.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openAuditFindForm } from '../../../../common/auditFindForm/auditFindForm.controller';
import { openReceiverFindForm } from '../../../../common/receiverFindForm/receiverFindForm.controller';
import { openPoNumberFindForm } from '../../../../common/poNumberFindForm/poNumberFindForm.controller';
import { openReassignModal } from '../../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import TreeListController, { getTreeListInstance } from '../../../../treeList/treeList.controller';
import NodeViewController from '../../../../nodeView/nodeView.controller';
import { openLinkedNcCreationPrompt } from '../../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt.controller';
import { openFracasIdentifierFindForm } from '../../../../common/fracasIdentifierFindForm/fracasIdentifierFindForm.controller';
import { openFileForm } from '../../../../common/fileForm/fileForm.controller';
import { downloadFileFromServer, downloadFileAsDataFromServer } from '../../../../common/downloadFile/downloadFile.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../attachmentBar/attachmentBar';

import lodash from 'lodash';

class DmParentDocumentController extends dmEvaluationController {
    constructor(dmParentDocumentService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window, notificationService, dmtypedomain ) {
        super(dmParentDocumentService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window, notificationService, dmtypedomain);
        this.stateName = $state.current.name;
        this.name = 'dmParentDocument';
        this.scope = $scope;
        this.state = $state;
        this.location = $location;
        this.dmParentDocumentService = dmParentDocumentService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$compile = $compile;
        this.$http = $http;
        this.fromState = $stateParams.fromState;
        this.dataService = dataService;
        this.domain = dmprocessdomain;
        this.fileDrop = [];
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.keywordDmGridContainer = 'keywordDmGridContainer';
        this.dmDocumentToKeywordList = [];
        this.treeViewListGridContainer = 'treeViewListGridContainer';
        this.showChartView = "true";
        this.dropAutoLink = false;
        var self = this;

        //only for the parameter editKeywordsWoReverse
        this.keywordEditable = false;

        this.initAttachmentBars();
        if (this.$state.current.name.includes('dmtypeuiconfig')) {
            this.domain.dmData.dmRecord = {};
            this.isFromUIConfiguration = true;
            this.dmtypedomain = dmtypedomain;
            if (this.dmtypedomain) {
                this.domain.dmData.dmType = dmtypedomain.dmType;
                this.loadUILayout(this.domain.dmData.dmType.dmTypeCode);
            }
            this.setLanguageFromUiConfiguration();
        } else {
            this.isFromUIConfiguration = false;
            if (this.domain.dmData && this.domain.dmData.dmRecord) {
                this.loadUILayout(this.domain.dmData.dmRecord.dmTypeCode);
            } else {
                this.defaultScreenSetup();
            }
        }

        if ($stateParams.ncsn) {
            this.createdNcsn = $stateParams.ncsn;
            $stateParams.ncsn = null;
        }

        this.dmsn = null;
        //if redirected from an dm-link
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("dmsn"))  {
            let dmsn = url.searchParams.get("dmsn");
            if ( dmsn && !this.domain.ignoreUrl) {
                this.dmsn = dmsn;
                //need to clear the ncsn from URL
                this.domain.ignoreUrl = true;
            }
        } else if ($stateParams.dmsn) {
            this.dmsn = $stateParams.dmsn;
            this.goToApprovals = $stateParams.goToApprovals;
        }

        $scope.$on('tip:logout', () => {
            $log.info("dmParentDocument tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('tip:download', () => {
            $log.info("dmParentDocument tip:download");
        });

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('DM_PROCESS_SAVE', () => {
            this.process();
        });

        $scope.$on('RECORD_CHANGED', () => {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });

        $scope.$on('SELECTED_ROW_CHANGED', () => {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });

        $scope.$on('DM_SAVE_CHANGES', () => {
            self.saveData();
        });

        $scope.$on('SAVE_CONFIGURATION', () => {
            self.domain.dmData.dmType = self.dmtypedomain.dmType;
            self.saveConfiguration();
        });

        $scope.$on('DM_CANCEL_CHANGES', () => {
            self.cancelChanges();
        });

        $scope.$on("UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        if (self.vari) {
            self.keywordDmGridConfig = self.getKeywordDmGridConfig();
        }

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("parentDocumentId", displayAdminPane);

        this.activate();
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "dmtypedomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
        updateGridColumns(this.keywordDmGridContainer, this.getSerialAssignGridColumns(this.vari[0]), this.timeout);
    }

    activate() {
        super.activate();
        this.initUISortingOptions();
        this.loadFracasIdentifier();
        if (this.dmsn && this.dmsn > 0) {
            let getObj = {
                "dmsn":         this.dmsn,
                "businessUnit": this.userData.businessUnit
            };
            this.listGridSelect(getObj, true, false, true);
        } else {
            this.loadCommentData(this.domain.dmData.dmRecord);
            if (this.domain.dmData.keyword && this.domain.dmData.keyword.length > 0) {
                this.dmDocumentToKeywordList = this.domain.dmData.keyword;
            }
            this.getNcPwadmin();
        }
    }

    setAccess() {
        if (this.isFromUIConfiguration) {
            this.setScreenViewOnly();
        } else {
            if (this.userData.menuAccessMap.DMtsEvaluation659.accessType === "E") {
                if (this.domain.dmData.dmRecord.dmStatus === 'WE' &&
                    !this.domain.screenViewOnly && this.hasTypeEditAccess()) {
                    this.screenIsViewOnly = false;
                } else {
                    this.screenIsViewOnly = true;
                    this.setScreenViewOnly();
                }
            } else {
                this.screenIsViewOnly = true;
                this.setScreenViewOnly();
            }
        }
    }

    getNcPwadmin() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getNcPwAdmin(params)
            .then(data => {
                $log.info('get pwadmin: ', data);
                if (data.data.message) {
                    this.$state.go('error', { "data": data.data.message });
                } else {
                    this.ncPwadmin = data.data.ncPwAdmin;
                }
            });
    }

    loadFracasIdentifier() {
        let params = {
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.fracasIdentifierList && this.domain.fracasIdentifierList.length <= 0) {
            return this.dataService.getFracasIdentifierList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.fracasIdentifierList = data.data.fracasIdentifierStringList;
                }
            });
        }
    }

    process() {
        let params = {
            'dmsn':         this.domain.dmData.dmRecord.dmsn,
            'businessUnit': this.domain.dmData.dmRecord.businessUnit,
            'dmStatus':     this.domain.dmData.dmRecord.dmStatus
        };
        this.dataService.documentProcessToNextStatus(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.domain.setProcessEnabled(true);
                    this.domain.dmData.dmRecord = data.data.dmDocument;
                    if (this.domain.dmData.dmRecord.dmStatus === 'WA') {
                        this.$state.go("app.documentmanagement.dmapprovals");
                    } else if (this.domain.dmData.dmRecord.dmStatus === 'WR') {
                        this.$state.go("app.documentmanagement.dmrelease");
                    } else if (this.domain.dmData.dmRecord.dmStatus === 'REL') {
                        this.$state.go("app.documentmanagement.dmrelease");
                    }
                }
            });
    }

    setDocumentAsPerDmSetUp() {
        if (this.domain.dmTypeInDM) {
            if (this.domain.dmTypeInDM.autoAssignDocAuthor === "T") {
                this.domain.dmData.dmRecord.docAuthor = this.userData.loginId;
            }

            if (this.domain.dmTypeInDM.autoAssignDocOwner === "T") {
                this.domain.dmData.dmRecord.owner = this.userData.loginId;
            }
        }
    }

    // initAttachmentBars() {
    //     this.commentAttachmentSetting = {
    //         "isViewOnly":          false,
    //         "moduleType":          "DM",
    //         "canInsertAttachment": true,
    //         "maxAttachmentSize":   0,
    //         "allowProprietary":    false,
    //         "canShowProprietary":  false,
    //         "businessUnit":        "",
    //         "attachmentGrp":       0,
    //         "viewingDoc":          false
    //     };
    //     this.setupAttachBars(this.commentAttachmentSetting);
    // }

    openProjectFindForm() {
        this.domain.findFormLoaded.tipprojectfindform = true;
        this.timeout(() => {
            let findFormParams = {};
            // findFormParams.useProgramToProject = 'F'; // Need to discuss for this param //this.ncType.useProgramToProject;

            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this, findFormParams);
        }, 0);
    }

    projectFindFormGridClickOK(selectedRow) {
        angular.element('#projectQuery').modal('hide');
        this.populateProjectRelatedFields(selectedRow[0]);
    }

    projectChanged() {
        let project = lodash.get(this, "domain.dmData.dmRecord.project", null);
        if (!this.isNullOrEmpty(project)) {
            let params = {
                "project":      project,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data =>{
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.projectList && data.data.projectList.length > 0) {
                    this.populateProjectRelatedFields(data.data.projectList[0]);
                } else {
                    this.populateProjectRelatedFields({});
                }
            });
        } else {
            this.populateProjectRelatedFields({});
        }
    }

    populateProjectRelatedFields(projectRecord) {
        if (this.domain.dmData.dmRecord) {
            this.domain.dmData.dmRecord.project = projectRecord.project;
            this.domain.dmData.dmRecord.contract = projectRecord.contract;
            this.domain.dmData.dmRecord.priorityRating = projectRecord.priorityRating;
            this.domain.dmData.dmRecord.projectDesc = projectRecord.projectDesc;
            this.recordEdited();
        }
    }

    openContractFindForm() {
        this.domain.findFormLoaded.tipcontractfindform = true;
        this.timeout(() => {
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }

    contractFindFormGridClickOK(selectedRow) {
        this.domain.findFormLoaded.tipcontractfindform = true;
        this.timeout(() => {
            angular.element('#contractQuery').modal('hide');
            this.domain.dmData.dmRecord.project = selectedRow[0].project;
            this.domain.dmData.dmRecord.contract = selectedRow[0].contract;
            this.domain.dmData.dmRecord.priorityRating = selectedRow[0].priorityRating;
            this.recordEdited();
        }, 0);
    }

    openProgramFindForm() {
        this.domain.findFormLoaded.tipprogramfindform = true;
        this.timeout(() => {
            let findFormParams = {};
            findFormParams.moduleType = "";
            findFormParams.useContractToProgram = 'F'; // Need to discuss for this param //this.ncType.useContractToProgram;
            findFormParams.contract = this.domain.dmData.dmRecord.contract;
            findFormParams.useProjectToProgram = 'F'; // Need to discuss for this param //this.ncType.useProjectToProgram;
            findFormParams.project = this.domain.dmData.dmRecord.project;

            angular.element('#programQuery').modal('show');
            openProgramFindForm(this, findFormParams);
        }, 0);
    }

    programFindFormGridClickOK(selectedRow) {
        angular.element('#programQuery').modal('hide');
        this.domain.dmData.dmRecord.programCode = selectedRow[0].programCode;
        this.recordEdited();
    }

    openLocationForm() {
        this.domain.findFormLoaded.tiplocationfindform = true;
        this.timeout(() => {
            angular.element('#locationQuery').modal('show');
            openLocationFindForm(this, null); // Need to discuss for this param//enums.MODULE_NAME_NC
        }, 0);
    }

    locationFindFormGridClickOK(selectedRow) {
        this.domain.dmData.dmRecord.location = selectedRow[0].locateCode;
        angular.element('#locationQuery').modal('hide');
        this.recordEdited();
    }

    openFactoryFindForm() {
        this.domain.findFormLoaded.tipfactoryfindform = true;
        this.timeout(() => {
            angular.element('#factoryQuery').modal('show');
            openFactoryFindForm(this); // Need to discuss for this param //"DM"
        }, 0);
    }

    factoryFindFormGridClickOK(selectedRow) {
        angular.element('#factoryQuery').modal('hide');
        this.domain.dmData.dmRecord.factoryCode = selectedRow[0].factoryCode;
        this.recordEdited();
    }

    openDepartmentFindForm() {
        this.domain.findFormLoaded.tipdepartmentfindform = true;
        this.timeout(() => {
            angular.element('#departmentQuery').modal('show');
            openDepartmentFindForm(this);
        }, 0);
    }

    departmentFindFormGridClickOK(selectedRow) {
        angular.element('#departmentQuery').modal('hide');
        this.domain.dmData.dmRecord.deptNumber = selectedRow[0].deptNumber;
        this.recordEdited();
    }

    openAuthorFindForm() {
        this.domain.findFormLoaded.tiploginidfindform = true;
        this.timeout(() => {
            this.idSwitch = 'author';
            openLoginIdFindForm(this);
            angular.element('#loginIdQuery').modal('show');
        }, 0);
    }

    openOwnerFind() {
        this.domain.findFormLoaded.tipreassigneefindform = true;
        this.timeout(() => {
            //this.idSwitch = 'owner';
            //openLoginIdFindForm(this);
            //angular.element('#loginIdQuery').modal('show');
            angular.element('#findAssigneeModel').modal('show');
            openReassignModal(null, this, "DM_OWNER");
        }, 0);
    }

    openProductSubgroup() {
        this.domain.findFormLoaded.tipproductsubgroupfindform = true;
        this.timeout(() => {
            angular.element('#productSubGroupQuery').modal('show');
            openProductSubGroupFindForm(this);
        }, 0);
    }

    productSubGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productSubGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].productSubgroup) {
            this.domain.dmData.dmRecord.productSubgroup = selectedRow[0].productSubgroup;
            this.recordEdited();
        }
    }

    openFracasIdentifierFind() {
        this.domain.findFormLoaded.tipfracasidentifierfindform = true;
        this.timeout(() => {
            angular.element('#fracasIdentifierQuery').modal('show');
            openFracasIdentifierFindForm(this);
        }, 0);
    }

    fracasIdentifierFindFormGridClickOK(rows) {
        angular.element('#fracasIdentifierQuery').modal('hide');
        if (rows && rows[0].fracasIdentifier) {
            this.domain.dmData.dmRecord.fracasIdentifier = rows[0].fracasIdentifier;
            this.recordEdited();
        }
    }

    openProductgroup() {
        this.domain.findFormLoaded.tipproductgroupfindform = true;
        this.timeout(() => {
            angular.element('#productGroupQuery').modal('show');
            openProductGroupFindForm(this);
        }, 0);
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].productGroup) {
            this.domain.dmData.dmRecord.productGroup = selectedRow[0].productGroup;
            this.recordEdited();
        }
    }

    openDmCategory() {
        this.domain.findFormLoaded.tipdmcategoryfindform = true;
        this.timeout(() => {
            angular.element('#dmCategoryQuery').modal('show');
            openDMCategoryFindForm(this, this.domain.dmData.dmType.dmTypeCode);
        }, 0);
    }

    dmCategoryFindFormGridClickOK(selectedRows) {
        this.domain.dmData.dmRecord.dmCategory = selectedRows[0].dmCategory;
        this.recordEdited();
        angular.element('#dmCategoryQuery').modal('hide');
    }

    keywordDisable() {
        if (this.isFromUIConfiguration) {
            return true;
        } else {
            if (!this.screenIsViewOnly) {
                return false;
            } else {
                if (this.keywordEditable) {
                    return false;
                } else {
                    return true;
                }
            }
        }
    }

    openKeyword() {
        this.domain.findFormLoaded.tipkeywordfindform = true;
        this.timeout(() => {
            angular.element('#keywordQueryDm').modal('show');
            openkeywordFindForm(this);
        }, 0);
    }

    keywordFindFormGridClickOK(selectedRows) {
        this.dmDocumentToKeywordList[this.selectedRelationIndex].keyword = selectedRows[0].keyword;
        this.recordEdited();
        angular.element('#keywordQueryDm').modal('hide');
    }

    addKeywordRelation() {
        let row = {
            "dmDocumentToKeywordPk": 0,
            "dmsn":                  this.domain.dmData.dmRecord.dmsn,
            "keyword":               "",
            "businessUnit":          this.userData.businessUnit
        };
        this.keywordGridEdited = true;
        this.keywordGridNew = true;
        this.dmDocumentToKeywordList.push(row);
        this.selectedRelationIndex = this.dmDocumentToKeywordList.length - 1;
        let dataGrid = getGridInstance(this.keywordDmGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.domain.dmData.dmRecord.keywordsUpdated = true;
        this.recordEdited();
    }

    deleteKeywordRelation(confirm) {
        if (confirm) {
            this.dmDocumentToKeywordList.splice(this.selectedRelationIndex, 1);
            if (this.selectedRelationIndex != 0) {
                this.selectedRelationIndex--;
            }
            let dataGrid = getGridInstance(this.keywordDmGridContainer);
            dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            this.domain.dmData.dmRecord.keywordsUpdated = true;
            this.recordEdited();
        } else {
            let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.deleteKeywordRelation(true);
                    }
                });
        }
    }

    saveKeywordRelation() {
        let dataGrid = getGridInstance(this.keywordDmGridContainer);
        dataGrid.saveEditData().then(() => {
            if (this.dmDocumentToKeywordList[this.selectedRelationIndex].keyword !== null && this.dmDocumentToKeywordList[this.selectedRelationIndex].keyword !== '') {
                this.keywordGridEdited = false;
                this.keywordGridNew = false;
            } else {
                this.warningMessage = this.vari[0].ENTER_KEYWORD;
                angular.element("#warningMess").modal("show");
            }
        });
    }

    cancelKeywordChanges() {
        if (this.keywordGridNew) {
            this.dmDocumentToKeywordList.splice(-1, 1);
            if (this.dmDocumentToKeywordList.length > 0) {
                this.selectedRelationIndex = this.dmDocumentToKeywordList.length - 1;
                let dataGrid = getGridInstance(this.keywordDmGridContainer);
                dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            }
        } else {
            this.dmDocumentToKeywordList[this.selectedRelationIndex] = angular.copy(this.keyWordRow);
        }
        this.keywordGridEdited = false;
        this.keywordGridNew = false;
    }

    getKeywordDmGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getSerialAssignGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var dataGrid = getGridInstance(self.keywordDmGridContainer);
            if (self.dmDocumentToKeywordList.length > 0) {
                if (self.selectedRelationIndex) {
                    e.component.selectRowsByIndexes(self.selectedRelationIndex);
                } else {
                    e.component.selectRowsByIndexes(0);
                }
                self.keyWordRow = angular.copy(self.dmDocumentToKeywordList[self.selectedRelationIndex]);
            }
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.height = 300;
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                var dataGrid = getGridInstance(self.keywordDmGridContainer);
                this.selectedRelationIndex = this.dmDocumentToKeywordList.indexOf(e.data);
                this.keyWordRow = angular.copy(e.data);
                e.component.selectRowsByIndexes(this.selectedRelationIndex);
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            // if ( e.column.dataField == "measure" ) {
            //     if ( e.data.measurementType === 'A' ) {
            //         e.cancel = true;
            //     }
            // }
            this.selectedRelationIndex = this.dmDocumentToKeywordList.indexOf(e.data);
            this.keyWordRow = angular.copy(e.data);
            e.component.selectRowsByIndexes(this.selectedRelationIndex);
        };
        gridConfig.onRowUpdated = (e) => {
            $log.info('onRowUpdated', e);
            this.domain.dmData.dmRecord.keywordsUpdated = true;
        };
        gridConfig.export = {
            "enabled": false
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, (index, col) => {
                if (col.dataField === 'keyword') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.keyword) {
                            container.append(`${options.data.keyword} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openKeyword(${options.rowIndex})"></i>`)(self.Scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.keyword,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : null);
                                },
                                "onKeyDown": (e) => {
                                    if (e.event.keyCode == 9) {
                                        let keyword = lodash.get(e, 'event.target.value');
                                        options.setValue(keyword ? keyword.toUpperCase() : null);
                                    }
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openKeyword(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };
        return gridConfig;
    }

    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        switch (this.idSwitch) {
            case 'author':
                this.domain.dmData.dmRecord.docAuthor = rowData[0].loginId;
                this.recordEdited();
                break;
            case 'owner':
                this.domain.dmData.dmRecord.owner = rowData[0].loginId;
                this.recordEdited();
                break;
            default:
        }
    }

    approvalGroupFindFormGridClickOK(rowData) {
        angular.element('#findAssigneeModel').modal('hide');
        this.domain.dmData.dmRecord.owner = rowData;
        this.recordEdited();
    }

    saveData(doNotUnlock) {
        if (this.domain.copyDmData && this.domain.copyDmData.dmRecord && this.domain.copyDmData.dmRecord.dmsn) {
            this.unlockDocument();
        }
        let params = angular.copy(this.domain.dmData.dmRecord);
        params.dmDocumentToKeywordList = this.dmDocumentToKeywordList ? this.dmDocumentToKeywordList : [];
        params.keywordsUpdated = this.domain.dmData.dmRecord.keywordsUpdated ? this.domain.dmData.dmRecord.keywordsUpdated : false;
        params.dropAutoLink = this.dropAutoLink;

        if (params.dmsn == "") {
            params.dmsn = 0;
        }
        params.userAcceptedWarnings = this.userAcceptedAllWarnings ? true : false;
        this.validateFields().then(success => {
            if (success) {
                let uploadPromise = Promise.resolve(true);
                if (params.dmsn == 0 && this.domain.dmData && this.domain.dmData.attachedDocuments && this.domain.dmData.attachedDocuments.length > 0) {
                    let uploadedFile = this.domain.dmData.attachedDocuments.slice(0, 1)[0].file;
                    uploadPromise = this.uploadMultipleFilesAndGetAttachObjectWithDmrsn(this.domain.dmData.attachedDocuments.slice(0, 1)).then(({ uploadedAttachmentList, errorUploadingFiles }) => {
                        if (uploadedAttachmentList && uploadedAttachmentList.length) {
                            this.domain.dmData.attachedDocuments = uploadedAttachmentList;
                            params.uploadedAttachment = this.domain.dmData.attachedDocuments[0];
                            params.filename = this.domain.dmData.attachedDocuments[0].filename;
                            return true;
                        } else {
                            this.showUploadErrorMessage(errorUploadingFiles);
                            return false;
                        }
                    });
                }
                uploadPromise.then(uploadSuccessful => {
                    if (uploadSuccessful) {
                        params.docReviewDate = params.docReviewDate ? this.dateToFrmtDate(params.docReviewDate) : null;
                        this.dataService.saveOrUpdateDmDocument(params).then(data => {
                            if (data.data.message && data.data.message != "AUTO_PROCESS") {
                                this.handleValidationErrors(data.data.message);
                            } else if (data.data.dmDocument) {
                                if (!this.domain.dmData.dmRecord.dmsn) {
                                    this.domain.dmResults.push(data.data.dmDocument);
                                    this.domain.getCurrentGridResults().push(data.data.dmDocument);
                                    this.domain.currentDmRecordIndex = this.domain.getCurrentGridResults().length - 1;
                                    this.domain.selectedListRow = data.data.dmDocument;
                                }
                                this.domain.dmData.dmRecord = lodash.merge(this.domain.dmData.dmRecord,
                                    data.data.dmDocument);
                                this.dmDocumentToKeywordList = data.data.dmDocumentToKeywordList;
                                //Original copy for use
                                this.domain.dmData.keyword = angular.copy(this.dmDocumentToKeywordList);
                                this.domain.createNewDisable = false;
                                this.domain.deleteDisable = false;
                                this.domain.saveDataDisable = true;
                                this.dropAutoLink = false;
                                if (this.domain.dmData.dmRecord.risn) {
                                    //link to risn. link document with RI;
                                    let dmToRiAttachmentUpdateParams = {
                                        'risn':       this.domain.dmData.dmRecord.risn,
                                        'dmDocument': {
                                            ...this.domain.dmData.dmRecord,
                                            'dmrsn': params.uploadedAttachment.dmrsn
                                        },
                                        'businessUnit': this.userData.businessUnit,
                                    };
                                    this.dataService.linkDmAttachmentToRi(dmToRiAttachmentUpdateParams);
                                }
                                if (!doNotUnlock && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn && !this.domain.lockedByOther) {
                                    this.unlockDocument(this.domain.dmData.dmRecord.dmsn);
                                }
                                // TODO: shouldn't we clean this.domain.dmData.attachments?
                                this.domain.makeDmCopy();
                                this.createdNcsn = null;
                                this.saveCustomElementsData();
                                if (data.data.message && data.data.message === "AUTO_PROCESS") {
                                    this.scope.$emit("PROCESS_DM", "PROCESS_DM");
                                }
                            }
                        });
                    } else {
                        //TODO: show warn
                    }
                });
            }
        });
    }

    handleValidationErrors(message) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                if (message === "PLEASE_ENTER_VALID_PROGRAM_CODE_BEFORE_CONTINUING") {
                    this.focusId = "programCode";
                    this.warningClickOk();
                }
            });
        } else {
            let savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let validData = true;
            let str = "";
            let errorMsg = "";
            for (let i = 0; i < errors.length; i++) {
                if (errors[i].validationType == 'V' || errors[i].validationType == 'N') {
                    validData = false;
                    let element = this.getElementByBindValueForValidationOnly(errors[i].fieldName);

                    // element.drawRedBorder = true;
                    str = this.vari[0].ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", this.vari[0][element.displayLabelID]) + '\n';
                    this.focusId = errors[i].fieldName;
                    // if (this.focusId == "") {
                    //     this.focusId = errors[i].fieldName;
                    // }
                } else {
                    savedDataWarningMsgs.push( errors[i].fieldName );
                }
            }

            if (!validData) {
                // If there are Errors, user cannot continue.
                savedDataWarningMsgs = [];

                this.messageDialogBoxService.show(this.getVariMessage(errorMsg), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.warningClickOk();
                });
            } else {
                // If there are Warnings, user must accept them to continue
                if (savedDataWarningMsgs && savedDataWarningMsgs.length) {
                    this.showNextWarningMessage(savedDataWarningMsgs);
                }
            }
        }
    }

    showNextWarningMessage(savedDataWarningMsgs) {
        if (savedDataWarningMsgs.length) {
            let fieldName = savedDataWarningMsgs.pop();
            let errorMsg = this.vari[0].YES_NO_VARIABLE;
            errorMsg = errorMsg.replace("%1%", this.vari[0][this.getElementByBindValueForValidationOnly(fieldName).displayLabelID]);
            this.messageDialogBoxService.show(this.getVariMessage(errorMsg), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.showNextWarningMessage(savedDataWarningMsgs);
                    } else {
                        this.focusId = fieldName;
                        this.doFocus();
                    }
                });
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveData();
        }
    }

    initAttachmentBars() {
        this.commentAttachmentSetting = {
            "isViewOnly":          this.screenIsViewOnly,
            "moduleType":          "DM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.commentAttachmentSetting);
    }

    loadCommentData(dmType) {
        this.commentsForType = undefined;
        this.commentAttachmentSetting.attachmentGrp = dmType ? dmType.attachGrpEval : 0;
        if (dmType && dmType.evalMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "DM",
                "rStatus":      "A",
                "mtsn":         dmType.evalMtsn,
                "businessUnit": dmType.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.dataService.getMemo(memoRequestDto)
                    .then(data => {
                        //$("#commentsText").html(data.data.memoHtml);
                        this.commentsForType = angular.copy(data.data.text);
                        this.domain.dmData.dmRecord.evalStringMtsn = angular.copy(data.data.text);
                    });
            } else {
                this.commentsForType = "";
                this.domain.dmData.dmRecord.evalStringMtsn = "";
            }
        } else {
            this.commentsForType = "";
            if ( this.domain.dmData && this.domain.dmData.dmRecord) {
                this.domain.dmData.dmRecord.evalStringMtsn = "";
            }
        }
    }

    commentAttachmentSaveEvent(attachmentGrp) {
        this.domain.dmData.dmRecord.attachGrpEval = attachmentGrp;
        this.recordEdited();
    }

    commentChanged() {
        //this.domain.dmData.dmRecord.evalStringMtsn = this.commentsForType;
        this.domain.dmData.dmRecord.evalMtsnEdited = true;
        this.recordEdited();
    }

    recordEdited() {
        this.domain.saveDataDisable = false;
        //Lock the record
        if (this.domain.lockedDmsn != this.domain.dmData.dmRecord.dmsn) {
            super.lockDm(this.domain.dmData.dmRecord.dmsn);
        }
    }

    cancelChanges() {
        if (this.domain.copyDmData && this.domain.copyDmData.dmRecord && this.domain.dmData.dmRecord.dmsn == this.domain.copyDmData.dmRecord.dmsn) {
            this.domain.saveDataDisable = true;
            this.domain.resetDmData();
            this.dmDocumentToKeywordList = this.domain.dmData ? this.domain.dmData.keyword : [];

            if (this.dmDocumentToKeywordList && this.dmDocumentToKeywordList.length > 0) {
                this.selectedRelationIndex = 0;
            } else {
                this.selectedRelationIndex = null;
            }
            this.keywordGridEdited = false;
            this.keywordGridNew = false;
            this.loadCommentData(this.domain.dmData ? this.domain.dmData.dmRecord : null);
            if (this.domain.dmData && this.domain.dmData.dmRecord) {
                this.loadUILayout(this.domain.dmData.dmRecord.dmTypeCode);
            } else {
                this.defaultScreenSetup();
            }
        } else {
            this.domain.saveDataDisable = true;
            this.listGridSelect(this.domain.selectedListRow, false);
        }
    }

    warningClickOk() {
        this.doFocus();
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            let self = this;
            setTimeout(function () {
                $('#' + self.focusId).focus();
                self.focusId = "";
            }, 300);
        }
    }

    clickDownload(includeReportHeader) {
        if (this.isFromUIConfiguration) {
            return;
        }
        if (!includeReportHeader || !this.domain.dmData.dmType.rptHeader || this.domain.getPwadmin().alwProcessRptPrint == "F") {
            this.downloadFile(this.domain.dmData.dmRecord);
            return;
        }
        let params = {
            "dmsn":         this.domain.dmData.dmRecord.dmsn,
            "pageHeader":   this.domain.dmData.dmType.rptHeader,
            "businessUnit": this.userData.businessUnit
        };
        downloadFileFromServer('PUT', 'dm/printReportHeader', params).then(() => {
            this.downloadFile(this.domain.dmData.dmRecord);
        });
    }

    // downloadFile(data) {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'downloadDMDocument';
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     var hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "dmsn");
    //     hiddenField.setAttribute("value", data.dmsn);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "docRev");
    //     hiddenField.setAttribute("value", data.docRev);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "fileName");
    //     hiddenField.setAttribute("value", data.filename);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "businessUnit");
    //     hiddenField.setAttribute("value", data.businessUnit);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "useDmDocument");
    //     hiddenField.setAttribute("value", true);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "_csrf");
    //     hiddenField.setAttribute("value", this.xsrf);
    //     form.appendChild(hiddenField);

    //     document.body.appendChild(form);
    //     form.submit();
    //     document.body.removeChild(form);
    //     return form.data;
    // }

    downloadFile(data) {
        if (this.allowObsVdDocPrint()) {
            // let self = this;
            // this.API_BASE_URL = this.dataService.API_BASE_URL;
            // var url = this.API_BASE_URL + 'downloadDMDocument';
            let downloadFileParams = {};
            downloadFileParams.dmsn = data.dmsn;
            downloadFileParams.docRev = data.docRev;
            downloadFileParams.fileName = data.filename;
            downloadFileParams.businessUnit = data.businessUnit;
            downloadFileParams.useDmDocument = true;
            downloadFileParams._csrf = data._csrf;
            return downloadFileFromServer('POST', 'downloadDMDocument', downloadFileParams, data.filename);
            // this.dataService.updateRequests(false); //Show load panel
            // return this.$http({
            //     "method":  'POST',
            //     "url":     url,
            //     "data":    'dmsn=' + data.dmsn + '&docRev=' + data.docRev + '&fileName=' + data.filename + '&businessUnit=' + data.businessUnit + '&useDmDocument=' + true + '&_csrf=' + data._csrf,
            //     "headers": {
            //         'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            //         'Accept':       'text/html, */*'
            //     },
            //     "responseType": 'arraybuffer'
            // }).then(function (resp, status) {
            //     self.dataService.updateReponses(false); //Hide load panel
            //     let respData = resp.data;
            //     console.log('success');
            //     let headers = new Headers();

            //     var filename = headers['x-filename'];
            //     var contentType = headers['content-type'];

            //     var linkElement = document.createElement('a');
            //     try {
            //         var blob = new Blob([ respData ], { "type": contentType });
            //         var downloadUrl = window.URL.createObjectURL(blob);

            //         linkElement.setAttribute('href', downloadUrl);
            //         linkElement.setAttribute("download", data.filename);

            //         var clickEvent = new MouseEvent("click", {
            //             "view":       window,
            //             "bubbles":    true,
            //             "cancelable": false
            //         });
            //         linkElement.dispatchEvent(clickEvent);
            //     } catch (ex) {
            //         console.log(ex);
            //     }
            //     return true;
            // },
            // function (response) {
            //     self.dataService.updateReponses(false);
            //     console.log('error');
            //     return false;
            // });
        }
    }

    useSecuredFileSystemAccess () {
        //return true;
        return (this.vari[0].ACTIVATE_SECURED_FILE_SYSTEM_ACCESS === 'TRUE');
    }

    checkInLegacy(fileSelected) {
        if (fileSelected) {
            let params = this.checkInReqDto;
            params.checkIn = true;
            params.dmsn = this.domain.dmData.dmRecord.dmsn;
            params.businessUnit = this.domain.dmData.dmRecord.businessUnit;
            params.agingComments = this.agingCommentModel;
            params.loginId = this.userData.loginId;
            this.dataService.checkInCheckOutDmDocument(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular.element("#warningMess").modal("show");
                } else if (data.data.dmDocument) {
                    this.agingCommentModel = "";
                    this.domain.dmData.dmRecord = lodash.merge(this.domain.dmData.dmRecord, data.data.dmDocument);
                    this.domain.makeDmCopy();
                    this.loadUILayout(this.domain.dmData.dmType.dmTypeCode);
                }
            });
        } else {
            this.selectFilesForCheckInLegacy();
        }
    }

    undoCheckOut() {
        if (this.domain.dmData.dmType) {
            if (this.useSecuredFileSystemAccess() && window.showDirectoryPicker) {
                return this.displayUndoCheckOutModal().then(success => {
                    if (success) {
                        return this.accessDirectoryAndVerifyFile().then(fileData => {
                            if (fileData) {
                                return this.registerUndoCheckOut().then(success => {
                                    if (success) {
                                        fileData.directoryHandle.removeEntry(this.domain.dmData.dmRecord.filename).then(() => {
                                        }, () => {
                                        });
                                    }
                                });
                            }
                        });
                    }
                });
            } else {
                return this.undoCheckOutLegacy();
            }
        } else {
            this.$q.resolve([]);
        }
    }

    accessDirectoryAndVerifyNoFile () {
        return window.showDirectoryPicker().then(directoryHandle => {
            return directoryHandle.requestPermission({ "mode": 'readwrite' }).then(isGranted => {
                if (isGranted == 'granted') {
                    return directoryHandle.getFileHandle(this.domain.dmData.dmRecord.filename, { "create": false }).then(fileHandle => {
                        return this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_FILE_EXISTS_IN_THE_SELECTED_DIRECTORY'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            return null;
                        });
                    }, () => {
                        return directoryHandle;
                    });
                } else {
                    return null;
                }
            });
        });
    }

    displayCheckOutModal () {
        this.agingCommentModel = '';
        return this.$q((resolve, reject) => {
            this.displayCheckOutModalResolve = resolve;
            angular.element('#checkOutModal').modal('show');
        });
    }

    checkOutModalOk () {
        angular.element('#checkOutModal').modal('hide');
        if (this.domain.dmData.dmType.promptForCommentsStatus != 'T' || this.agingCommentModel) {
            this.displayCheckOutModalResolve({
                "success": true,
                "comment": this.agingCommentModel
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage('ENTER_FILE_STATUS_COMMENT'), this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    angular.element("#checkOutModal").modal("show");
                }
            });
        }
    }

    checkOutModalCancel () {
        this.displayCheckOutModalResolve({
            "success": false,
            "comment": null
        });
    }

    displayCheckInModal () {
        this.agingCommentModel = '';
        return this.$q((resolve, reject) => {
            this.displayCheckInModalResolve = resolve;
            angular.element('#checkInModal').modal('show');
        });
    }

    checkInModalOk () {
        angular.element('#checkInModal').modal('hide');
        if (this.domain.dmData.dmType.promptForCommentsStatus != 'T' || this.agingCommentModel) {
            this.displayCheckInModalResolve({
                "success": true,
                "comment": this.agingCommentModel
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage('ENTER_FILE_STATUS_COMMENT'), this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    angular.element("#checkInModal").modal("show");
                }
            });
        }
    }

    checkInModalCancel () {
        this.displayCheckInModalResolve({
            "success": false,
            "comment": null
        });
    }

    displayUndoCheckOutModal () {
        return this.$q((resolve, reject) => {
            this.displayUndoCheckOutModalResolve = resolve;
            angular.element('#undoCheckOutModal').modal('show');
        });
    }

    undoCheckOutModalOk () {
        angular.element('#undoCheckOutModal').modal('hide');
        this.displayUndoCheckOutModalResolve(true);
    }

    undoCheckOutModalCancel () {
        this.displayUndoCheckOutModalResolve(false);
    }

    checkOutPrepare () {
        if (this.domain.dmData.dmType) {
            if (this.useSecuredFileSystemAccess() && window.showDirectoryPicker) {
                return this.displayCheckOutModal().then(data => {
                    if (data.success) {
                        return this.accessDirectoryAndVerifyNoFile().then(directoryHandle => {
                            if (directoryHandle) {
                                return this.checkOut(directoryHandle, data.comment);
                            }
                        });
                    }
                });
            } else {
                return this.checkOutPrepareLegacy();
            }
        } else {
            return this.$q.resolve([]);
        }
    }

    checkOut (directoryHandle, comment) {
        let downloadFileParams = {
            "dmsn":          this.domain.dmData.dmRecord.dmsn,
            "docRev":        this.domain.dmData.dmRecord.docRev,
            "fileName":      this.domain.dmData.dmRecord.filename,
            "businessUnit":  this.domain.dmData.dmRecord.businessUnit,
            "useDmDocument": true,
            "_csrf":         this.domain.dmData.dmRecord._csrf
        };
        return downloadFileAsDataFromServer('POST', 'downloadDMDocument', downloadFileParams).then(data => {
            if (data) {
                return directoryHandle.getFileHandle(this.domain.dmData.dmRecord.filename, { "create": true }).then(fileHandle => {
                    return fileHandle.createWritable({ "keepExistingData": false }).then(stream => {
                        return stream.truncate(0).then(() => {
                            return stream.write(data.data).then(() => {
                                return stream.close().then(() => {
                                    return this.registerCheckOut(comment);
                                }, () => {
                                    return this.unableToWriteToFile();
                                });
                            }, () => {
                                return this.unableToWriteToFile();
                            });
                        }, () => {
                            return this.unableToWriteToFile();
                        });
                    }, () => {
                        return this.unableToWriteToFile();
                    });
                }, () => {
                    return this.unableToWriteToFile();
                });
            }
        });
    }

    checkInPrepare () {
        if (this.domain.dmData.dmType) {
            if (this.useSecuredFileSystemAccess() && window.showDirectoryPicker) {
                return this.displayCheckInModal().then(data => {
                    if (data.success) {
                        return this.accessDirectoryAndVerifyFile().then(fileData => {
                            if (fileData.directoryHandle) {
                                return this.checkIn(fileData.directoryHandle, fileData.fileHandle, data.comment);
                            }
                        });
                    }
                });
            } else {
                return this.checkInPrepareLegacy();
            }
        } else {
            return this.$q.resolve([]);
        }
    }

    checkIn (directoryHandle, fileHandle, comment) {
        return this.registerCheckIn(fileHandle, comment).then(success => {
            if (success) {
                return directoryHandle.removeEntry(this.domain.dmData.dmRecord.filename).then(() => {
                }, () => {
                });
            } else {
                return this.$q.resolve([]);
            }
        });
    }

    unableToWriteToFile () {
        return this.messageDialogBoxService.show(this.getVariMessage('UNABLE_TO_WRITE_TO_FILE'), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    registerCheckOut (comment) {
        let params = {
            "checkIn":       true,
            "dmsn":          this.domain.dmData.dmRecord.dmsn,
            "businessUnit":  this.domain.dmData.dmRecord.businessUnit,
            "agingComments": comment,
            "checkOut":      true,
            "loginId":       this.userData.loginId
        };
        return this.dataService.checkInCheckOutDmDocument(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.data.dmDocument) {
                this.agingCommentModel = "";
                this.domain.dmData.dmRecord = lodash.merge(this.domain.dmData.dmRecord, data.data.dmDocument);
                this.domain.makeDmCopy();
                return this.loadUILayout(this.domain.dmData.dmType.dmTypeCode);
            }
        });
    }

    registerUndoCheckOut () {
        let params = {
            "dmsn":         this.domain.dmData.dmRecord.dmsn,
            "businessUnit": this.domain.dmData.dmRecord.businessUnit,
            "loginId":      this.userData.loginId,
            "unCheckOut":   true,
        };
        return this.dataService.checkInCheckOutDmDocument(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else if (data.data.dmDocument) {
                this.domain.dmData.dmRecord = lodash.merge(this.domain.dmData.dmRecord, data.data.dmDocument);
                this.domain.makeDmCopy();
                return this.loadUILayout(this.domain.dmData.dmType.dmTypeCode).then(() => {
                    return true;
                });
            }
        });
    }

    registerCheckIn (fileHandle, comment) {
        return this.$q((resolve, reject) => {
            fileHandle.getFile().then(file => {
                let BYTES_PER_CHUNK = 1000 * 1024;
                this.upload(0, file.size, file.size < BYTES_PER_CHUNK ? file.size : 0 + BYTES_PER_CHUNK, '', file, $.Deferred()).then(content => {
                    let params = {
                        "filename":         this.domain.dmData.dmRecord.filename,
                        "businessUnit":     this.domain.dmData.dmRecord.businessUnit,
                        "documentStoredAs": 'P',
                        "attachment":       window.btoa(content),
                        "checkIn":          true,
                        "dmsn":             this.domain.dmData.dmRecord.dmsn,
                        "agingComments":    comment,
                        "loginId":          this.userData.loginId
                    };
                    this.dataService.checkInCheckOutDmDocument(params).then(data => {
                        if (data.data.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            resolve(false);
                        } else if (data.data.dmDocument) {
                            this.domain.dmData.dmRecord = lodash.merge(this.domain.dmData.dmRecord, data.data.dmDocument);
                            this.domain.makeDmCopy();
                            this.loadUILayout(this.domain.dmData.dmType.dmTypeCode).then(() => {
                                resolve(true);
                            });
                        }
                    });
                });
            }, () => {
                this.messageDialogBoxService.show(this.getVariMessage('FILE_NOT_FOUND'), this.enums.MESSAGE_DIALOG_BOX.OK);
                resolve(false);
            });
        });
    }

    undoCheckOutLegacy() {
        let params = {
            "dmsn":         this.domain.dmData.dmRecord.dmsn,
            "businessUnit": this.domain.dmData.dmRecord.businessUnit,
            "loginId":      this.userData.loginId,
            "unCheckOut":   true,
        };
        this.dataService.checkInCheckOutDmDocument(params).then(data => {
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#warningMess").modal("show");
            } else if (data.data.dmDocument) {
                this.domain.dmData.dmRecord = lodash.merge(this.domain.dmData.dmRecord, data.data.dmDocument);
                this.domain.makeDmCopy();
                this.loadUILayout(this.domain.dmData.dmType.dmTypeCode);
            }
        });
    }

    accessDirectory () {
        return window.showDirectoryPicker().then(directoryHandle => {
            return directoryHandle.requestPermission({ "mode": 'readwrite' }).then(isGranted => {
                if (isGranted == 'granted') {
                    return directoryHandle;
                } else {
                    return null;
                }
            }, () => {
                return null;
            });
        }, () => {
            return null;
        });
    }

    accessDirectoryAndVerifyFile () {
        return this.accessDirectory().then(directoryHandle => {
            if (directoryHandle) {
                return directoryHandle.getFileHandle(this.domain.dmData.dmRecord.filename, { "create": false }).then(fileHandle => {
                    return {
                        "directoryHandle": directoryHandle,
                        "fileHandle":      fileHandle
                    };
                }, () => {
                    return this.messageDialogBoxService.show(this.getVariMessage('FILE_NOT_FOUND'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        return null;
                    });
                });
            } else {
                return null;
            }
        });
    }

    checkOutCancelLegacy() {
        this.domain.doNotWarnOnCheckout = false;
        angular.element("#warningMessYesNoCheckout").modal("hide");
    }

    checkOutPrepareLegacy(confirm) {
        if (!confirm && !this.domain.doNotWarnOnCheckout) {
            this.warningMessage = this.vari[0].DM_DOCUMENT_CHECK_OUT_WARNING;
            angular.element("#warningMessYesNoCheckout").modal("show");
        } else {
            angular.element("#warningMessYesNoCheckout").modal("hide");
            if (this.domain.dmData.dmType && this.domain.dmData.dmType.promptForCommentsStatus == 'T') {
                this.activateCheckOut = true;
                this.activateCheckIn = false;
                this.agingCommentModel = "";
                angular.element("#agingMess").modal("show");
            } else {
                this.checkOutLegacy();
            }
        }
    }

    openCheckInLegacy() {
        let params = {
            "url":       null,
            "addParams": {},
            "multi":     false,
            "nameMatch": this.domain.dmData.dmRecord.filename,
            "nameError": this.vari[0].CHECK_IN_DOCUMENT_ERROR_ON_NEW_DOC
        };

        this.domain.findFormLoaded.tipfileform = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openFileForm(this, params);
        }, 0);
    }

    submitFiles(files) {
        this.fileRef = files[0];
        this.preparedCheckInFileLegacy(this.fileRef);
    }

    checkInPrepareLegacy() {
        if (this.domain.dmData.dmType && this.domain.dmData.dmType.promptForCommentsStatus == 'T') {
            this.activateCheckIn = true;
            this.activateCheckOut = false;
            this.agingCommentModel = "";
            angular.element("#agingMess").modal("show");
        } else {
            this.openCheckInLegacy();
        }
    }

    selectFilesForCheckInLegacy() {
        this.attachedDocuments = [];
        this.documentNames = [];
        let self = this;
        // if ( this.checkInFileChooser == null ) {
        this.checkInFileChooser = document.createElement("INPUT");
        this.checkInFileChooser.setAttribute("type", "file");
        this.checkInFileChooser.setAttribute("ng-model", "file");
        this.checkInFileChooser.setAttribute("ng-change", "checkInFileChecks()");
        this.checkInFileChooser.addEventListener('change', function (evt) {
            let selectedFiles = evt.target.files;
            //self.fileRef = selectedFiles[0];
            //self.checkInFileChecks();
            self.handleFiles(selectedFiles);
            evt.target.value = null;
        }, false);
        // }
        this.checkInFileChooser.click();
    }

    checkInFileChecksLegacy() {
        //User presses cancel on the file dialog the fileRef can be null.
        if (!this.fileRef) {
            return;
        }
        if (this.fileRef) {
            this.disableSubmitBtn = false;
            // self.preparedCheckInFileLegacy( this.fileRef );
            this.validateDocumentLegacy();
        }
    }

    preparedCheckInFileLegacy(fileInfo, originalName) {
        let attachmentUploadDTO = {};

        attachmentUploadDTO.filename = originalName || fileInfo.name;
        attachmentUploadDTO.businessUnit = this.userData.businessUnit;
        attachmentUploadDTO.documentStoredAs = "P";

        var item = fileInfo; // item is a file
        var BYTES_PER_CHUNK = 1000 * 1024;
        var start = 0;
        var temp_end = start + BYTES_PER_CHUNK;
        var end = parseInt(item.size);
        if (temp_end > end) {
            temp_end = end;
        }
        var content = ''; // to be filled by the content of the file
        var uploading_file = item;
        let self = this;
        let defer = $.Deferred();
        let promise = defer.promise();
        let uploadDefer = $.Deferred();

        self.upload(start, end, temp_end, content, uploading_file, uploadDefer).then(content => {
            attachmentUploadDTO.attachment = window.btoa( content );
            self.checkInReqDto = attachmentUploadDTO;
            self.checkInLegacy(true);
            defer.resolve(true);
        });

        /*let self = this;
        //converting Base64
        var reader = new FileReader();
        reader.onload = (function (evt) {
            var binary = '';
            var bytes = new Uint8Array(evt.target.result);
            var len = bytes.byteLength;
            for (var i = 0; i < len; i++) {
                binary += String.fromCharCode(bytes[i]);
            }
            attachmentUploadDTO.attachment = window.btoa(binary);
            self.checkInReqDto = attachmentUploadDTO;
            self.checkInLegacy(true);
        });
        reader.readAsArrayBuffer(fileInfo);
        // this.documentNames.push(attachmentUploadDTO.filename);
        */
        return promise;
    }

    // DDD: Made changes as Badri Asked in the validation to Prevent Message from Yes No message.
    validateDocumentLegacy() {
        if (this.fileRef.name != this.domain.dmData.dmRecord.filename) {
            let warningMessage = this.vari[0].CHECK_IN_DOCUMENT_ERROR_ON_NEW_DOC;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        //continue
                        // this.checkInLegacy(true);
                        // this.preparedCheckInFileLegacy(this.fileRef, this.domain.dmData.dmRecord.filename);
                    }
                    // else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    //     //Open file chooser
                    //     this.selectFilesForCheckInLegacy();
                    // }
                });
        } else {
            // this.checkInLegacy(true);
            this.preparedCheckInFileLegacy(this.fileRef);
        }
    }

    agingCommentClickOk() {
        if (!this.agingCommentModel) {
            angular.element("#agingMess").modal("hide");
            let warningMessage = this.vari[0].ENTER_FILE_STATUS_COMMENT;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        angular.element("#agingMess").modal("show");
                    }
                });
        } else {
            angular.element("#agingMess").modal("hide");
            if (this.activateCheckOut) {
                this.checkOutLegacy();
            } else if (this.activateCheckIn) {
                this.openCheckInLegacy();
            }
        }
    }

    checkOutLegacy() {
        let self = this;
        this.downloadFile(this.domain.dmData.dmRecord).then(success => {
            if (success) {
                let params = {
                    "checkIn":       true,
                    "dmsn":          self.domain.dmData.dmRecord.dmsn,
                    "businessUnit":  self.domain.dmData.dmRecord.businessUnit,
                    "agingComments": self.agingCommentModel,
                    "checkOut":      true,
                    "loginId":       self.userData.loginId
                };
                this.dataService.checkInCheckOutDmDocument(params).then(data => {
                    if (data.data.message) {
                        self.warningMessage = self.getVariMessage(data.data.message);
                        angular.element("#warningMess").modal("show");
                    } else if (data.data.dmDocument) {
                        self.agingCommentModel = "";
                        self.domain.dmData.dmRecord = lodash.merge(self.domain.dmData.dmRecord, data.data.dmDocument);
                        self.domain.makeDmCopy();
                        self.loadUILayout(self.domain.dmData.dmType.dmTypeCode);
                    }
                });
            } else {
                self.warningMessage = this.getVariMessage('UNABLE_TO_CHECK_OUT_DUE_TO_UNKNOWN_ERROR');
                angular.element("#warningMess").modal("show");
            }
        });
    }

    allowCheckIn() {
        return (
            !this.screenIsViewOnly &&
                this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dateCheckedout && this.domain.dmData.dmRecord.checkedoutBy == this.userData.loginId &&
                this.domain.pwAdmin && this.domain.pwAdmin.allowChkinChkout == 'T'
                && !this.domain.screenViewOnly);
    }

    allowCheckOut() {
        return (
            !this.screenIsViewOnly &&
            this.domain.dmData && this.domain.dmData.dmRecord && !this.domain.dmData.dmRecord.dateCheckedout && this.domain.dmData.dmRecord.dmsn &&
            this.domain.pwAdmin && this.domain.pwAdmin.allowChkinChkout == 'T' &&
            !this.domain.screenViewOnly);
    }

    allowUndoCheckout() {
        return (
            !this.screenIsViewOnly &&
                this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dateCheckedout &&
                this.domain.pwAdmin && this.domain.pwAdmin.allowUndochkout == 'T' &&
                !this.domain.screenViewOnly);
    }

    allowTaskPlanning() {
        return (this.domain && this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.detailTaskPlanReq === 'T');
    }

    allowPrintReportHeader() {
        return (this.domain && this.domain.dmData && this.domain.dmData.dmRecord &&
                this.domain.getPwadmin().alwProcessRptPrint == "T" &&
                (this.domain.dmData.dmRecord.revSupersedesPreRev == 'F' || (this.domain.dmData.dmRecord.revSupersedesPreRev == 'T' && this.domain.getPwadmin().alwSupersededDocPrint == 'T')));
    }

    viewDocFamily() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "dmsn":         this.domain.dmData.dmRecord.dmsn,
            "showAll":      true
        };

        this.dataService.getDMFamilyViewerList(params)
            .then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.dmTreeGridList = data.data.documentFamilyTreeView;
                    if (this.dmTreeGridList.length > 0) {
                        let index = this.dmTreeGridList.findIndex(dm => dm.parentId === 0);
                        this.parentDmNumber = this.dmTreeGridList[index].dmsn;
                        let treegrid = getTreeListInstance(this.treeViewListGridContainer);
                        treegrid.selectRowsByIndexes(0);
                    }
                    this.dmNodeView = data.data.documentFamilyNodeView;
                    this.treeListOptions = this.getTreeListGridConfig();
                    let nodeView = new NodeViewController();
                    nodeView.nodeViewConfig(this.dmNodeView, this.state);

                    angular.element('#dmViewDocumentFamily').modal('show');
                }
            });
    }

    getTreeListGridConfig() {
        let gridConfig = new TreeListController().getGridDefaultConfig();
        gridConfig['columns'] = this.getIndentureGridColumns(this.vari[0]);
        gridConfig['height'] = 550;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results',
        };
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['keyExpr'] = "keyId";
        gridConfig['parentIdExpr'] = "parentId";
        gridConfig['showRowLines'] = true;
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };

        return gridConfig;
    }

    generateNc() {
        let self = this;
        let dmRecord =  this.domain.dmData.dmRecord;

        let propertyMap = {
            //ncPn: "partNumber",
            //workOrder: "workOrder",
            "ncContract":      "contract",
            //ncModelNumber: "productModelNum",
            "ncProject":       "project",
            "ncLocation":      "location",
            "ncProgramCode":   "programCode",
            //ncSupPn: "supplierPartNumber",
            //mfgPartNumber: "mfgPartNumber",
            //lotNumber: "lotNumber",
            "modLinkSn":       "dmsn",
            "productGroup":    "productGroup",
            "productSubgroup": "productSubgroup",
            "ncSummary":       "docTitle"
            //customerNumber: "customerNumber",
            //salesOrderNumber: "orgSalesOrderNumber",
            //salesOrderLineNumber: "orgSalesOrderLineNumber",
            //workSupervisor: "workSupervisor",
            //ncLotQty: "chQtyCh",
            //ncQtyNc: "chQtyCh"
        };

        let params = {
            "parentRecord":            dmRecord,     //Object from where you want to copy data to NC identification
            "parentLines":             dmRecord,       //Object(s) from where you want to copy data to NC Discrepancy
            "propertyMap":             propertyMap,      //Map which map properties of two module
            "currentModule":           'DM',           //Module in which you are currently in
            "letterFieldName":         'chLetter',    //Filled name of letter eg: ncLetter, chLetter
            "allowLetterSelect":       false,     //If you want to create NC using multiple letter then true, else false
            "defaultLine":             dmRecord,     //allowLetterSelect is false than set the current line as default line
            "serialList":              [],
            "ncDataField":             'ncsn',       //ncsn or ncnumber in defaultLine/serialList
            "isSerialized":            false,
            "moduleFk":                ((this.domain.dmData.dmType) ? this.domain.dmData.dmType.dmTypePk : 0),
            "moduleRev":               ((this.domain.dmData.revision ) ? this.domain.dmData.dmType.revision : 1),
            "moduleName":              "DM",
            "moduleSn":                this.domain.dmData.dmRecord ? this.domain.dmData.dmRecord.dmsn : "",
            "screenNameforCustomData": "dmParentDocument"
        };
        this.domain.findFormLoaded.tiplinkednccreationprompt = true;
        this.timeout(() => {
            openLinkedNcCreationPrompt( self, params);
        }, 0);
    }

    createLinkedNcCallback(ncRecord, selectedLetters) {
        this.domain.dmData.dmRecord.ncsn = ncRecord.ncsn;
        this.saveData();
    }

    allowNc() {
        if (!this.screenIsViewOnly && this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus == "WE" && this.ncPwadmin && this.ncPwadmin.allowDocumentCreation === "T" && !this.domain.screenViewOnly) {
            if (this.domain.dmData.dmType && this.domain.dmData.dmType.usingNcTrace === "T" && this.domain.saveDataDisable && !this.domain.dmData.dmRecord.ncsn) {
                return true;
            }
        }
        return false;
    }

    showTaskPlanning() {
        this.saveData(true);
        this.$state.go("app.documentmanagement.dmprocess.dmtaskplan");
    }

    getSerialAssignGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'keyword',
                "caption":      lang.KEYWORD,
                "dataType":     'string',
                "allowEditing": true,
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "dataType":     'string',
                "allowEditing": false,
                "cssClass":     'readonly',
            }

        ];
        return columns;
    }

    getIndentureGridColumns(lang) {
        let columns = [
            {
                "dataField": "dmsn",
                "caption":   lang.DOC_NUM,
                "dataType":  'string',
                "alignment": "center",
            },
            {
                "dataField": "docRev",
                "caption":   lang.DM_REVISION,
                "alignment": "center",

                "dataType":     'string',
                "cellTemplate": function (container, options) {
                    if (options.data.docSuperseded == 'T') {
                        container.addClass('tip-yellow-background');
                    } else if (options.data.dmStatus == 'OBS') {
                        container.addClass('tip-red-background');
                    }
                    container[0].innerText = options.data.docRev ? options.data.docRev : "";
                },
            },
            {
                "dataField": "dmStatus",
                "caption":   lang.DOC_STATUS,
                "dataType":  'string',
                "alignment": "center",
            },
            {
                "dataField": "docTitle",
                "caption":   lang.DOC_TITLE,
                "dataType":  'string',
                "alignment": "center",
            },
            {
                "dataField": "filename",
                "caption":   lang.DOCUMENT,
                "dataType":  'string',
                "alignment": "center",
            },
            {
                "dataField": "ownedByParent",
                "caption":   lang.OWNED_BY_PARENT,
                "dataType":  'string',
                "alignment": "center",
            },
            {
                "dataField":          "docSuperseded",
                "caption":            lang.DOC_SUPERESED,
                "alignment":          "center",
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.docSuperseded == 'T' || data.docSuperseded == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "dataField": "documentRevision",
                "caption":   lang.DOCUMENT_REVISION,
                "dataType":  'string',
                "alignment": "center",
            },
            {
                "dataField": "dmCategory",
                "caption":   lang.DM_CATEGORY_CODE,
                "dataType":  'string',
                "alignment": "center",
            },
            {
                "dataField": "dmTypeCode",
                "caption":   lang.DM_TYPE_CODE,
                "dataType":  'string',
                "alignment": "center",
            },
            {
                "dataField": "dmReferenceDoc",
                "caption":   lang.REFERENCE_DOCUMENT,
                "dataType":  'string',
                "alignment": "center",
            },
            {
                "dataField": "documentIdentifier",
                "caption":   lang.IDENTIFIER,
                "dataType":  'string',
                "alignment": "center",
            }
        ];
        return columns;
    }

    dataUpdated() {
        this.domain.saveDataDisable = false;
        this.domain.dmData.dmRecord.docTitle = this.lookUpUIElementById["docTitle"].dataSource.docTitle;
        this.domain.dmData.dmRecord.detailTaskPlanReq = this.lookUpUIElementById["detailTaskPlanReq"].dataSource.detailTaskPlanReq;
        //Lock the record
        if (this.domain.lockedDmsn != this.domain.dmData.dmRecord.dmsn) {
            super.lockDm(this.domain.dmData.dmRecord.dmsn);
        }
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#parentDocumentId .tipitem',
            "ui-floating": true,
            "stop":        (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateDMType(self);
                // console.log('After: ' + logEntry);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                super.checkValidationType(this.adminDrawerView, this.receiving, this.updateDMType, this);
                if (this.receiving) {
                    this.adminDrawerView.map(function (i) {
                        if (i.bindValue === "documentIdentifier") {
                            self.dmtypedomain.dmType.identifierValidate = "F";
                            self.dmtypedomain.setEditedDMType('identifierValidate', self.dmtypedomain.dmType.identifierValidate);
                        }
                        if (i.bindValue === "docTitle") {
                            self.dmtypedomain.dmType.titleValidate = "F";
                            self.dmtypedomain.setEditedDMType('titleValidate', self.dmtypedomain.dmType.titleValidate);
                        }
                        if (i.bindValue === "dmReferenceDoc") {
                            self.dmtypedomain.dmType.referencedocValidate = "F";
                            self.dmtypedomain.setEditedDMType('referencedocValidate', self.dmtypedomain.dmType.referencedocValidate);
                        }
                        if (i.bindValue === "documentRevision") {
                            self.dmtypedomain.dmType.documentrevValidate = "F";
                            self.dmtypedomain.setEditedDMType('documentrevValidate', self.dmtypedomain.dmType.documentrevValidate);
                        }
                    });
                }
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#parentDocumentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateDMType(self);
                //  console.log('After: ' + logEntry);
            },
            "helper":  'clone',
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateDMType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsProjectView = {
            "connectWith": '#parentDocumentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.projectView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateDMType(self);
                //  console.log('After: ' + logEntry);
            },
            "helper":  'clone',
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.projectView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateDMType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsClassificationView = {
            "connectWith": '#parentDocumentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.classificationView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateDMType(self);
                //  console.log('After: ' + logEntry);
            },
            "helper":  'clone',
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.classificationView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateDMType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsLinkView = {
            "connectWith": '#parentDocumentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.linkView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateDMType(self);
                //  console.log('After: ' + logEntry);
            },
            "helper":  'clone',
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.linkView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateDMType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsNonconformView = {
            "connectWith": '#parentDocumentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.nonconfomView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateDMType(self);
                //  console.log('After: ' + logEntry);
            },
            "helper":  'clone',
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.nonconfomView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateDMType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsconfManagementView = {
            "connectWith": '#parentDocumentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.confManagementView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateDMType(self);
                //  console.log('After: ' + logEntry);
            },
            "helper":  'clone',
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.confManagementView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateDMType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        //Disable drag and drop when user not webAdmin
        if (!this.userData.isWebAdmin || !this.isFromUIConfiguration || (this.dmtypedomain && this.dmtypedomain.screenIsViewOnly)) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsCriticalView = {
                "disabled": true
            };
            this.sortableOptionsProjectView = {
                "disabled": true
            };
            this.sortableOptionsClassificationView = {
                "disabled": true
            };
            this.sortableOptionsLinkView = {
                "disabled": true
            };
            this.sortableOptionsNonconformView = {
                "disabled": true
            };
            this.sortableOptionsconfManagementView = {
                "disabled": true
            };
        }
    }

    loadUILayout(dmType) {
        this.defaultUiFields();
        //dm does not have type so default to 1 always get the latest config
        let loadCustomElementPromise = this.loadCustomElements();
        return Promise.all([ loadCustomElementPromise ]).then(() => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     dmType,
                "typeRev":      1,
                "businessUnit": this.userData.businessUnit
            };
            return super.loadUILayout(params, true).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.projectView, uiLayoutObj.classificationView, uiLayoutObj.linkView, uiLayoutObj.nonconfomView, uiLayoutObj.adminDrawerView, uiLayoutObj.confManagementView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.projectView, this.classificationView, this.linkView, this.nonconfomView, this.adminDrawerView, this.confManagementView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.projectView) {
                            this.projectView = this.mergeUiLayout(uiLayoutObj.projectView, this.projectView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.classificationView) {
                            this.classificationView = this.mergeUiLayout(uiLayoutObj.classificationView, this.classificationView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.linkView) {
                            this.linkView = this.mergeUiLayout(uiLayoutObj.linkView, this.linkView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.nonconfomView) {
                            this.nonconfomView = this.mergeUiLayout(uiLayoutObj.nonconfomView, this.nonconfomView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.confManagementView) {
                            this.confManagementView = this.mergeUiLayout(uiLayoutObj.confManagementView, this.confManagementView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    this.defaultUiFields();
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + dmType);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                if (this.isFromUIConfiguration) {
                    this.uiConfigSetup(); //Only for Type maintenance
                }
                let combinedArrayOfAllSection = [ this.criticalView, this.projectView, this.classificationView, this.linkView, this.nonconfomView, this.confManagementView, this.adminDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.assingViewDataSources(this.criticalView, this.projectView, this.classificationView, this.linkView, this.nonconfomView, this.confManagementView, this.adminDrawerView);
                this.setAccess();
                this.enableDisableFields();
                if (this.domain && this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn > 0) {
                    if (!this.screenIsViewOnly) {
                        //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                        this.checkRecordLockStatus(this.domain.dmData.dmRecord.dmsn).then( data => {
                            if (!this.objectIsEmpty(data)) {
                                if (data.message) {
                                    this.warningMessage = this.getVariMessage(data.message);
                                    angular.element('#warningMess').modal('show');
                                } else if ( data.isLocked && this.domain.lockedByOther) {
                                    this.setScreenViewOnly();
                                    if (data.lockedBy != this.userData.loginId) {
                                        this.warningMessage = this.generateRecordLockInfoMessage(data);
                                        angular.element('#warningMess').modal('show');
                                    }
                                } else {
                                    this.subscribeRecordLockUpdate(this.domain.dmData.dmRecord);
                                }
                            }
                        });
                    }
                }
                if (this.isFromUIConfiguration) {
                    if (!this.userData.isWebAdmin || (this.dmtypedomain && this.dmtypedomain.screenIsViewOnly)) {
                        this.disableValidationIcons(this.criticalView);
                        this.disableValidationIcons(this.projectView);
                        this.disableValidationIcons(this.classificationView);
                        this.disableValidationIcons(this.linkView);
                        this.disableValidationIcons(this.nonconfomView);
                        this.disableValidationIcons(this.confManagementView);
                    }
                }
                this.enableLink();
                this.drawAsterisks();
                this.loadCustomElementsData();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();

                self = this;
                setTimeout(function () {
                    self.dataChanged = false;
                    if (self.createdNcsn) {
                        self.createLinkedNcCallback({ "ncsn": self.createdNcsn });
                    }
                }, 250);
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.projectView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.classificationView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.linkView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.nonconfomView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.confManagementView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    enableLink() {
        if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.docLinkFrom && this.domain.dmData.dmRecord.dmStatus == "WE") {
            this.lookUpUIElementById["relink"].isDisabled = false;
        }
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setScreenViewOnly();
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.projectView, this.classificationView, this.linkView, this.nonconfomView, this.confManagementView, this.adminDrawerView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the chType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.projectView, this.classificationView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateDMType);
    }
    updateDMType(scope) {
        let self = scope;
        if (self.dmtypedomain && !self.dmtypedomain.screenIsViewOnly) {
            self.updateCustomElementValidations(self);
            //self.dmType.partNumber = self.lookUpUIElementById.chQtyCh.forceRequired ? "T" : "F";
            if (self.lookUpUIElementById["contract"]) {
                self.dmtypedomain.dmType.contractValidate = self.lookUpUIElementById["contract"].validationType;
                self.dmtypedomain.dmType.lockContractFld = self.lookUpUIElementById["contract"].isLocked ? "T" : "F";
            }
            if (self.lookUpUIElementById["project"]) {
                self.dmtypedomain.dmType.projectValidate = self.lookUpUIElementById["project"].validationType;
                self.dmtypedomain.dmType.lockProjectFld = self.lookUpUIElementById["project"].isLocked ? "T" : "F";
            }
            if (self.lookUpUIElementById["programCode"]) {
                self.dmtypedomain.dmType.dmTypeExt.programValidate = self.lookUpUIElementById["programCode"].validationType;
            }
            if (self.lookUpUIElementById["dmCategory"]) {
                self.dmtypedomain.dmType.categoryValidate = self.lookUpUIElementById["dmCategory"].validationType;
            }
            if (self.lookUpUIElementById["priorityRating"]) {
                self.dmtypedomain.dmType.priorityValidate = self.lookUpUIElementById["priorityRating"].validationType;
                self.dmtypedomain.dmType.lockPriorityFld = self.lookUpUIElementById["priorityRating"].isLocked ? "T" : "F";
            }
            if (self.lookUpUIElementById["factoryCode"]) {
                self.dmtypedomain.dmType.factoryValidate = self.lookUpUIElementById["factoryCode"].validationType;
            }

            self.dmtypedomain.createNewDisable = true;
            self.dmtypedomain.deleteDisable = true;
            self.dmtypedomain.saveDataDisable = false;
            self.dmtypedomain.edited = true;
        }
    }

    //
    /** Set element state based on CH type */
    setElementState(element, readOnlyValue, validateValue, forceRequired) {
        if (this.lookUpUIElementById[element]) {
            if (readOnlyValue == 'T' || this.screenIsViewOnly == true) {
                this.lookUpUIElementById[element].isReadOnly = true;
            }
            this.lookUpUIElementById[element].isReadOnly = this.lookUpUIElementById[element].isReadOnly || this.readOnlyBasedOnSupplier(element);

            this.lookUpUIElementById[element].validationType = validateValue;
            this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
            this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
            this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
            this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
            this.lookUpUIElementById[element].isViewOnlyUser = this.domain.userHasViewAccessDmType;

            //If field is disabled then move that field to side drawer instead of hiding it completely
            if (validateValue == 'D') {
                let alreadyHidden = false;
                for (let i = 0; i < this.adminDrawerView.length; i++) {
                    let hiddenElement = this.adminDrawerView[i];
                    if (hiddenElement.id === element) {
                        //Field is already in side drawer, then don't do anything
                        alreadyHidden = true;
                        this.lookUpUIElementById[element].isVisible = true;
                    }
                }
                if (!alreadyHidden) {
                    //Field is on screen, then move field to side drawer
                    let elmentToMove = angular.copy(this.lookUpUIElementById[element]);
                    delete this.lookUpUIElementById[element];
                    elmentToMove.isVisible = true;

                    this.criticalView = this.criticalView.filter(function (el) {
                        return el.id != element;
                    });
                    this.projectView = this.projectView.filter(function (el) {
                        return el.id != element;
                    });
                    this.classificationView = this.classificationView.filter(function (el) {
                        return el.id != element;
                    });
                    this.linkView = this.linkView.filter(function (el) {
                        return el.id != element;
                    });
                    this.nonconfomView = this.nonconfomView.filter(function (el) {
                        return el.id != element;
                    });
                    this.confManagementView = this.confManagementView.filter(function (el) {
                        return el.id != element;
                    });
                    this.adminDrawerView.push(elmentToMove);
                    this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
                }
            }
        }
    }

    readOnlyBasedOnSupplier(element) {
        if (!this.domain.supplierRestrictionObj.supplierRestricted) {
            return false;
        }

        let disableWhenSupRestricted = [ "contract", "project" ];
        if (disableWhenSupRestricted.includes(element) ) {
            return true;
        }
        return false;
    }

    defaultScreenSetup() {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView, this.projectView, this.classificationView, this.linkView, this.nonconfomView, this.confManagementView, this.adminDrawerView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assingViewDataSources(this.criticalView, this.projectView, this.classificationView, this.linkView, this.nonconfomView, this.confManagementView, this.adminDrawerView);
        this.screenIsViewOnly = true;
        this.setScreenViewOnly();
    }

    assingViewDataSources(criticalView, projectView, classificationView, linkView, nonconfomView, confManagementView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(projectView);
        this.assignUILayoutDataSources(classificationView);
        this.assignUILayoutDataSources(linkView);
        this.assignUILayoutDataSources(nonconfomView);
        this.assignUILayoutDataSources(confManagementView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    setScreenViewOnly() {
        this.commentAttachmentSetting.isViewOnly = true;
        let combinedArrayOfAllSection = [];
        if (this.criticalView) {
            combinedArrayOfAllSection.push(this.criticalView);
        }
        if (this.projectView) {
            combinedArrayOfAllSection.push(this.projectView);
        }
        if (this.classificationView) {
            combinedArrayOfAllSection.push(this.classificationView);
        }
        if (this.linkView) {
            combinedArrayOfAllSection.push(this.linkView);
        }
        if (this.nonconfomView) {
            combinedArrayOfAllSection.push(this.nonconfomView);
        }
        if (this.confManagementView) {
            combinedArrayOfAllSection.push(this.confManagementView);
        }
        if (this.adminDrawerView) {
            combinedArrayOfAllSection.push(this.adminDrawerView);
        }
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        super.setScreenViewOnly(combinedArrayOfAllSection);
        this.assingViewDataSources(this.criticalView, this.projectView, this.classificationView, this.linkView, this.nonconfomView, this.confManagementView, this.adminDrawerView);

        if (this.domain.dmData && this.domain.dmData.dmRecord) {
            if (this.domain.dmData.dmRecord.dmStatus === "WA" || this.domain.dmData.dmRecord.dmStatus === "WR" || this.domain.dmData.dmRecord.dmStatus === "REL") {
                this.checkEditPastWe();
            }
        }
    }

    checkEditPastWe() {
        this.keywordEditable = false;
        if (this.domain.dmData.dmType && this.userData.menuAccessMap.DMtsEvaluation659.accessType === "E" && this.domain.pwAdmin && this.domain.pwAdmin.alwEditWoRev == "T") {
            if (this.domain.dmData.dmType.editCommentsWoReverse === "T") {
                this.lookUpUIElementById["evalStringMtsn"].isReadOnly = false;
                this.commentAttachmentSetting.isViewOnly = false;
            }
            if (this.domain.dmData.dmType.editKeywordsWoReverse === "T") {
                this.keywordEditable = true;
            }
            /*if (this.domain.dmData.dmType.editParentdocWoReverse === "T") {
                this.lookUpUIElementById["11"].isReadOnly = false;
            }*/
            if (this.domain.dmData.dmType.editTitleWoReverse === "T") {
                this.lookUpUIElementById["docTitle"].isReadOnly = false;
            }
            if (this.domain.dmData.dmType.editIdentifierWoReverse === "T") {
                this.lookUpUIElementById["documentIdentifier"].isReadOnly = false;
            }
            if (this.domain.dmData.dmType.editAuthorWoReverse === "T") {
                this.lookUpUIElementById["docAuthor"].isReadOnly = false;
            }
            if (this.domain.dmData.dmType.editOwnerWoReverse === "T") {
                this.lookUpUIElementById["owner"].isReadOnly = false;
            }
            if (this.domain.dmData.dmType.editDocRevisionWoReverse === "T") {
                this.lookUpUIElementById["documentRevision"].isReadOnly = false;
            }
        }
    }

    enableDisableFields() {
        if (this.domain.dmData && this.domain.dmData.dmType) {
            if (this.domain.dmData.dmType.factoryValidate) {
                this.setElementState("factoryCode", "F", this.domain.dmData.dmType.factoryValidate, "F");
            }
            if (this.domain.dmData.dmType.lockProjectFld && this.domain.dmData.dmType.projectValidate) {
                this.setElementState("project", this.domain.dmData.dmType.lockProjectFld, this.domain.dmData.dmType.projectValidate, "F");
            }
            if (this.domain.dmData.dmType.lockContractFld && this.domain.dmData.dmType.contractValidate) {
                this.setElementState("contract", this.domain.dmData.dmType.lockContractFld, this.domain.dmData.dmType.contractValidate, "F");
            }
            if (this.domain.dmData.dmType.lockPriorityFld && this.domain.dmData.dmType.priorityValidate) {
                this.setElementState("priorityRating", this.domain.dmData.dmType.lockPriorityFld, this.domain.dmData.dmType.priorityValidate, "F");
            }
            if (this.domain.dmData.dmType.categoryValidate) {
                this.setElementState("dmCategory", "F", this.domain.dmData.dmType.categoryValidate, "F");
            }
            if (this.domain.dmData.dmRecord) {
                this.lookUpUIElementById["checkedOutLocation"].isReadOnly = this.useSecuredFileSystemAccess() && this.domain.dmData.dmRecord.dateCheckedout && !this.screenIsViewOnly ? false :  true;
            }
            this.setElementState("programCode", "F", lodash.get(this, "domain.dmData.dmType.dmTypeExt.programValidate", "F"), "F");
        }
    }

    getElementByBindValueForValidationOnly(bindValue) {
        if (bindValue == "factoryCode") {
            return this.lookUpUIElementById["factoryCode"];
        }
        if (bindValue == "project") {
            return this.lookUpUIElementById["project"];
        }
        if (bindValue == "contract") {
            return this.lookUpUIElementById["contract"];
        }
        if (bindValue == "priorityRating") {
            return this.lookUpUIElementById["priorityRating"];
        }
        if (bindValue == "dmCategory") {
            return this.lookUpUIElementById["dmCategory"];
        }
        if (bindValue == "programCode") {
            return this.lookUpUIElementById["programCode"];
        }
        return {};
    }

    drawAsterisks() {
        if (this.domain.dmData && this.domain.dmData.dmType && !this.isFromUIConfiguration) {
            if (this.domain.dmData.dmRecord.dmStatus === "WE") {
                if (this.lookUpUIElementById["docTitle"]) {
                    this.lookUpUIElementById["docTitle"].isRequired = false;
                    if (this.domain.dmData.dmType.titleValidate === "T") {
                        this.lookUpUIElementById["docTitle"].isRequired = true;
                    }
                }
                if (this.lookUpUIElementById["documentIdentifier"]) {
                    this.lookUpUIElementById["documentIdentifier"].isRequired = false;
                    if (this.domain.dmData.dmType.identifierValidate === "T") {
                        this.lookUpUIElementById["documentIdentifier"].isRequired = true;
                    }
                }
                if (this.lookUpUIElementById["dmReferenceDoc"]) {
                    this.lookUpUIElementById["dmReferenceDoc"].isRequired = false;
                    if (this.domain.dmData.dmType.referencedocValidate === "T") {
                        this.lookUpUIElementById["dmReferenceDoc"].isRequired = true;
                    }
                }
                if (this.lookUpUIElementById["documentRevision"]) {
                    this.lookUpUIElementById["documentRevision"].isRequired = false;
                    if (this.domain.dmData.dmType.documentrevValidate === "T") {
                        this.lookUpUIElementById["documentRevision"].isRequired = true;
                    }
                }
            }
            if (this.lookUpUIElementById["dmCategory"]) {
                this.lookUpUIElementById["dmCategory"].isRequired = false;
                if (this.domain.dmData.dmType.categoryValidate === "V") {
                    this.lookUpUIElementById["dmCategory"].isRequired = true;
                }
            }
            if (this.lookUpUIElementById["factoryCode"]) {
                this.lookUpUIElementById["factoryCode"].isRequired = false;
                if (this.domain.dmData.dmType.factoryValidate === "V") {
                    this.lookUpUIElementById["factoryCode"].isRequired = true;
                }
            }
            if (this.lookUpUIElementById["contract"]) {
                this.lookUpUIElementById["contract"].isRequired = false;
                if (this.domain.dmData.dmType.contractValidate === "V") {
                    this.lookUpUIElementById["contract"].isRequired = true;
                }
            }
            if (this.lookUpUIElementById["project"]) {
                this.lookUpUIElementById["project"].isRequired = false;
                if (this.domain.dmData.dmType.projectValidate === "V") {
                    this.lookUpUIElementById["project"].isRequired = true;
                }
            }
            if (this.lookUpUIElementById["programCode"]) {
                this.lookUpUIElementById["programCode"].isRequired = false;
                if (this.domain.dmData.dmType.dmTypeExt.programValidate === "V") {
                    this.lookUpUIElementById["programCode"].isRequired = true;
                }
            }
        }
        if (this.lookUpUIElementById["docAuthor"]) {
            this.lookUpUIElementById["docAuthor"].isRequired = true;
        }
        if (this.lookUpUIElementById["owner"]) {
            this.lookUpUIElementById["owner"].isRequired = true;
        }
    }

    validateLoginId(loginId) {
        if (loginId) {
            let params = {
                "loginId": loginId,
            };
            return this.dataService.validateLoginId(params, true).then(result => {
                return result.data.message == null;
            });
        } else {
            return this.$q.resolve(false);
        }
    }

    validateAssignTo(loginId) {
        if (loginId) {
            let params = {
                "loginId": loginId,
            };
            return this.dataService.validateAssignToData(params, true).then(result => {
                return result.data.message == null;
            });
        } else {
            return this.$q.resolve(false);
        }
    }

    validateFields() {
        return this.$q((resolve, reject) => {
            let isValid = true;
            let errorMsg = "";
            let str = "" ;
            if (this.lookUpUIElementById["docTitle"].isRequired && this.isNullOrEmpty(this.domain.dmData.dmRecord.docTitle)) {
                str = this.vari[0].ENTER_VALID_VARIABLE;
                errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById["docTitle"].displayLabelID]) + '\n';
                this.lookUpUIElementById["docTitle"].drawRedBorder = true;
                isValid = false;
            } else {
                this.lookUpUIElementById["docTitle"].drawRedBorder = false;
            }
            if (this.lookUpUIElementById["documentIdentifier"].isRequired && this.isNullOrEmpty(this.domain.dmData.dmRecord.documentIdentifier)) {
                str = this.vari[0].ENTER_VALID_VARIABLE;
                errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById["documentIdentifier"].displayLabelID]) + '\n';
                this.lookUpUIElementById["documentIdentifier"].drawRedBorder = true;
                isValid = false;
            } else {
                this.lookUpUIElementById["documentIdentifier"].drawRedBorder = false;
            }
            if (this.lookUpUIElementById["dmReferenceDoc"].isRequired && this.isNullOrEmpty(this.domain.dmData.dmRecord.dmReferenceDoc)) {
                str = this.vari[0].ENTER_VALID_VARIABLE;
                errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById["dmReferenceDoc"].displayLabelID]) + '\n';
                this.lookUpUIElementById["dmReferenceDoc"].drawRedBorder = true;
                isValid = false;
            } else {
                this.lookUpUIElementById["dmReferenceDoc"].drawRedBorder = false;
            }
            if (this.lookUpUIElementById["documentRevision"].isRequired && this.isNullOrEmpty(this.domain.dmData.dmRecord.documentRevision)) {
                str = this.vari[0].ENTER_VALID_VARIABLE;
                errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById["documentRevision"].displayLabelID]) + '\n';
                this.lookUpUIElementById["documentRevision"].drawRedBorder = true;
                isValid = false;
            } else {
                this.lookUpUIElementById["documentRevision"].drawRedBorder = false;
            }
            this.validateLoginId(this.domain.dmData.dmRecord.docAuthor).then(success => {
                if (!success) {
                    str = this.vari[0].ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById["docAuthor"].displayLabelID]) + '\n';
                    this.lookUpUIElementById["docAuthor"].drawRedBorder = true;
                    isValid = false;
                } else {
                    this.lookUpUIElementById["docAuthor"].drawRedBorder = false;
                }
                this.validateAssignTo(this.domain.dmData.dmRecord.owner).then(success => {
                    if (!success) {
                        str = this.vari[0].ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById["owner"].displayLabelID]) + '\n';
                        this.lookUpUIElementById["owner"].drawRedBorder = true;
                        isValid = false;
                    } else {
                        this.lookUpUIElementById["owner"].drawRedBorder = false;
                    }
                    if (this.lookUpUIElementById["dmCategory"].isRequired && this.isNullOrEmpty(this.domain.dmData.dmRecord.dmCategory)) {
                        str = this.vari[0].ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById["dmCategory"].displayLabelID]) + '\n';
                        this.lookUpUIElementById["dmCategory"].drawRedBorder = true;
                        isValid = false;
                    } else {
                        this.lookUpUIElementById["dmCategory"].drawRedBorder = false;
                    }
                    if (this.lookUpUIElementById["factoryCode"].isRequired && this.isNullOrEmpty(this.domain.dmData.dmRecord.factoryCode)) {
                        str = this.vari[0].ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById["factoryCode"].displayLabelID]) + '\n';
                        this.lookUpUIElementById["factoryCode"].drawRedBorder = true;
                        isValid = false;
                    } else {
                        this.lookUpUIElementById["factoryCode"].drawRedBorder = false;
                    }
                    if (this.lookUpUIElementById["contract"].isRequired && this.isNullOrEmpty(this.domain.dmData.dmRecord.contract)) {
                        str = this.vari[0].ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById["contract"].displayLabelID]) + '\n';
                        this.lookUpUIElementById["contract"].drawRedBorder = true;
                        isValid = false;
                    } else {
                        this.lookUpUIElementById["contract"].drawRedBorder = false;
                    }
                    if (this.lookUpUIElementById["project"].isRequired && this.isNullOrEmpty(this.domain.dmData.dmRecord.project)) {
                        str = this.vari[0].ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById["project"].displayLabelID]) + '\n';
                        this.lookUpUIElementById["project"].drawRedBorder = true;
                        isValid = false;
                    } else {
                        this.lookUpUIElementById["project"].drawRedBorder = false;
                    }
                    if (this.lookUpUIElementById["programCode"].isRequired && this.isNullOrEmpty(this.domain.dmData.dmRecord.programCode)) {
                        str = this.vari[0].ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById["programCode"].displayLabelID]) + '\n';
                        this.lookUpUIElementById["programCode"].drawRedBorder = true;
                        isValid = false;
                        this.focusId = "programCode";
                    } else {
                        this.lookUpUIElementById["programCode"].drawRedBorder = false;
                    }
                    if (!isValid) {
                        this.messageDialogBoxService.show(this.getVariMessage(errorMsg), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.warningClickOk();
                        });
                    }
                    resolve(isValid);
                });
            });
        });
    }

    saveConfiguration() {
        if (this.domain.dmData && this.domain.dmData.dmType && !this.isNullOrEmpty(this.domain.dmData.dmType.dmTypePk)) {
            let type = this.domain.dmData.dmType.dmTypeCode;
            this.updateRecordsToElementsRelation();
            this.saveUILayout(type);
        }
    }

    displayErrorMessage(message) {
        this.warningMessage = message;
        angular.element('#warningMess').modal('show');
    }

    /** saveUILayout */
    saveUILayout(type) {
        //remove dataSource so the object is not saved in the json string in the database.
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let projectView = this.getViewWithoutDataSources(this.projectView);
        let classificationView = this.getViewWithoutDataSources(this.classificationView);
        let linkView = this.getViewWithoutDataSources(this.linkView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let confManagementView = this.getViewWithoutDataSources(this.confManagementView);
        let nonconfomView = this.getViewWithoutDataSources(this.nonconfomView);
        //Create the layout object for persistence.
        let uiLayout = { "criticalView": criticalView, "projectView": projectView, "classificationView": classificationView, "linkView": linkView, "nonconfomView": nonconfomView, "confManagementView": confManagementView, "adminDrawerView": adminDrawerView };
        //Convert layout object to a string.
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     type,
            "typeRev":      1,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.data.message;
                angular.element('#warningMess').modal('show');
            }
        });
    }

    defaultUiFields() {
        this.adminDrawerView = [
            {
                "id":                      "projectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.dmData.dmRecord",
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

        this.criticalView = [
            {
                "id":                      "docTitle",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "TITLE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "docTitle",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               255,
                "helpdoc_key":             "TITLE"
            },
            {
                "id":                      "filename",
                "elementType":             "input",
                "displayLabelID":          "PRIMARY_DOCUMENT",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "filename",
                "ngDownloadEventName":     "clickDownload",
                "isDownload":              this.allowObsVdDocPrint(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIMARY_DOCUMENT"
            },
            {
                "id":                      "documentIdentifier",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "IDENTIFIER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "documentIdentifier",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               45,
                "helpdoc_key":             "IDENTIFIER"
            },
            {
                "id":                      "documentRevision",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "DOCUMENT_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "documentRevision",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               30,
                "helpdoc_key":             "DOCUMENT_REVISION"
            },
            {
                "id":                      "docAuthor",
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "docAuthor",
                "ngClickEventName":        "openAuthorFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "AUTHOR"
            },
            {
                "id":                      "owner",
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "OWNER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "owner",
                "ngClickEventName":        "openOwnerFind",
                "capitalize":              false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "OWNER"
            },
            {
                "id":                      "factoryCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "FACTORY_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "factoryCode",
                "ngClickEventName":        "openFactoryFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               10,
                "helpdoc_key":             "FACTORY_CODE"
            },
            {
                "id":                      "dateCreate",
                "elementType":             "input",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "dateCreate",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CREATED"
            },
            {
                "id":                      "checkedoutBy",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "CHECKED_OUT_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "checkedoutBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CHECKED_OUT_BY"
            },
            {
                "id":                      "checkedOutLocation",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "CHECKED_OUT_LOCATION",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               this.useSecuredFileSystemAccess() ? "checkedoutDocPath" : "docPath",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CHECKED_OUT_LOCATION"
            },
            {
                "id":                      "dateCheckedout",
                "elementType":             "input",
                "displayLabelID":          "DATE_CHECKED_OUT",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "dateCheckedout",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CHECKED_IN_CHECKED_OUT"
            },
            {
                "id":                      "location",
                "elementType":             "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "location",
                "ngClickEventName":        "openLocationForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               60,
                "helpdoc_key":             "LOCATION CODE"
            },
            {
                "id":                      "dmReferenceDoc",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REFERENCE_DOCUMENT",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "dmReferenceDoc",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               30,
                "helpdoc_key":             "REFERENCE_DOCUMENT"
            },
            // {
            //     "id":                      11,
            //     "elementType":             "checkbox",
            //     "displayLabelID":          "PARENT_DOCUMENT",
            //     "isVisible":               true,
            //     "isReadOnly":              false,
            //     "dataSourceName":          "domain.dmData.dmRecord",
            //     "ngChangeEventName":       "dataUpdated",
            //     "bindValue":               "parentDocument",
            //     "isLockIconVisible":       false,
            //     "isRequiredIconVisible":   false,
            //     "isLookupIconVisible":     false,
            //     "isNullIconVisible":       false,
            //     "isValidationIconVisible": false
            // },
            {
                "id":                      "detailTaskPlanReq",
                "elementType":             "checkbox",
                "displayLabelID":          "TASK_PLAN_REQ",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "detailTaskPlanReq",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TASK_PLAN_REQUIRED"
            },
        ];

        this.projectView = [
            {
                "id":                      "project",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "bindValue":               "project",
                "ngChangeEventName":       "dataUpdated",
                "ngClickEventName":        "openProjectFindForm",
                "ngBlurEventName":         "projectChanged",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               50,
                "helpdoc_key":             "PROJECT"
            },
            {
                "id":                      "contract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "bindValue":               "contract",
                "ngChangeEventName":       "dataUpdated",
                "ngClickEventName":        "openContractFindForm",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               130,
                "helpdoc_key":             "CONTRACT"
            },
            {
                "id":                      "priorityRating",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY_RATING",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "priorityRating",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               30,
                "helpdoc_key":             "PRIORITY_RATING"
            },
            {
                "id":                      "fracasIdentifier",
                "elementType":             "searchableinput",
                "displayLabelID":          "FRACAS_IDENTIFIER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                // "dropdownselection":       "domain.fracasIdentifierList",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "fracasIdentifier",
                "ngClickEventName":        "openFracasIdentifierFind",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               15,
                "helpdoc_key":             "FRACAS_IDENTIFIER"
            },
            {
                "id":                      "productGroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PRODUCT_GROUP",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "bindValue":               "productGroup",
                "ngChangeEventName":       "dataUpdated",
                "ngClickEventName":        "openProductgroup",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               16,
                "helpdoc_key":             "PRODUCT_GROUP"
            },
            {
                "id":                      "productSubgroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PRODUCT_SUB_GROUP",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "bindValue":               "productSubgroup",
                "ngChangeEventName":       "dataUpdated",
                "ngClickEventName":        "openProductSubgroup",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               10,
                "helpdoc_key":             "PRODUCT_SUB_GROUP"
            },
            {
                "id":                      'programCode',
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "bindValue":               "programCode",
                "ngChangeEventName":       "dataUpdated",
                "ngClickEventName":        "openProgramFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               20,
                "helpdoc_key":             "PROGRAM_CODE"
            },
        ];
        this.classificationView = [
            {
                "id":                      "dmTypeCode",
                "elementType":             "input",
                "displayLabelID":          "DM_TYPE_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "dmTypeCode",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DM_TYPE_CODE"
            },
            {
                "id":                      "dmCategory",
                "elementType":             "searchableinput",
                "displayLabelID":          "DM_CATEGORY_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "bindValue":               "dmCategory",
                "ngChangeEventName":       "dataUpdated",
                "ngClickEventName":        "openDmCategory",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               30,
                "helpdoc_key":             "DM_CATEGORY_CODE"
            },
            {
                "id":                      "deptNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "DEPARTMENT_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "bindValue":               "deptNumber",
                "ngChangeEventName":       "dataUpdated",
                "ngClickEventName":        "openDepartmentFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "DEPARTMENT_NUMBER"
            },
            {
                "id":                      "evalStringMtsn",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "domain.dmData.dmRecord",
                "bindValue":               "evalStringMtsn",
                "ngChangeEventName":       "commentChanged",
                "attachmentSettingsName":  "commentAttachmentSetting",
                "attachmentSaveEventName": "commentAttachmentSaveEvent",
                "zoomMemoEventName":       "openZoomMemoForm",
                "width":                   'col-xs-12 col-sm-12 col-md-12',
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CLOSURE_COMMENTS"
            },
        ];
        this.linkView = [
            {
                "id":                      "docLinkFrom",
                "elementType":             "input",
                "displayLabelID":          "MODULE_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "docLinkFrom",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MODULE_CODE"
            },
            {
                "id":                      "poNumber",
                "elementType":             "input",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "poNumber",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PO_NUMBER"
            },
            {
                "id":                      "releaseNum",
                "elementType":             "number",
                "displayLabelID":          "RELEASE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "releaseNum",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELEASE_NUMBER"
            },
            {
                "id":                      "docLinkSn",
                "elementType":             "input",
                "displayLabelID":          "SEQ_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "docLinkSn",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SEQUENCE_NUMBER"
            },
            {
                "id":                      "poLine",
                "elementType":             "input",
                "displayLabelID":          "PO_LINE",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "poLine",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PO_LINE_NUMBER"
            },
            {
                "id":                      "relink",
                "elementType":             "button",
                "displayLabelID":          "RE-LINK",
                "isVisible":               true,
                "isDisabled":              true,
                "ngClickEventName":        "relinkClick",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELINK_BUTTON"
            },
        ];
        this.nonconfomView = [
            {
                "id":                      "ncnumber",
                "elementType":             "input",
                "displayLabelID":          "NC_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "ncnumber",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NC_NUMBER"
            },
            {
                "id":                      "ncDateCreat",
                "elementType":             "input",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "ncDateCreat",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CREATED"
            },
            {
                "id":                      "ncStatus",
                "elementType":             "input",
                "displayLabelID":          "STATUS",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "ncStatus",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NC_STATUS"
            },
            {
                "id":                      "ncDateCls",
                "elementType":             "input",
                "displayLabelID":          "DATE_CLOSED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "ncDateCls",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CLOSED"
            },
        ];
        this.confManagementView = [
            {
                "id":                      "cmNumber",
                "elementType":             "input",
                "displayLabelID":          "CM_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "cmNumber",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CM_NUMBER"
            },
            {
                "id":                      "cmDateCreated",
                "elementType":             "input",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "cmDateCreated",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CREATED"
            },
            {
                "id":                      "cmStatus",
                "elementType":             "input",
                "displayLabelID":          "STATUS",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "cmStatus",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CM_STATUS"
            },
            {
                "id":                      "cmDateClosed",
                "elementType":             "input",
                "displayLabelID":          "DATE_CLOSED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "domain.dmData.dmRecord",
                "ngChangeEventName":       "dataUpdated",
                "bindValue":               "cmDateClosed",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CLOSED"
            },
        ];

        if (this.isFromUIConfiguration && this.dmtypedomain) {
            [ ...this.criticalView,
                ...this.projectView,
                ...this.classificationView,
                ...this.linkView,
                ...this.nonconfomView,
                ...this.confManagementView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "dmtypedomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    relinkClick() {
        let warningMessage = this.vari[0].DOCUMENT_RE_LINK_WARN;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES || response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.dropAutoLink = true;
                    } else {
                        this.dropAutoLink = false;
                    }
                    if (this.domain.dmData.dmRecord.docLinkFrom === "AM") {
                        this.openAuditFindForm();
                    } else if (this.domain.dmData.dmRecord.docLinkFrom === "RI") {
                        this.openReceiverFindForm();
                    } else if (this.domain.dmData.dmRecord.docLinkFrom === "PO") {
                        this.openPoNumberFindForm();
                    }
                }
            });
    }

    openAuditFindForm() {
        this.domain.findFormLoaded.tipauditfindform = true;
        this.timeout(() => {
            angular.element('#auditQuery').modal('show');
            openAuditFindForm(this, false);
        },  0);
    }

    auditFindFormGridClickOK(rows) {
        angular.element('#auditQuery').modal('hide');
        this.domain.dmData.dmRecord.poNumber = "";
        this.domain.dmData.dmRecord.docLinkSn = rows[0].amsn;
        this.domain.dmData.dmRecord.poLine = "";
        this.dataUpdated();
        this.loadUILayout(this.domain.dmData.dmType.dmTypeCode);
    }

    openReceiverFindForm() {
        this.domain.findFormLoaded.tipreceiverfindform = true;
        this.timeout(() => {
            angular.element('#receiverQuery').modal('show');
            openReceiverFindForm(this);
        }, 0);
    }

    receiverFindFormGridClickOK(row) {
        angular.element('#receiverQuery').modal('hide');
        this.domain.dmData.dmRecord.poNumber = row.poNumber ? row.poNumber : null;
        this.domain.dmData.dmRecord.docLinkSn = row.risn;
        this.domain.dmData.dmRecord.poLine = row.lineNumber ? row.lineNumber : null;
        this.domain.dmData.dmRecord.releaseNum = row.releaseNum ? row.releaseNum : 0;
        this.dataUpdated();
        this.loadUILayout(this.domain.dmData.dmType.dmTypeCode);
    }

    openPoNumberFindForm() {
        this.domain.findFormLoaded.tipponumberfindform = true;
        this.timeout(() => {
            angular.element('#poNumberQuery').modal('show');
            openPoNumberFindForm(this);
        }, 0);
    }

    poNumberFindFormGridClickOK(rows) {
        angular.element('#poNumberQuery').modal('hide');
        this.domain.dmData.dmRecord.poNumber = rows[0].poNumber;
        this.domain.dmData.dmRecord.docLinkSn = "";
        this.domain.dmData.dmRecord.poLine = rows[0].poLine;
        this.domain.dmData.dmRecord.releaseNum = rows[0].releaseNum;
        this.dataUpdated();
        this.loadUILayout(this.domain.dmData.dmType.dmTypeCode);
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        //added because state reload is used on cancel changes
                        if (this.stateName != this.goingToStateWithoutSaving) {
                            event.preventDefault();
                            doLogout = false;
                            let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        if (this.goingToStateWithoutSaving) {
                                            cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                                                this.domain.saveDataDisable = true;
                                                this.domain.resetDmData();
                                                this.$state.go(this.goingToStateWithoutSaving, {});
                                            });
                                        }
                                    }
                                });
                            break;
                        }
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (!super.getGoingToState().includes("dmprocess") || super.getGoingToState().includes("dmprocess.dmlist")) {
                    this.unlockDocument();
                }
                this.domain.lockedByOther = false;
                this.notificationService.unsubscribe("DM" + this.domain.dmData.dmRecord.dmsn + this.userData.businessUnit, this);
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                doLogout = false;
                break;
        }
        return doLogout;
    }

    unlockDocument(cleanup) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "dmsn":         ((this.domain.dmData && this.domain.dmData.dmRecord) ? this.domain.dmData.dmRecord.dmsn :
                ((this.domain.copyDmData && this.domain.copyDmData.dmRecord) ? this.domain.copyDmData.dmRecord.dmsn : 0))
        };
        $log.info('params: ' + params);
        this.dataService.unlockDocument(params, cleanup);
        this.domain.lockedDmsn = 0;
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.agingCommentModel',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    allowObsVdDocPrint() {
        return !(this.domain.dmData.dmRecord.dmStatus === "OBS" || this.domain.dmData.dmRecord.dmStatus === "VD")
            || this.domain.getPwadmin().alwObsoleteDocPrint == "T";
    }
}

export default DmParentDocumentController;
