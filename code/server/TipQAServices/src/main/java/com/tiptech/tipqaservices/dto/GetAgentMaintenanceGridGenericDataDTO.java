// LINT_TAG E09E0831DED3A589A9850CCC0EAB6023DC2ABE60FAC5CD52B9C26097EF9D4672
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ExternalClockData;
import com.tiptech.tipqadatamodel.domain.GHostSerialAssignments;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GHostVendorCommodityStatus;
import com.tiptech.tipqadatamodel.domain.GHostVendorPartStatus;
import com.tiptech.tipqadatamodel.domain.GHostVendorStatus;
import com.tiptech.tipqadatamodel.domain.StgSerialAssign;
import com.tiptech.tipqadatamodel.domain.STGInventoryTransaction;
import com.tiptech.tipqadatamodel.domain.StgAltItem;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgAslStatus;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgBomUpper;
import com.tiptech.tipqadatamodel.domain.StgClauseCode;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.StgCustomerSites;
import com.tiptech.tipqadatamodel.domain.StgDepartment;
import com.tiptech.tipqadatamodel.domain.StgGageMaster;
import com.tiptech.tipqadatamodel.domain.StgGtCalRecord;
import com.tiptech.tipqadatamodel.domain.StgGtCalResult;
import com.tiptech.tipqadatamodel.domain.StgGtCalStdUsed;
import com.tiptech.tipqadatamodel.domain.StgGtTstStation;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgLotTransactions;
import com.tiptech.tipqadatamodel.domain.StgNcDetail;
import com.tiptech.tipqadatamodel.domain.StgNcHeader;
import com.tiptech.tipqadatamodel.domain.StgNcSerial;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBumJob;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgReceiverDates;
import com.tiptech.tipqadatamodel.domain.StgReceiverStock;
import com.tiptech.tipqadatamodel.domain.StgRepairOrder;
import com.tiptech.tipqadatamodel.domain.StgRouting;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.domain.StgSnConfig;
import com.tiptech.tipqadatamodel.domain.StgSnTransactions;
import com.tiptech.tipqadatamodel.domain.StgSpecificCriteria;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.domain.StgWorkCenter;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderRouteHeader;

import java.util.List;


public class GetAgentMaintenanceGridGenericDataDTO {
    
    //Inbound agent data
    private List<StgAsl> stgAslData;
    private List<StgAslStatus> stgAslStatusData;
    private List<StgBomUpper> stgBomUpperData;
    private List<StgBomLower> stgBomLowerData;
    private List<StgCommCode> stgCommCodeData;
    private List<StgProject> stgProjectData;
    private List<StgCustomer> stgCustomerData;
    private List<StgCustomerSites> stgCustomerSitesData;
    private List<StgCustomerSiteContacts> stgCustomerSiteContactsData;
    private List<StgItemMaster> stgItemMasterData;
    private List<StgPoLineItem> stgPoLineItemData;
    private List<StgPoLineItemClause> stgPoLineItemClauseData;
    private List<StgReceiver> stgReceiverData;
    private List<StgSerialNum> stgSerialNumData;
    private List<StgRepairOrder> stgRepairOrderData;
    private List<StgOperation> stgOperationData;
    private List<StgRouting> stgRouteCodeData;
    private List<StgVendor> stgVendorData;
    private List<StgVendorSites> stgVendorSitesData;
    private List<StgWorkOrder> stgWorkOrderData;
    private List<StgWorkOrderOperationSteps> stgWorkOrderOperationSteps;
    private List<StgSnTransactions> stgSnTransactionsData;
    private List<StgLotTransactions> stgLotTransactionsData;
    private List<StgDepartment> stgDepartmentsData;
    private List<StgPersonnel> stgPersonnelData;
    private List<StgPersonnelBum> stgPersonnelBumData;
    private List<StgPersonnelBumJob> stgPersonnelBumJobData;
    private List<StgWorkOrderRouteHeader> stgWorkOrderRouteHeaderData;
    private List<StgReceiverDates> stgReceiverDatesData;
    private List<StgReceiverStock> stgReceiverStockData;
    private List<StgWorkCenter> stgWorkCenterData;
    private List<StgGtCalRecord> stgGtCalRecordData;
    private List<StgGtCalResult> stgGtCalResultData;
    private List<StgGtCalStdUsed> stgGtCalStdUsedData;
    private List<StgSnConfig> stgSnConfigData;
    private List<StgSerialAssign> stgSnTransStampData;
    private List<StgWoPickList> stgWoPickListData;

