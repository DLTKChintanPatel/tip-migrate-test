// LINT_TAG 552FCC53B32DCA7A6310B0E435ED10A1145DE48B317086B539FF113C38076C07
'use strict';
import $log from 'hlog';
import AssetRepairController from '../assetRepair.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openCategoryCodeFindForm } from '../../../common/categoryCodeFindForm/categoryCodeFindForm.controller';
import { openPoNumberFindForm } from '../../../common/poNumberFindForm/poNumberFindForm.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openLinkedNcCreationPrompt } from '../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt.controller';

class assetRepairFormViewController extends AssetRepairController {
    constructor(assetRepairFormViewService, dataService, $state, assetrepairdomain, $stateParams, $q, $scope, $location, $timeout, assetrepairservice) {
        super(assetRepairFormViewService, dataService, $state, assetrepairdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetRepairFormViewService = assetRepairFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetRepairService = assetrepairservice;
        this.domain = assetrepairdomain;
        this.warningMessOkClickAction = null;
        this.DisToolNum = false;
        this.allowNavigationOnSaveButtonEnabled = false;
        // this.GenerateNc = true;
        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            // this.domain.saveDataDisable=false;
            //this.domain.viewOnly=false;
            //this.domain.newRecord=true;
            this.DisToolNum = true;
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.updateDateFormatsToJSFormat(this);
        }

        if (this.domain.recordEdited && !$stateParams.ncsn) {
            this.record = {
                "businessUnit": this.userData.businessUnit,
                "gtype":        this.userData.gtData.gtype
            };
        }

        if ($stateParams.ncsn) {
            if (this.domain.recordEdited) {
                this.record = this.domain.recordToSave;
            }
            this.updateRecordAndSave($stateParams.ncsn);
        }

        if (this.userData.gtData.gtAccessMap.GTfrmGtRepair233.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        this.commentAttachmentSetting = {
            "isViewOnly":          this.isDisabled(),
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.commentAttachmentSetting );
        this.commentAttachmentSetting.attachmentGrp = this.record.attachmentGrp || 0;
        this.domain.allAttachmentBarSettings = [ this.commentAttachmentSetting ];
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.updateDateFormatsToJSFormat(self);
            self.commentAttachmentSetting.attachmentGrp = self.record.attachmentGrp;
            self.getCommentsText();
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.ncRequired == 'T' && !self.record.ncsn) {
                self.warningMessage = self.vari[0].NC_REQUIRED_FOR_ASSET_REPAIR;
                angular.element('#warningMessassetRepairFormView').modal('show');
            } else if (self.record.toolNum && self.record.toolNum != "" && self.record.repairStartDate) {
                self.saveDataAsset(self.record);
            } else if (!self.record.toolNum || self.record.toolNum == "") {
                self.warningMessage = self.vari[0].PLEASE_ENTER_TOOL_NUM_BEFORE_CONTI;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#toolClass').focus();
                    }, 500);
                };
                angular.element('#warningMessassetRepairFormView').modal('show');
            } else {
                self.warningMessage = self.vari[0].PLEASE_ENTER_A_DATE_REPAIR_STARTED_BEFORE_CONTINUING;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#repairStateDate').focus();
                    }, 500);
                };
                angular.element('#warningMessassetRepairFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.allowNavigationOnSaveButtonEnabled = false;
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.updateDateFormatsToJSFormat(self);
            self.commentAttachmentSetting.attachmentGrp = self.record.attachmentGrp;
            self.getCommentsText();
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
                "gtype":        self.userData.gtData.gtype
            };
            self.commentAttachmentSetting.attachmentGrp = 0;
            self.domain.createRecord();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.commentAttachmentSetting.attachmentGrp = self.record.attachmentGrp;
            self.updateDateFormatsToJSFormat(self);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited && !self.allowNavigationOnSaveButtonEnabled) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessassetRepairFormView').modal('show');
            }
            self.allowNavigationOnSaveButtonEnabled = false;
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );

        this.getCommentsText();
        this.getRepairCodeList();
    }

    // validateGtype() {
    //     if (this.record.gtype) {
    //         if (this.userData.gtData.stockRoomList.findIndex(item => item.gtype == this.record.gtype) == -1) {
    //             this.warningMessage = this.vari[0].CANNOT_ACCESS_ASSET_TYPE;
    //             this.warningMessOkClickAction = () => {
    //                 this.record.gtype = this.userData.gtData.gtype;
    //                 setTimeout(() => {
    //                     $('#repairGtype').focus();
    //                 }, 500);
    //             };
    //             angular.element('#warningMessassetRepairFormView').modal('show');
    //         }
    //     } else {
    //         this.warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_ASSET_TYPE;
    //         this.warningMessOkClickAction = () => {
    //             this.record.gtype = this.userData.gtData.gtype;
    //             setTimeout(() => {
    //                 $('#repairGtype').focus();
    //             }, 500);
    //         };
    //         angular.element('#warningMessassetRepairFormView').modal('show');
    //     }
    // }

    validateAssetNumber() {
        if (this.record.toolNum) {
            let params = {
                "toolNum":      this.record.toolNum,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getGTMasterRecord(params).then(result => result.data).then(data => {
                if (data) {
                    if (this.userData.gtData.stockRoomList.findIndex(item => item.gtype == data.gtype && item.stockRoom == data.stockRoom) == -1) {
                        this.warningMessage = this.vari[0].CANNOT_ACCESS_ASSET_TYPE_AND_STOCK_ROOM_COMBINATION;
                        this.warningMessOkClickAction = () => {
                            setTimeout(() => {
                                $('#repairAssetNumber').focus();
                            }, 100);
                        };
                        angular.element('#warningMessassetRepairFormView').modal('show');
                    } else if (this.userData.gtData.gtPwadmin.limitRepairToCurrGtype === 'T' && (data.gtype != this.userData.gtData.gtype || data.stockRoom != this.userData.gtData.stockRoom)) {
                        this.warningMessage = this.vari[0].CANNOT_ACCESS_ASSET_TYPE_AND_STOCK_ROOM_COMBINATION;
                        this.warningMessOkClickAction = () => {
                            setTimeout(() => {
                                $('#repairAssetNumber').focus();
                            }, 100);
                        };
                        angular.element('#warningMessassetRepairFormView').modal('show');
                    } else {
                        this.record.gtype = data.gtype;
                    }
                } else {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_ASSET_NUMBER;
                    this.warningMessOkClickAction = () => {
                        setTimeout(() => {
                            $('#repairAssetNumber').focus();
                        }, 100);
                    };
                    angular.element('#warningMessassetRepairFormView').modal('show');
                }
            });
        }
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }
    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        this.record.loginid = rowData[0].loginId;
        this.recordEdited();
    }
    openWorkOrderFindForm() {
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }
    selectWorkOrderFind(rowData) {
        angular.element('#WorkOrderFind').modal('hide');
        this.record.workOrder = rowData.workOrder;
        this.recordEdited();
    }
    openCategoryCodeFindForm() {
        angular.element('#categoryCodeQuery').modal('show');
        openCategoryCodeFindForm(this, false, "CA");
    }
    categoryCodeFindFormGridClickOK(rowData) {
        angular.element('#categoryCodeQuery').modal('hide');
        this.record.categoryCode = rowData.category;
        this.recordEdited();
    }
    openPoNumberFindForm() {
        angular.element('#poNumberQuery').modal('show');
        openPoNumberFindForm(this);
    }

    poNumberFindFormGridClickOK(rows) {
        angular.element('#poNumberQuery').modal('hide');
        this.record.purchaseOrder = rows[0].poNumber;
        this.recordEdited();
    }

    openToolNumberFindForm() {
        angular.element('#assetNumberQuery').modal('show');
        let gtData = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "calStandard":   false,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "readOnly":      this.userData.gtData.gtPwadmin.limitRepairToCurrGtype === 'T'
        };
        openAssetNumberFindForm(this, false, gtData, null);
    }

    assetNumberFindFormGridClickOK(rows) {
        angular.element('#assetNumberQuery').modal('hide');
        if (rows && rows.length > 0 && rows[0]) {
            this.record.toolNum = rows[0].toolNum;
            this.record.gtype = rows[0].gtype;
            this.recordEdited();
        }
    }

    commentAttachmentSaveEvent(attachment) {
        this.recordEdited();
        this.record.attachmentGrp = attachment;
    }
    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if (action) {
            action();
        }
    }
    recordEdited() {
        this.domain.saveDataDisable = false;
        this.domain.recordEdited = true;
    }

    updateDateFormatsToJSFormat(selfRef) {
        selfRef.record.repairStartDate = selfRef.frmtDateToDate(selfRef.record.repairStartDate);
        selfRef.record.repairEndDate = selfRef.frmtDateToDate(selfRef.record.repairEndDate);
    }

    saveDataAsset(record, warningAccepted = [], contDespiteFails = false) {
        if (this.record.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.record.workOrder);
        }
        let params = {
            "isNew":                     this.domain.newRecord,
            //isNew: false,
            "businessUnit":              this.userData.businessUnit,
            "toolNum":                   this.record.toolNum,
            "repairStartDate":           this.dateToFrmtDate(this.record.repairStartDate),
            "repairHrs":                 this.record.repairHrs,
            "repairEndDate":             this.dateToFrmtDate(this.record.repairEndDate),
            "repairCost":                this.record.repairCost,
            "repairCode":                this.record.repairCode,
            "loginid":                   this.record.loginid,
            "repairMtsn":                this.record.repairMtsn,
            "ncsn":                      this.record.ncsn,
            "repairedBy":                this.record.repairedBy,
            "repairSn":                  this.record.repairSn,
            "workOrder":                 this.record.workOrder,
            "attachmentGrp":             this.record.attachmentGrp,
            "gtype":                     this.record.gtype,
            "replaceByToolNum":          this.record.replaceByToolNum,
            "purchaseOrder":             this.record.purchaseOrder,
            "ncRequired":                this.record.ncRequired,
            "replaceAction":             this.record.replaceAction,
            "isCommentModified":         this.record.isCommentModified == "T" ? "T" : "F",
            "commentText":               this.record.commentText,
            "stockRoom":                 this.userData.gtData.stockRoom,
            "warningAccepted":           warningAccepted,
            "continueWithoutValidation": contDespiteFails,
        };

        this.saveUpdateAssetRepair(params)
            .then(data => {
                $log.info('saveUpdateAssetRepair: ', data);
                this.allowNavigationOnSaveButtonEnabled = false;
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessassetRepairFormView').modal('show');
                } else if (!this.objectIsEmpty(data.failsList)) {
                    this.validateAssetRepairServerSide(data.failsList);
                } else {
                    if (this.domain.newRecord == true) {
                        this.domain.originalGridData.push(data.gtrepair);
                        this.domain.currentGridResults.push(data.gtrepair);
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.findIndex(row => row.repairSn == this.domain.currentSelectedRecord.repairSn && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
                        if (index != -1) {
                            this.domain.originalGridData[index] = data.gtrepair;
                        }
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = data.gtrepair;
                    }
                    this.domain.currentSelectedRecord = data.gtrepair;
                    this.record = angular.copy(this.domain.currentSelectedRecord);
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
                }
            });
    }

    saveUpdateAssetRepair(params) {
        return this.dataService.saveUpdateAssetRepair(params).then(result => result.data);
    }

    getRepairCodeList() {
        if (!this.domain.repairCodeListFormatted || angular.equals(this.domain.repairCodeListFormatted, {})) {
            let params = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit,
            };
            this.listRepair( params )
                .then( data => {
                    $log.info( 'listRepair: ', data );
                    if ( !data.message ) {
                        this.domain.repairCodeList = data.gtRepairCdList;
                        this.domain.repairCodeListFormatted = {};
                        this.domain.repairCodeList.forEach(elem => this.domain.repairCodeListFormatted[elem.repairCode] = elem.repairCode + " - " + elem.repairDesc);
                        this.domain.repairCodeListFormatted = Object.fromEntries(Object.entries(this.domain.repairCodeListFormatted).sort(([ , a ], [ , b ]) => {
                            if (this.isNullOrEmpty(a)) {
                                return 1;
                            } else if (this.isNullOrEmpty(b)) {
                                return -1;
                            } else {
                                return a.localeCompare(b);
                            }
                        }));
                    }
                } );
        }
    }

    listRepair( params ) {
        return this.dataService.listRepair(params).then(result => result.data);
    }

    getCommentsText() {
        let memoTextReqDto = {
            "moduleType":   "GT",
            "rStatus":      "A",
            "mtsn":         this.record.repairMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            this.dataService.getMemoText(memoTextReqDto)
                .then(data => {
                    if (data && data.data && data.data.text !== null && data.data.text !== "") {
                        this.record.commentText = data.data.text;
                    }
                });
        } else {
            this.record.commentText = '';
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.record.isCommentModified = "T";
                    self.recordEdited();
                }
            });
        };
        editorConfig.readOnly = 'vm.isDisabled()';
        editorConfig.bindingOptions = {
            "value":    'vm.record.commentText',
            "readOnly": 'vm.isDisabled()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    generateNcStart(record) {
        if (record.toolNum) {
            let params = {
                "toolNum":      record.toolNum,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getGTMasterRecord(params).then(data => {
                if (data.data) {
                    this.record.commRefNum = data.data.commRefNum;
                    this.record.partNumber = data.data.partNumber;
                }
            });
        }
        this.domain.recordToSave = this.record;
        let propertyMap = {
            "ncPn":         "partNumber",
            "ncToolNum":    "toolNum",
            "gtCommRefNum": "commRefNum",
            "modLinkSn":    "repairSn",
            "ncLotQty":     "1",
            "ncQtyNc":      "1",
            "ncQtyInsp":    "0"
        };

        let evaluations = [];
        if (evaluations.length == 0) {
            evaluations.push({
                "letter":     'A',
                "defectCode": "",
                "ncDesc":     ""
            });
        }
        if (evaluations.length == 1) {
            evaluations[0].letter = 'A';
        }

        let params = {
            "parentRecord":                record, //Object from where you want to copy data to NC identification
            "parentLines":                 evaluations, //Object(s) from where you want to copy data to NC Discrepancy
            "propertyMap":                 propertyMap, //Map which map properties of two module
            "currentModule":               'GT', //Module in which you are currently in
            //letterFieldName: 'ncLetter',    //Filled name of letter eg: ncLetter, chLetter
            "allowLetterSelect":           false, //If you want to create CA using multiple letter then true, else false
            "defaultLine":                 evaluations[0], //allowLetterSelect is false than set the current line as default line
            "serialList":                  null,
            "ncDataField":                 'ncsn', //ncsn or ncnumber in defaultLine/serialList
            "isSerialized":                false,
            "lotControlled":               false,
            "selectLinesNotSerialNumbers": true,
            "screenName":                  "GT_REPAIR"
        };
        openLinkedNcCreationPrompt(this, params);
    }

    navigateToNc (record) {
        if (record && record.ncsn) {
            this.$state.go("app.nonconformance.ncidentification", { "ncsn": record.ncsn, "stateToReturn": this.$state.current.name });
        }
    }

    updateRecordAndSave(ncsn) {
        this.record.ncsn = ncsn;
        this.saveDataAsset();
    }

    isDisabled() {
        return this.domain.viewOnly || (!this.domain.currentSelectedRecord && !this.domain.newRecord);
    }

    validateAssetRepairServerSide(fails) {
        let mapFieldToTools = [];
        let preventList = [];
        this.fieldLabels = {
            "workOrder": this.vari[0].WORK_ORDER,
        };

        for (let field in fails) {
            if (fails[field] == this.enums.VALIDATION_TYPE.VALIDATION || fails[field] == this.enums.VALIDATION_TYPE.NULL_ALLOW) {
                if (!preventList.includes(field)) {
                    preventList.push(field);
                }
                continue;
            }
            mapFieldToTools.push(field);
        }

        if (preventList.length) {
            let message = this.getVariMessage('ENTER_VALID_VARIABLE');
            message = message.replace('%1%', preventList.map(field => this.fieldLabels[field]).join(', '));
            this.domain.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            this.doFocus(preventList[0]);
        } else if (mapFieldToTools.length) {
            let failList = mapFieldToTools;
            this.showNextWarningMessage(0, failList);
        }
    }

    doFocus (id) {
        if ( id ) { //set focus for validation.
            $( '#' + id).focus();
        }
    }

    ncRequiredChanged() {
        this.recordEdited();
        if (this.record.ncRequired == 'T') {
            this.allowNavigationOnSaveButtonEnabled = true;
        } else {
            this.allowNavigationOnSaveButtonEnabled = false;
        }
    }

    showNextWarningMessage(index, failList, acceptedWarnings = []) {
        if (index == failList.length) {
            this.saveDataAsset(this.record, acceptedWarnings, true);
            return;
        }
        let field = failList[index];
        let message = "";
        message = this.getVariMessage('YES_NO_VARIABLE');
        message = message.replace('%1%', this.fieldLabels[field]);

        this.domain.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                acceptedWarnings.push(field);
                this.showNextWarningMessage(index + 1, failList,  acceptedWarnings);
            } else {
                this.doFocus(failList[0]);
            }
        });
    }
}

export default assetRepairFormViewController;

