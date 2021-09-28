// LINT_TAG B9EB986C5989AE4D7584F1831A4A92729B4A09F076A98FC0BB92BBCC911B9C76
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridDoubleClick } from '../../grid/grid.controller';
var parentScope = {};
var componentScope;

class LinkedCaCreationPromptController {
    constructor($stateParams, $state, $q, $scope, dataService, $timeout) {
        this.name = 'linkedCaCreationPrompt';
        this.$timeout = $timeout;
        this.dataService = dataService;
        this.$state = $state;
        this.$scope = $scope;
        this.$q = $q;
        this.dataSegmentListGridContainer = 'dataSegmentListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.caTypeGridContainerLinkedCa = 'caTypeGridContainerLinkedCa';
        this.letterDataGridContainer = 'letterDataGridContainer';
        componentScope = this;
        let ids = [
            '#caTypeModal',
            '#warningMessLinedCaCreate',
            '#letterSelectForCa'
        ];
        for (let id of ids) {
            $(id).find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
            $(id).find('.modal-dialog').draggable({ "handle": '.modal-header' });
            $(id).on('show.bs.modal', function () {
                $(this).find('.modal-body').css({
                    'max-height': '100%'
                });
            });
        }
        this.caTypeDiscrpancyLoaded = false;
        this.initAttachmentBars();
    }

    initAttachmentBars () {
        this.discrepancyAttachSettings = {
            "moduleType":    "CA",
            "businessUnit":  this.userData.businessUnit,
            "attachmentGrp": 0
        };
        this.standardTextAttachSettings = {
            "moduleType":    "G",
            "businessUnit":  "",
            "attachmentGrp": 0
        };
    }

    setup( params ) {
        this.caTypeListGridConfig = this.getCaTypeListGridConfigs(this.vari);
        this.parentLines = params.parentLines;
        this.parentModule = params.currentModule;
        this.letterFieldName = params.letterFieldName;
        this.parentRecord = params.parentRecord;
        this.propertyMap = params.propertyMap;
        this.allowLetterSelect = params.allowLetterSelect;
        this.defaultLine = params.defaultLine;
        this.caDataField = params.caDataField;
        this.moduleFk = params.moduleFk;
        this.moduleRev = params.moduleRev;
        this.moduleName = params.moduleName;
        this.moduleSn = params.moduleSn;
        this.screenName = params.screenName;
        this.skipLetterSelection = params.skipLetterSelection;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    createCa() {
        if (this.allowLetterSelect) {
            this.lettersForCreateCAListData = [];
            if (this.parentLines && this.parentLines.length > 0) {
                this.letterDataGridConfig = this.getLetterDataGridConfig();
                for (let i = 0; i < this.parentLines.length; i++) {
                    if (!this.parentLines[i][this.caDataField]) {    //TODO
                        this.lettersForCreateCAListData.push(this.parentLines[i]);
                    }
                }
            }
            if (this.lettersForCreateCAListData.length > 0) {
                //view Multi select letter modal
                if (!this.skipLetterSelection) {
                    angular.element('#letterSelectForCa').modal('show');
                    setTimeout(() => {
                        this.$scope.$apply();
                        getGridInstance(this.letterDataGridContainer).refresh();
                    }, 100);
                } else {
                    this.selectedLetters = this.lettersForCreateCAListData.slice();
                    this.initCA();
                }
            }
        } else {
            let selectedLetter = [];
            selectedLetter.push(this.defaultLine);
            this.selectedLetters = selectedLetter;
            this.initCA();
        }
    }

    getLetterDataGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getLetterDataGridColumns(this.vari[0], this.letterFieldName);
        gridConfig.selection = {
            "mode": "multiple"
        };
        return gridConfig;
    }