    private List<StgSpecificCriteria> stgSpecificCriteriaData;
    private List<StgNcHeader> stgNcHeaderData;
    private List<StgNcDetail> stgNcDetailData;
    private List<StgNcSerial> stgNcSerialData;
    private List<StgGageMaster> stgGageMasterData;
    private List<StgGtTstStation> stgGtTstStationData;

    private List<StgClauseCode> stgClauseCodeData;
    private List<StgAltItem> stgAltItemData;
    private List<STGInventoryTransaction> stgInvTransactionData;
    private List<ExternalClockData> externalClockDataList;


    public List<StgNcHeader> getStgNcHeaderData() {
        return stgNcHeaderData;
    }

    public void setStgNcHeaderData(List<StgNcHeader> stgNcHeaderData) {
        this.stgNcHeaderData = stgNcHeaderData;
    }

    public List<StgNcDetail> getStgNcDetailData() {
        return stgNcDetailData;
    }

    public void setStgNcDetailData(List<StgNcDetail> stgNcDetailData) {
        this.stgNcDetailData = stgNcDetailData;
    }

    public List<StgNcSerial> getStgNcSerialData() {
        return stgNcSerialData;
    }

    public void setStgNcSerialData(List<StgNcSerial> stgNcSerialData) {
        this.stgNcSerialData = stgNcSerialData;
    }
    
    
    //Outbound agent data
    private List<GHostVendorPartStatus> gHostVendorPartStatusData;
    private List<GHostVendorCommodityStatus> gHostVendorCommodityStatusData;
    
    private List<GHostTrans> gHostTransData;
    private List<GHostTransDisp> gHostTransDispData;
    private List<GHostVendorStatus> gHostVendorStatusData;
    private List<GHostSerialAssignments> gHostSerialAssignments;

    public List<GHostTrans> getgHostTransData() {
        return gHostTransData;
    }

    public void setgHostTransData(List<GHostTrans> gHostTransData) {
        this.gHostTransData = gHostTransData;
    }

    public List<GHostTransDisp> getgHostTransDispData() {
        return gHostTransDispData;
    }

    public void setgHostTransDispData(List<GHostTransDisp> gHostTransDispData) {
        this.gHostTransDispData = gHostTransDispData;
    }


    public List<StgAsl> getStgAslData() {
        return stgAslData;
    }

    public void setStgAslData(List<StgAsl> stgAslData) {
        this.stgAslData = stgAslData;
    }

    public List<StgAslStatus> getStgAslStatusData() {
        return stgAslStatusData;
    }

    public void setStgAslStatusData(List<StgAslStatus> stgAslStatusData) {
        this.stgAslStatusData = stgAslStatusData;
    }

    public List<StgBomUpper> getStgBomUpperData() {
        return stgBomUpperData;
    }

    public void setStgBomUpperData(List<StgBomUpper> stgBomUpperData) {
        this.stgBomUpperData = stgBomUpperData;
    }

    public List<StgBomLower> getStgBomLowerData() {
        return stgBomLowerData;
    }

    public void setStgBomLowerData(List<StgBomLower> stgBomLowerData) {
        this.stgBomLowerData = stgBomLowerData;
    }

    public List<StgCommCode> getStgCommCodeData() {
        return stgCommCodeData;
    }

    public void setStgCommCodeData(List<StgCommCode> stgCommCodeData) {
        this.stgCommCodeData = stgCommCodeData;
    }

