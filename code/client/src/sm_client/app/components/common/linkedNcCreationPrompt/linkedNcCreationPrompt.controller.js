// LINT_TAG E3E9DDA1E52574B14EAFE4750D0AA0E02D7F3910B9020175A9FD8E5E3D64D2F
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridDoubleClick } from '../../grid/grid.controller';
var parentScope = {};
var componentScope;

class LinkedNcCreationPromptController {
    constructor($stateParams, $state, $q, $scope, dataService, $timeout) {
        this.name = 'linkedNcCreationPrompt';
        this.$timeout = $timeout;
        this.dataService = dataService;
        this.$state = $state;
        this.$q = $q;
        this.dataSegmentListGridContainer = 'dataSegmentListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.ncTypeGridContainerLinkedNc = 'ncTypeGridContainerLinkedNc';
        this.letterDataGridContainer = 'serialListDataGridContainer';
        this.letterDataGridConfig = this.getLetterDataGridConfig();
        componentScope = this;
        let ids = [
            '#ncTypeModal',
            '#warningMessLinedNcCreate',
            '#letterSelectForNc'
        ];
        for (let id of ids) {
            $(id).find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
            $(id).find('.modal-dialog').draggable({ "handle": '.modal-header' });
            $(id).on('show.bs.modal', function () {
                $(this).find('.modal-body').css({
                    'max-height': '100%'
                });
            });
            $(id).on('shown.bs.modal', function () {
                $(document).off('focusin.modal');
            });
        }
    }

