'use strict';
import $log from '../../../../hiram-logger.js';
import TraceableConfigurationController from '../traceableConfiguration.controller';

class TcDetailController extends TraceableConfigurationController {
    constructor(tcDetailService, dataService, $state, $stateParams, $q, traceConfig, $scope, $timeout) {
        super('tcDetail', dataService, $state, $stateParams, $q, traceConfig, $scope);
        // 31166: Traceable Configuration screen – HTML

        this.$q = $q;
        this.$timeout = $timeout;
        this.$state = $state;
        $log.info("TcDetailController!");
        this.tcDetailService = tcDetailService;
        this.ipStateData = this.$stateParams.data.ipStateData;
        this.fromIP = this.ipStateData ? true : false;
        let domainData = this.traceConfig.getTcData();

        this.user = this.dataService.getUser();
        this.userData = this.user.getUserData();
        $log.info("userData: ", this.userData);

        this.getSnPwadmin();

        this.businessUnitObject = this.userData.businessUnitObj;
        if (domainData && domainData.fromState) {
            this.fromState = domainData.fromState;
            this.recordIsViewOnly = domainData.readOnly;
        } else {
            this.fromState = this.$stateParams.data.fromState;
            domainData.fromState = this.fromState;
            this.recordIsViewOnly = this.$stateParams.data.readOnly;
            domainData.readOnly = this.recordIsViewOnly;
        }

        this.showTCRemoveButton = true;
        this.lotCode = "";
        this.isSerialized = super.getUser().getIsSerialized();

        this.upperLevelAttachSettings = {
            isViewOnly: false,
            moduleType: "SN",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.lowerLevelAttachSettings = {
            isViewOnly: true,
            moduleType: "SN",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.allowDeleteRows = false;
        this.allowInsertNewRows = false;
        this.approvalAllowed = false;
        this.baseAllowDeleteRows = this.allowDeleteRows;
        this.stopNav = false;
        this.completable = false;
        this.componentPartNumberFilter = "";
        this.curEditRow = {};   //TODO eval if this is used or should be removed.
        this.dupMessage = "";
        this.gridInstance = {};
        this.isComplete = true;
        this.isDeviceApproval = true;
        this.isUlAttachmentRevised = false;
        this.isUlTextRevised = false;
        this.lowerConfigurationList = [];
        this.lowerLevelMemo = "";
        this.nextId = 0;
        this.operation = "";
        this.partNumber = "";
        //     this.rowDelta = {};   //TODO eval if this is used or should be removed.
        this.rowWasDeleted = false;
        this.serialNumber = "";
        this.store = {};
        this.upperLevelComments = "";
        this.warningMessage = "";
        this.successCheck = "F";
        this.lowerLevelCommentsEditable = false;
        this.skipRowValidation = false;   //Flag to skip the duplicate sn/pn check on row change.
        this.showCurrentStepOrder = false;
        this.cleaningUp = false;

        this.clickDeviceApprovalQuestionCancel = () => {
            $log.info("clickDeviceApprovalQuestionCancel");
            angular.element('#DeviceApprovalQuestion').modal('hide');
        };

        this.clickDeviceApprovalQuestionOk = () => {
            $log.info("clickDeviceApprovalQuestionOk");
            angular.element('#DeviceApprovalQuestion').on('hidden.bs.modal', function (e) {
                $state.go("app.traceableconfiguration.tcdeviceapproval");
            });
            angular.element('#DeviceApprovalQuestion').modal('hide');
        };

        this.clickCompleteAnywayCancel = () => {
            $log.info("clickCompleteAnywayCancel");
            angular.element('#completeAnyway').modal('hide');
        };

        this.clickCompleteAnywayOk = () => {
            $log.info("clickCompleteAnywayOk");
            angular.element('#completeAnyway').modal('hide');
            this.applyChanges(true, false);
        };

        //load grid

        this.gridConfiguration = this.RenderGrid();
        this.activate();
    }
    cleanup(eventType) {  //JPC 5/27/16 ID#32765 IFrame_Close and window body unload handlers, handle close & logout
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (eventType === "messageHandler") {
            super.cleanup();
            try {
                $('#gridContainer').dxDataGrid('instance').saveEditData();  //41790 - Cleanup logic should not have an async concern
            } catch (e) {
                $log.error('cleanup messageHandler: Error comitting grid change.', e);
            }
            this.cleaningUp = true; 
            this.applyChanges(false, false);
            this.unLockRecord();
        }
        if (eventType === "unloadHandler") {
            if (this.upperLevelAttachSettings.viewingDoc) {
                this.upperLevelAttachSettings.viewingDoc = false;
                doLogout = false;
            }
            else {
                super.cleanup();
                try {
                    $('#gridContainer').dxDataGrid('instance').saveEditData(); //41790 - Cleanup logic should not have an async concern
                } catch (e) {
                    $log.error('cleanup unloadHandler: Error comitting grid change.', e);
                }
                //There can be only one call to the server, so the unlock and logout will be done with the applyChanges call.
                this.cleaningUp = true; 
                this.applyChanges(false, true);  //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
                doLogout = false;
            }
        }
        return doLogout;
    }

    getSnPwadmin() {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "securityGroups": this.userData.securityGroups
        }
        let self = this;
        if (!this.snPwadmin) {
            this.dataService.getSnPwadmin(params).then( result => {
                $log.info("getSnPwadmin result: ", result);
                let data = result.data;
                if (data.message) {
                    $log.info(data.message);
                } else {
                    self.snPwadmin = data.snPwadmin;
                }
            });
        }
    }

    clickDrillUp() {
        $log.info("clickDrillUp: ", this.$stateParams.data);
        let queryData = this.userData;  //Pass down login data and it will come back up in the response. 
        $log.info("queryData clickDrillUp", queryData);
        queryData.ulLotCode = this.lotCode
        queryData.serialNumber = this.serialNumber;
        queryData.partNumber = this.partNumber;
        queryData.workOrder = this.$stateParams.data.orderNum;
        queryData.businessUnit = this.$stateParams.data.businessUnit;
        queryData.substWorkOrder = this.substWorkOrder;
        queryData.traceBySerialNumber = "F";
        $log.info("clickDrillUp:parms", queryData);

        this.tcDetailService.getDrillUpDetails(queryData)
            .then(data => {
                $log.info("clickDrillUp:return data", data);
                if (data.ulsn > 0) {
                    this.unLockRecord();
                    this.setDataElements(data, queryData);    //Only set dataElements if there is valid data.
                }
            });
    };

    clickDrillDown() {
        $log.info("clickDrillDown");
        let queryData = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0];
        if (angular.isObject(queryData)) {
            $log.info("clickDrillDown:queryData", queryData);
            this.unLockRecord();
            queryData.isSerialized = (queryData.traceBySerialNumber == "F" && queryData.traceByLotCode == "T") ? false : true;
            queryData.ulLotCode = queryData.lotCode;
            queryData.ulSerialNumber = queryData.llSerialNumber;
            queryData.ulPartNumber = queryData.llPartNumber;
            queryData.orderNum = queryData.workOrder;
            this.getGridAndData(queryData);
        }
    };
        
    clickComponentPlus(){
            $log.info("clickComponentPlus");
            $('#gridContainer').dxDataGrid('instance').addRow();
            this.lowerLevelMemo = "";
            this.jumpToPage = true;
            $('#gridContainer').dxDataGrid('instance').saveEditData(); //41790 - No reason to worry since there is no value returned or server call
    };
    
