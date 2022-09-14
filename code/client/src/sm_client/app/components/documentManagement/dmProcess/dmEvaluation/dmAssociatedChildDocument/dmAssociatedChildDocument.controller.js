// LINT_TAG 93A001C7A9647DB97FE3568369A83089C0A7CEF299083F104B6D468502BEC1D2
'use strict';

import $log from 'hlog';
import lodash from 'lodash';
//import dmProcessController from '../../dmProcess.controller';
import dmEvaluationController from '../dmEvaluation.controller';
import GridController from '../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../grid/grid.controller';

import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
// import { openPersonApprovalGroupModal } from '../../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openDmNumberFindForm } from '../../../../common/dmNumberFindForm/dmNumberFindForm.controller.js';
class DmAssociatedChildDocumentController extends dmEvaluationController {
    constructor ( dmAssociatedChildDocumentService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window, notificationService) {
        super( dmAssociatedChildDocumentService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window, notificationService);
        this.stateName = $state.current.name;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.dmAssociatedChildDocumentService = dmAssociatedChildDocumentService;
        this.parentScope = $scope.$parent.$parent;
        this.messageDialogBoxService = messageDialogBoxService;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.isAddingApprovalGroupRelation = true;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridContainer = "dmAssociatedChildDocument";
        this.todayDate = new Date();
        this.domain.documentBean = {
            "parentDocument": this.domain.dmData && this.domain.dmData.dmRecord ? this.domain.dmData.dmRecord.parentDocument : 'F'
        };
        this.relationIsScreenReadOnly = !this.isAssociatedChildDocScreenEditable();
        $scope.$on('DM_PROCESS_SAVE', () => {
            this.process();
        });
        $scope.$on('SELECTED_ROW_CHANGED', () => {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });
        $scope.$on('DM_CANCEL_CHANGES', () => {
            self.cancelChanges();
        });
        $scope.$on('DM_SAVE_CHANGES', () => {
            self.saveData();
        });
        this.loadGridData();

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
    }

    // loadGridData() {
    //     this.gridConfig = this.getGridConfig();
    //     if(this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn > 0) {
    //         let params = {
    //             dmsn: this.domain.dmData.dmRecord.dmsn,
    //             businessUnit: this.domain.dmData.dmRecord.businessUnit
    //         }

    //         this.dataService.getDmChildDocumentList(params).then(data => {
    //             if(data.message) {
    //                 let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
    //                 this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //             } else {
    //                 if(data.data.length > 0) {
    //                     this.gridData = data.data;
    //                 } else {
    //                     this.gridData = [];
    //                 }
    //             }
    //         })
    //     }
    // }

    isAssociatedChildDocScreenEditable() {
        let accessType = lodash.get(this.userData, 'menuAccessMap.DMtsEvaluation659.accessType');
        let dmStatus = lodash.get(this.domain, 'dmData.dmRecord.dmStatus');
        let dmDocBu = lodash.get(this.domain, 'dmData.dmRecord.businessUnit');
        return accessType == 'E' && this.domain.screenViewOnly == false
            && this.hasTypeEditAccess() && dmDocBu == this.userData.businessUnit
            && (dmStatus == "WE" || this.isEditableForDmDocWhereStatusIsNotWE(dmStatus));
    }