    public List<StgProject> getStgProjectData() {
        return stgProjectData;
    }

    public void setStgProjectData(List<StgProject> stgProjectData) {
        this.stgProjectData = stgProjectData;
    }

    public List<StgCustomer> getStgCustomerData() {
        return stgCustomerData;
    }

    public void setStgCustomerData(List<StgCustomer> stgCustomerData) {
        this.stgCustomerData = stgCustomerData;
    }

    public List<StgCustomerSites> getStgCustomerSitesData() {
        return stgCustomerSitesData;
    }

    public void setStgCustomerSitesData(List<StgCustomerSites> stgCustomerSitesData) {
        this.stgCustomerSitesData = stgCustomerSitesData;
    }

    public List<StgCustomerSiteContacts> getStgCustomerSiteContactsData() {
        return stgCustomerSiteContactsData;
    }

    public void setStgCustomerSiteContactsData(List<StgCustomerSiteContacts> stgCustomerSiteContactsData) {
        this.stgCustomerSiteContactsData = stgCustomerSiteContactsData;
    }

    public List<StgItemMaster> getStgItemMasterData() {
        return stgItemMasterData;
    }

    public void setStgItemMasterData(List<StgItemMaster> stgItemMasterData) {
        this.stgItemMasterData = stgItemMasterData;
    }

    public List<StgPoLineItem> getStgPoLineItemData() {
        return stgPoLineItemData;
    }

    public void setStgPoLineItemData(List<StgPoLineItem> stgPoLineItemData) {
        this.stgPoLineItemData = stgPoLineItemData;
    }

    public List<StgPoLineItemClause> getStgPoLineItemClauseData() {
        return stgPoLineItemClauseData;
    }

    public void setStgPoLineItemClauseData(List<StgPoLineItemClause> stgPoLineItemClauseData) {
        this.stgPoLineItemClauseData = stgPoLineItemClauseData;
    }

    public List<StgReceiver> getStgReceiverData() {
        return stgReceiverData;
    }

    public void setStgReceiverData(List<StgReceiver> stgReceiverData) {
        this.stgReceiverData = stgReceiverData;
    }

    public List<StgSerialNum> getStgSerialNumData() {
        return stgSerialNumData;
    }

    public void setStgSerialNumData(List<StgSerialNum> stgSerialNumData) {
        this.stgSerialNumData = stgSerialNumData;
    }

    public List<StgRepairOrder> getStgRepairOrderData() {
        return stgRepairOrderData;
    }

    public void setStgRepairOrderData(List<StgRepairOrder> stgRepairOrderData) {
        this.stgRepairOrderData = stgRepairOrderData;
    }

    public List<StgOperation> getStgOperationData() {
        return stgOperationData;
    }

    public void setStgOperationData(List<StgOperation> stgOperationData) {
        this.stgOperationData = stgOperationData;
    }

    public List<StgRouting> getStgRouteCodeData() {
        return stgRouteCodeData;
    }

    public void setStgRouteCodeData(List<StgRouting> stgRouteCodeData) {
        this.stgRouteCodeData = stgRouteCodeData;
    }

    public List<StgVendor> getStgVendorData() {
        return stgVendorData;
    }

    public void setStgVendorData(List<StgVendor> stgVendorData) {
        this.stgVendorData = stgVendorData;
    }

    public List<StgVendorSites> getStgVendorSitesData() {
        return stgVendorSitesData;
    }

    public void setStgVendorSitesData(List<StgVendorSites> stgVendorSitesData) {
        this.stgVendorSitesData = stgVendorSitesData;
    }

    public List<StgWorkOrder> getStgWorkOrderData() {
        return stgWorkOrderData;
    }

    public void setStgWorkOrderData(List<StgWorkOrder> stgWorkOrderData) {
        this.stgWorkOrderData = stgWorkOrderData;
    }

    public List<StgWorkOrderOperationSteps> getStgWorkOrderOperationSteps() {
        return stgWorkOrderOperationSteps;
    }

