// LINT_TAG 7903831E8BB6D93977AD86B1F5272BA32F0C5C7C21A500C95598D682C125E30B
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class AuditAdministrationController extends ComponentController {
    constructor(name, dataService, auditadministrationdomain, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, $timeout);
        this.auditadministrationdomain = auditadministrationdomain;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
        $log.info('Audit Administration Constructor for[', name, ']');
        var self = this;
        $scope.$on('STATE_LOADED', function(event, arg) {
            self.clearDomainBasedOnState(arg);
        });

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
    }

    clearDomainBasedOnState(currentStateScope) {
        console.log("State Loaded: ", currentStateScope);
        if (currentStateScope.$state.current.name == "app.auditadministration.amprocessquery") {
            this.auditadministrationdomain.clearCommodityToCommCritDomain();
            this.auditadministrationdomain.clearAuditTypeToCommCritDomain();
            this.auditadministrationdomain.cleanDomainForPartGroupToCommonCrit();
        } else if (currentStateScope.$state.current.name == "app.auditadministration.amcommodityquery") {
            this.auditadministrationdomain.clearProcessToCommCritDomain();
            this.auditadministrationdomain.clearAuditTypeToCommCritDomain();
            this.auditadministrationdomain.cleanDomainForPartGroupToCommonCrit();
        } else if (currentStateScope.$state.current.name == "app.auditadministration.amaudittypelist") {
            this.auditadministrationdomain.clearProcessToCommCritDomain();
            this.auditadministrationdomain.clearCommodityToCommCritDomain();
            this.auditadministrationdomain.cleanDomainForPartGroupToCommonCrit();
        } else if (currentStateScope.$state.current.name == "app.auditadministration.ampartgrouplist") {
            this.auditadministrationdomain.clearProcessToCommCritDomain();
            this.auditadministrationdomain.clearCommodityToCommCritDomain();
            this.auditadministrationdomain.clearAuditTypeToCommCritDomain();
        }
    }

    // Commodity to Common Crit Rel
    moveToFirstCommodity() {
        if (this.auditadministrationdomain.commodityList && this.auditadministrationdomain.commodityList.length > 1) {
            this.auditadministrationdomain.currentCommodityRecordIndex = 0;
            this.updateHeaderCommodity(this.auditadministrationdomain.commodityList[this.auditadministrationdomain.currentCommodityRecordIndex]);
        }
    }
    moveToPrevCommodity() {
        if (this.auditadministrationdomain.commodityList && this.auditadministrationdomain.commodityList.length > 1 && this.auditadministrationdomain.currentCommodityRecordIndex > 0) {
            this.auditadministrationdomain.currentCommodityRecordIndex--;
            this.updateHeaderCommodity(this.auditadministrationdomain.commodityList[this.auditadministrationdomain.currentCommodityRecordIndex]);
        }
    }
    moveToNextCommodity() {
        if (this.auditadministrationdomain.commodityList && this.auditadministrationdomain.commodityList.length > 1 && this.auditadministrationdomain.currentCommodityRecordIndex < this.auditadministrationdomain.commodityList.length - 1) {
            this.auditadministrationdomain.currentCommodityRecordIndex++;
            this.updateHeaderCommodity(this.auditadministrationdomain.commodityList[this.auditadministrationdomain.currentCommodityRecordIndex]);
        }
    }
    moveToLastCommodity() {
        if (this.auditadministrationdomain.commodityList && this.auditadministrationdomain.commodityList.length > 1) {
            this.auditadministrationdomain.currentCommodityRecordIndex = this.auditadministrationdomain.commodityList.length - 1;
            this.updateHeaderCommodity(this.auditadministrationdomain.commodityList[this.auditadministrationdomain.currentCommodityRecordIndex]);
        }
    }

    updateHeaderCommodity(rowData) {
        if (rowData) {
            this.commodityCode = rowData.commRefNum;
            this.commCodeDesc = rowData.commDesc;
            this.auditadministrationdomain.currentCommodityCodeData = rowData;
            this.scope.$broadcast('COMMODITY_CHANGED');
        }
    }

    // Process to Common Crit Rel
    moveToFirstProcess() {
        if (this.auditadministrationdomain.processList && this.auditadministrationdomain.processList.length > 1) {
            this.auditadministrationdomain.currentProcessRecordIndex = 0;
            this.updateHeaderProcess(this.auditadministrationdomain.processList[this.auditadministrationdomain.currentProcessRecordIndex]);
        }
    }
    moveToPrevProcess() {
        if (this.auditadministrationdomain.processList && this.auditadministrationdomain.processList.length > 1 && this.auditadministrationdomain.currentProcessRecordIndex > 0) {
            this.auditadministrationdomain.currentProcessRecordIndex--;
            this.updateHeaderProcess(this.auditadministrationdomain.processList[this.auditadministrationdomain.currentProcessRecordIndex]);
        }
    }
    moveToNextProcess() {
        if (this.auditadministrationdomain.processList && this.auditadministrationdomain.processList.length > 1 && this.auditadministrationdomain.currentProcessRecordIndex < this.auditadministrationdomain.processList.length - 1) {
            this.auditadministrationdomain.currentProcessRecordIndex++;
            this.updateHeaderProcess(this.auditadministrationdomain.processList[this.auditadministrationdomain.currentProcessRecordIndex]);
        }
    }
    moveToLastProcess() {
        if (this.auditadministrationdomain.processList && this.auditadministrationdomain.processList.length > 1) {
            this.auditadministrationdomain.currentProcessRecordIndex = this.auditadministrationdomain.processList.length - 1;
            this.updateHeaderProcess(this.auditadministrationdomain.processList[this.auditadministrationdomain.currentProcessRecordIndex]);
        }
    }

    updateHeaderProcess(rowData) {
        if (rowData) {
            this.processCode = rowData.processCode;
            this.procCodeDesc = rowData.processDesc;
            this.auditadministrationdomain.currentProcessCodeData = rowData;
            this.scope.$broadcast('PROCESS_CHANGED');
        }
    }

    // Audit Type to Common Crit Rel
    moveToFirstAuditType() {
        if (this.auditadministrationdomain.auditTypeList && this.auditadministrationdomain.auditTypeList.length > 1) {
            this.auditadministrationdomain.currentAuditTypeRecordIndex = 0;
            this.updateHeaderAuditType(this.auditadministrationdomain.auditTypeList[this.auditadministrationdomain.currentAuditTypeRecordIndex]);
        }
    }
    moveToPrevAuditType() {
        if (this.auditadministrationdomain.auditTypeList && this.auditadministrationdomain.auditTypeList.length > 1 && this.auditadministrationdomain.currentAuditTypeRecordIndex > 0) {
            this.auditadministrationdomain.currentAuditTypeRecordIndex--;
            this.updateHeaderAuditType(this.auditadministrationdomain.auditTypeList[this.auditadministrationdomain.currentAuditTypeRecordIndex]);
        }
    }
    moveToNextAuditType() {
        if (this.auditadministrationdomain.auditTypeList && this.auditadministrationdomain.auditTypeList.length > 1 && this.auditadministrationdomain.currentAuditTypeRecordIndex < this.auditadministrationdomain.auditTypeList.length - 1) {
            this.auditadministrationdomain.currentAuditTypeRecordIndex++;
            this.updateHeaderAuditType(this.auditadministrationdomain.auditTypeList[this.auditadministrationdomain.currentAuditTypeRecordIndex]);
        }
    }
    moveToLastAuditType() {
        if (this.auditadministrationdomain.auditTypeList && this.auditadministrationdomain.auditTypeList.length > 1) {
            this.auditadministrationdomain.currentAuditTypeRecordIndex = this.auditadministrationdomain.auditTypeList.length - 1;
            this.updateHeaderAuditType(this.auditadministrationdomain.auditTypeList[this.auditadministrationdomain.currentAuditTypeRecordIndex]);
        }
    }

    updateHeaderAuditType(rowData) {
        if (rowData) {
            this.auditType = rowData.auditTypeCode;
            this.auditTypeDesc = rowData.typeDesc;
            this.auditadministrationdomain.currentAuditTypeData = rowData;
            this.scope.$broadcast('AUDIT_TYPE_CHANGED');
        }
    }

    // Part Group to Common Crit Rel
    moveToFirstPartGroup() {
        if (this.auditadministrationdomain.partGroupList && this.auditadministrationdomain.partGroupList.length > 1) {
            this.auditadministrationdomain.currentPartGroupRecordIndex = 0;
            this.updateHeaderPartGroup(this.auditadministrationdomain.partGroupList[this.auditadministrationdomain.currentPartGroupRecordIndex]);
        }
    }
    moveToPrevPartGroup() {
        if (this.auditadministrationdomain.partGroupList && this.auditadministrationdomain.partGroupList.length > 1 && this.auditadministrationdomain.currentPartGroupRecordIndex > 0) {
            this.auditadministrationdomain.currentPartGroupRecordIndex--;
            this.updateHeaderPartGroup(this.auditadministrationdomain.partGroupList[this.auditadministrationdomain.currentPartGroupRecordIndex]);
        }
    }
    moveToNextPartGroup() {
        if (this.auditadministrationdomain.partGroupList && this.auditadministrationdomain.partGroupList.length > 1 && this.auditadministrationdomain.currentPartGroupRecordIndex < this.auditadministrationdomain.partGroupList.length - 1) {
            this.auditadministrationdomain.currentPartGroupRecordIndex++;
            this.updateHeaderPartGroup(this.auditadministrationdomain.partGroupList[this.auditadministrationdomain.currentPartGroupRecordIndex]);
        }
    }
    moveToLastPartGroup() {
        if (this.auditadministrationdomain.partGroupList && this.auditadministrationdomain.partGroupList.length > 1) {
            this.auditadministrationdomain.currentPartGroupRecordIndex = this.auditadministrationdomain.partGroupList.length - 1;
            this.updateHeaderPartGroup(this.auditadministrationdomain.partGroupList[this.auditadministrationdomain.currentPartGroupRecordIndex]);
        }
    }

    updateHeaderPartGroup(rowData) {
        if (rowData) {
            this.partGroup = rowData.partGroup;
            this.partGroupDesc = rowData.partGroupDesc;
            this.auditadministrationdomain.currentPartGroupData = rowData;
            this.scope.$broadcast('PART_GROUP_CHANGED');
        }
    }

    validateDates(dateFrom, dateTo, focusId) {
        if (this.validateDateRange(dateFrom, dateTo) < 0) {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $(focusId).trigger('focus');
            });
            return false;
        }
        return true;
    }
}

export default AuditAdministrationController;