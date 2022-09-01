// LINT_TAG 37A9594A2CFE4DB29DCF79B3F8B76027372A0C4530D991FE1270CC421D3F5367
'use strict';

import $log from 'hlog';
import IpMainController from '../ipMain.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCommodityFindForm } from '../../../common/commodityFindForm/commodityFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';
import { openProductGroupFindForm } from '../../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openProgramFindForm } from '../../../common/programFindForm/programFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openProjectFindForm } from '../../../common/projectFindForm/projectFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openContractFindForm } from '../../../common/contractFindForm/contractFindForm.controller';
import { openWorkCenterFindForm } from '../../../common/workCenterFind/workCenterFind.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openFracasIdentifierFindForm } from '../../../common/fracasIdentifierFindForm/fracasIdentifierFindForm.controller';
import { openPartCriticalityFindForm } from '../../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import GridController from '../../../grid/grid.controller';
import { openZoomMemoForm } from '../../../common/zoomMemoForm/zoomMemoForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';

class IpMainIdentController extends IpMainController {
    constructor(ipMainIdentService, dataService, $state, ipMainDomain, $stateParams, $q, $scope, $timeout, iptypeparamsdomain, $compile, messageDialogBoxService) {
        super('ipMainIdent', dataService, ipMainDomain, ipMainIdentService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.$compile = $compile;
        this.ipIdentService = ipMainIdentService;
        this.iptypeparamsdomain = iptypeparamsdomain;
        this.inspectionIdentProcessCodeGridContainer = "inspectionIdentProcessCodeGridContainer";
        this.activate();
        var self = this;
        $scope.$on('IP_RECORD_CHANGED', function() {
            self.getData();
        });
        $scope.$on('IP_RECORD_SAVE', function() {
            self.saveIpIdent();
        });
        $scope.$on('IP_RECORD_CREATE', function() {
            self.createNewIpSetup();
        });
        $scope.$on('IP_RECORD_CANCEL', function() {
            self.cancelIpIdent();
        });
        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "ipMainIdent tip:logout", event );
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
        if (this.domain.createIP) {
            this.createNewIpSetup();
        }
    }