    public void setStgWorkOrderOperationSteps(List<StgWorkOrderOperationSteps> stgWorkOrderOperationSteps) {
        this.stgWorkOrderOperationSteps = stgWorkOrderOperationSteps;
    }
    
    public List<GHostVendorPartStatus> getgHostVendorPartStatusData() {
        return gHostVendorPartStatusData;
    }

    public void setgHostVendorPartStatusData(List<GHostVendorPartStatus> gHostVendorPartStatusData) {
        this.gHostVendorPartStatusData = gHostVendorPartStatusData;
    }

    public List<GHostVendorCommodityStatus> getgHostVendorCommodityStatusData() {
        return gHostVendorCommodityStatusData;
    }

    public void setgHostVendorCommodityStatusData(List<GHostVendorCommodityStatus> gHostVendorCommodityStatusData) {
        this.gHostVendorCommodityStatusData = gHostVendorCommodityStatusData;
    }

    public List<StgSnTransactions> getStgSnTransactionsData() {
        return stgSnTransactionsData;
    }

    public void setStgSnTransactionsData(List<StgSnTransactions> stgSnTransactionsData) {
        this.stgSnTransactionsData = stgSnTransactionsData;
    }

    public List<StgLotTransactions> getStgLotTransactionsData() {
        return stgLotTransactionsData;
    }

    public void setStgLotTransactionsData(List<StgLotTransactions> stgLotTransactionsData) {
        this.stgLotTransactionsData = stgLotTransactionsData;
    }

    public List<StgDepartment> getStgDepartmentsData() {
        return stgDepartmentsData;
    }

    public void setStgDepartmentsData(List<StgDepartment> stgDepartmentsData) {
        this.stgDepartmentsData = stgDepartmentsData;
    }

    public List<StgPersonnel> getStgPersonnelData() {
        return stgPersonnelData;
    }

    public void setStgPersonnelData(List<StgPersonnel> stgPersonnelData) {
        this.stgPersonnelData = stgPersonnelData;
    }

    public List<StgPersonnelBum> getStgPersonnelBumData() {
        return stgPersonnelBumData;
    }

    public void setStgPersonnelBumData(List<StgPersonnelBum> stgPersonnelBumData) {
        this.stgPersonnelBumData = stgPersonnelBumData;
    }

    public List<StgWorkOrderRouteHeader> getStgWorkOrderRouteHeaderData() {
        return stgWorkOrderRouteHeaderData;
    }

    public void setStgWorkOrderRouteHeaderData(List<StgWorkOrderRouteHeader> stgWorkOrderRouteHeaderData) {
        this.stgWorkOrderRouteHeaderData = stgWorkOrderRouteHeaderData;
    }

    public List<StgReceiverDates> getStgReceiverDatesData() {
        return stgReceiverDatesData;
    }

    public void setStgReceiverDatesData(List<StgReceiverDates> stgReceiverDatesData) {
        this.stgReceiverDatesData = stgReceiverDatesData;
    }

    public List<StgReceiverStock> getStgReceiverStockData() {
        return stgReceiverStockData;
    }

    public void setStgReceiverStockData(List<StgReceiverStock> stgReceiverStockData) {
        this.stgReceiverStockData = stgReceiverStockData;
    }

    public List<StgWorkCenter> getStgWorkCenterData() {
        return stgWorkCenterData;
    }

    public void setStgWorkCenterData(List<StgWorkCenter> stgWorkCenterData) {
        this.stgWorkCenterData = stgWorkCenterData;
    }

    public List<StgSpecificCriteria> getStgSpecificCriteriaData() {
        return stgSpecificCriteriaData;
    }

    public void setStgSpecificCriteriaData(List<StgSpecificCriteria> stgSpecificCriteriaData) {
        this.stgSpecificCriteriaData = stgSpecificCriteriaData;
    }     

    public List<StgGtCalRecord> getStgGtCalRecordData() {
        return stgGtCalRecordData;
    }