    clickComponentMinus(){
            $log.info("clickComponentMinus");
            this.rowWasDeleted = true;
            this.stopNav = true;
            let dataGrid = $('#gridContainer').dxDataGrid('instance');
            let theKey = null;
            let indices = dataGrid.getSelectedRowKeys().map(function(key){
                theKey = key;
                return dataGrid.getRowIndexByKey(key);
            });
            
            $('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0].isDeleted = true;
            //angular.merge(this.rowDelta, theKey);
            dataGrid.deleteRow(indices[0]);
            dataGrid.saveEditData(); //41790 - No reason to worry since there is no value returned or server call
     };
     
    onGridContentReady(dataGrid) {
        $log.info("onGridContentReady");
        if (this.jumpToPage) {
            this.jumpToPage = false;
            let totalCount = dataGrid.totalCount() + 1;
            let pageSize = dataGrid.pageSize();
            let pageCount = Math.floor(totalCount / pageSize);
            if (pageCount && totalCount % pageSize) {
                dataGrid.pageIndex(pageCount);
            }
        }
    }

    traceToggle(e) {
        $log.info("traceToggle Filter:e", e);
        if (e == 'Missing') {
            $("#gridContainer").dxDataGrid('instance').filter(["Missing", "=", true]);
        }
        else {
            $("#gridContainer").dxDataGrid('instance').filter(["Part Number", "startswith", this.componentPartNumberFilter]);
        }
    }

    onUlCommentsChange() {
        $log.info("onUlCommentsChange");
        this.stopNav = true;
        this.isUlTextRevised = true;
    }

    onLlCommentsChange() {
        $log.info("onLlCommentsChange");
        this.stopNav = true;
        var data = $("#gridContainer").dxDataGrid('instance').getSelectedRowsData()[0];
        $log.info("onLlCommentsChange:data", data);
        data.llcustText = this.lowerLevelMemo;
        data.isTextRevised = true;
        data.isModified = true;
    }

    onChange() {
        $log.info("onChange Filter");
        $("#gridContainer").dxDataGrid('instance').filter(["Part Number", "startswith", this.componentPartNumberFilter]);
    }

    //Merge in the work order, business unit and master business unit. 
    mergeWithCommonData(data) {
        return angular.merge({}, super.getUser().getUserData(), data);
    }

    // Upper level navigation buttons.  First, Last, Next, Previous
    clickFirst() {
        $log.info("clickFirst");
        let data = this.traceConfig.getTcData().tclist;
        let curIndex = data.map(function (x) { return x.ulSerialNumber; }).indexOf(this.serialNumber);
        if (curIndex != 0) {
            this.unLockRecord();
            const row = this.mergeWithCommonData(data[0]);
            row.isSerialized = this.isSerialized;
            this.getGridAndData(row);
        }
    };

    clickPrevious() {
        $log.info("clickPrevious");
        let data = this.traceConfig.getTcData().tclist;
        let curIndex = data.map(function (x) { return x.ulSerialNumber; }).indexOf(this.serialNumber);
        let newIndex = curIndex - 1;
        if (newIndex >= 0) {
            this.unLockRecord();
            const row = this.mergeWithCommonData(data[newIndex]);
            row.isSerialized = this.isSerialized;
            this.getGridAndData(row);
        }
    };

    clickNext() {
        $log.info("clickNext");
        let data = this.traceConfig.getTcData().tclist;
        let curIndex = data.map(function (x) { return x.ulSerialNumber; }).indexOf(this.serialNumber);
        let newIndex = curIndex + 1;
        if (newIndex < data.length) {
            this.unLockRecord();
            const row = this.mergeWithCommonData(data[newIndex]);
            row.isSerialized = this.isSerialized;
            this.getGridAndData(row);
        }
    };

    clickLast() {
        $log.info("clickLast");
        let data = this.traceConfig.getTcData().tclist;
        let curIndex = data.map(function (x) { return x.ulSerialNumber; }).indexOf(this.serialNumber);
        if (curIndex != data.length - 1) {
            this.unLockRecord();
            const row = this.mergeWithCommonData(data[data.length - 1]);
            row.isSerialized = this.isSerialized;
            this.getGridAndData(row);
        }
    };

    clickValidDup() {
        $log.info('clickValidDup');
        angular.element('#validDup').modal('hide');

        this.curEditRow.isModified = true;
        angular.merge(this.rowDelta, this.curEditRow);
    }

    clickNotValidDup() {
        $log.info('clickNotValidDup');
        angular.element('#validDup').modal('hide');

        $("#gridContainer").dxDataGrid('instance').selectRows(this.curEditRow, false);
    }

    clickContinueSave() {
        $log.info('clickContinueSave');
        angular.element('#unfinishedConfig').modal('hide');
        this.applyChanges(true, false);
    }

    clickStopSave() {
        $log.info('clickStopSave');
        angular.element('#unfinishedConfig').modal('hide');
    }

    clickHideWarning() {
        $log.info('clickHideWarning');
        angular.element('#warningMess').modal('hide');
    }

    clickViewConfiguration() {
        $log.info("clickViewConfiguration");
        this.$state.go("app.traceableconfiguration.tcdetailconfiguration");
    };

    clickApproval() {
        $log.info("clickApproval");
        this.commitRowChangesForValidate().then(() => {
            this.validateChanges(false, "approval").then(result => {  //mob 7/15/16 #32909
                if (result) {
                    this.applyChanges(false, false);
                    if (this.traceConfig.getTcData().deviceApprSkillLevel) {
                        var hasSkill = this.traceConfig.getTcData().gSkillsToEmpList.some(skill => {
                            return skill.skillLevel === this.traceConfig.getTcData().deviceApprSkillLevel;
                        });
                    } else {
                        hasSkill = true;
                    }

                    if (hasSkill) {
                        //Check for Part Number on Hold. 
                        // Provide messages like the client does. 
                        this.$state.go("app.traceableconfiguration.tcdeviceapproval");
                    } else {
                        //  this.warningMessage = "You do not have the correct skill to complete this configuration.";
                        this.warningMessage = "This Device Approval is not allowed. The Skill Level is not obtained or Skill is expired."; //bk 6/16/2016 ID# 32839//
                        angular.element('#warningMess').modal('show');
                    }
                }
            });
        });

    }

    clickComplete() {
        $log.info("clickComplete");
        this.commitRowChangesForValidate().then(() => {
            this.validateChanges(true, "complete").then(result => {  //mob 7/15/16 #32909
                if (result) {
                    let parms = {};
                    parms.businessUnit = this.$stateParams.data.businessUnit;
                    parms.isSerialised = !this.noSerial;  //Not used on server. 
                    parms.ulLotCode = this.lotCode;
                    parms.partNumber = this.partNumber;
                    parms.serialNumber = this.serialNumber;
                    parms.workOrder = this.$stateParams.data.orderNum;
                    parms.includeNCs = false;
                    this.tcDetailService.getViewConfiguation(parms).then(result => {
                        $log.info('clickComplete:returned result', result);

                        //VieConfiguration will return NULL in isConfigComplete if the lower is not an upper
                        // The null will be treated as a "T" or N/A.  Verified this is how the Delphi Client also works. 
                        //TODO: change the function to return "N/A" or "T" and make the functionality cleaner than it was in client/server. 
                        let res = result.viewConfigurationList.filter((el) => {
                            return el.ulsn != this.data.ulsn &&
                                el.isConfigComplete === 'F';
                        });
                        if (res.length > 0) {
                            angular.element('#completeAnyway').modal('show');
                        }
                        else {
                            this.applyChanges(true, false);
                        }
                    });
                }
            });
        });

    };

    clickSave() {
        $log.info("clickSave");
        if (this.recordIsViewOnly) {
            this.navBack();
        } else {
            this.commitRowChangesForValidate().then(() => {
                this.validateChanges(false, "save").then(result => {  //mob 7/15/16 #32909
                    if (result) {
                        this.applyChanges(false, false).then(result => {
                            this.unLockRecord().then(result => {
                                this.navBack();
                            });
                        });
                    }
                });
            });

        }
    }

    clickApplyChanges(applyOnly) {
        $log.info("clickApplyChanges");
        this.commitRowChangesForValidate().then(() => {
            this.validateChanges(false, "apply").then(result => {  //mob 7/15/16 #32909
                if (result) {
                    this.applyChanges(false, false, applyOnly);
                }
            });
        });

        // else{
        //      this.warningMessage = "An error occured while saving changes.";
        //      angular.element('#warningMess').modal('show'); 
        // }
    }

    commitRowChangesForValidate() {
        this.skipRowValidation = true;  //Skip duplicate sn/pn check on row change.
        return $("#gridContainer").dxDataGrid('instance').saveEditData().then(() => {
            this.skipRowValidation = false;
            if ( this.lowerConfigurationList ) {
                for (let i = 0;i < this.lowerConfigurationList.length; i++) {
                    let newVal = this.lowerConfigurationList[i].allowRevDiffBoolean ? 'T' : 'F';
                    if (this.lowerConfigurationList[i].allowRevDifference !== newVal) {
                        this.lowerConfigurationList[i].allowRevDifference = newVal;
                        this.lowerConfigurationList[i].isModified = true;
                    }
                }
            }
        });
    }

    navBack() {
        this.traceConfig.clearData();
        if (this.fromState) {  //JPC 3/10/16 ID#31994
            this.$state.go(this.fromState);
        } else {
            if (this.fromIP) {
                this.$state.go('app.ipinspection.ipinspectiondetail', { data: this.ipStateData });
            } else {
                this.$state.go("app.traceableconfiguration.tclist");
            }
        }
    }

    saveUpperLevelAttach(attachmentGrp) {
        $log.info('saveUpperLevelAttach');
        // not needed for here like it is in Nc, not sure why viewing in SN doesn't run the save event but it does in NC.
        // if (this.upperLevelAttachSettings.viewingDoc) {
        //     this.upperLevelAttachSettings.viewingDoc = false;
        // }
        // else {
        let baseData = this.traceConfig.getTcData();
        this.isUlAttachmentRevised = true;
        baseData.attachmentGrp = attachmentGrp;
        this.applyChanges(false, false);
        // }
    }

    saveLowerLevelAttach(attachmentGrp) {
        $log.info('saveLowerLevelAttach');
        // not needed for here like it is in Nc, not sure why viewing in SN doesn't run the save event but it does in NC.
        // if (this.lowerLevelAttachSettings.viewingDoc) {
        //     this.lowerLevelAttachSettings.viewingDoc = false;
        // }
        // else {
        let data = $("#gridContainer").dxDataGrid('instance').getSelectedRowsData()[0];
        data.attachmentGrp = attachmentGrp;
        data.isModified = true;
        this.applyChanges(false, false);
        // }    
    }

    applyChanges(isConfigComplete, sync, applyOnly) {
        let baseData = this.traceConfig.getTcData();
        var saveObj = {};
        saveObj.message = null;
        saveObj.ulSerialNumber = baseData.ulSerialNumber;//"MK-UP-0119";
        saveObj.ulPartNumber = baseData.ulPartNumber;//"MK-UPPER-1";
        saveObj.ulOperation = baseData.ulOperation;//"ASBLT";
        saveObj.ulsn = baseData.ulsn;//286;
        saveObj.ulRev = baseData.ulRev;//3.003;
        saveObj.whoModified = baseData.loginId;//"jmw";
        saveObj.ulConfigMtsn = baseData.ulConfigMtsn;//0;
        saveObj.configText = this.upperLevelComments;
        saveObj.isTextRevised = this.isUlTextRevised;
        saveObj.attachmentGrp = baseData.attachmentGrp;// 0;
        saveObj.isAttachmentRevised = this.isUlAttachmentRevised ? "T" : "F";
        saveObj.businessUnit = baseData.businessUnit;
        saveObj.completingConfig = isConfigComplete;  //Are we trying to complete this configuration. 
        saveObj.loginId = baseData.loginId;
        saveObj.isRowDeleted = this.rowWasDeleted;
        saveObj.lowerConfigurationList = this.store._array;
        $log.info('clickApplyChanges:Save Parms', saveObj);
        if (sync) {
            this.tcDetailService.applyChangesToTcConfiguration(saveObj, sync);
            let promise = new Promise(function (resolve, reject) { resolve(); });
            return promise;
        } else {
            return this.tcDetailService.applyChangesToTcConfiguration(saveObj, sync).then(result => {
                $log.info('clickApplyChanges:returned result', result);
                this.rowWasDeleted = false;
                this.data.ulRev = result.ulRev;
                this.data.ulConfigMtsn = result.ulConfigMtsn;
                this.data.attachmentGrp = result.ulAttachmentGrp;
                this.data.lowerConfigurationList = result.lowerConfigurationList;
                this.lowerConfigurationList = result.lowerConfigurationList;
                if (isConfigComplete && result.success === 'T') {  //Set flags for completed configuration.
                    this.data.isConfigComplete = true;
                    this.isComplete = true;  //Set completed flag. 
                    this.completable = false;  //Set complete button to disabled.   
                }
                this.traceConfig.addTcData(this.data);
                // let queryData = {};
                // queryData.businessUnit = baseData.businessUnit;
                // queryData.substWorkOrder = this.substWorkOrder;
                // this.setDataElements(result, queryData);
                this.stopNav = false;
                if (isConfigComplete && result.success === 'T' && this.approvalAllowed) {
                    angular.element('#DeviceApprovalQuestion').modal('show');
                } else {
                    if (applyOnly && !this.cleaningUp) {
                        this.$state.go("app.traceableconfiguration.tcdetail", {data: this.$stateParams.data}, { "reload": "app.traceableconfiguration.tcdetail" });
                    }
               }
            });
        }
    }

    validateChanges(validateAll, src) {
        var deferred = this.$q.defer();  //mob 7/15/16 #32909

        this.waitForAutoPopulatedData = () => {
            if (this.isPopulating) {
                setTimeout(this.waitForAutoPopulatedData, 500);
            } else {
                let cont = true;
                //check if TraceBy match given info
                cont = this.checkTraceByValues(validateAll);
                if (cont && (validateAll || this.isUlTextRevised || this.isUlAttachmentRevised)) {
                    cont = this.matchSnPartNumFromLlToUl();
                }
                if (cont) {
                    let rows = [];
                    this.store._array.forEach(function (element) {
                        if (element.isInserted || element.isModified || validateAll) {
                            rows.push(element);
                        }
                    }, this);
                    //JPC 7/29/16 ID#32909 call server(rows)  validateLowerLevel() Pass down the rows that need to be validated.
                    let qryParms = { lowerConfigurationList: rows };
                    qryParms = this.mergeWithCommonData(qryParms);
                    this.tcDetailService.validateLowerLevel(qryParms).then(result => {
                        $log.info("validateLowerLevel result: ", result);
                        if (result.lowerLevelRowValidationResponseDTO && result.lowerLevelRowValidationResponseDTO.isValid == false) {
                            cont = false;
                            this.warningMessage = result.lowerLevelRowValidationResponseDTO.message;
                            //$("#gridContainer").dxDataGrid('instance').selectRows(element.id, false);   
                            angular.element('#warningMess').modal('show');
                        } else {
                            if (result.llCheckRows) {
                                let rowCheckResult = true;
                                result.llCheckRows.forEach(row => {
                                    rowCheckResult = this.checkDupCount(row.ulLlDupCheckResponseDTO, row.lowerConfigurationRecord);
                                    if (rowCheckResult == false) {
                                        cont = false;
                                    } 
                                });
                            }
                        }

                        if (cont && (result.message) && (result.messageType == "ERROR")) {
                            cont = false;
                            
                            let prefix = "";
                            switch ( src ) {
                                case "complete":
                                    prefix = "Cannot Complete this Configuration: ";
                                    break;
                                case "save":
                                    prefix = "Warning: ";
                                    break;
                                default:
                                    prefix = "";
                                    break;
                            }
                            
                            this.warningMessage = prefix + result.message;
                            angular.element('#warningMess').modal('show');
                            this.$timeout( () => {
                                deferred.resolve(cont);
                            }, 3000);

                        } else {
                            deferred.resolve(cont);
                        }

                        
                    });
                } else {
                    deferred.resolve(cont);
                }
            }
        }
        this.waitForAutoPopulatedData();
        return deferred.promise;
    }

    checkTraceByValues(validateAll) {
        $log.info('checkTraceByValues');
        let errorObj = {};
        let cont = true;
        this.store._array.forEach(function (element) {
            if (element.isInserted || element.isModified || validateAll) {
                if (cont && element.traceBySerialNumber == 'T' && (element.llSerialNumber === null || element.llSerialNumber.length == 0)) {
                    cont = false;
                    this.warningMessage = "When Trace By Serial Number is true, you need to provide a Serial Number.";
                    errorObj = element;
                }
                else if (cont && element.traceByLotCode == 'T' && (element.lotCode === null || element.lotCode.length == 0)) {
                    cont = false;
                    this.warningMessage = "When Trace By Lot Code is true, you need to provide a Lot Code.";
                    errorObj = element;
                }
                else if (cont && element.traceByHeatCode == 'T' && (element.heatCode === null || element.heatCode.length == 0)) {
                    cont = false;
                    this.warningMessage = "When Trace By Heat Code is true, you need to provide a Heat Code.";
                    errorObj = element;
                }
            }
        }, this);
        if (!cont) {
            $("#gridContainer").dxDataGrid('instance').selectRows(errorObj.id, false);
            angular.element('#warningMess').modal('show');
            this.successCheck = "F";
        }

        return cont;
    }

    matchSnPartNumFromLlToUl() {
        $log.info('matchSnPartNumFromLlToUl', this.store);
        let found = false;
        let itemFound = {};
        this.store._array.forEach(function (element) {
            if (this.serialNumber == element.llSerialNumber && this.partNumber == element.llPartNumber) {
                found = true;
                itemFound = element;
            }
        }, this);
        if (found) {
            this.warningMessage = "You cannot have the upper level serial number and part number as a lower level serial number and part number.";
            this.successCheck = "F";
            $("#gridContainer").dxDataGrid('instance').selectRows(itemFound.id, false);
            angular.element('#warningMess').modal('show');
        }
        return !found;
    }

    allowUserToEdit(e, businessUnitObject) {
        if (e.row.data.llComponentBomConfigId && (e.row.data.llComponentBomConfigId != 0) && (businessUnitObject.referentialTraceability == 'T' || businessUnitObject.usePickListCreateConfig == 'T')) {
            e.cancel = true;
        }
    }

    setDropdowns(e, businessUnitObject) {
        $log.info('onEditorPreparing', e);
        if (angular.isObject(e.row.data.serialNumberList)) {
            if (e.parentType === 'dataRow' && e.dataField === "llSerialNumber") {
                e.editorElement.dxSelectBox({
                    dataSource: e.row.data.serialNumberList,
                    value: e.value,
                    onValueChanged: function (ea) { e.setValue(ea.value); }
                });
                this.allowUserToEdit(e, businessUnitObject);
                $log.info('onEditorPreparing:Serial', e.row.data.serialNumberList);
            }
            if (e.parentType === 'dataRow' && e.dataField === "lotCode") {
                e.editorElement.dxSelectBox({
                    dataSource: e.row.data.lotCodeList,
                    value: e.value,
                    onValueChanged: function (ea) { e.setValue(ea.value); }
                });
                if (!this.noSerial) {
                    this.allowUserToEdit(e, businessUnitObject);
                }

                $log.info('onEditorPreparing:LotCode', e.row.data.lotCodeList);
            }
            if (e.parentType === 'dataRow' && e.dataField === "heatCode") {
                e.editorElement.dxSelectBox({
                    dataSource: e.row.data.heatCodeList,
                    value: e.value,
                    onValueChanged: function (ea) { e.setValue(ea.value); }
                });
                if (!this.noSerial) {
                    this.allowUserToEdit(e, businessUnitObject);
                }
                $log.info('onEditorPreparing:HeatCode', e.row.data.heatCodeList);
            }
            if (e.parentType === 'dataRow' && e.dataField === "llPartNumber") {
                e.editorOptions.placeholder = e.row.data.llPartNumber;
                this.allowUserToEdit(e, businessUnitObject);
            }
            if (e.parentType === 'dataRow' && e.dataField === "llRefDesignator") {
                e.editorOptions.placeholder = e.row.data.llRefDesignator;
                this.allowUserToEdit(e, businessUnitObject);
            }
        }
        // $("#gridContainer").dxDataGrid('instance').selectRows(e.row.key, false);
    }

    setNewRowValues(e) {
        $log.info("setNewRowValues");
        e.data = this.tcDetailService.getTcNewDataRowObjDefaults(this.traceConfig.getTcData());
        e.data.id = this.nextId++;
        this.stopNav = true;
    }

    checkDoubles(data) {
        $log.info("checkDoubles", data);
        let qryParms = {};
        qryParms.ulsn = data.llUlsn,
            qryParms.partNumber = data.llPartNumber,
            qryParms.serialNumber = data.llSerialNumber,
            // spelling issues, 2 different spellings require this 
            qryParms.businessUnit = data.businessUnit || data.businesUnit
        $log.info("checkDoubles:qryParms", qryParms);
        let rtn = this.tcDetailService.checkTcLlDups(qryParms)
            .then(data => {
                return data;
            });
        return rtn;
    }

    //Given the server side database query for duplicates results (dupCheckCount) and the current row data, complete the validation of sn/pn duplicates.
    checkDupCount(dupCheckCount, rowdata) {
        let cont = true;
        let dups = this.store._array.filter((el) => {
            return el.llSerialNumber == rowdata.llSerialNumber &&
                el.llPartNumber == rowdata.llPartNumber;
        });

        let maxDups = 1;
        if (dupCheckCount.allowDupLlForAQty == 'T') {
            maxDups = dupCheckCount.allowDupLlForQty;
        }
        if (dups.length + dupCheckCount.duplicateCount > maxDups) {
            this.dupMessage = '';
            if (dupCheckCount.ulSerialNumber || dupCheckCount.ulPartNumber) {
                this.dupMessage = "This serial number / part number already exists in the configuration identified by: Serial number: ".concat(
                    dupCheckCount.ulSerialNumber).concat(" Part number: ").concat(dupCheckCount.ulPartNumber).concat(" Revision: ").concat(dupCheckCount.ulRev).
                    concat(".  \n");
            }
            this.dupMessage = this.dupMessage.concat("This serial number ").concat(rowdata.llSerialNumber).concat(" / part number ").concat(rowdata.llPartNumber).
                concat(" combination exceeded the maximum allowed of ").concat(maxDups).concat(".  \n");
            this.dupMessage = this.dupMessage.concat("Please reenter the correct data on the selected row.");


            let grid = $("#gridContainer").dxDataGrid('instance');
            $log.info('rowData', rowdata);
            $log.info('dups', dups);
            let dupRow = {};
            let key = -1; 
            if (rowdata.llsn) {
                dupRow = this.store._array.filter((el) => {
                    return el.llsn == rowdata.llsn;
                });
                $log.info('dupRowLlsn', dupRow);
                if (dupRow.length > 0) {
                    key = dupRow[0].id;
                }
            } else {
                if (dups.length > 0) {
                    dupRow = dups[0];
                    $log.info('dupRowDups', dupRow);
                    key = dupRow.id;
                }
            }
            $log.info('key', key);
            /** Clear the duplicate row so the user can re-enter */
            grid.selectRows(key, false);
            let rowDataToClear = grid.getSelectedRowsData()[0];
            if (rowDataToClear) {
                if (rowDataToClear.llSerialNumber && rowDataToClear.llSerialNumber !== "") {
                    rowDataToClear.llSerialNumber = "";
                }
                if (rowDataToClear.heatCode && rowDataToClear.heatCode !== "") {
                    rowDataToClear.heatCode = "";
                }
                if (rowDataToClear.lotCode && rowDataToClear.lotCode !== "") {
                    rowDataToClear.lotCode = "";
                }
                $log.info('rowDataToClear', rowDataToClear);
                rowDataToClear.isModified = true;
                grid.saveEditData();    //41790 - No reason to worry since the Modal will address the async issue
                grid.refresh();
            }
            angular.element('#validDup').modal('show');

            this.curEditRow = key;
            cont = false;
        }
        return cont;
    }

    rowSelectionChanged(selectedItems) {
        $log.info('onSelectionChanged', selectedItems);
        $("#gridContainer").dxDataGrid('instance').saveEditData().then(() => {

            var data = selectedItems.selectedRowsData[0];
            if (angular.isObject(data)) {
                this.lowerLevelAttachSettings.isViewOnly = false || this.recordIsViewOnly;
                this.lowerLevelAttachSettings.attachmentGrp = data.attachmentGrp;

                this.lowerLevelCommentsEditable = true;
                if (data.llcustText != null) {
                    this.lowerLevelMemo = data.llcustText;
                }
                else {
                    this.getLevelComments(data.llCustMtsn)
                        .then(results => {
                            this.lowerLevelMemo = results;
                            data.llcustText = this.lowerLevelMemo;
                        });
                }
                // If they have insert but not delete, they need to be able to delete the rows they inserted.
                if (data.isInserted) {
                    this.allowDeleteRows = true;
                }
                else {
                    this.allowDeleteRows = this.baseAllowDeleteRows;
                }
            }
            else {
                this.lowerLevelCommentsEditable = false;
                this.lowerLevelAttachSettings.isViewOnly = true;
            }
            //mob 3/10/16 #31959: Hide the Remove button only if llComponentBomConfigId has a value which means its coming from host system.
            this.showTCRemoveButton = !data || (data && (data.llComponentBomConfigId == null || data.llComponentBomConfigId == 0));
        }); 
    }

    validateLowerLevelRowInputs(partNumber, serialNumber, lotCode, isAutoPopulated) {
        let qryParms = {};
        qryParms.partNumber = partNumber;
        qryParms.serialNumber = serialNumber;
        qryParms.lotCode = lotCode;
        qryParms.businessUnit = this.$stateParams.data.businessUnit;
        qryParms.masterBusinessUnit = this.$stateParams.data.masterBusinessUnit;
        qryParms.validateLotCode = isAutoPopulated;
        $log.warn('validateLowerLevelRowInputs:qryParms', qryParms);
        let rtn = this.tcDetailService.checkLowerLevelRowInputs(qryParms)
            .then(data => {
                return data;
            });
        return rtn;
    }

    populateLowerLevelLotHeatData(llPartNumber, llSerialNumber, lotCode, heatCode) {
        let qryParms = {};
        qryParms.partNumber = llPartNumber;
        qryParms.serialNumber = llSerialNumber;
        qryParms.lotCode = lotCode;
        qryParms.heatCode = heatCode;
        qryParms.businessUnit = this.$stateParams.data.businessUnit;
        qryParms.masterBusinessUnit = this.$stateParams.data.masterBusinessUnit;
        $log.warn('populateLowerLevelLotHeatData:qryParms', qryParms);
        let rtn = this.tcDetailService.checkLowerLevelLotHeatData(qryParms)
            .then(data => {
                return data;
            });
        return rtn;
    }

    rowUpdating(e) {
        $log.info('rowUpdating:e', e);
        this.stopNav = true;
        if (e.newData.llSerialNumber || (e.newData.llSerialNumber === "" && e.oldData.llSerialNumber !== "")) {
            e.newData.llSerialNumber = angular.uppercase(e.newData.llSerialNumber);
            if (!e.oldData.isInserted) {
                e.oldData.isModified = true;
            }
        }
        if (e.newData.heatCode || (e.newData.heatCode === "" && e.oldData.heatCode !== "")) {
            e.newData.heatCode = angular.uppercase(e.newData.heatCode);
            if (!e.oldData.isInserted) {
                e.oldData.isModified = true;
            }
        }
        if (e.newData.lotCode || (e.newData.lotCode === "" && e.oldData.lotCode !== "")) {

            e.newData.lotCode = angular.uppercase(e.newData.lotCode);
            if (!e.oldData.isInserted) {
                e.oldData.isModified = true;
            }
        }
        if (e.newData.llDesignRevision || (e.newData.llDesignRevision === "" && e.oldData.llDesignRevision !== "")) {

            e.newData.llDesignRevision = angular.uppercase(e.newData.llDesignRevision);
            if (!e.oldData.isInserted) {
                e.oldData.isModified = true;
            }
            e.oldData.llDesignRevision = e.newData.llDesignRevision;
        }
        if (e.newData.llPartRevision || (e.newData.llPartRevision === "" && e.oldData.llPartRevision !== "")) {

            e.newData.llPartRevision = angular.uppercase(e.newData.llPartRevision);
            if (!e.oldData.isInserted) {
                e.oldData.isModified = true;
            }
            e.oldData.llPartRevision = e.newData.llPartRevision;
        }

        e.oldData.validateLotCode = false;
        if (e.newData.lotCode) {
            e.oldData.validateLotCode = true;
        }

        if (angular.isArray(e.oldData.lotCodeList)) {
            if (e.oldData.lotCodeList.length > 1) {
                if (e.oldData.lotCodeList[0] == e.newData.lotCode || e.oldData.lotCodeList[1] == e.newData.lotCode) {
                    e.oldData.validateLotCode = false;
                }
            }
        }
        if ((e.newData.llPartNumber || (e.newData.llPartNumber === "" && e.oldData.llPartNumber !== "")) ||
            (e.newData.llSerialNumber || (e.newData.llSerialNumber === "" && e.oldData.llSerialNumber !== "")) ||
            (e.newData.lotCode || e.newData.lotCode === "" && e.oldData.lotCode !== "")) {
            if (e.newData.llSerialNumber === undefined) {
                e.newData.llSerialNumber = e.oldData.llSerialNumber;
            }
            if (e.newData.lotCode === undefined) {
                e.newData.lotCode = e.oldData.lotCode;
            }
            if (e.newData.llPartNumber === undefined) {
                e.newData.llPartNumber = e.oldData.llPartNumber;
            }
            e.newData.llPartNumber = angular.uppercase(e.newData.llPartNumber);
            $log.info('rowUpdating:$stateParams', this.$stateParams);
            if (!e.oldData.isInserted) {
                e.oldData.isModified = true;
            }
            if (!e.newData.llPartNumber) {
                e.oldData.validateLotCode = false;
            }
            let d = $.Deferred();
            e.cancel = d.promise();
            this.validateLowerLevelRowInputs(e.newData.llPartNumber, e.newData.llSerialNumber, e.newData.lotCode, e.oldData.validateLotCode)
                .then(data => {
                    if (data.isValid) {
                        e.oldData.traceBySerialNumber = data.traceBySerialNumber;
                        e.oldData.traceByLotCode = data.traceByLotCode;
                        e.oldData.traceByHeatCode = data.traceByHeatCode;
                        e.oldData.partDesc = data.partDesc;
                        d.resolve();
                    }
                    else {
                        d.resolve(true);
                        e.component.cancelEditData();   //Clear the invalid data, refer emails below
                        this.warningMessage = data.message;
                        this.successCheck = "F";
                        angular.element('#warningMess').modal('show');
                        $("#gridContainer").dxDataGrid('instance').selectRows(e.oldData.id, false);
                        let row = $("#gridContainer").dxDataGrid('instance').getRowIndexByKey(e.oldData.id);
                        $("#gridContainer").dxDataGrid('instance').editCell(row, 'llPartNumber');
                    }

                });

            /** From: Amos, Robert (GE Aviation, US) <robert.amos@ge.com> 
            Sent: Thursday, February 21, 2019 10:06 PM
            To: Badri Balachandar <badri@tiptech.com>
            Cc: Michael Rimmer <Michael.Rimmer@ge.com>; Murch, Susan (GE Aviation, US) <Susan.Murch1@ge.com>; Jamie Lafford <jamie.lafford@ge.com>
            Subject: RE: iFrame change to clear the incorrect data entry row
            
            Yes, thanks Badri for all your help. This is what we are requesting.
            
            Thanks Rob
            
            From: Badri Balachandar <badri@tiptech.com> 
            Sent: Thursday, February 21, 2019 10:54 PM
            To: Amos, Robert (GE Aviation, US) <robert.amos@ge.com>
            Cc: Rimmer, Michael (GE Aviation) <Michael.Rimmer@ge.com>; Murch, Susan (GE Aviation, US) <Susan.Murch1@ge.com>; Lafford, Jamie (GE Aviation) <Jamie.Lafford@ge.com>
            Subject: EXT: iFrame change to clear the incorrect data entry row
            
            Hi Rob,
            
            Since we are making a big change to the application,
            
            Please confirm the following :
            
            a)	The application shall clear the traceable element row when an invalid serial or partnumber data entry is provided by the user
            b)	The application shall display an error message indicating the error and also add a message that indicates the traceable element row would be cleared.
            
            The plan is to add this confirmation as part of our code commits so we have some visibility to it in the future if this comes back.
            
            Best Regards,
            Badri B */
        }
        if (e.newData.llRefDesignator || (e.newData.llRefDesignator === "" && e.oldData.llRefDesignator !== "")) {
            e.newData.llRefDesignator = angular.uppercase(e.newData.llRefDesignator);
            if (!e.oldData.isInserted) {
                e.oldData.isModified = true;
            }
        }
    }

    RenderGrid() {
        let result = {
            allowColumnResizing: true,
            allowColumnReordering: true,
            rowAlternationEnabled: true,
            wordWrapEnabled: false,
            bindingOptions: {
                dataSource: 'vm.store',
                'editing.allowUpdating': '!vm.isComplete && !vm.recordIsViewOnly'
            },
            columns: this.tcDetailService.getTcDetailsColumns(this.isSerialized),
            selection: { mode: 'single' },
            paging: { pageSize: 4 },
            onInitialized: (e) => {
                $log.warn('Setting tc detail gridInstance to ', e.component);
                this.gridInstance = e.component;
            },
            editing: {
                mode: 'batch' //mwi 4/29/2016 #32430 - changed from cell to batch so we don't lose changes when moving between grid pages
            },
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'tcdetail');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'tcdetail', e);
                }
            },
            onSelectionChanged: (e) => {
                this.rowSelectionChanged(e);
                this.warningMessageTrigger = true;
            },
            onEditorPreparing: (e) => {
                this.setDropdowns(e, this.businessUnitObject);
                if (angular.isArray(e.row.data.lotCodeList)) {
                    if (e.dataField === 'lotCode' && e.row.data.lotCodeList.length > 1) {
                        e.editorElement.dxSelectBox({
                            dataSource: e.row.data.lotCodeList,
                            value: e.value,
                            onValueChanged: function (ea) { e.setValue(ea.value); }
                        });
                        e.cancel = true;
                    }
                }
                if ((e.row.data.llPartNumber && e.row.data.llSerialNumber && e.dataField != "llSerialNumber" && e.dataField != "llPartNumber") && (e.row.isSelected == true) && (!e.row.data.lotCode || !e.row.data.heatCode) && (this.businessUnitObject.usePickListCreateConfig != 'T')) {
                    this.isPopulating = true;
                    this.populateLowerLevelLotHeatData(e.row.data.llPartNumber, e.row.data.llSerialNumber, e.row.data.lotCode, e.row.data.heatCode)
                        .then(data => {
                            if ((e.row.data.llSerialNumber) && (e.row.data.llSerialNumber.trim())) {  //JPC 8/2/16 ID#32909
                                this.checkDoubles(e.row.data).then(rtn => {
                                    if (this.checkDupCount(rtn, e.row.data)) {
                                        if (data.heatCode && e.row.oldData && e.row.data.llSerialNumber !== "") {
                                            e.row.oldData.heatCode = data.heatCode;
                                        }
                                        if (data.lotCode && e.row.oldData && e.row.data.llSerialNumber !== "") {
                                            e.row.oldData.lotCodeList = [];
                                            if (data.lotCode) {
                                                if (e.row.oldData) {
                                                    e.row.oldData.lotCode = data.lotCode ? data.lotCode[0] : "";
                                                    e.row.oldData.isAutoPopulated = true;
                                                }
                                                data.lotCode[0] ? e.row.oldData.lotCodeList.push(data.lotCode[0]) : "";
                                                data.lotCode[1] ? e.row.oldData.lotCodeList.push(data.lotCode[1]) : "";
                                            }
                                        }
                                        if (data.message && this.warningMessageTrigger) {
                                            this.warningMessage = data.message;
                                            angular.element('#warningMess').modal('show');
                                            this.warningMessageTrigger = false;
                                        }
                                    }
                                    this.isPopulating = false;
                                });


                            }
                        });
                }
                if (e.parentType == 'dataRow' && e.dataField == 'allowRevDiffBoolean') {
                    if (this.isComplete || this.recordIsViewOnly || this.snPwadmin.allowEditRevDiffInConfig !== 'T') {
                        e.editorOptions.disabled = true;
                    }
                }
            },
            onInitNewRow: (e) => {
                this.setNewRowValues(e);
                e.data.isInserted = true;
            },
            onRowUpdating: (e) => {
                this.rowUpdating(e);
                if (e.newData.llSerialNumber == null) {
                    e.newData.llSerialNumber = e.oldData.llSerialNumber;
                }
                if (e.newData.lotCode == null) {
                    e.newData.lotCode = e.oldData.lotCode;
                    e.newData.isAutoPopulated = false;
                }
                if (e.newData.llPartNumber == null) {
                    e.newData.llPartNumber = e.oldData.llPartNumber;
                }
                if (e.newData.heatCode == null) {
                    e.newData.heatCode = e.oldData.heatCode;
                }

                if ((e.newData.llPartNumber && e.newData.llSerialNumber) && (!e.newData.lotCode || !e.newData.heatCode) && (this.businessUnitObject.usePickListCreateConfig != 'T')) {
                    this.isPopulating = true;
                    this.populateLowerLevelLotHeatData(e.newData.llPartNumber, e.newData.llSerialNumber, e.newData.lotCode, e.newData.heatCode).then( data => {
                        if (data.heatCode && e.oldData && e.newData.llSerialNumber !== "") {
                            e.oldData.heatCode = data.heatCode;
                        }
                        if (data.lotCode && e.oldData && e.newData.llSerialNumber !== "") {
                            e.oldData.lotCodeList = [];
                            if (data.lotCode) {
                                if (e.oldData) {
                                    e.oldData.lotCode = data.lotCode ? data.lotCode[0] : "";
                                }
                                data.lotCode[0] ? e.oldData.lotCodeList.push(data.lotCode[0]) : "";
                                data.lotCode[1] ? e.oldData.lotCodeList.push(data.lotCode[1]) : "";
                            }
                        }
                        if (data.message && this.warningMessageTrigger) {
                            this.warningMessage = data.message;
                            angular.element('#warningMess').modal('show');
                            this.warningMessageTrigger = false;
                        }
                        this.isPopulating = false;
                    });
                }
            },
            onRowUpdated: (e) => {
                $log.info("onRowUpdated: ", e);
                if (!this.skipRowValidation) {
                    var rowdata = e.data;
                    if ((rowdata.llSerialNumber) && (rowdata.llSerialNumber.trim())) {  //JPC 8/2/16 ID#32909
                        this.checkDoubles(rowdata).then(rtn => {
                            this.checkDupCount(rtn, rowdata);
                        });
                    }
                }
            },
            onContentReady: (e) => {
                if (this.isComplete || this.recordIsViewOnly || this.snPwadmin.allowEditDesignRev !== 'T') {
                    e.component.columnOption('llDesignRevision', 'cssClass', 'readonly');
                    e.component.columnOption('llDesignRevision', 'allowEditing', false);
                } else {
                    e.component.columnOption('llDesignRevision', 'cssClass', 'uppercase');
                    e.component.columnOption('llDesignRevision', 'allowEditing', true);
                }
                if (this.isComplete || this.recordIsViewOnly) {
                    e.component.columnOption('llPartRevision', 'cssClass', 'readonly');
                    e.component.columnOption('llPartRevision', 'allowEditing', false);
                } else {
                    e.component.columnOption('llPartRevision', 'cssClass', 'uppercase');
                    e.component.columnOption('llPartRevision', 'allowEditing', true);
                }
                this.onGridContentReady(e.component)
            }
        };
        return result;
    }

    getLevelComments(mtsnValue) {
        $log.info('getLevelComments', mtsnValue);
        if (angular.isDefined(mtsnValue) && mtsnValue > 0) {
            $log.info('SN memo()', mtsnValue);
            let parms = {
                businessUnit: this.$stateParams.data.businessUnit,
                moduleType: "SN",
                rStatus: "A",
                mtsn: mtsnValue
            };
            return this.tcDetailService.getTcMemo(parms)
                .then(data => {
                    $log.info('getLevelComments:data', data);
                    let comments = data.text;
                    return comments;
                });
        }
        else {
            //Needs to return a promise so it matches the if statement return.
            var d = this.$q.defer();
            d.promise.then((text) => {
                return text;
            });
            d.resolve("");
            return d.promise;
        }
    }

    unLockRecord(sync) {
        let params = {
            lockSN: this.data.ulsn,
            loginId: this.data.loginId,
            businessUnit: this.$stateParams.data.businessUnit
        };
        return this.tcDetailService.unLockRecord(params, sync);
    }

    activate() {
        super.activate();
        //Do we need to check on three parms for this.
        if (angular.isObject(this.$stateParams.data)) {
            //make sure we have these
            this.entryStateParameters = this.$stateParams.data;
            //these are called in parrallel
            this.tcDetailService.getTcSetup(this.$stateParams.data)
                .then(data => {
                    this.substWorkOrder = data.substWorkOrder;
                    $log.warn('getTcSetup Save Testing this one!', data);
                    let temp = {};
                    temp.substWorkOrder = data.substWorkOrder;
                    temp.allowDeviceApprConfig = data.allowDeviceApprConfig;
                    temp.allowDevhistPriorConfig = data.allowDevhistPriorConfig;
                    temp.allowConfigComplete = data.allowConfigComplete;
                    temp.lockULConfgCmnt = data.lockULConfgCmnt;
                    temp.lowerConfigDel = data.lowerConfigDel;
                    temp.allowChangeNontraceFields = data.allowChangeNontraceFields;
                    temp.allowLowerConfigInsert = data.allowLowerConfigInsert;
                    temp.deviceApprSkillLevel = data.deviceApprSkillLevel;
                    temp.gSkillsToEmpList = data.gSkillsToEmpList; //bk 6/16/2016 
                    temp.useDevHistRecsOnly = data.useDevHistRecsOnly;  //JPC 5/3/16 ID#32538
                    temp.allowDupLl = data.allowDupLl;  //JPC 8/2/16 ID#32909
                    this.traceConfig.addTcData(temp);

                    this.getGridAndData(this.$stateParams.data);
                });

            this.setupAttachBars(this.upperLevelAttachSettings);
            this.setupAttachBars(this.lowerLevelAttachSettings);
        }        
    }

    getGridAndData(queryData) {
        $log.info('tc details getData()', queryData);

        return this.tcDetailService.getTcDetail(queryData)
            .then(data => {
                if (data.ulsn > 0) {
                    if (!this.recordIsViewOnly) {
                        //lockRecord.
                        let params = {
                            lockSN: data.ulsn,
                            loginId: data.loginId,
                            businessUnit: this.$stateParams.data.businessUnit
                        };
                        this.tcDetailService.lockRecord(params).then(response => {
                            if (!response.success) {
                                this.recordIsViewOnly = true;
                                //Show message
                                $log.info(`Record Locked : ${response.message}`);
                                this.warningMessage = response.message;
                                angular.element('#warningMess').modal('show');
                            }
                            return this.setDataElements(data, queryData);
                        });
                    } else {
                        return this.setDataElements(data, queryData);
                    }
                }
            });
    }

    setDataElements(data, queryData) {
        this.data = data;

        $log.info('tc tcDetailService.getTcDetail', data);

        if (angular.isObject(data.lowerConfigurationList)) {
            data.lowerConfigurationList.forEach(function (element) {
                element.id = this.nextId++;
                element.serialNumberList = [element.llSerialNumber || ''];
                element.lotCodeList = [element.lotCode || ''];
                element.heatCodeList = [element.heatCode || ''];
                element.workOrder = queryData.orderNum;
                element.businesUnit = queryData.businessUnit;
                element.missingCol = (element.traceBySerialNumber == 'T' && element.llSerialNumber === null) ||
                    (element.traceByLotCode == "T" && element.lotCode === null) ||
                    (element.traceByHeatCode == 'T' && element.heatCode === null);
                //element.stepOrder = queryData.stepOrder;
                if (element.llComponentBomConfigId === null) {
                    element.llComponentBomConfigId = 0;
                    $log.warn('getTcDropdownListsByRow():no componetBomConfigId');
                }
                if (element.llComponentBomConfigId == 0 || (this.businessUnitObject.usePickListCreateConfig == 'F' && this.businessUnitObject.referentialTraceability == 'F')) {
                    $log.warn('getTcDropdownListsByRow():no componetBomConfigId');
                }
                else {
                    $log.warn('getTcDropdownListsByRow():element', element);
                    this.tcDetailService.getTcDropdownListsByRow(element)
                        .then(rtn => {
                            element.serialNumberList = (angular.isObject(rtn.serialNumberList) && rtn.serialNumberList.length > 0) ? rtn.serialNumberList : [element.llSerialNumber || ''];
                            element.lotCodeList = (angular.isObject(rtn.lotCodeList) && rtn.lotCodeList.length > 0) ? rtn.lotCodeList : [element.lotCode || ''];
                            element.heatCodeList = (angular.isObject(rtn.heatCodeList) && rtn.heatCodeList.length > 0) ? rtn.heatCodeList : [element.heatCode || ''];
                            // $log.warn('getTcDropdownListsByRow():lotCodeList', rtn.lotCodeList);
                            //Add option to blank out cells if it does not exist.
                            if (angular.isArray(element.serialNumberList)) {
                                if (!element.serialNumberList.includes("")) {
                                    element.serialNumberList.push("");
                                }
                            }
                            if (angular.isArray(element.lotCodeList)) {
                                if (!element.lotCodeList.includes("")) {
                                    element.lotCodeList.push("");
                                }
                            }
                            if (angular.isArray(element.heatCodeList)) {
                                if (!element.heatCodeList.includes("")) {
                                    element.heatCodeList.push("");
                                }
                            }
                        });
                }
            }, this);/**/

            //add to TcDataObject
            this.data.orderNum = queryData.orderNum; //Make orderNum part of the TC domain. querydata is stateparam.data. 
            this.data.fromIP = this.fromIP;
            this.data.ipStateData = this.ipStateData;
            this.lotCode = this.data.ulLotCode;
            this.traceConfig.addTcData(this.data);
            var setupData = this.traceConfig.getTcData();
            $log.warn('setupData', setupData);
            this.allowInsertNewRows = (data.isConfigComplete === 'F' && setupData.allowLowerConfigInsert === 'T')
            this.allowDeleteRows = (data.isConfigComplete === 'F' && setupData.lowerConfigDel === 'T')
            this.baseAllowDeleteRows = this.allowDeleteRows;
            this.completable = (data.isConfigComplete === 'F' && setupData.allowConfigComplete === 'T');
            this.approvalAllowed = (setupData.allowDeviceApprConfig === 'T' && (data.isConfigComplete === 'T' || setupData.allowDevhistPriorConfig === 'T'));
            $log.info('approvalAllowed set: ', this.approvalAllowed);
            this.allowDupLl = setupData.allowDupLl;  //JPC 8/2/16 ID#32909
            this.serialNumber = data.ulSerialNumber;
            this.operation = data.ulOperation;
            this.partNumber = data.ulPartNumber;
            this.isComplete = data.isConfigComplete === 'T';
            this.isDeviceApproval = data.deviceApproved === 'T';
            this.noSerial = this.serialNumber ? false : true;
            let isSerialised = !this.noSerial;
            setupData.ulLotCode = this.lotCode;
            this.lowerConfigurationList = data.lowerConfigurationList;
            $log.info('lowerConfigurationList', this.lowerConfigurationList);
            if ( this.lowerConfigurationList ) {
                for (let i = 0;i < this.lowerConfigurationList.length; i++) {
                    this.lowerConfigurationList[i].allowRevDiffBoolean = this.lowerConfigurationList[i].allowRevDifference === 'T';
                }
            }

            this.store = new DevExpress.data.ArrayStore({
                data: this.lowerConfigurationList,
                key: "id"
            });
            //This is a hack.
            $('#gridContainer').dxDataGrid('instance').option('columns', this.tcDetailService.getTcDetailsColumns(isSerialised));
            $('#gridContainer').dxDataGrid('instance').option('dataSource', this.store);

            //$log.warn('data', data);
            this.getLevelComments(data.ulConfigMtsn)
                .then(results => {
                    this.upperLevelComments = results;
                });

            this.upperLevelAttachSettings.attachmentGrp = this.data.attachmentGrp;
            this.upperLevelAttachSettings.isViewOnly = this.recordIsViewOnly;
        }
        
        this.radioVal = 'AllRows';
        this.traceToggle('All');
        
        return this.gridConfiguration;
    }

    filterStepOrder() {
        this.showCurrentStepOrder = !this.showCurrentStepOrder;
        if (this.showCurrentStepOrder) {
            $("#gridContainer").dxDataGrid('instance').filter(["Step Order", "=", this.$stateParams.data.stepOrder]);
        }
        else {
            $("#gridContainer").dxDataGrid('instance').filter(["Step Order", ">=", 0]);
        }
    }

    runAsBuiltReport() {
        $log.info("runAsBuiltReport");
        let params = {};
        params.businessUnit = this.$stateParams.data.businessUnit;
        params.partNumber = this.partNumber;
        params.serialNumber = this.serialNumber;
        params.workOrder = this.$stateParams.data.orderNum;
        params.lotCode = this.lotCode;

        this.API_BASE_URL = this.dataService.API_BASE_URL;
        let url = this.API_BASE_URL + "tc/getAsBuiltReport";
        $log.info("url: ", url);
        let form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });

        document.body.appendChild(form);

        form.submit();
        document.body.removeChild(form);
        return;
    }
}

export default TcDetailController;