    cleanup(eventType, event) {
        var doLogout = true;
        switch (eventType) {
            case "stateChange": {
                if (event) {
                    if (this.domain.recordEdited) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        break;
                    }
                }
                super.cleanup();
                doLogout = false;
                break;
            }
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    activate() {
        super.activate();
        if (!this.domain.createIP) {
            this.getData();
        }
    }

    createNewIpSetup() {
        this.domain.createIP = true;
        this.domain.recordEdited = true;
        this.setDataForNewRecord();
        this.getData();
    }

    setDataForNewRecord() {
        this.domain.inspectDetails.ipRec = {};
        this.domain.inspectDetails.ipRec.ipsn = 0;
        this.domain.inspectDetails.ipRec.revision = 0;
        this.domain.inspectDetails.ipRec.lotQty = 0;
        this.domain.inspectDetails.ipRec.reinspect = 'F';
        this.domain.inspectDetails.ipRec.qtyAccepted = 0;
        this.domain.inspectDetails.ipRec.qtyRejected = 0;
        this.domain.inspectDetails.ipRec.qtyMrb = 0;
        this.domain.inspectDetails.ipRec.inspStatus = 'W';
        this.domain.inspectDetails.ipRec.whoModified = this.userData.loginId;
        this.domain.inspectDetails.ipRec.startedBy = this.userData.loginId;
        this.domain.inspectDetails.ipRec.inspBy = this.userData.loginId;
        this.domain.inspectDetails.ipRec.businessUnit = this.userData.businessUnit;
        this.domain.inspectDetails.processCodeRel = [];
        this.domain.inspectDetails.ipRec.ipTypes = [];
        this.domain.inspectDetails.userAcceptedWarnings = [];
        this.domain.ipTypes.forEach(type => {
            this.domain.inspectDetails.ipRec.ipTypes.push({
                "id":   type.typeCode,
                "name": this.isNullOrEmptyString(type.typeDesc) ? type.typeCode : (type.typeCode + ' - ' + type.typeDesc)
            });
        });
        this.domain.inspectDetails.ipRec.ipTypes.sort((a, b) => (a.name > b.name) ? 1 : -1);
        if (this.userData.businessUnitObj.ipTypeCodeDefault) {
            this.domain.inspectDetails.ipRec.typeCode = this.userData.businessUnitObj.ipTypeCodeDefault;
            let ipType = this.getIPType(this.domain.inspectDetails.ipRec.typeCode);
            if (ipType) {
                this.domain.inspectDetails.ipRec.iptype = ipType.dfltNewInspType;
                this.domain.inspectDetails.ipRec.typeRev = ipType.typeRev;
            }
            this.domain.inspectDetails.ipTypeObj = ipType;
        }
    }

    getIPType(findType) {
        for (let i = 0; i < this.domain.ipTypes.length; i++) {
            if (this.domain.ipTypes[i].typeCode === findType) {
                return this.domain.ipTypes[i];
            }
        }
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    getData() {
        this.loadUILayout();
    }

    drilldownStartedBy() {
        this.viewInfoDrilldown(this.domain.inspectDetails.ipRec.startedBy, this.vari[0].STARTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownWorkSupervisor() {
        this.viewInfoDrilldown(this.domain.inspectDetails.ipRec.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    setScreenViewOnly() {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    findPlanner() {
        this.idSwitch = 'planner';
        openLoginIdFindForm(this);
        angular.element('#loginIdQuery').modal('show');
    }

    findStartBy() {
        this.idSwitch = 'started';
        openLoginIdFindForm(this);
        angular.element('#loginIdQuery').modal('show');
    }

    findSuper() {
        this.idSwitch = 'super';
        openLoginIdFindForm(this);
        angular.element('#loginIdQuery').modal('show');
    }

    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        switch (this.idSwitch) {
            case 'planner':
                this.domain.inspectDetails.ipRec.partPlanner = rowData[0].loginId;
                break;
            case 'super':
                this.domain.inspectDetails.ipRec.workSupervisor = rowData[0].loginId;
                break;
            case 'started':
                this.domain.inspectDetails.ipRec.startedBy = rowData[0].loginId;
                break;
            default:
        }
    }

    openPartFind() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(rowData) {
        angular.element('#partNumberQuery').modal('hide');
        this.domain.inspectDetails.ipRec.partNumber = rowData[0].partNumber;
        this.domain.inspectDetails.ipRec.partDesc = rowData[0].partDesc;
        this.domain.inspectDetails.ipRec.partRevision = rowData[0].partRevision;
        this.domain.inspectDetails.ipRec.partCriticalityCode = rowData[0].partCriticalityCode;
        this.autoFillProcessCodes();
        this.valChanged();
    }

    partSubLoad() {
        this.domain.inspectDetails.ipRec.partDesc = null;
        this.domain.inspectDetails.ipRec.partRevision = null;
        this.autoFillProcessCodes();
        this.getPartNumberData();
    }

    getPartNumberData() {
        if (this.domain.inspectDetails.ipRec.partNumber) {
            let params = {
                "partNumber":   this.domain.inspectDetails.ipRec.partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params).then( idata => {
                if ( idata.data.message ) {
                    self.messageDialogBoxService.show(idata.data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                    this.domain.part = null;
                } else {
                    this.domain.part = idata.data.itemMaster;
                    this.domain.inspectDetails.ipRec.partDesc = this.domain.part.partDesc ? this.domain.part.partDesc : null;
                    this.domain.inspectDetails.ipRec.partRevision = this.domain.part.partRevision ? this.domain.part.partRevision : null;
                }
            });
        }
    }

    openProgramFind() {
        let params = {};
        params.moduleType = 'IP';
        if (this.domain.inspectDetails.ipRec.contract) {
            params.contract = this.domain.inspectDetails.ipRec.contract;
        }
        if (this.domain.inspectDetails.ipRec.project) {
            params.project = this.domain.inspectDetails.ipRec.project;
        }
        openProgramFindForm(this, params);
        angular.element('#programQuery').modal('show');
    }

    programFindFormGridClickOK(rowData) {
        angular.element('#programQuery').modal('hide');
        this.domain.inspectDetails.ipRec.programCode = rowData[0].programCode;
        this.valChanged();
    }

    openCommodityFind() {
        openCommodityFindForm(this);
        angular.element('#commodityQuery').modal('show');
    }

    commodityFindFormGridClickOK(rowData) {
        angular.element('#commodityQuery').modal('hide');
        this.domain.inspectDetails.ipRec.commRefNum = rowData[0].commRefNum;
        this.valChanged();
    }

    openPartGroupFind() {
        openPartGroupFindForm(this);
        angular.element('#partGroupQuery').modal('show');
    }

    partGroupFindFormGridClickOK(rowData) {
        angular.element('#partGroupQuery').modal('hide');
        this.domain.inspectDetails.ipRec.partGroup = rowData[0].partGroup;
        this.valChanged();
    }

    openProdGroupFind() {
        openProductGroupFindForm(this);
        angular.element('#productGroupQuery').modal('show');
    }

    productGroupFindFormGridClickOK(rowData) {
        angular.element('#productGroupQuery').modal('hide');
        this.domain.inspectDetails.ipRec.productGroup = rowData[0].productGroup;
        this.valChanged();
    }

    openProdSubGroupFind() {
        openProductSubGroupFindForm(this);
        angular.element('#productSubGroupQuery').modal('show');
    }

    productSubGroupFindFormGridClickOK(rowData) {
        angular.element('#productSubGroupQuery').modal('hide');
        this.domain.inspectDetails.ipRec.productSubgroup = rowData[0].productSubgroup;
        this.valChanged();
    }

    openWorkOrderFind() {
        openWorkOrderFindForm(this);
        angular.element('#workOrderQuery').modal('show');
    }

    selectWorkOrderFind(rowData) {
        angular.element('#workOrderQuery').modal('hide');
        if (rowData) {
            this.setWorkOrderRelatedData(rowData);
            this.valChanged();
        }
    }

    setWorkOrderRelatedData(woRec) {
        this.domain.selectedWO = woRec;
        this.domain.inspectDetails.ipRec.workOrder = woRec.workOrder;
        this.domain.inspectDetails.ipRec.partNumber = woRec.partNumber;
        this.domain.inspectDetails.ipRec.partRevision = woRec.partRevision;
        this.domain.inspectDetails.ipRec.lotQty = woRec.orderQty;
        this.domain.inspectDetails.ipRec.project = woRec.project;
        this.domain.inspectDetails.ipRec.lotCode = woRec.lotCode;
        this.getPartNumberData();
    }

    openContractFind() {
        openContractFindForm(this, 'IP');
        angular.element('#contractQuery').modal('show');
    }

    contractFindFormGridClickOK(rowData) {
        angular.element('#contractQuery').modal('hide');
        this.domain.inspectDetails.ipRec.contract = rowData[0].contract;
        this.valChanged();
    }

    openProjectFind() {
        let params = {};
        params.programCode = this.domain.inspectDetails.ipRec.programCode;
        openProjectFindForm(this, params);
        angular.element('#projectQuery').modal('show');
    }

    projectFindFormGridClickOK(rowData) {
        angular.element('#projectQuery').modal('hide');
        this.domain.inspectDetails.ipRec.project = rowData[0].project;
        this.domain.inspectDetails.ipRec.contract = rowData[0].contract;
        this.domain.inspectDetails.ipRec.priority = rowData[0].priorityRating;
        this.domain.inspectDetails.ipRec.projectDesc = projectList[0].projectDesc;
        this.valChanged();
    }

    getProjectData() {
        if (!this.isNullOrEmpty(this.domain.inspectDetails.ipRec.project)) {
            let params = {
                "project":      this.domain.inspectDetails.ipRec.project,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let projectList = data.data.projectList;
                    if (projectList && projectList.length > 0) {
                        if (projectList[0].contract) {
                            this.domain.inspectDetails.ipRec.contract = projectList[0].contract;
                        }
                        this.domain.inspectDetails.ipRec.priority = projectList[0].priorityRating;
                        this.domain.inspectDetails.ipRec.projectDesc = projectList[0].projectDesc;
                    } else {
                        this.domain.inspectDetails.ipRec.priority = '';
                        this.domain.inspectDetails.ipRec.projectDesc = '';
                        this.domain.inspectDetails.ipRec.contract = '';
                    }
                }
            });
        }
    }

    openWorkCenterFind() {
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(rowData) {
        angular.element('#workCenterQuery').modal('hide');
        this.domain.inspectDetails.ipRec.workCenter = rowData.workCenter;
        this.valChanged();
    }

    openCustomerFind() {
        openCustomerFindForm(this, "IP");
        angular.element('#customerQuery').modal('show');
    }

    customerFindFormGridClickOK(rowData) {
        angular.element('#customerQuery').modal('hide');
        this.domain.inspectDetails.ipRec.customerNumber = rowData[0].customer;
        this.valChanged();
    }

    openSupplierFind() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(rowData) {
        angular.element('#customerQuery').modal('hide');
        this.domain.inspectDetails.ipRec.supplier = rowData.supplierNumber;
        this.valChanged();
    }

    openFracasIdentifierFind() {
        angular.element('#fracasIdentifierQuery').modal('show');
        openFracasIdentifierFindForm(this);
    }

    fracasIdentifierFindFormGridClickOK(rowData) {
        angular.element('#fracasIdentifierQuery').modal('hide');
        this.domain.inspectDetails.ipRec.fracasIdentifier = rowData[0].fracasIdentifier;
        this.valChanged();
    }

    openPartCriticalityForm() {
        openPartCriticalityFindForm(this);
    }

    partCriticalityFindFormGridClickOK(rowData) {
        angular.element('#partCriticalityQuery').modal('hide');
        this.domain.inspectDetails.ipRec.partCriticalityCode = rowData.partCriticalityCode;
        this.valChanged();
    }

    openOperationFind() {
        let findFormParams = {};
        findFormParams.appliesTo = [];
        if (this.myType && this.myType.filterOpcodeFindForm === 'T') {
            findFormParams.filterOpcodeFindForm = "T";
        }
        findFormParams.appliesTo.push("APPLIES_TO_IP");
        findFormParams.workOrder = this.domain.inspectDetails.ipRec.workOrder;
        openOperationFindForm(this, findFormParams);
        angular.element('#OperationFind').modal('show');
    }

    selectOperationFind(rowData) {
        angular.element('#OperationFind').modal('hide');
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.operationCode = rowData[0].operationCode;
            this.autoFillProcessCodes();
            this.valChanged();
        }
    }

    getOperationCodeData() {
        this.domain.inspectDetails.processCodeRel = [];
        let oparm = {
            "operation":    this.domain.inspectDetails.ipRec.operationCode,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getOperation(oparm).then( data => {
            if (data.data.message) {
                this.messageDialogBoxService(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.operation = data.data;
                this.autoFillProcessCodes();
            }
        });
    }

    operationCodeChanged() {
        this.populateStepSubStep();
    }

    populateStepSubStep() {
        if (!this.isNullOrEmpty(this.domain.inspectDetails.ipRec.workOrder) && !this.isNullOrEmpty(this.domain.inspectDetails.ipRec.operationCode)) {
            this.getStepSubStep().then(data => {
                if (data && data.length > 0) {
                    this.domain.inspectDetails.ipRec.stepOrder = data[0].stepOrder;
                    this.domain.inspectDetails.ipRec.stepOrderSub = data[0].stepOrderSub;
                }
            });
        }
    }

    getStepSubStep() {
        let params = {
            "workOrder":     this.domain.inspectDetails.ipRec.workOrder,
            "operationCode": this.domain.inspectDetails.ipRec.operationCode,
            "businessUnit":  this.userData.businessUnit,
        };
        return this.ipIdentService.findWorkOrderOperationStepsList(params).then(data =>{
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                return data.operationCodeList;
            }
        });
    }

    cancelIpIdent() {
        this.domain.inspectDetails = angular.copy(this.domain.origDetails);
        this.domain.recordEdited = false;
        this.domain.createIP = false;
        this.loadUILayout();
    }

    valChanged() {
        this.domain.recordEdited = true;
    }

    getInspectionIdentProcessCodeColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": "processCode",
                "caption":   lang.PROCESS_CODE,
            },
            {
                "alignment": "center",
                "dataField": "processDesc",
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": "center",
                "dataField": "processSpec",
                "caption":   lang.SPECIFICATION,
            },
            {
                "alignment": "center",
                "dataField": "customerApproval",
                "caption":   lang.CUSTOMER_APPROVAL_VARIFICATION,
            },
            {
                "alignment": "center",
                "dataField": "specialProcess",
                "caption":   lang.SPECIAL_PROCESS_SUPPLIER_CODE,
            },
            {
                "alignment": "center",
                "dataField": "whoModified",
                "caption":   lang.REVISED_BY,
            },
            {
                "alignment": "center",
                "dataField": "dateModified",
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
            }
        ];
    }

    inpspectionIdentProcessCodeModal() {
        if (this.domain.inspectDetails.processCodeRel.length == 0) {
            this.disableProcessCodeDelete = true;
        }
        angular.element('#inspectionIdentProcessCodeModal').modal('show');
        this.inspectionIdentProcessCodeGridConfig = this.getInspectionIdentProcessCodeConfig(this);
    }

    getInspectionIdentProcessCodeConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getInspectionIdentProcessCodeColumns(this.vari[0]);
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'virtual',
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowRemoved = (e) => {
            $log.info('onRowRemoved', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.canDeleteProcessCode(e.data);
                this.selectedProcessCodeIndex = e.rowIndex;
            }
        };
        return gridConfig;
    }

    canDeleteProcessCode(processCodeRowData) {
        if (processCodeRowData) {
            if (processCodeRowData.canDelete == true) {
                this.disableProcessCodeDelete = false;
            } else {
                this.disableProcessCodeDelete = true;
            }
        } else {
            this.disableProcessCodeDelete = true;
        }
    }

    openProcessCodeGridFindForm() {
        openProcessCodeFindForm(this, false);
        angular.element('#processCodeQuery').modal('show');
    }

    processCodeFindFormGridClickOK(rowData) {
        angular.element('#processCodeQuery').modal('hide');
        let add = 0;
        for (let i = 0; i < this.domain.inspectDetails.processCodeRel.length; i++) {
            if (this.domain.inspectDetails.processCodeRel[i].processCode == rowData[0].processCode) {
                add++;
            }
        }
        if (add > 0) {
            let warningMessage = this.getVariMessage(data.message);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let element = {
                "ipsn":             0,
                "processCode":      rowData[0].processCode,
                "businessUnit":     this.userData.businessUnit,
                "whoModified":      this.userData.loginId,
                "dateModified":     null,
                "ipRecordToProcPk": 0,
                "processDesc":      rowData[0].processDesc,
                "processSpec":      rowData[0].processSpec,
                "customerApproval": rowData[0].customerApproval,
                "specialProcess":   rowData[0].specialProcess,
                "canDelete":        true
            };
            this.domain.inspectDetails.processCodeRel.push(element);
            this.valChanged();
        }
    }

    removeProcessCode() {
        this.domain.inspectDetails.processCodeRel.splice(this.selectedProcessCodeIndex, 1);
        this.valChanged();
    }

    autoFillProcessCodes() {
        if (!this.isNullOrEmpty(this.domain.inspectDetails.ipRec.operationCode) && !this.isNullOrEmpty(this.domain.inspectDetails.ipRec.partNumber)) {
            this.domain.inspectDetails.processCodeRel = [];
            let ipType = this.getIPType(this.domain.inspectDetails.ipRec.typeCode);
            let params = {
                "partNumber":    this.domain.inspectDetails.ipRec.partNumber,
                "operationCode": this.domain.inspectDetails.ipRec.operationCode,
                "businessUnit":  this.userData.businessUnit
            };
            this.dataService.getAutoFillingInspectionProcessCodes(params).then(data =>{
                if (data.data.message) {
                    let warningMessage = this.getVariMessage(data.data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.processCodeList) {
                        this.domain.inspectDetails.processCodeRel = data.data.processCodeList.map(pCode => {
                            pCode.ipsn = 0;
                            pCode.ipRecordToProcPk = 0;
                            pCode.canDelete = ipType.lockProcessCode == "T" ? true : false;
                            return pCode;
                        });
                    }
                }
            });
        }
    }

    validateIpChanges() {
        if (this.domain.inspectDetails.ipRec.lotQty === 0 ||
            (!this.isNullOrEmpty(this.domain.inspectDetails.ipRec.workOrder) && this.domain.inspectDetails.ipRec.lotQty > this.domain.selectedWO.orderQty)) {
            let warningMessage = this.getVariMessage("INSP_QTY_WARNING_IP_CREATE");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.domain.focusId = 'lotQty';
                    this.doFocus();
                }
            });
            return false;
        }
        if (this.isNullOrEmpty(this.domain.inspectDetails.ipRec.comments)) {
            let warningMessage = this.getVariMessage("PLEASE_ENTER_A_COMMENT_BEFORE_CONTINUING");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.domain.focusId = 'comments';
                    this.doFocus();
                }
            });
            return false;
        }
        let list = [];
        for (let key in this.lookUpCreateElementById) {
            let item = this.lookUpCreateElementById[key];
            if (item.isRequired != null && item.isRequired === true && !item.dataSource[item.bindValue]) {
                list.push(this.vari[0][item.displayLabelID]);
                item.drawRedBorder = true;
            } else {
                item.drawRedBorder = false;
            }
        }
        if (list.length) {
            let message =  this.vari[0].MISSING + ": " + list.join(', ');
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    saveIpIdent() {
        if (!this.validateIpChanges()) {
            return;
        }

        let params = {
            "ipRec":                this.domain.inspectDetails.ipRec,
            "serialList":           this.domain.inspectDetails.serialList,
            "processCodeList":      this.domain.inspectDetails.processCodeRel.map(obj => obj.processCode),
            "updateComment":        (this.domain.createIP || this.domain.origDetails.ipRec.comments != this.domain.inspectDetails.ipRec.comments),
            "userAcceptedWarnings": this.domain.inspectDetails.userAcceptedWarnings,
            "isFromIpMaintainance": true
        };
        params.ipRec.orderDate = this.dateToFrmtDate(this.domain.inspectDetails.ipRec.orderDate);
        params.ipRec.dueDate = this.dateToFrmtDate(this.domain.inspectDetails.ipRec.dueDate);
        params.ipRec.dateInsp = this.dateToFrmtDate(this.domain.inspectDetails.ipRec.dateInsp);
        params.ipRec.dateCompleted = this.dateToFrmtDate(this.domain.inspectDetails.ipRec.dateCompleted);
        this.ipIdentService.saveIpIdent(params, this.domain.createIP).then(data => {
            if (data.message) {
                if (data.message == "DUPLICATE_WARNING") {
                    let ipInspectMessage = "";
                    if (data.duplicateWarning.duplicateWarning == "NO_REMAINING_QTY_TO_INSPECT") {
                        ipInspectMessage = this.vari[0].NO_REMAINING_QTY_TO_INSPECT.replace("%1%", this.domain.inspectDetails.ipRec.operationCode);
                    } else if (data.duplicateWarning.duplicateWarning == "SINGLE_INSPECT_CAN_NOT_HAVE_ORIG_AND_REINSPECTION") {
                        ipInspectMessage = this.vari[0].SINGLE_INSPECT_CAN_NOT_HAVE_ORIG_AND_REINSPECTION.replace("%1%", data.duplicateWarning.reinspectionWarnData);
                    } else if (data.duplicateWarning.duplicateWarning == "IP_DUPLICATE_NON_REINSPECT") {
                        ipInspectMessage = this.vari[0].IP_DUPLICATE_NON_REINSPECT.replace("%1%", data.duplicateWarning.reinspectionWarnData);
                    } else {
                        ipInspectMessage = this.getVariMessage(data.duplicateWarning.duplicateWarning);
                    }
                    this.messageDialogBoxService.show(ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message == "TRACEABLE_WARNING") {
                    let ipType = this.getIPType(  this.domain.inspectDetails.ipRec.typeCode );
                    let validationType = "P";
                    if (ipType.ipTypeExt) {
                        validationType = ipType.ipTypeExt.invokeTraceabilityControlIp;
                    }
                    if (validationType == "P") {
                        let warningMessage = data.traceableWarningMessage;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.ipInspectYesNoMessage = data.traceableWarningMessage;
                        this.ynSelect = "traceableWarn";
                        angular.element( '#warningMessYesNo' ).modal( 'show' );
                    }
                } else {
                    this.setLookupObj(this.lookUpCreateElementById);
                    this.handleValidationErrors(data.message);
                }
            } else {
                this.domain.inspectDetails = data;
                this.domain.inspectDetails.ipRec.orderDate = this.frmtDateToDate(this.domain.inspectDetails.ipRec.orderDate);
                this.domain.inspectDetails.ipRec.dueDate = this.frmtDateToDate(this.domain.inspectDetails.ipRec.dueDate);
                this.domain.inspectDetails.ipRec.dateInsp = this.frmtDateToDate(this.domain.inspectDetails.ipRec.dateInsp);
                this.domain.inspectDetails.ipRec.dateCompleted = this.frmtDateToDate(this.domain.inspectDetails.ipRec.dateCompleted);
                angular.copy(this.domain.inspectDetails, this.domain.origDetails);
                if (this.domain.createIP) {
                    this.updateOrAddInGrid();
                }
                this.getSerialNumbers();
                this.cancelIpIdent();
                this.domain.selectedWO = data.workOrder;
            }
        });
    }

    defaultUiFields() {
        this.criticalView = [
            {
                "id":             "ipsn",
                "elementType":    "input",
                "displayLabelID": "INSPECTION_SEQUENCE_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.inspectDetails.ipRec",
                "bindValue":      "ipsn",
                "helpdoc_key":    "SEQUENCE_NUMBER"
            },
            {
                "id":                "inspStatus",
                "elementType":       "input",
                "displayLabelID":    "INSPECTION_STATUS",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "inspStatus",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "INSPECTION_STATUS"
            },
            {
                "id":                "iptype",
                "elementType":       "dropdown",
                "displayLabelID":    "IP_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "iptype",
                "ngChangeEventName": "valChanged",
                "dropdownselection": [ 'F', 'L', 'P', 'E' ],
                "helpdoc_key":       "INSPECTION_TYPE"
            },
            {
                "id":                "typeCode",
                "elementType":       this.domain.createIP ? "dropdownOper" : "input",
                "displayLabelID":    "INSPECTION_TYPE",
                "isVisible":         true,
                "isReadOnly":        this.domain.createIP ? false : true,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "typeCode",
                "ngChangeEventName": "typeCodesShift",
                "dropdownselection": "ipTypes",
                "helpdoc_key":       "INSPECTION_TYPE"
            },
            {
                "id":                "typeCodeRev",
                "elementType":       "input",
                "displayLabelID":    "INSPECTION_TYPE_REVISION",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "typeRev",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "INSPECTION_TYPE_REVISION"
            },
            {
                "id":                "partNumber",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partNumber",
                "ngClickEventName":  "openPartFind",
                "ngChangeEventName": "valChanged",
                "ngBlurEventName":   "partSubLoad",
                "helpdoc_key":       "PART_NUMBER"
            },
            {
                "id":                "partDesc",
                "elementType":       "input",
                "displayLabelID":    "PART_DESCRIPTION",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partDesc",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "PART_DESCRIPTION"
            },
            {
                "id":                "partRevision",
                "elementType":       "input",
                "displayLabelID":    "PART_REVISION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partRevision",
                "maxlength":         20,
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "PART_REVISION"
            },
            {
                "id":                "drawingRev",
                "elementType":       "input",
                "displayLabelID":    "DRAWING_REVISION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "drawingRev",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "DRAWING_REVISION"
            },
            {
                "id":                "orderDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_RELEASED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "orderDate",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "DATE_RELEASED"
            },
            {
                "id":                "supplier",
                "elementType":       "searchableinput",
                "displayLabelID":    "SUPPLIER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "supplier",
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openSupplierFind",
                "helpdoc_key":       "SUPPLIER"
            },
            {
                "id":                "dateInsp",
                "elementType":       "date",
                "displayLabelID":    "DATE_INSPECTION_STARTED",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "dateInsp",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "DATE_STARTED"
            },
            {
                "id":                    "lotQty",
                "elementType":           "input",
                "displayLabelID":        "INSPQTY",
                "isVisible":             true,
                "isReadOnly":            false,
                "isRequired":            false,
                "drawRedBorder":         false,
                "isRequiredIconVisible": true,
                "dataSourceName":        "domain.inspectDetails.ipRec",
                "bindValue":             "lotQty",
                "ngChangeEventName":     "valChanged",
                "helpdoc_key":           "INSPECTION_QUANTITY"
            },
            {
                "id":                "qtyAccepted",
                "elementType":       "input",
                "displayLabelID":    "QUANTITY_ACCEPTED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "qtyAccepted",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "QUANTITY_ACCEPTED"
            },
            {
                "id":                "qtyScrap",
                "elementType":       "input",
                "displayLabelID":    "QUANTITY_SCRAPPED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "qtyScrap",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "QUANTITY_SCRAPPED"
            },
            {
                "id":                "country",
                "elementType":       "input",
                "displayLabelID":    "COUNTRY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "country",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "COUNTRY"
            },
            {
                "id":                "currentOperation",
                "elementType":       "input",
                "displayLabelID":    "CURRENT_OPERATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "currentOperation",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "CURRENT_OPERATION"
            },
            {
                "id":                "currentOperDesc",
                "elementType":       "input",
                "displayLabelID":    "OPERATION_DESC",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "currentOperDesc",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "DESCRIPTION"
            },
            {
                "id":                "drawingNumber",
                "elementType":       "input",
                "displayLabelID":    "DRAWING_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "drawingNumber",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "DRAWING_NUMBER"
            },
            {
                "id":                "additionalChanges",
                "elementType":       "input",
                "displayLabelID":    "ADDITIONAL_CHANGES",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "additionalChanges",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "ADDITIONAL_CHANGES"
            },
            {
                "id":                "mfgProcessRef",
                "elementType":       "input",
                "displayLabelID":    "MFG_PROCESS_REF",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "mfgProcessRef",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "MANUFACTURING_PROCESS_REF"
            },
            {
                "id":                "supplierPartNumber",
                "elementType":       "input",
                "displayLabelID":    "SUPPLIER_PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "supplierPartNumber",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "SUPPLIER_PART_NUMBER"
            },
            {
                "id":                "mfgPartNumber",
                "elementType":       "input",
                "displayLabelID":    "MANUFACTURING_PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "mfgPartNumber",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "MANUFACTURING_PART_NUMBER"
            },
            {
                "id":                "fracasIdentifier",
                "elementType":       "searchableinput",
                "displayLabelID":    "FRACAS_IDENTIFIER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "ngClickEventName":  "openFracasIdentifierFind",
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "fracasIdentifier",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "FRACAS_IDENTIFIER"
            },
            {
                "id":                "productGroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PRODUCT_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "productGroup",
                "ngClickEventName":  "openProdGroupFind",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "PRODUCT_GROUP"
            },
            {
                "id":                "productSubgroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PRODUCT_SUB_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "productSubgroup",
                "ngClickEventName":  "openProdSubGroupFind",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "PRODUCT_SUB_GROUP"
            },
            {
                "id":                "orgLotQty",
                "elementType":       "input",
                "displayLabelID":    "ORIGINAL_LOT_QUANTITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "origLotQty",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "LOT_QUANTITY"
            },
            {
                "id":                "location",
                "elementType":       "input",
                "displayLabelID":    "LOCATION_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "location",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "LOCATION_CODE"
            },
            {
                "id":                "workOrder",
                "elementType":       "searchableinput",
                "displayLabelID":    "WORK_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "workOrder",
                "ngClickEventName":  "openWorkOrderFind",
                "ngChangeEventName": "workOrderChanged",
                "ngBlurEventName":   "getWorkOrderData",
                "helpdoc_key":       "WORK_ORDER"
            },
            {
                "id":                "warehouse",
                "elementType":       "input",
                "displayLabelID":    "WAREHOUSE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "warehouse",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "WAREHOUSE"
            },
            {
                "id":                "dueDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_COMPLETE_SCHED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "dueDate",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "DATE_COMPLETION_SCHEDULED"
            },
            {
                "id":                "dateComp",
                "elementType":       "date",
                "displayLabelID":    "DATE_COMPLETED",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "dateCompleted",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "DATE_COMPLETED"
            },
            {
                "id":                "factoryCode",
                "elementType":       "input",
                "displayLabelID":    "FACTORY_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "factoryCode",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "FACTORY_CODE"
            },
            {
                "id":                "contract",
                "elementType":       "searchableinput",
                "displayLabelID":    "CONTRACT",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "contract",
                "ngClickEventName":  "openContractFind",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "CONTRACT"
            },
            {
                "id":                "project",
                "elementType":       "searchableinput",
                "displayLabelID":    "PROJECT",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "project",
                "ngClickEventName":  "openProjectFind",
                "ngChangeEventName": "valChanged",
                "ngBlurEventName":   "getProjectData",
                "helpdoc_key":       "PROJECT_NUMBER"
            },
            {
                "id":                      "projectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "projectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            },
            {
                "id":                "operationCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "OPERATION_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "operationCode",
                "ngClickEventName":  "openOperationFind",
                "ngBlurEventName":   "getOperationCodeData",
                "ngChangeEventName": "operationCodeChanged",
                "helpdoc_key":       "OPERATION_CODE"
            },
            {
                "id":                "stepOrder",
                "elementType":       "number",
                "displayLabelID":    "STEP_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "stepOrder",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "STEP_ORDER_SUB_STEP_ORDER",
                "numMaxValue":       9999999999,
                "numMinValue":       -9999999999
            },
            {
                "id":                "stepOrderSub",
                "elementType":       "number",
                "displayLabelID":    "SUB_STEP_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "stepOrderSub",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "STEP_ORDER_SUB_STEP_ORDER",
                "numMaxValue":       9999999999,
                "numMinValue":       -9999999999
            },
            {
                "id":                "programCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "PROGRAM_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "programCode",
                "ngClickEventName":  "openProgramFind",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "PROGRAM_CODE"
            },
            {
                "id":                "workCenter",
                "elementType":       "searchableinput",
                "displayLabelID":    "WORK_CENTER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "workCenter",
                "ngClickEventName":  "openWorkCenterFind",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "WORK_CENTER"
            },
            {
                "id":                "commRefNum",
                "elementType":       "searchableinput",
                "displayLabelID":    "COMMODITY_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "commRefNum",
                "ngClickEventName":  "openCommodityFind",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "COMMODITY_CODE"
            },
            {
                "id":                "partGroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partGroup",
                "ngClickEventName":  "openPartGroupFind",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "PART_GROUP"
            },
            {
                "id":                "hostOrderNumber",
                "elementType":       "input",
                "displayLabelID":    "HOST_ORDER_NUMBER",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "hostOrderNumber",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "HOST_ORDER_NUMBER"
            },
            {
                "id":                "partCriticalityCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_CRITICALITY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "ngClickEventName":  "openPartCriticalityForm",
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partCriticalityCode",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "PART_CRITICALITY"
            },
            {
                "id":                "salesOrderNumber",
                "elementType":       "input",
                "displayLabelID":    "SALES_ORDER_NUM",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "salesOrderNumber",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "SALES_ORDER_NUMBER"
            },
            {
                "id":                "salesOrderLineNumber",
                "elementType":       "input",
                "displayLabelID":    "SALES_ORDER_LINE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "salesOrderLineNumber",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "SALES_ORDER_LINE_ITEM"
            },
            {
                "id":                      "workSupervisor",
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_SUPERVISOR",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "workSupervisor",
                "ngClickEventName":        "findSuper",
                "ngChangeEventName":       "valChanged",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownWorkSupervisor",
                "helpdoc_key":             "WORK_SUPERVISOR"
            },
            {
                "id":                "customerNumber",
                "elementType":       "searchableinput",
                "displayLabelID":    "CUSTOMER_NUM",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "customerNumber",
                "ngClickEventName":  "openCustomerFind",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "CUSTOMER_NUM"
            },
            {
                "id":                "partPlanner",
                "elementType":       "searchableinput",
                "displayLabelID":    "PLANNER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partPlanner",
                "ngClickEventName":  "findPlanner",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "PLANNER"

            },
            {
                "id":                      "startedBy",
                "elementType":             "input",
                "displayLabelID":          "STARTED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "startedBy",
                "ngChangeEventName":       "valChanged",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownStartedBy",
                "helpdoc_key":             "STARTED_BY"
            },
            {
                "id":                "comments",
                "elementType":       "textareaForTextSummary",
                "displayLabelID":    "COMMENTS",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "maxlength":         255,
                "bindValue":         "comments",
                "ngChangeEventName": "valChanged",
                "zoomMemoEventName": "openZoomMemoForm",
                "isSummaryElement":  true,
                "helpdoc_key":       "COMMENTS_GLOBAL"
            },
            {
                "id":                "reinspect",
                "elementType":       "checkbox",
                "displayLabelID":    "REINSPECTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "reinspect",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "REINSPECTION_CB"
            },
            {
                "id":                "fromHost",
                "elementType":       "checkbox",
                "displayLabelID":    "FROM_HOST",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "fromHost",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "FROM_HOST"
            },
        ];
    }

    typeCodesShift() {
        this.domain.inspectDetails.ipTypeObj = this.getIPType(this.domain.inspectDetails.ipRec.typeCode);
        this.myType = this.domain.inspectDetails.ipTypeObj;
        this.domain.inspectDetails.ipRec.typeRev = this.myType.typeRev;
        this.setConditionalAttributes(this.domain.inspectDetails.ipRec, this.lookUpCreateElementById);
        this.setConditionalValues();
    }

    loadUILayout() {
        this.defaultUiFields();
        this.assignUILayoutDataSources(this.criticalView);
        let combinedArrayOfAllSection = [ this.criticalView ];
        this.lookUpCreateElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        if (this.domain.inspectDetails.ipTypeObj) {
            this.myType = this.domain.inspectDetails.ipTypeObj;
        }
        this.setConditionalAttributes(this.domain.inspectDetails.ipRec, this.lookUpCreateElementById);
        this.setConditionalValues();
    }

    setConditionalAttributes(rec, luobj) {
        if (this.myType && rec.ipsn !== null) {
            let item;

            // work order
            item = luobj.workOrder;
            item.isVisible = this.myType.woValidate === 'D' ? false : true;
            item.isRequired = this.myType.woValidate === 'V' ? true : false;

            // part number
            item = luobj.partNumber;
            item.isVisible = true;
            luobj.partDesc.isVisible = true;
            luobj.partRevision.isVisible = true;
            item.isRequired = this.myType.pnValidate === 'V' ? true : false;
            item.isReadOnly = this.myType.editPn === 'T' ? false : true;

            if (this.myType.pnValidate === 'D') {
                item.isVisible = false;
                luobj.partDesc.isVisible = false;
                luobj.partRevision.isVisible = false;
            }

            // operation code
            item = luobj.operationCode;
            item.isVisible = this.myType.operationValidate === 'D' ? false : true;
            item.isRequired = this.myType.operationValidate === 'V' ? true : false;

            // step order
            item = luobj.stepOrder;
            item.isVisible = true;
            item.isRequired = false;
            if (this.myType.operationValidate === 'D') {
                item.isVisible = false;
            }
            if (this.myType.requireStepOrder === 'T') {
                item.isRequired = true;
                item.isVisible = true;
            }

            // sub step order
            item = luobj.stepOrderSub;
            item.isVisible = true;
            item.isRequired = false;
            if (this.myType.operationValidate === 'D') {
                item.isVisible = false;
            }
            if (this.myType.requireStepOrderSub === 'T') {
                item.isRequired = true;
                item.isVisible = true;
            }

            // factoryCode
            item = luobj.factoryCode;
            item.isVisible = this.myType.factoryValidate === 'D' ? false : true;
            item.isRequired = this.myType.factoryValidate === 'V' ? true : false;

            // warehouse
            item = luobj.warehouse;
            item.isVisible = this.myType.warehouseValidate === 'D' ? false : true;
            item.isRequired = this.myType.warehouseValidate === 'V' ? true : false;

            // work center
            item = luobj.workCenter;
            item.isVisible = this.myType.wcValidate === 'D' ? false : true;
            item.isRequired = this.myType.wcValidate === 'V' ? true : false;

            // program
            item = luobj.programCode;
            item.isVisible = this.myType.programValidate === 'D' ? false : true;
            item.isRequired = this.myType.programValidate === 'V' ? true :  false;

            // project
            item = luobj.project;
            item.isVisible = this.myType.projectValidate === 'D' ? false : true;
            item.isRequired = this.myType.projectValidate === 'V' ? true : false;
            item.isReadOnly = this.myType.editProject === 'T' ? false : true;

            // contract
            item = luobj.contract;
            item.isVisible = this.myType.contractValidate === 'D' ? false : true;
            item.isRequired = this.myType.contractValidate === 'V' ? true : false;
            item.isReadOnly = this.myType.editContract === 'T' ? false : true;

            // location
            item = luobj.location;
            item.isVisible = this.myType.locationValidate === 'D' ? false : true;
            item.isRequired = this.myType.locationValidate === 'V' ? true : false;

            // part revision
            item = luobj.partRevision;
            item.isReadOnly = this.myType.allowModPartRev === 'T' ? false : true;
            item.isVisible = this.myType.allowModPartRev === 'T' ? true : false;

            // Host order Number
            item = luobj.hostOrderNumber;
            item.isReadOnly = this.myType.hostOrderNumValidate === 'D' ? true : false;
            item.isVisible = this.myType.hostOrderNumValidate === 'D' ? false : true;

            // partPlanner
            item = luobj.partPlanner;
            item.isVisible = this.myType.plannerValidate == 'D' ? false : true;

            // part group
            item = luobj.partGroup;
            item.isVisible = this.myType.partgroupValidate == 'D' ? false : true;

            // supplier part number
            item = luobj.supplierPartNumber;
            item.isVisible = this.myType.supplierPartNumValidate == 'D' ? false : true;

            //manufacturing part number
            item = luobj.mfgPartNumber;
            item.isVisible = this.myType.manPartNumValidate == 'D' ? true : false;

            //fracas
            item = luobj.fracasIdentifier;
            item.isVisible = this.myType.fracasIdValidate == 'D' ? true : false;

            //product group
            item = luobj.productGroup;
            item.isVisible = this.myType.productGroupValidate == 'D' ? true : false;

            //product sub group
            item = luobj.productSubgroup;
            item.isVisible = this.myType.productSubGroupValidate == 'D' ? true : false;

            //sales order
            item = luobj.salesOrderNumber;
            item.isVisible = this.myType.salesOrdNumValidate == 'D' ? true : false;

            //sales order line
            item = luobj.salesOrderLineNumber;
            item.isVisible = this.myType.salesOrdLineNumValidate == 'D' ? true : false;

            //commodity code ref
            item = luobj.commRefNum;
            item.isVisible = this.myType.commCodeValidate == 'D' ? true : false;

            // Inspection Type
            if (this.myType.dfltNewInspType) {
                this.domain.inspectDetails.ipRec.iptype = this.myType.dfltNewInspType;
            }
        }

        let self = this;
        Object.keys(self.lookUpCreateElementById).forEach(function (key) {
            let item = self.lookUpCreateElementById[key];
            item.isReadOnly = (self.domain.readOnly || self.domain.inactiveList || self.domain.inspectDetails.ipRec.ipsn == null) ? true : item.isReadOnly;
        });
    }

    setConditionalValues () {
        if (this.domain.inspectDetails.ipRec.ipsn) {
            this.myType = this.getIPType(this.domain.inspectDetails.ipRec.typeCode);
            if (this.myType && this.myType.defaultManProcRefToWo === 'T') {
                this.domain.inspectDetails.ipRec.mfgProcessRef = this.domain.inspectDetails.ipRec.workOrder;
            }
        }
    }

    setLookupObj(val) {
        this.domain.lookupObj = val;
    }

    workOrderChanged() {
        this.workOrderModified = true;
        this.domain.recordEdited = true;
        this.populateStepSubStep();
    }

    getWorkOrderData() {
        let ipType = this.getIPType(this.domain.inspectDetails.ipRec.typeCode);
        if (this.domain.inspectDetails.ipRec.workOrder && this.workOrderModified) {
            let params = {
                "workOrder":    this.domain.inspectDetails.ipRec.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getWorkOrder(params).then(data => {
                if (data.data.message) {
                    if (ipType.woValidate == "V" || ipType.woValidate == "N") {
                        this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        angular.element('#warningMessage').modal('show');
                    }
                } else {
                    if (data.data.workOrder) {
                        this.setWorkOrderRelatedData(data.data.workOrder);
                        this.workOrderModified = false;
                    }
                }
            });
        } else {
            if (ipType.woValidate == "V" || ipType.woValidate == "N") {
                this.warningMessage = this.vari[0].ENTER_VALID_WORK_ORDER;
                angular.element('#warningMessage').modal('show');
            }
        }
    }

    getLookupObj () {
        return this.domain.lookupObj;
    }

    handleValidationErrors (message) {
        let errors;
        let isJson = true;
        var self = this;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            let warningMessage = this.getVariMessage(message);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataWarningMsgs = [];
            this.domain.inspectDetails.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys(errors).forEach(key => {
                let valType = errors[key][0];
                if (valType == 'V' || valType == 'N') {
                    self.validData = false;
                    self.getLookupObj()[key].drawRedBorder = true;
                    //
                    ekey = errors[key][1];
                    str = self.getVariMessage(ekey);
                    dkey = self.getLookupObj()[key].displayLabelID;
                    if (!dkey) {
                        dkey = key;
                    }
                    errorMsg += (str.replace("%1%", self.getVariMessage(dkey)) + '\n');
                    if (self.domain.focusId == "") {
                        self.domain.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    self.domain.savedDataWarningMsgs.push(pair);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataWarningMsgs = [];
                this.messageDialogBoxService.show(errorMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.domain.savedDataWarningMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage () {
        let self = this;
        if (this.domain.savedDataWarningMsgs.length) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let ekey = this.domain.savedDataWarningMsgs[0][1];
            let dkey = this.getLookupObj()[key].displayLabelID;
            if (!dkey) {
                dkey = key;
            }
            this.domain.focusId = key;
            let createWarningMessage = this.getVariMessage(ekey);
            createWarningMessage = createWarningMessage.replace("%1%", this.getVariMessage(dkey));
            this.messageDialogBoxService.show(createWarningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let index = this.domain.savedDataWarningMsgs.findIndex(function (element) {
                        return element[0] == self.domain.focusId;
                    });
                    if (index > -1) {
                        this.domain.savedDataWarningMsgs.splice(index, 1);
                        this.domain.inspectDetails.userAcceptedWarnings.push(this.domain.focusId);
                    }
                    this.showNextWarningMessage();
                } else {
                    this.doFocus();
                }
            });
            return false;
        } else {
            this.saveIpIdent();
            return true;
        }
    }

    clickWarningYes () {
        angular.element( '#warningMessYesNo' ).modal( 'hide' );
        switch ( this.ynSelect ) {
            case "traceableWarn":
                this.domain.inspectDetails.userAcceptedWarnings.push("TRACEABLE_WARNING");
                this.saveIpIdent();
                break;
            default:
                break;
        }
        this.ynSelect = "";
    }

    clickWarningNo () {
        angular.element( '#warningMessYesNo' ).modal( 'hide' );
        switch ( this.ynSelect ) {
            default:
                this.doFocus();
                break;
        }
        this.ynSelect = "";
    }

    doFocus() {
        if (this.domain.focusId) {
            $('#' + this.domain.focusId).focus();
            this.domain.focusId = "";
        }
    }
}

export default IpMainIdentController;