    public void setStgGtCalRecordData(List<StgGtCalRecord> stgGtCalRecordData) {
        this.stgGtCalRecordData = stgGtCalRecordData;
    }

    public List<StgGtCalResult> getStgGtCalResultData() {
        return stgGtCalResultData;
    }

    public void setStgGtCalResultData(List<StgGtCalResult> stgGtCalResultData) {
        this.stgGtCalResultData = stgGtCalResultData;
    }

    public List<StgGtCalStdUsed> getStgGtCalStdUsedData() {
        return stgGtCalStdUsedData;
    }

    public void setStgGtCalStdUsedData(List<StgGtCalStdUsed> stgGtCalStdUsedData) {
        this.stgGtCalStdUsedData = stgGtCalStdUsedData;
    }

    public List<StgSnConfig> getStgSnConfigData() {
        return stgSnConfigData;
    }

    public void setStgSnConfigData(List<StgSnConfig> stgSnConfigData) {
        this.stgSnConfigData = stgSnConfigData;
    }

    public List<StgSerialAssign> getStgSnTransStampData() {
        return stgSnTransStampData;
    }

    public void setStgSnTransStampData(List<StgSerialAssign> stgSnTransStampData) {
        this.stgSnTransStampData = stgSnTransStampData;
    }

    public List<StgGageMaster> getStgGageMasterData() {
        return stgGageMasterData;
    }

    public void setStgGageMasterData(List<StgGageMaster> stgGageMasterData) {
        this.stgGageMasterData = stgGageMasterData;
    }

    public List<GHostVendorStatus> getgHostVendorStatusData() {
        return gHostVendorStatusData;
    }

    public void setgHostVendorStatusData(List<GHostVendorStatus> gHostVendorStatusData) {
        this.gHostVendorStatusData = gHostVendorStatusData;
    }

    public List<GHostSerialAssignments> getgHostSerialAssignments() {
        return gHostSerialAssignments;
    }

    public void setgHostSerialAssignments(List<GHostSerialAssignments> gHostSerialAssignments) {
        this.gHostSerialAssignments = gHostSerialAssignments;
    }

    public List<StgPersonnelBumJob> getStgPersonnelBumJobData() {
        return stgPersonnelBumJobData;
    }

    public void setStgPersonnelBumJobData(List<StgPersonnelBumJob> stgPersonnelBumJobData) {
        this.stgPersonnelBumJobData = stgPersonnelBumJobData;
    }

    public List<StgGtTstStation> getStgGtTstStationData() {
        return stgGtTstStationData;
    }

    public void setStgGtTstStationData(List<StgGtTstStation> stgGtTstStationData) {
        this.stgGtTstStationData = stgGtTstStationData;
    }

    public List<StgWoPickList> getStgWoPickListData() {
        return stgWoPickListData;
    }

    public void setStgWoPickListData(List<StgWoPickList> stgWoPickListData) {
        this.stgWoPickListData = stgWoPickListData;
    }

    public List<StgClauseCode> getStgClauseCodeData() {
        return stgClauseCodeData;
    }

    public void setStgClauseCodeData(List<StgClauseCode> stgClauseCodeData) {
        this.stgClauseCodeData = stgClauseCodeData;
    }

    public List<StgAltItem> getStgAltItemData() {
        return stgAltItemData;
    }

    public void setStgAltItemData(List<StgAltItem> stgAltItemData) {
        this.stgAltItemData = stgAltItemData;
    }

    public List<STGInventoryTransaction> getStgInvTransactionData() {
        return stgInvTransactionData;
    }

    public void setStgInvTransactionData(List<STGInventoryTransaction> stgInvTransactionData) {
        this.stgInvTransactionData = stgInvTransactionData;
    }

    public List<ExternalClockData> getExternalClockDataList() {
        return externalClockDataList;
    }

    public void setExternalClockDataList(List<ExternalClockData> externalClockDataList) {
        this.externalClockDataList = externalClockDataList;
    }
}