    isEditableForDmDocWhereStatusIsNotWE(dmStatus) {
        return [ "WA", "WR", "REL" ].includes(dmStatus) && this.pwAdmin.alwEditWoRev == 'T'
            && lodash.get(this.domain, 'dmData.dmType.editParentdocWoReverse') == 'T'
            && lodash.get(this.domain, 'dmData.dmType.useAsFillInTemplate') == 'F';
    }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        if (this.domain.dmData.childDocs && this.domain.dmData.childDocs.length > 0) {
            this.gridData = this.domain.dmData.childDocs;
        } else {
            this.gridData = [];
        }
    }

    process() {
        let params = {
            'dmsn':         this.domain.dmData.dmRecord.dmsn,
            'businessUnit': this.domain.dmData.dmRecord.businessUnit,
            'dmStatus':     this.domain.dmData.dmRecord.dmStatus
        };
        this.dataService.documentProcessToNextStatus(params)
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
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

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        let gridColumns = self.getGridColumns(this.vari[0]);
        gridConfig.columns = gridColumns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            if (self.gridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && !self.selectedRelationIndex) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationIndex = 0;
                    self.selectedRelation = self.gridData[self.selectedRelationIndex];
                } else {
                    e.component.selectRowsByIndexes(self.selectedRelationIndex);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.domain.relationDataEdited == false) {
                self.selectedRelationIndex = self.gridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.gridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if (self.relationIsScreenReadOnly || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };

        gridConfig.onCellClick = (e) => {
            if (self.relationIsScreenReadOnly || (e.data && e.data.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("childDmsn", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("childDmsn", "allowEditing", true);
            }
            if (self.domain.relationDataEdited == false) {
                if (e.data) {
                    self.selectedRecordIndex = self.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes(self.selectedRecordIndex);
                }
                self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.gridData.indexOf(e.data);
            if (self.domain.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'childDmsn') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.childDmsn) {
                            container.append(`${options.data.childDmsn} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openDepartmentFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, cellInfo) => {
                        $("<div class='cell-findform-editbox'>")
                            .dxNumberBox({
                                "value":          cellInfo.data.childDmsn,
                                "onValueChanged": function(e) {
                                    cellInfo.setValue(e.value);
                                    self.domain.relationDataEdited = true;
                                },
                                "onKeyDown": (e) => {
                                    if (e.event.keyCode == 9 || e.event.keyCode == 13) {
                                        let childDmsn = lodash.get(e, 'event.target.value');
                                        cellInfo.setValue(childDmsn);
                                    }
                                }
                            })
                            .appendTo(cellElement);

                        cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform-edit" ng-click="vm.openDepartmentFindForm(${cellInfo.rowIndex})"></i>`)(self.scope));
                    };
                }
            });
        };

        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
            let d = $.Deferred();
            e.cancel = d.promise();
            if ( ( e.oldData.childDmsn != e.newData.childDmsn ) && e.newData.childDmsn ) {
                self.getDmDocument(e.newData.childDmsn).then(docTitle => {
                    e.key.childTitile = docTitle;
                    d.resolve();
                });
            } else {
                d.resolve();
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
        };

        return gridConfig;
    }

    openLocationCodeFindForm(index) {
        this.domain.findFormLoaded.tiplocationfindform = true;
        this.timeout(() => {
            if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
                angular.element('#locationQuery').modal('show');
                openLocationFindForm(this);
            }
        }, 0);
    }

    locationFindFormGridClickOK (selectedRows) {
        if (selectedRows && selectedRows[0] && selectedRows[0].locateCode) {
            angular.element('#locationQuery').modal('hide');
            this.selectedRelation.locateCode = selectedRows[0].locateCode;
            this.domain.relationDataEdited = true;
        }
    }

    openDepartmentFindForm(index) {
        this.domain.findFormLoaded.tipdmnumberfindform = true;
        this.timeout(() => {
            this.selectMultipleRelation = false;
            this.isAddingApprovalGroupRelation = true;
            angular.element('#dmNumberQuery').modal('show');
            openDmNumberFindForm( this );
        }, 0);
    }

    dmNumberFindFormGridClickOK(data) {
        this.gridData[this.selectedRelationIndex].childDmsn = data.dmsn;
        this.gridData[this.selectedRelationIndex].childDocRev = data.docRev;
        this.gridData[this.selectedRelationIndex].childTitile = data.docTitle;
        angular.element( '#dmNumberQuery' ).modal( 'hide' );
    }

    departmentFindFormGridClickOK ( selectedRow ) {
        angular.element( '#dmNumberQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].deptNumber) {
            this.domain.currentBusinessUnitDetail.deptNum = selectedRow[0].deptNumber;
            this.domain.currentBusinessUnitDetail.deptNumDescription = selectedRow[0].deptName;
            this.currentBusinessUnitDataChanged();
        }
    }

    approvalGroupFindFormGridClickOK(selectedRows) {
        if (this.selectMultipleRelation) {
            if (selectedRows && selectedRows.length > 0) {
                let exist = selectedRows.some(item => this.gridData.some(item2 => item2.groupId == item.apprGrp));
                if (exist) {
                    let warningMessage = this.vari[0].DUPLICATE_CA_TYPE_TO_APPR_GROUP_REL;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let self = this;
                    selectedRows.forEach(function(element) {
                        if (element.apprGrp) {
                            let params = {
                                "caTypeApprGroupRelRecord": {
                                    "caType":           self.domain.currentSelectedRecord.type,
                                    "groupId":          element.apprGrp,
                                    "asmntOrder":       null,
                                    "groupDesc":        null,
                                    "locateCode":       null,
                                    "dateModifiedText": null,
                                    "whoModified":      null,
                                    "origBusinessUnit": element.businessUnit,
                                    "businessUnit":     self.userData.businessUnit
                                },
                                "isNew": true
                            };

                            self.dmAssociatedChildDocumentService.updateSaveCaApprGroupRelRecord(params).then(data => {
                                if (data.message) {
                                    let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    self.gridData.push(data.caTypeApprGroupRelRecord);
                                }
                            });
                        }
                    });
                }
            }
        } else {
            if (selectedRows && selectedRows[0] && selectedRows[0].apprGrp) {
                this.selectedRelation.groupId = selectedRows[0].apprGrp;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.groupDesc = selectedRows[0].description;
                this.domain.relationDataEdited = true;
            }
        }
    }

    clickAddRelation() {
        this.messageDialogBoxService.show("PARENT_OWN_CHILD", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.addRelation("T");
            } else {
                this.addRelation("F");
            }
        });
    }

    addRelation(ownedByParent) {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "dmChildDocsPk":  0,
            "dmsn":           this.domain.dmData.dmRecord.dmsn,
            "childDmsn":      null,
            "docRev":         this.domain.dmData.dmRecord.docRev,
            "childDocRev":    null,
            "dateModified":   this.dateToFrmtDate(this.todayDate),
            "whoModified":    this.userData.loginId,
            "reasonModified": null,
            "childUseGroup":  23,
            "ownedByParent":  ownedByParent,
            "dmStatus":       this.domain.dmData.dmRecord.dmStatus,
            "businessUnit":   this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);

        //this.openGridApprovalGroupFindForm(this.selectedRelationIndex);
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid = getGridInstance(this.gridContainer);
                dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
    }

    saveRelationChanges() {
        if (!this.domain.saveDataDisable) {
            this.saveData();
        } else {
            let subObject = [];
            let selectedRecord = {};
            selectedRecord = angular.copy(this.selectedRelation);
            delete selectedRecord.dmStatus;
            subObject.push(selectedRecord);
            let params = {
                "dmsn":            this.domain.dmData.dmRecord.dmsn,
                "businessUnit":    this.domain.dmData.dmRecord.businessUnit,
                "dmChildDocsList": subObject
            };

            if (selectedRecord.childDmsn) {
                this.dataService.saveOrUpdateDmChildDocument(params).then( results => {
                    $log.info("saveOrUpdateDmChildDocument: ", results);
                    let data = results.data;
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.isCreatingNewRelation = false;
                        this.domain.relationDataEdited = false;
                        this.domain.dmData.childDocs = data.childDocs;
                        this.loadGridData();
                    }
                });
            } else {
                this.messageDialogBoxService.show("ENTER_VALID_GROUP_ID", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let params = angular.copy(this.selectedRelation);
        this.dataService.deleteDmChildDocument(params).then(data => {
            if (!data.data.success) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid() {
        if (this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    if (this.gridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid = getGridInstance(this.gridContainer);
                    dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
    }

    getGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'childDmsn',
                "dataType":  'number',
                "caption":   lang.CHILD_DM_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'childDocRev',
                "dataType":     'string',
                "caption":      lang.CHILD_DM_REVISION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'childTitile',
                "dataType":     'string',
                "caption":      lang.CHILD_DM_TITLE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'childDmStatus',
                "dataType":     'string',
                "caption":      lang.CHILD_DM_STATUS,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dmsn',
                "dataType":     'number',
                "caption":      lang.PARENT_DM_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'docRev',
                "dataType":     'string',
                "caption":      lang.PARENT_DM_REVISION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dmStatus',
                "dataType":     'string',
                "caption":      lang.PARENT_DM_STATUS,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE_REVISED,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "calculateCellValue": function (data) {
                    return self.dateToFrmtDate(data.dateModified);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "dataType":     'string',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'fileName',
                "dataType":     'string',
                "caption":      lang.DOCUMENT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'ownedByParent',
                "dataType":     'string',
                "caption":      lang.OWNED_BY_PARENT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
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
                    if (!this.domain.isFromUIConfiguration && (!this.domain.saveDataDisable || this.domain.relationDataEdited) && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.relationDataEdited = false;
                                        this.domain.resetDmData();
                                        this.$state.go(this.goingToStateWithoutSaving, {});
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (!super.getGoingToState().includes("dmprocess") || super.getGoingToState().includes("dmprocess.dmlist")) {
                    this.unlockDocument();
                }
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

    dataUpdated() {
        this.domain.saveDataDisable = false;
        this.domain.documentBean.parentDocument = this.domain.dmData.dmRecord.parentDocument;
    }

    cancelChanges() {
        if (this.domain.copyDmData && this.domain.copyDmData.dmRecord && this.domain.dmData.dmRecord.dmsn == this.domain.copyDmData.dmRecord.dmsn) {
            this.domain.saveDataDisable = true;
            this.domain.resetDmData();
        } else {
            this.domain.saveDataDisable = true;
        }
        this.cancelRelationChanges();
    }

    saveData() {
        if (this.domain.copyDmData && this.domain.copyDmData.dmRecord && this.domain.copyDmData.dmRecord.dmsn) {
            this.unlockDocument();
        }
        let params = angular.copy(this.domain.dmData.dmRecord);
        params.keywordsUpdated = false;
        if (this.domain.dmData && this.domain.dmData.attachedDocuments && this.domain.dmData.attachedDocuments.length > 0) {
            params.createAttach = this.domain.dmData.attachedDocuments[0];
            params.filename = this.domain.dmData.attachedDocuments[0].filename;
        }
        params.docReviewDate = params.docReviewDate ? this.dateToFrmtDate(params.docReviewDate) : null;
        params.userAcceptedWarnings = this.userAcceptedAllWarnings ? true : false;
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
                this.domain.dmData.dmRecord = data.data.dmDocument;
                //Original copy for use
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
                this.domain.makeDmCopy();
                // if (data.data.message && data.data.message === "AUTO_PROCESS") {
                //     this.scope.$emit("PROCESS_DM", "PROCESS_DM");
                // }
                if (this.domain.relationDataEdited) {
                    this.saveRelationChanges();
                }
            }
        });
    }

    hasDuplicateChildRelation() {
        const childDmsnList = this.gridData.map(rel => rel.childDmsn);
        return (new Set(childDmsnList)).size !== childDmsnList.length;
    }

    saveChildRelations() {
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.saveEditData().then(() => {
            if (this.hasDuplicateChildRelation()) {
                this.showWarningMessage("A_DUPLICATE_RECORD_EXISTS_IN_DATABASE");
            } else {
                this.saveRelationChanges();
            }
        });
    }

    getDmDocument(childDmsn) {
        let params = {
            "dmsn":         childDmsn,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getDmDocument(params)
            .then(result => result.data)
            .then(data => {
                return data.docTitle;
            });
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
}

export default DmAssociatedChildDocumentController;