    insertLetterForCA() {
        let rows = this.getSelectedRow();
        if (rows && rows.length > 0) {
            angular.element('#letterSelectForCa').modal('hide');
            this.selectedLetters = rows;
            this.initCA();
        } else {
            this.warningMessage = this.vari[0].AT_LEAST_ONE_ROW;
            angular.element('#warningMessLinedCaCreate').modal('show');
        }
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.letterDataGridContainer);
        return rows;
    }

    isNcLikeModule(module) {
        return module == 'NC' || module == 'FME' || module == 'RSK' || module == 'CM';
    }

    initCA() {
        let prom;
        if (this.isNcLikeModule(this.parentModule)) {
            let promise1;
            if (this.parentModule == 'NC') {
                promise1 = this.initNc();
            } else if (this.parentModule == 'FME') {
                promise1 = this.initFme();
            } else if (this.parentModule == 'RSK') {
                promise1 = this.initRsk();
            } else if (this.parentModule == 'CM') {
                promise1 = this.initCm();
            }

            prom = promise1.then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.vari[0][data.message] ? this.vari[0][data.message] : data.message, this.enums.MESSAGE_DIALOG_BOX);
                } else {
                    let intersect = [];
                    if (data.caRelation && data.caRelation.length > 0 && data.caTypeList && data.caTypeList.length > 0) {
                        if (this.parentModule == 'RSK') {
                            data.caRelation = data.caRelation.filter(relation => relation.riskImpact == this.parentRecord.maxRiskImpact);
                        }
                        for (let i = 0 ; i < data.caRelation.length ; i++ ) {
                            let res = data.caTypeList.find( item => {
                                return item.type == data.caRelation[i].type;
                            });
                            if (res) {
                                intersect.push(res);
                            }
                        }
                    } else {
                        intersect = data.caTypeList;
                    }
                    this.caTypeListGridData = intersect;
                }
            });
        } else {
            prom = this.nonNC().then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessLinedCaCreate').modal('show');
                } else {
                    this.caTypeListGridData = data.caTypes;
                }
            });
        }
        prom.then(() => {
            if (this.caTypeListGridData.length > 1) {
                angular.element('#caTypeModal').modal('show');
            } else if (this.caTypeListGridData.length == 1) {
                this.createCaWithCaType(this.caTypeListGridData[0]);
            } else {
                this.warningMessage = this.vari[0].NO_TYPES_AVAILABLE;
                angular.element('#warningMessLinedCaCreate').modal('show');
            }
        });
    }

    initNc() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "ncType":       this.parentRecord.ncType
        };
        return this.dataService.getNcTypeCaRelation(params).then(result => result.data);
    }

    initFme() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "fmeType":      this.parentRecord.fmeType,
            "fmeTypeRev":   this.moduleRev
        };
        return this.dataService.getFmeTypeCaRelation(params).then(result => result.data);
    }

    initRsk() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rskType":      this.parentRecord.rskType,
            "rskTypeRev":   this.moduleRev
        };
        return this.dataService.getRskTypeCaRelation(params).then(result => result.data);
    }

    initCm() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "cmType":       this.parentRecord.cmType,
            "typeRev":      this.moduleRev
        };
        return this.dataService.getCmTypeCaRelation(params).then(result => result.data);
    }

    nonNC() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };
        return this.dataService.getCaTypesListForSpc(params).then(result => result.data);
    }

    selectedCaType() {
        let rows = getGridInstance(this.caTypeGridContainerLinkedCa).getSelectedRowsData();
        if (rows.length > 0) {
            angular.element("#caTypeModal").modal("hide");
            this.createCaWithCaType(rows[0]);
        }
    }

    /**Load custom element in screen */
    loadCustomElements() {
        let deferred = this.$q.defer();
        let params = {
            "moduleFk":     this.moduleFk,
            "moduleRev":    this.moduleRev,
            "moduleSn":     this.moduleSn,
            "businessUnit": this.parentRecord ? this.parentRecord.businessUnit : "",
            "moduleName":   this.moduleName,
            "screenName":   this.screenName
        };
        // this.customDataCaptureView = [];
        this.customElements = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.dataService.getAllCustomElements(params).then(data => {
                let message = data.message;
                if (!message) {
                    this.customDataDivArray = [];
                    if (data.data.elements && data.data.elements.length > 0) {
                        this.customElements = data.data.elements;
                        for (let i = 0; i < data.data.elements.length; i++) {
                            if (data.data.elements[i].canFlowOver == "T") {
                                this.customDataDivArray.push(data.data.elements[i].elementId);
                            }
                        }
                    }
                }
            });
        } else {
            deferred.resolve([]);
            return deferred.promise;
        }
    }

    loadCustomElementsData() {
        this.customElementsData = {};
        let deferred = this.$q.defer();
        //No need to call if there are no custom elements in screen
        if (this.parentRecord && this.customDataDivArray && this.customDataDivArray.length > 0) {
            if (this.moduleName == "NC" && this.parentRecord.ncsn) {
                let params = {
                    "elementId":    this.customDataDivArray,
                    "ncsn":         this.parentRecord.ncsn,
                    "screenName":   this.screenName,
                    "businessUnit": this.parentRecord ? this.parentRecord.businessUnit : ""
                };
                return this.dataService.getSavedCustomElementDataForNc(params).then(data => {
                    let message = data.data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#warningMessLinedCaCreate').modal('show');
                    } else {
                        if (data.data.customElementsData) {
                            this.customElementsData = data.data.customElementsData;
                        }
                    }
                });
            } else if (this.moduleName == "CH" && this.parentRecord.chsn) {
                let params = {
                    "elementId":    this.customDataDivArray,
                    "chsn":         this.parentRecord.chsn,
                    "screenName":   this.screenName,
                    "businessUnit": this.parentRecord ? this.parentRecord.businessUnit : ""
                };
                return this.dataService.getSavedCustomElementDataForCh(params).then(data => {
                    let message = data.data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#warningMessLinedCaCreate').modal('show');
                    } else {
                        if (data.data.customElementsData) {
                            this.customElementsData = data.data.customElementsData;
                        }
                    }
                });
            } else {
                deferred.resolve([]);
                return deferred.promise;
            }
        } else {
            deferred.resolve([]);
            return deferred.promise;
        }
    }

    saveCustomElementsAttachment() {
        let deferred = this.$q.defer();
        if (this.customElementsData && this.customElementsData.length > 0) {
            let processPromiseList = [];
            for (let index = 0; index < this.customElementsData.length; index++) {
                this.attachmentGrp = 0;
                if (this.customElementsData[index].attachmentGrp > 0) {
                    let promise = this.copyAttachmentGrpFrmCustomData(this.customElementsData[index], this.moduleName).then(()=>{
                        this.customElementsData[index].attachmentGrp = this.attachmentGrp;
                    });
                    processPromiseList.push(promise);
                }
            }
            Promise.all(processPromiseList).then(()=>{
                deferred.resolve([]);
            });
            return deferred.promise;
        } else {
            deferred.resolve([]);
            return deferred.promise;
        }
    }

    copyAttachmentGrpFrmCustomData (element, moduleType) {
        let customDataFromAttachSettings  = {
            "moduleType":    "G",
            "businessUnit":  "",
            "attachmentGrp": 0
        };
        let customDataToAttachSettings = {
            "moduleType":    "CA",
            "businessUnit":  this.userData.businessUnit,
            "attachmentGrp": 0
        };

        customDataFromAttachSettings.businessUnit = element.businessUnit;
        customDataFromAttachSettings.moduleType = moduleType || "CA";
        customDataFromAttachSettings.attachmentGrp = element.attachmentGrp || 0;

        let responsePromise = Promise.resolve();
        if ( customDataFromAttachSettings.attachmentGrp != 0 ) {
            let copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = customDataFromAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = customDataFromAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = customDataFromAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = customDataToAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = customDataToAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = customDataToAttachSettings.attachmentGrp;

            responsePromise = this.dataService.copyAttachments( copyAttachmentsDTO )
                .then( result => {
                    this.attachmentGrp = result.data;
                } );
        }
        return responsePromise;
    }

    createCaWithCaType(caType) {
        this.loadCustomElements().then(() => {
            this.loadCustomElementsData().then(() => {
                this.saveCustomElementsAttachment().then(() => {
                //Return if no parentRecordSelected
                    let modLinkNum;
                    switch (this.parentModule) {
                        case 'NC':
                            modLinkNum = this.parentRecord.ncnumber;
                            break;
                        case 'FME':
                            modLinkNum = this.parentRecord.fmenumber;
                            break;
                        case 'RSK':
                            modLinkNum = this.parentRecord.rsknumber;
                            break;
                        case 'CH':
                            modLinkNum = this.parentRecord.chnumber;
                            break;
                        case 'CM':
                            modLinkNum = this.parentRecord.cmnumber;
                            break;
                        default:
                            modLinkNum = "";
                    }
                    let params = {
                        "loginId":                 this.userData.loginId,
                        "isCaCreating":            true,
                        "isCaUpdating":            false,
                        "isCaDeleting":            false,
                        "userAcceptedAllWarnings": true,
                        "businessUnit":            this.userData.businessUnit,
                        "correct":                 {
                            "caType":               caType.type,
                            "typeRev":              caType.typeRev,
                            "caStatus":             'NEW',
                            "businessUnit":         this.userData.businessUnit,
                            "caNcnumber":           this.parentRecord.ncsn, //This is valid only if CA is created from NC
                            "caPn":                 this.parentRecord[this.propertyMap.caPn] ? this.parentRecord[this.propertyMap.caPn] : '',
                            "caPnRev":              this.parentRecord[this.propertyMap.caPnRev] ? this.parentRecord[this.propertyMap.caPnRev] : '',
                            "partDescription":      this.parentRecord[this.propertyMap.partDescription] ? this.parentRecord[this.propertyMap.partDescription] : '',
                            "caSupplier":           this.parentRecord[this.propertyMap.caSupplier] ? this.parentRecord[this.propertyMap.caSupplier] : '',
                            "siteCode":             this.parentRecord[this.propertyMap.siteCode] ? this.parentRecord[this.propertyMap.siteCode] : '',
                            "workOrder":            this.parentRecord[this.propertyMap.workOrder] ? this.parentRecord[this.propertyMap.workOrder] : '',
                            "caCommodity":          this.parentRecord[this.propertyMap.caCommodity] ? this.parentRecord[this.propertyMap.caCommodity] : '',
                            "caContract":           this.parentRecord[this.propertyMap.caContract] ? this.parentRecord[this.propertyMap.caContract] : '',
                            "caModelNumber":        this.parentRecord[this.propertyMap.caModelNumber] ? this.parentRecord[this.propertyMap.caModelNumber] : '',
                            "caProject":            this.parentRecord[this.propertyMap.caProject] ? this.parentRecord[this.propertyMap.caProject] : '',
                            "caPo":                 this.parentRecord[this.propertyMap.caPo] ? this.parentRecord[this.propertyMap.caPo] : '',
                            "caQtyNc":              this.parentRecord[this.propertyMap.caQtyNc] ? this.parentRecord[this.propertyMap.caQtyNc] : 0,
                            "caLotQty":             this.parentRecord[this.propertyMap.caLotQty] ? this.parentRecord[this.propertyMap.caLotQty] : 0,
                            "caQtyInsp":            this.parentRecord[this.propertyMap.caQtyInsp] ? this.parentRecord[this.propertyMap.caQtyInsp] : 0,
                            "caLn":                 this.parentRecord[this.propertyMap.caLn] ? this.parentRecord[this.propertyMap.caLn] : 0, //PO Line Number
                            "releaseNum":           this.parentRecord[this.propertyMap.releaseNum] ? this.parentRecord[this.propertyMap.releaseNum] : 0,
                            "mslLevel":             this.parentRecord[this.propertyMap.mslLevel] ? this.parentRecord[this.propertyMap.mslLevel] : '',
                            "caPartCriticality":    this.parentRecord[this.propertyMap.caPartCriticality] ? this.parentRecord[this.propertyMap.caPartCriticality] : '',
                            "caPriority":           this.parentRecord[this.propertyMap.caPriority] ? this.parentRecord[this.propertyMap.caPriority] : '',
                            "modLinkFrom":          this.parentModule,
                            "modLinkSn":            this.parentRecord[this.propertyMap.modLinkSn] ? this.parentRecord[this.propertyMap.modLinkSn] : 0,
                            "caWhoResp":            this.userData.loginId,
                            "caLocation":           this.parentRecord[this.propertyMap.caLocation] ? this.parentRecord[this.propertyMap.caLocation] : '',
                            "caFactoryCode":        this.parentRecord[this.propertyMap.caFactoryCode] ? this.parentRecord[this.propertyMap.caFactoryCode] : '',
                            "fracasIdentifier":     this.parentRecord[this.propertyMap.fracasIdentifier] ? this.parentRecord[this.propertyMap.fracasIdentifier] : '',
                            "caProgramcode":        this.parentRecord[this.propertyMap.caProgramCode] ? this.parentRecord[this.propertyMap.caProgramCode] : '',
                            "caSummary":            this.parentRecord[this.propertyMap.caSummary] ? this.parentRecord[this.propertyMap.caSummary] : '',
                            "caBuyer":              this.parentRecord[this.propertyMap.caBuyer] ? this.parentRecord[this.propertyMap.caBuyer] : '',
                            "caSupPn":              this.parentRecord[this.propertyMap.caSupPn] ? this.parentRecord[this.propertyMap.caSupPn] : '',
                            "mfgPartNumber":        this.parentRecord[this.propertyMap.mfgPartNumber] ? this.parentRecord[this.propertyMap.mfgPartNumber] : '',
                            "caDrawNum":            this.parentRecord[this.propertyMap.caDrawNum] ? this.parentRecord[this.propertyMap.caDrawNum] : '',
                            "caDrawRev":            this.parentRecord[this.propertyMap.caDrawRev] ? this.parentRecord[this.propertyMap.caDrawRev] : '',
                            "workCenter":           this.parentRecord[this.propertyMap.workCenter] ? this.parentRecord[this.propertyMap.workCenter] : '',
                            "planner":              this.parentRecord[this.propertyMap.planner] ? this.parentRecord[this.propertyMap.planner] : '',
                            "lotNumber":            this.parentRecord[this.propertyMap.lotNumber] ? this.parentRecord[this.propertyMap.lotNumber] : '',
                            "productGroup":         this.parentRecord[this.propertyMap.productGroup] ? this.parentRecord[this.propertyMap.productGroup] : '',
                            "productSubgroup":      this.parentRecord[this.propertyMap.productSubgroup] ? this.parentRecord[this.propertyMap.productSubgroup] : '',
                            "customerNumber":       this.parentRecord[this.propertyMap.customerNumber] ? this.parentRecord[this.propertyMap.customerNumber] : '',
                            "salesOrderNumber":     this.parentRecord[this.propertyMap.salesOrderNumber] ? this.parentRecord[this.propertyMap.salesOrderNumber] : '',
                            "salesOrderLineNumber": this.parentRecord[this.propertyMap.salesOrderLineNumber] ? this.parentRecord[this.propertyMap.salesOrderLineNumber] : '',
                            "workSupervisor":       this.parentRecord[this.propertyMap.workSupervisor] ? this.parentRecord[this.propertyMap.workSupervisor] : '',
                        },
                        "followupText":         '',
                        "effectivenessText":    '',
                        "dateExtendedComments": '',
                        "modLinkNum":           modLinkNum,
                        "screenName":           this.screenName,
                        "moduleSn":             this.moduleSn,
                        "fromModuleName":       this.moduleName,
                        "customElementsData":   this.customElementsData
                    };

                    this.attachmentGrp = 0;
                    this.descriptionText = "";
                    if (caType.caTypeExt.discrepancyDesc) {
                        let processPromises = [];
                        for (let index = 0; index < this.parentLines.length; index++) {
                            if (this.shouldLoadDefaultDiscrepancyData(this.parentLines[index])) {
                                let promise = this.handleDefaultDiscrepanyData(caType).then(()=>{
                                    this.parentLines[index].loadDefaultDiscrepancyDesc = true;
                                    this.parentLines[index].discrepSourceMtsn = this.discrepSourceMtsn;
                                    this.parentLines[index].discrepSourceBU = this.userData.businessUnit;
                                    this.parentLines[index].discrepSourceModule = this.discrepSourceModule;
                                    this.parentLines[index].defaultAttachmentGrp = this.attachmentGrp;
                                });
                                processPromises.push(promise);
                            } else if (this.checkNcLine(this.parentLines[index])
                                || this.checkDescriptionFromOtherModules(this.parentLines[index])) {
                                this.attachmentGrp = 0;
                                let promise = this.setAttachmentDataFromOtherModule(this.parentLines[index], this.parentModule).then(()=>{
                                    this.parentLines[index].defaultAttachmentGrp = this.attachmentGrp;
                                });
                                processPromises.push(promise);
                            }
                        }
                        Promise.all(processPromises).then(()=>{
                            this.processCreateCaWithCaType (caType, params);
                        });
                    } else {
                        this.processCreateCaWithCaType (caType, params);
                    }
                });
            });
        });
    }

    setAttachmentDataFromOtherModule (lineData, moduleType) {
        let currentLine = { ...lineData, "moduleType": moduleType };
        this.setStandardTextAttachSettings(currentLine);
        return this.copyAttachmentGrpFrmStandTextToDiscrepancy();
    }

    processCreateCaWithCaType (caType, params) {
        let caDataInfo = {
            "caRecordParams":  params,
            "parentLines":     this.parentLines,
            "selectedLetters": this.selectedLetters,
            "letterFieldName": this.letterFieldName,
            "parentRecord":    this.parentRecord
        };

        this.$timeout(() => {
            this.$state.go('app.correctiveaction.caidentification', { "caType": caType, "caReturnState": this.$state.current.name, "fromModule": this.parentModule, "caDataInfo": caDataInfo, "isCreateFromOtherMod": true  });
        }, 0);
        // this.dataService.saveCaIdentification(params).then(data => {
        //     data = data.data;
        //     if (data.isSuccess) {
        //         this.handleCreatedCaRecord(data.caRecord, caType);
        //     } else {
        //         this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
        //         if (this.warningMessage) {
        //             angular.element('#warningMessLinedCaCreate').modal('show');
        //         }
        //     }
        // });
    }

    shouldLoadDefaultDiscrepancyData (lineData) {
        return !((lineData.discrepMtsn && lineData.discrepMtsn > 0) || (lineData.discrepSourceMtsn && lineData.discrepSourceMtsn > 0) || this.checkNcLine(lineData) || this.checkDescriptionFromOtherModules(lineData));
    }

    checkNcLine (lineData) {
        return lineData.nclineMtsn && lineData.nclineMtsn > 0;
    }

    checkDescriptionFromOtherModules(lineData) {
        return lodash.get(lineData, "discrepSourceMtsn", 0) > 0;
    }

    handleDefaultDiscrepanyData (caType) {
        let discrepancyPromise = Promise.resolve();
        if (!this.caTypeDiscrpancyLoaded) {
            this.caTypeDiscrpancyLoaded = true;
            discrepancyPromise = this.getDefaultDiscrepanyDescData(caType)
                .then((discrepancyDescData)=>{
                    this.discrepSourceMtsn = discrepancyDescData.standMessMtsn || discrepancyDescData.standardTextMtsn;
                    this.setStandardTextAttachSettings(discrepancyDescData);
                    return this.copyAttachmentGrpFrmStandTextToDiscrepancy();
                });
        }
        return discrepancyPromise;
    }

    getDefaultDiscrepanyDescData (caType) {
        let discrepancyDesc = caType.caTypeExt.discrepancyDesc;
        let discrepancyDescTable = caType.caTypeExt.discrepancyDescTable;
        if (discrepancyDescTable == 'CaStdLines') {
            return this.getMessagenumFromCaStdLines (caType, discrepancyDesc);
        } else if (discrepancyDescTable == 'GStandardText') {
            return this.getMessagenumFromGStandardText (discrepancyDesc);
        }
    }

    getMessagenumFromCaStdLines (caType, discrepancyDesc) {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "caType":         caType.type,
            "useCaToStdText": caType.useCaToStdText,
            "messagenum":     discrepancyDesc
        };

        return this.dataService.getStandardText( params )
            .then( result => {
                let data = result.data;
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return {};
                } else {
                    this.discrepSourceModule = "CA";
                    return { ...data.standardTexts[0], "moduleType": this.discrepSourceModule } || {};
                }
            } );
    }

    getMessagenumFromGStandardText (discrepancyDesc) {
        let params = {
            "standardText": {
                "appliesToCaDiscrepancy": 'T',
                "businessUnit":           this.userData.businessUnit,
                "RStatus":                'A',
                "shortDesc":              discrepancyDesc
            },
            "businessUnit": this.userData.businessUnit,
            "rStatus":      'A'
        };

        return this.dataService.getStandardTextList( params )
            .then( result => {
                let data = result.data;
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return {};
                } else {
                    this.discrepSourceModule = "G";
                    return { ...data.standardTextList[0], "moduleType": this.discrepSourceModule } || {};
                }
            } );
    }

    setStandardTextAttachSettings (selectedRowData) {
        this.standardTextAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardTextAttachSettings.moduleType = selectedRowData.moduleType || "CA";
        this.standardTextAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    }

    copyAttachmentGrpFrmStandTextToDiscrepancy () {
        let responsePromise = Promise.resolve();
        if ( this.standardTextAttachSettings.attachmentGrp != 0 ) {
            let copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardTextAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardTextAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardTextAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.discrepancyAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.discrepancyAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp;

            responsePromise = this.dataService.copyAttachments( copyAttachmentsDTO )
                .then( result => {
                    this.attachmentGrp = result.data;
                } );
        }
        return responsePromise;
    }

    // handleCreatedCaRecord(caRecord, caType) {
    //     let self = this;
    //     let param_A = {
    //         "casn":         caRecord.casn,
    //         "businessUnit": this.userData.businessUnit,
    //         "loginId":      this.userData.loginId,
    //         "isCaViewOnly": false
    //     };
    //     this.dataService.getCaRecord(param_A).then(data => {
    //         data = data.data;
    //         if (data.message) {
    //             this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
    //             angular.element('#warningMessLinedCaCreate').modal('show');
    //             // this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //         } else {
    //             $log.info('getCaRecord', data);
    //             this.caLineDList = [];
    //             for (let j = 0; j < this.parentLines.length; j++) {
    //                 for (let i = 0; i < this.selectedLetters.length; i++) {
    //                     if (this.parentLines[j][this.letterFieldName] == this.selectedLetters[i][this.letterFieldName]) {
    //                         // this.parentLines[j].canumber = data.caResults.canumber;
    //                         let calineD = this.getCaLineItem(caRecord.casn, i, this.userData.businessUnit, this.parentLines[j].processCode, this.parentLines[j].defectLocation, caType);
    //                         if ( this.parentLines[j].nclineMtsn && this.parentLines[j].nclineMtsn > 0) {
    //                             calineD.discrepSourceMtsn = this.parentLines[j].nclineMtsn;
    //                             calineD.discrepSourceBU = this.parentLines[j].businessUnit;
    //                             calineD.discrepSourceModule = this.parentModule;
    //                         }
    //                         this.caLineDList.push(calineD);
    //                     }
    //                 }
    //             }
    //             this.updateDataBasedOnCaType(caType).then(() => {
    //                 let param_B = {
    //                     "caLineDList":  this.caLineDList,
    //                     "casn":         caRecord.casn,
    //                     "businessUnit": this.userData.businessUnit,
    //                     "loginId":      this.userData.loginId
    //                 };
    //                 return this.dataService.saveCaDiscrepancy(param_B)
    //                     .then(data1 => {
    //                         data1 = data1.data;
    //                         $log.info('Received: ', data1);
    //                         let message = data1.message;
    //                         if (message) {
    //                             if (message.indexOf("exception") >= 0) {
    //                                 self.warningMessage = message;
    //                             } else {
    //                                 self.warningMessage = self.vari[0][message];
    //                             }
    //                             angular.element('#warningMessLinedCaCreate').modal('show');
    //                         } else {
    //                             parentScope.createLinkedCaCallback(data.caResults, self.selectedLetters);
    //                         }
    //                     });
    //             });
    //         }
    //     });
    // }

    getCaTypeListGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        let self = this;
        gridConfig.columns = self.getCaTypeListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, false);
                if (gridDoubleClick(e)) {
                    this.selectedCaType();
                }
            }
        };
        return gridConfig;
    }

    getCaTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.CA_TYPE_DESCRIPTION
            }
        ];
        return columns;
    }

    // getCaLineItem(casn, currentNumber, businessUnit, processCode, defectLocation, caType) {
    //     let caLineItem =
    //     {
    //         "casn":                       casn,
    //         "caLetter":                   this.getLetterFromNumber(currentNumber),
    //         "discrepMtsn":                0,
    //         "revisedBy":                  null,
    //         "revisedDate":                null,
    //         "popupComplete":              'F',
    //         "attachmentGrp":              0,
    //         "caCategory":                 '',
    //         "businessUnit":               businessUnit,
    //         "revision":                   1,
    //         "isTextRevised":              'F',
    //         "processCode":                processCode ? processCode : '',
    //         "caLetterOrd":                0,
    //         "isPopupRevised":             'F',
    //         "isAttachmentRevised":        'F',
    //         "eraImplemented":             'F',
    //         "eraPerformedBy":             '',
    //         "dateEraComplete":            null,
    //         "eraMtsn":                    0,
    //         "eraAttachmentGrp":           0,
    //         "isEraTextRevised":           'F',
    //         "isEraAttachmentRevised":     'F',
    //         "containImplemented":         'F',
    //         "containPerformedBy":         '',
    //         "dateContainComplete":        null,
    //         "containMtsn":                0,
    //         "containAttachmentGrp":       0,
    //         "isContainTextRevised":       'F',
    //         "isContainAttachmentRevised": 'F',
    //         "d2ProblemDefined":           'F',
    //         "dateContainmentDue":         null,
    //         "isLetterDeleted":            'F',
    //         "defectLocation":             defectLocation ? defectLocation : '',
    //         "riskCompleted":              'F',
    //         "riskCompletedBy":            '',
    //         "dateRiskCompleted":          null,
    //         "riskMtsn":                   0,
    //         "riskAttachmentGrp":          0,
    //         "isRiskTextRevised":          'F',
    //         "isRiskAttachmentRevised":    'F',
    //         "riskAssessmentLevel":        ''
    //     };
    //     return caLineItem;
    // }

    // updateDataBasedOnCaType(caType) {
    //     let defer = $.Deferred();

    //     this.dataService.getCurrentDBTime().then(data => {
    //         data = data.data;
    //         if (data.currentDate) {
    //             if (caType.defaultContainDays) {
    //                 let params = {
    //                     "businessUnit": this.userData.businessUnit,
    //                     "indexDate":    data.currentDate,
    //                     "offset":       caType.defaultContainDays
    //                 };
    //                 this.dataService.getNextDateInRange( params )
    //                     .then( data => {
    //                         data = data.data;
    //                         this.updateContainementDate(data.nextDateInRange);
    //                         defer.resolve();
    //                     } );
    //             } else {
    //                 this.updateContainementDate(data.currentDate);
    //                 defer.resolve();
    //             }
    //         } else {
    //             defer.resolve();
    //         }
    //     });
    //     return defer.promise();
    // }

    // updateContainementDate(dateContainmentDue) {
    //     for (let i = 0; i < this.caLineDList.length; i++) {
    //         this.caLineDList[i].dateContainmentDue = dateContainmentDue;
    //     }
    // }

    getLetterDataGridColumns ( lang, letterFieldName ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": letterFieldName,
                "caption":   lang.LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'lineQty',
                "caption":   lang.QTY
            },
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang.CA
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.STATUS
            }
        ];
        return columns;
    }

    // getLetterFromNumber(currentNumber) {
    //     if (currentNumber < 0) {
    //         return '';
    //     }
    //     let firstLetter = '';
    //     let secondLetter = '';
    //     if (currentNumber / 26 < 1) {
    //         firstLetter = '';
    //     } else {
    //         firstLetter = String.fromCharCode((currentNumber / 26) + 64);
    //     }
    //     secondLetter = String.fromCharCode((currentNumber % 26) + 65);
    //     return firstLetter + secondLetter;
    // }

    cancelBeforeCreate() {
        if (parentScope.cancelCreationUnlock) {
            parentScope.cancelCreationUnlock(parentScope);
        }
    }
}

export function openLinkedCaCreationPrompt( pageScope, params ) {
    parentScope = pageScope;
    componentScope.setup( params );
    componentScope.createCa();
}

export default LinkedCaCreationPromptController;