    setup( params ) {
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs(this.vari);
        this.parentLines = params.parentLines;
        this.serialList = params.serialList;
        this.ncDataField = params.ncDataField;
        this.parentModule = params.currentModule;
        this.letterFieldName = params.letterFieldName;
        this.parentRecord = params.parentRecord;
        this.propertyMap = params.propertyMap;
        this.allowLetterSelect = params.allowLetterSelect;
        this.defaultLine = params.defaultLine;
        this.isSerialized = params.isSerialized;
        this.lotControlled = params.lotControlled;
        this.selectLinesNotSerialNumbers = params.selectLinesNotSerialNumbers;
        this.selectedFailedCriteria = params.selectedFailedCriteria;
        this.transactionList = params.transactionList;
        this.screenName = params.screenName;
        this.isFromSfe = params.isFromSfe;
        this.moduleFk = params.moduleFk;
        this.moduleRev = params.moduleRev;
        this.moduleSn = params.moduleSn;
        this.screenNameforCustomData = params.screenNameforCustomData;
        this.moduleName = params.moduleName;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    createNc() {
        if (this.allowLetterSelect) {
            this.lettersForCreateNCListData = [];
            if (this.serialList && this.serialList.length > 0) {
                for (let i = 0; i < this.serialList.length; i++) {
                    if (!this.serialList[i][this.ncDataField]) { //TODO
                        this.lettersForCreateNCListData.push(this.serialList[i]);
                    }
                }
            }
            if (this.lettersForCreateNCListData.length > 1) {
                //view Multi select letter modal
                angular.element('#letterSelectForNc').modal('show');
                let gridInstance = getGridInstance(this.letterDataGridContainer);
                if (!gridInstance.columnOption(this.letterFieldName)) {
                    let newColumn = {
                        "alignment": 'center',
                        "dataField": this.letterFieldName,
                        "caption":   this.vari[0].LETTER
                    };
                    var columns = gridInstance.option("columns");
                    columns.push(newColumn);
                    gridInstance.refresh();
                }
            } else if (this.lettersForCreateNCListData.length == 1) {
                this.selectedLetters = this.lettersForCreateNCListData;
                this.initNC();
            } else {
                this.warningMessage = this.vari[0].LINKED_NC_ALREADY_EXIST;
                angular.element('#warningMessLinedNcCreate').modal('show');
            }
        } else if (this.serialList) {
            for (let serial of this.serialList) {
                if (serial[this.ncDataField]) {
                    this.warningMessage = this.vari[0].LINKED_NC_ALREADY_EXIST;
                    angular.element('#warningMessLinedNcCreate').modal('show');
                    return;
                }
            }
            this.selectedLetters = this.selectLinesNotSerialNumbers ? this.parentLines : this.serialList;
            this.initNC();
        } else {
            if (this.defaultLine[this.ncDataField]) {
                this.warningMessage = this.vari[0].LINKED_NC_ALREADY_EXIST;
                angular.element('#warningMessLinedNcCreate').modal('show');
            } else {
                let selectedLetter = [];
                selectedLetter.push(this.defaultLine);
                this.selectedLetters = selectedLetter;
                this.initNC();
            }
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

    insertLetterForNC() {
        let rows = this.getSelectedRow();
        if (rows) {
            this.selectedLetters = rows;
            this.initNC();
        }
        angular.element('#letterSelectForNc').modal('hide');
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.letterDataGridContainer);
        return rows;
    }

    initNC() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "modLinkFrom":  this.parentModule
        };
        if (this.parentModule == "SN" && this.screenName == "TRACEABLE_ELEMENT_TRANSACTIONS") {
            params.typeSrClass = "P";
        }
        this.dataService.getNcTypeList(params).then(data => {
            $log.info('Received: ', data);
            data = data.data;
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessLinedNcCreate').modal('show');
            } else {
                this.ncTypeListGridData = data.ncTypeList;
                if (this.parentModule == "SN" && this.isFromSfe) {
                    this.ncTypeListGridData = data.ncTypeList.filter(function(obj) {
                        if (obj.appliesToSfeSn == 'T') {
                            return obj;
                        }
                    });
                }
                if (this.ncTypeListGridData.length > 1) {
                    angular.element('#ncTypeModal').modal('show');
                } else if (this.ncTypeListGridData.length == 1) {
                    this.createNcWithNcType(this.ncTypeListGridData[0]);
                } else {
                    this.warningMessage = this.vari[0].NO_TYPES_AVAILABLE;
                    angular.element('#warningMessLinedNcCreate').modal('show');
                }
            }
        });
    }

    selectedNcType() {
        let rows = getGridInstance(this.ncTypeGridContainerLinkedNc).getSelectedRowsData();
        if (rows.length > 0) {
            this.createNcWithNcType(rows[0]);
        }
        angular.element('#ncTypeModal').modal('hide');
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
            "screenName":   this.screenNameforCustomData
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
        this.customElementsData = [];
        let deferred = this.$q.defer();
        //No need to call if there are no custom elements in screen
        if (this.parentRecord && this.customDataDivArray && this.customDataDivArray.length > 0) {
            if (this.moduleName == "CH" && this.parentRecord.chsn) {
                let params = {
                    "elementId":    this.customDataDivArray,
                    "chsn":         this.parentRecord.chsn,
                    "screenName":   this.screenNameforCustomData,
                    "businessUnit": this.parentRecord.businessUnit ? this.parentRecord.businessUnit : ""
                };
                return this.dataService.getSavedCustomElementDataForCh(params).then(data => {
                    let message = data.data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#warningMessLinedNcCreate').modal('show');
                    } else {
                        if (data.data.customElementsData) {
                            this.customElementsData = data.data.customElementsData;
                        }
                    }
                });
            } else if (this.moduleName == "RI" && this.parentRecord.risn) {
                let params = {
                    "elementId":    this.customDataDivArray,
                    "risn":         this.parentRecord.risn,
                    "screenName":   this.screenNameforCustomData,
                    "businessUnit": this.parentRecord.businessUnit ? this.parentRecord.businessUnit : ""
                };
                return this.dataService.getSavedCustomElementDataForRi(params).then(data => {
                    let message = data.data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#warningMessLinedNcCreate').modal('show');
                    } else {
                        if (data.data.customElementsData) {
                            this.customElementsData = data.data.customElementsData;
                        }
                    }
                });
            } else if (this.moduleName == "DM" && this.parentRecord.dmsn) {
                let params = {
                    "elementId":    this.customDataDivArray,
                    "dmsn":         this.parentRecord.dmsn,
                    "screenName":   this.screenNameforCustomData,
                    "businessUnit": this.parentRecord.businessUnit ? this.parentRecord.businessUnit : ""
                };
                return this.dataService.getSavedCustomElementDataForDM(params).then(data => {
                    let message = data.data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#warningMessLinedNcCreate').modal('show');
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
            "moduleType":    "NC",
            "businessUnit":  this.userData.businessUnit,
            "attachmentGrp": 0
        };

        customDataFromAttachSettings.businessUnit = element.businessUnit;
        customDataFromAttachSettings.moduleType = moduleType || "NC";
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

    createNcWithNcType(ncType) {
        if (this.parentModule == 'SN' && this.screenName == "TRACEABLE_ELEMENT_TRANSACTIONS") {
            if (ncType.forceSerialUse == 'T' && this.parentRecord.workOrder) {
                if (!this.parentRecord.serialnum) {
                    this.warningMessage = this.vari[0].NC_REQUIRES_SERIAL_NUMBERS;
                    angular.element('#warningMessLinedNcCreate').modal('show');
                    return;
                }
            }
        }

        this.memoTextCall = 0;
        this.ncTypeStandDiscrepancyText = "";
        this.attachmentGrp = 0;
        this.attachmentGrpBU = "";

        this.loadCustomElements().then(() => {
            this.loadCustomElementsData().then(() => {
                this.saveCustomElementsAttachment().then(() => {
                    //Return if no parentRecordSelected
                    let ncRecordParams = {
                        "loginId":                 this.userData.loginId,
                        "isLotControlled":         this.lotControlled,
                        "isNcCreating":            true,
                        "isNcUpdating":            false,
                        "userAcceptedAllWarnings": true,
                        "isSerialized":            this.isSerialized,
                        "businessUnit":            this.userData.businessUnit,
                        "ncsn":                    0,
                        "nonconformance":          {
                            "ncType":               ncType.typeCode,
                            "typeRev":              ncType.typeRev,
                            "ncStatus":             'NEW',
                            "businessUnit":         this.userData.businessUnit,
                            "ncNcnumber":           this.parentRecord.ncsn, //This is valid only if NC is created from NC
                            "ncRecNum":             this.parentRecord[this.propertyMap.ncRecNum] ? this.parentRecord[this.propertyMap.ncRecNum] : '',
                            "ncPn":                 this.parentRecord[this.propertyMap.ncPn] ? this.parentRecord[this.propertyMap.ncPn] : '',
                            "ncPnRev":              this.parentRecord[this.propertyMap.ncPnRev] ? this.parentRecord[this.propertyMap.ncPnRev] : '',
                            "partDescription":      this.parentRecord[this.propertyMap.partDescription] ? this.parentRecord[this.propertyMap.partDescription] : '',
                            "ncSupplier":           this.parentRecord[this.propertyMap.ncSupplier] ? this.parentRecord[this.propertyMap.ncSupplier] : '',
                            "siteCode":             this.parentRecord[this.propertyMap.siteCode] ? this.parentRecord[this.propertyMap.siteCode] : '',
                            "workOrder":            this.parentRecord[this.propertyMap.workOrder] ? this.parentRecord[this.propertyMap.workOrder] : '',
                            "ncCommodity":          this.parentRecord[this.propertyMap.ncCommodity] ? this.parentRecord[this.propertyMap.ncCommodity] : '',
                            "ncContract":           this.parentRecord[this.propertyMap.ncContract] ? this.parentRecord[this.propertyMap.ncContract] : '',
                            "ncModelNumber":        this.parentRecord[this.propertyMap.ncModelNumber] ? this.parentRecord[this.propertyMap.ncModelNumber] : '',
                            "ncProject":            this.parentRecord[this.propertyMap.ncProject] ? this.parentRecord[this.propertyMap.ncProject] : '',
                            "ncPo":                 this.parentRecord[this.propertyMap.ncPo] ? this.parentRecord[this.propertyMap.ncPo] : '',
                            "ncQtyNc":              this.parentRecord[this.propertyMap.ncQtyNc] ? this.parentRecord[this.propertyMap.ncQtyNc] : 1,
                            "ncLotQty":             this.parentRecord[this.propertyMap.ncLotQty] ? this.parentRecord[this.propertyMap.ncLotQty] : 1,
                            "ncQtyInsp":            this.parentRecord[this.propertyMap.ncQtyInsp] ? this.parentRecord[this.propertyMap.ncQtyInsp] : 1,
                            "ncLn":                 this.parentRecord[this.propertyMap.ncLn] ? this.parentRecord[this.propertyMap.ncLn] : 0, //PO Line Number
                            "releaseNum":           this.parentRecord[this.propertyMap.releaseNum] ? this.parentRecord[this.propertyMap.releaseNum] : 0,
                            "mslLevel":             this.parentRecord[this.propertyMap.mslLevel] ? this.parentRecord[this.propertyMap.mslLevel] : '',
                            "ncPartCriticality":    this.parentRecord[this.propertyMap.ncPartCriticality] ? this.parentRecord[this.propertyMap.ncPartCriticality] : '',
                            "ncPriority":           this.parentRecord[this.propertyMap.ncPriority] ? this.parentRecord[this.propertyMap.ncPriority] : '',
                            "modLinkFrom":          this.parentModule,
                            "modLinkSn":            this.parentRecord[this.propertyMap.modLinkSn] ? this.parentRecord[this.propertyMap.modLinkSn] : 0,
                            "ncWhoResp":            this.userData.loginId,
                            "ncLocation":           this.parentRecord[this.propertyMap.ncLocation] ? this.parentRecord[this.propertyMap.ncLocation] : '',
                            "ncFactoryCode":        this.parentRecord[this.propertyMap.ncFactoryCode] ? this.parentRecord[this.propertyMap.ncFactoryCode] : '',
                            "fracasIdentifier":     this.parentRecord[this.propertyMap.fracasIdentifier] ? this.parentRecord[this.propertyMap.fracasIdentifier] : '',
                            "ncProgramcode":        this.parentRecord[this.propertyMap.ncProgramCode] ? this.parentRecord[this.propertyMap.ncProgramCode] : '',
                            "ncSummary":            this.parentRecord[this.propertyMap.ncSummary] ? this.parentRecord[this.propertyMap.ncSummary] : '',
                            "ncBuyer":              this.parentRecord[this.propertyMap.ncBuyer] ? this.parentRecord[this.propertyMap.ncBuyer] : '',
                            "ncSupPn":              this.parentRecord[this.propertyMap.ncSupPn] ? this.parentRecord[this.propertyMap.ncSupPn] : '',
                            "mfgPartNumber":        this.parentRecord[this.propertyMap.mfgPartNumber] ? this.parentRecord[this.propertyMap.mfgPartNumber] : '',
                            "ncDrawNum":            this.parentRecord[this.propertyMap.ncDrawNum] ? this.parentRecord[this.propertyMap.ncDrawNum] : '',
                            "ncDrawRev":            this.parentRecord[this.propertyMap.ncDrawRev] ? this.parentRecord[this.propertyMap.ncDrawRev] : '',
                            "workCenter":           this.parentRecord[this.propertyMap.workCenter] ? this.parentRecord[this.propertyMap.workCenter] : '',
                            "planner":              this.parentRecord[this.propertyMap.planner] ? this.parentRecord[this.propertyMap.planner] : '',
                            "lotNumber":            this.parentRecord[this.propertyMap.lotNumber] ? this.parentRecord[this.propertyMap.lotNumber] : '',
                            "productGroup":         this.parentRecord[this.propertyMap.productGroup] ? this.parentRecord[this.propertyMap.productGroup] : '',
                            "productSubgroup":      this.parentRecord[this.propertyMap.productSubgroup] ? this.parentRecord[this.propertyMap.productSubgroup] : '',
                            "customerNumber":       this.parentRecord[this.propertyMap.customerNumber] ? this.parentRecord[this.propertyMap.customerNumber] : '',
                            "salesOrderNumber":     this.parentRecord[this.propertyMap.salesOrderNumber] ? this.parentRecord[this.propertyMap.salesOrderNumber] : '',
                            "salesOrderLineNumber": this.parentRecord[this.propertyMap.salesOrderLineNumber] ? this.parentRecord[this.propertyMap.salesOrderLineNumber] : '',
                            "workSupervisor":       this.parentRecord[this.propertyMap.workSupervisor] ? this.parentRecord[this.propertyMap.workSupervisor] : '',
                            "operationCode":        this.parentRecord[this.propertyMap.stepOrder] ? this.parentRecord[this.propertyMap.operationCode] : '',
                            "stepOrder":            this.parentRecord[this.propertyMap.operationCode] ? this.parentRecord[this.propertyMap.stepOrder] : '',
                            "stepOrderSub":         this.parentRecord[this.propertyMap.stepOrderSub] ? this.parentRecord[this.propertyMap.stepOrderSub] : '',
                            "ncToolNum":            this.parentRecord[this.propertyMap.ncToolNum] ? this.parentRecord[this.propertyMap.ncToolNum] : '',
                            "gtCommRefNum":         this.parentRecord[this.propertyMap.gtCommRefNum] ? this.parentRecord[this.propertyMap.gtCommRefNum] : '',
                            "ncToolDesc":           this.parentRecord[this.propertyMap.ncToolDesc] ? this.parentRecord[this.propertyMap.ncToolDesc] : ''
                        },
                        "serialMaster":       this.isSerialized || this.lotControlled  ? this.generateSerialList() : [],
                        "customElementsData": this.customElementsData || [],
                        "fromModuleName":     this.moduleName,
                        "hasFlowOverData":    true
                    };

                    if (this.parentModule == 'GT' && this.screenName == "GT_REPAIR") {
                        if (ncType.activateGtFieldSection == 'F' ) {
                            ncRecordParams.nonconformance.ncToolNum =  '';
                            ncRecordParams.nonconformance.gtCommRefNum = '';
                        }
                    }

                    if (ncType.discrepancyDesc && this.memoTextCall == 0) {
                        this.handleDefaultDiscrepanyDesc(ncType.discrepancyDesc).then(() => {
                            for (let index = 0; index < this.parentLines.length; index++) {
                                if (this.isNullOrEmpty(this.parentLines[index].ncDesc)) {
                                    this.parentLines[index].ncDesc = this.ncTypeStandDiscrepancyText;
                                    if (this.attachmentGrp > 0 ) {
                                        this.parentLines[index].attachmentGrp = this.attachmentGrp;
                                        this.parentLines[index].businessUnit = this.attachmentGrpBU;
                                    }
                                }
                            }
                            this.createNcWithNcTypeRouting(ncType, ncRecordParams);
                        });
                    } else {
                        this.createNcWithNcTypeRouting(ncType, ncRecordParams);
                    }
                });
            });
        });
    }

    handleDefaultDiscrepanyDesc( discrepancyDesc ) {
        let params = {
            "shortDesc":    discrepancyDesc,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };

        return this.dataService.getStandardDispositionList(params)
            .then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessLinedNcCreate').modal('show');
                } else {
                    let dispositionDataListGridData = data.data.dispositionRecordList;
                    this.attachmentGrp = dispositionDataListGridData[0].attachmentGrp;
                    this.attachmentGrpBU = dispositionDataListGridData[0].businessUnit;
                    return this.getStandardDispoMemoText(dispositionDataListGridData[0])
                        .then(()=>{
                            this.memoTextCall = this.memoTextCall + 1;
                        });
                }
            });
    }

    getStandardDispoMemoText ( selectedRowData ) {
        $log.info( 'getStandardTextMemo()', angular.toJson( selectedRowData ) );
        let standardDispoMemoReqDto = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standDispMtsn,
            "businessUnit": selectedRowData.businessUnit
        };

        let memoTextPromise = Promise.resolve();
        if ( standardDispoMemoReqDto.mtsn != null && standardDispoMemoReqDto.mtsn != 0 ) {
            memoTextPromise = this.dataService.getMemo( standardDispoMemoReqDto )
                .then( data => {
                    this.ncTypeStandDiscrepancyText = data.data.text;
                } );
        } else {
            this.ncTypeStandDiscrepancyText = '';
        }
        return memoTextPromise;
    }

    createNcWithNcTypeRouting(ncType, ncRecordParams) {
        let ncDataInfo = {
            "ncRecordParams":              ncRecordParams,
            "parentLines":                 this.parentLines,
            "selectedLetters":             this.selectedLetters,
            "letterFieldName":             this.letterFieldName,
            "selectLinesNotSerialNumbers": this.selectLinesNotSerialNumbers,
            "selectedFailedCriteria":      this.selectedFailedCriteria,
            "parentRecord":                this.parentRecord,
            "transactionList":             this.transactionList
        };

        if (this.parentModule == 'RI') {
            //For RI
            this.$timeout(() => {
                this.$state.go('app.nonconformance.ncidentification', { "ncType": ncType, "stateToReturn": this.$state.current.name, "fromModule": "RI", "ncDataInfo": ncDataInfo, "isCreateFromOtherMod": true  });
            }, 0);
        } else if (this.parentModule == 'GT' && this.screenName == "GT_REPAIR") {
            //For GT REPAIR
            this.$timeout(() => {
                this.$state.go('app.nonconformance.ncidentification', { "ncType": ncType, "stateToReturn": this.$state.current.name, "fromModule": "GT_REPAIR", "ncDataInfo": ncDataInfo, "isCreateFromOtherMod": true  });
            }, 0);
        } else if (this.parentModule == 'GT' && this.screenName == "GT_PROCESS") {
            //For GT REPAIR
            this.$timeout(() => {
                this.$state.go('app.nonconformance.ncidentification', { "ncType": ncType, "stateToReturn": this.$state.current.name, "fromModule": "GT_PROCESS", "ncDataInfo": ncDataInfo, "isCreateFromOtherMod": true  });
            }, 0);
        } else if (this.parentModule == 'DM') {
            //For DM
            this.$timeout(() => {
                this.$state.go('app.nonconformance.ncidentification', { "ncType": ncType, "stateToReturn": this.$state.current.name, "fromModule": "DM", "ncDataInfo": ncDataInfo, "isCreateFromOtherMod": true  });
            }, 0);
        } else if (this.parentModule == 'SN' && this.screenName == "TRACEABLE_ELEMENT_TRANSACTIONS") {
            //For SN
            this.$timeout(() => {
                this.$state.go('app.nonconformance.ncidentification', { "ncType": ncType, "stateToReturn": this.$state.current.name, "fromModule": "SN", "ncDataInfo": ncDataInfo, "isCreateFromOtherMod": true  });
            }, 0);
        } else {
            //TODO - Need to handle other module similar to RI
            this.dataService.saveNcIdentification(ncRecordParams).then(data => {
                $log.info("saveNcIdentification result: ", data);
                data = data.data;
                if (!data.message && data.nonconformance && data.nonconformance.ncsn) {
                    this.handleCreatedNcRecord(data.nonconformance);
                } else {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    if (this.warningMessage) {
                        angular.element('#warningMessLinedNcCreate').modal('show');
                    } else {
                        this.warningMessage = this.vari[0].UNABLE_TO_CREATE_NC_DUE_TO_UNKNOWN_ERROR;
                        angular.element('#warningMessLinedNcCreate').modal('show');
                    }
                }
            });
        }
    }

    generateSerialList() {
        let serialMaster = [];
        if (!this.selectLinesNotSerialNumbers) {
            if (this.selectedLetters) {
                for (let j = 0; j < this.selectedLetters.length; j++) {
                    let serialMasterRecord = {
                        "businessUnit": this.userData.businessUnit,
                        "quantity":     this.serialList[j].qtySn ? this.serialList[j].qtySn : 1,
                        "serialNumber": this.serialList[j].sn,
                        "dateCode":     this.serialList[j].dateCode,
                        "heatCode":     this.serialList[j].heatCode,
                        "lotCode":      this.serialList[j].lotCode,
                        "traceCode":    this.serialList[j].traceCode,
                    };
                    if (this.parentModule == 'RI') {
                        serialMasterRecord.modLinkTransactSn = this.serialList[j].riTransactSn;
                        serialMasterRecord.modLinkFrom = this.parentModule;
                    }
                    serialMaster.push(serialMasterRecord);
                }
            }
        } else {
            for (let j = 0; j < this.serialList.length; j++) {
                let serialMasterRecord = {
                    "businessUnit": this.userData.businessUnit,
                    "quantity":     this.serialList[j].qtySn ? this.serialList[j].qtySn : 1,
                    "serialNumber": this.serialList[j].sn,
                    "dateCode":     this.serialList[j].dateCode,
                    "heatCode":     this.serialList[j].heatCode,
                    "lotCode":      this.serialList[j].lotCode,
                    "traceCode":    this.serialList[j].traceCode,
                };
                if (this.parentModule == 'RI') {
                    serialMasterRecord.modLinkTransactSn = this.serialList[j].riTransactSn;
                    serialMasterRecord.modLinkFrom = this.parentModule;
                }
                serialMaster.push(serialMasterRecord);
            }
        }
        return serialMaster;
    }

    handleCreatedNcRecord(ncRecord) {
        this.ncLineList = [];
        for (let j = 0; j < this.parentLines.length; j++) {
            if (this.selectLinesNotSerialNumbers ||
               (this.selectedLetters[0] && this.parentLines[j][this.letterFieldName] == this.selectedLetters[0][this.letterFieldName])) {
                this.ncLineList.push(this.getNcLineItem(ncRecord.ncsn, j, this.userData.businessUnit,
                    this.parentLines[j].processCode, this.parentLines[j].defectLocation, this.parentLines[j].defectCode,
                    this.parentLines[j].ncDesc, this.parentLines[j].ncInvestigation)); //TODO
            }
        }
        if (this.ncLineList.length > 0) {
            let param_B = {
                "ncLineList":   this.ncLineList,
                "ncsn":         ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            return this.dataService.saveNcDiscrepancy(param_B)
                .then(data1 => {
                    data1 = data1.data;
                    $log.info('Received: ', data1);
                    let message = data1.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        }
                        angular.element('#warningMessLinedNcCreate').modal('show');
                    } else {
                        parentScope.createLinkedNcCallback(ncRecord, this.selectedLetters);
                    }
                });
        } else {
            parentScope.createLinkedNcCallback(ncRecord, this.selectedLetters);
        }
    }

    getNcTypeListGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        let self = this;
        gridConfig.columns = self.getNcTypeListGridColumns(self.vari[0]);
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
                    this.selectedNcType();
                }
            }
        };
        return gridConfig;
    }

    getNcTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   lang.NC_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.NC_TYPE_DESCRIPTION
            }
        ];
        return columns;
    }

    getNcLineItem(ncsn, currentNumber, businessUnit, processCode, defectLocation, defectCode, ncDesc, ncInvestigation) {
        let ncLineItem = {
            "attachmentGrp":              0,
            "attachmentGrpInvestigation": 0,
            "businessUnit":               businessUnit,
            "canumber":                   "",
            "causeCode":                  "",
            "causeCodeDescription":       "",
            "childDocNcsn":               0,
            "complainCode":               "",
            "defectCode":                 defectCode ? defectCode : '',
            "defectCodeDescription":      "",
            "defectLocation":             defectLocation ? defectLocation : '',
            "defectQty":                  0,
            "detailTaskPlanReq":          "F",
            "dispPn":                     "",
            "dispPnSn":                   "",
            "disposition":                "",
            "investigationMtsn":          0,
            "isAttachmentRevised":        "F",
            "isInvestAttachmentRevised":  "F",
            "isInvestTextRevised":        ncInvestigation ? 'T' : 'F',
            "isLetterDeleted":            "F",
            "isPopupRevised":             "F",
            "isTextRevised":              ncDesc ? 'T' : 'F',
            "lineQty":                    0,
            "loginid":                    null,
            "modLinkFrom":                null,
            "modLinkSn":                  0,
            "ncDesc":                     ncDesc ? ncDesc : '',
            "ncInvestigation":            ncInvestigation ? ncInvestigation : '',
            "ncLetter":                   this.getLetterFromNumber(currentNumber),
            "ncLetterOrd":                0,
            "nclineMtsn":                 0,
            "ncsn":                       ncsn,
            "ndate":                      null,
            "popupComplete":              "F",
            "preDispCodeDescription":     "",
            "processCode":                processCode ? processCode : '',
            "processCodeDescription":     "",
            "referenceDesignator":        null,
            "revision":                   1
        };
        return ncLineItem;
    }

    getLetterDataGridColumns ( lang, letterFieldName ) {
        let columns = [
            // {
            //     "alignment": 'center',
            //     "dataField": letterFieldName? letterFieldName : 'letter',
            //     "caption":   lang.LETTER
            // },
            {
                "alignment": 'center',
                "dataField": 'sn',
                "caption":   lang.SERIAL_NUMBER
            }
        ];
        return columns;
    }

    getLetterFromNumber(currentNumber) {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    cancelBeforeCreate() {
        if (parentScope.cancelCreationUnlock) {
            parentScope.cancelCreationUnlock(parentScope);
        }
    }
}

export function openLinkedNcCreationPrompt( pageScope, params ) {
    parentScope = pageScope;
    if (componentScope) {
        componentScope.setup( params );
        componentScope.createNc();
    }
}

export default LinkedNcCreationPromptController;
