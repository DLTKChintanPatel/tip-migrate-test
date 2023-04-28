package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.Date;

import static java.util.Objects.isNull;

@Repository(value = "InterfaceD365ViewsToTipQaDAO")
public class InterfaceD365ViewsToTipQaDAO {
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    public StgItemMaster populateItemMasterFromJSON(JsonNode itemMasterObject, AgentInfoDTO agentInfo) throws Exception {
        StgItemMaster itemMaster = new StgItemMaster();
        populateDefaultValuesForItemMaster(itemMaster, agentInfo);
        itemMaster.setPartNumber(itemMasterObject.get("TTPRODUCTNAME").asText());
        itemMaster.setPartDesc(itemMasterObject.get("DESCRIPTION").asText());
        itemMaster.setWarehouse(itemMasterObject.get("PROCUREMENTWAREHOUSEID").asText());
        itemMaster.setCommRefNum(itemMasterObject.get("COMMODITYCODEID").asText());
        itemMaster.setPartDesc2(itemMasterObject.get("PRODUCTSEARCHNAME").asText());
        itemMaster.setPartStdCost(BigDecimal.valueOf(itemMasterObject.get("AVERAGECOSTPRICE").asDouble()));
        itemMaster.setClassCode("CATEGORYHIERARCHYNAME");
        itemMaster.setPartBuyer(itemMasterObject.get("BUYERGROUPID").asText());
        itemMaster.setProdGroup(itemMasterObject.get("PRODUCTGROUPID").asText());
        itemMaster.setShelfLife(itemMasterObject.get("SHELFLIFEPERIODDAYS").asLong());
        itemMaster.setTraceBySerialNumber("X".equalsIgnoreCase(itemMasterObject.get("TRACKINGDIMENSIONGROUPNAME").asText()) ? "T" : "F"); // TODO: May be no Need X
        itemMaster.setHazmatControlled("X".equalsIgnoreCase(itemMasterObject.get("HMIMINDICATOR").asText()) ? "T" : "F"); // TODO
        itemMaster.setTraceByLotCode("X".equalsIgnoreCase(itemMasterObject.get("TRACKINGDIMENSIONGROUPNAME").asText()) ? "T" : "F"); // TODO:
        itemMaster.setTraceByDateCode("TRACKINGDIMENSIONGROUPNAME");// TODO:
        itemMaster.setUnitOfMeasure(itemMasterObject.get("INVENTORYUNITSYMBOL").asText());
        itemMaster.setInspRequired("X".equals(itemMasterObject.get("ITEMRELATION").asText()) ? "T" : "F"); // TODO:
        itemMaster.setCountryCode("ORIGINCOUNTRYREGIONID");
        itemMaster.setTraceByShelfLife(
                (itemMaster.getShelfLife() != null && Long.compare(0L, itemMaster.getShelfLife()) < 0)? "T" : "F"); // "SHELFADVICEPERIODDAYS"
        itemMaster.setLifeCycleDuration(1L);//TODO SHELFADVICEPERIODDAYS
        itemMaster.setTimeControlledItem("X".equals(itemMasterObject.get("Tempb").asText()) ? "T": "F"); // TODO
        itemMaster.setMsdsNumber(itemMasterObject.get("DOCUMENTID").asText()); // TODO
        itemMaster.setProductSubgroup(itemMasterObject.get("Wrkst").asText());
        itemMaster.setItemType("PRODUCTTYPE");
        itemMaster.setCotsItem("AVERAGECOSTPRICE");
        itemMaster.setHostLastModifiedDate(new Date(itemMasterObject.get("TTModifiedDateTime_InventTable").asLong())); // TODO
        itemMaster.setHostOrganization("dataAreaId"); //TODO
        return itemMaster;
    }

    private void populateDefaultValuesForItemMaster(StgItemMaster stgItemMaster, AgentInfoDTO agentInfo) throws Exception {
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        stgItemMaster.setTraceByDateCode("F");
        stgItemMaster.setTraceByReceiverNumber("F");
        stgItemMaster.setInspRequired("F");
        stgItemMaster.setRiPlanningRequired("F");
        stgItemMaster.setTraceByHeatCode("F");
        stgItemMaster.setTraceByTraceCode("F");
        stgItemMaster.setAutoGenSerialNumber("O");
        stgItemMaster.setItemCfeGfe("F");
        stgItemMaster.setProprietary("F");
        stgItemMaster.setTraceByUid("F");
        stgItemMaster.setTraceByWorkOrder("F");
        stgItemMaster.setConfigurationRequired("F");
        if(!isNull(businessUnit) && "T".equals(businessUnit.getUsePrvntWoDfltInInt())) {
            stgItemMaster.setPrvntWoCloseOpenIp(businessUnit.getPrvntWoCloseOpenIp());
            stgItemMaster.setPrvntWoCloseOpenNc(businessUnit.getPrvntWoCloseOpenNc());
            stgItemMaster.setPrvntWoCloseMissingConfig(businessUnit.getPrvntWoCloseMissingConfig());
            stgItemMaster.setPrvntWoCloseIncompConfig(businessUnit.getPrvntWoCloseIncompConfig());
            stgItemMaster.setPrvntWoCloseDeviceConfig(businessUnit.getPrvntWoCloseDeviceConfig());
            stgItemMaster.setPrvntWoCloseRoutedQty(businessUnit.getPrvntWoCloseRoutedQty());
        } else {
            stgItemMaster.setPrvntWoCloseOpenIp("F");
            stgItemMaster.setPrvntWoCloseOpenNc("F");
            stgItemMaster.setPrvntWoCloseMissingConfig("F");
            stgItemMaster.setPrvntWoCloseIncompConfig("F");
            stgItemMaster.setPrvntWoCloseDeviceConfig("F");
            stgItemMaster.setPrvntWoCloseRoutedQty("F");
        }
        stgItemMaster.setTimeControlledItem("F");
        stgItemMaster.setSoftwareRequired("F");
        stgItemMaster.setHazmatControlled("F");
        stgItemMaster.setItemType("E");
        stgItemMaster.setSoftwareType("N");
        stgItemMaster.setLineReplaceableUnit("N");
        stgItemMaster.setMslLevel("1");
        stgItemMaster.setCotsItem("F");
        stgItemMaster.setExternallyManaged("F");
        stgItemMaster.generateDefaultValues(agentInfo);
    }
    
    public StgProject getProject(){
        StgProject stgProject = new StgProject();
        stgProject.setProject("PROJID");
        stgProject.setProjectDesc("NAME");
        stgProject.setTaskNumber("WBSID");
        stgProject.setTaskName("TaskName");
        stgProject.setContract("PROJINVOICEPROJID");
        // todo: need HostLastImportData as Date Type
        //stgProject.setHostLastImportDate("CREATED_DATE");
        stgProject.setHostOrganization("DATA_AREA");
        // todo: need HostLastModifiedDate as Date Type
        //stgProject.setHostLastModifiedDate("MODIFIED_DATE");
        return stgProject;
    }

    public StgRepairOrder getRepairOrder(){
        StgRepairOrder stgRepairOrder = new StgRepairOrder();
        // todo: OrderId Data Type Long
        //stgRepairOrder.setRepairOrderId("PURCHASEORDERNUMBER");
        stgRepairOrder.setRepairNumber("RETURNITEMNUM");
        stgRepairOrder.setPartNumber("ITEMNUMBER");
        // todo: Quantity Data Type BigDecimal
        //stgRepairOrder.setQuantity("ORDEREDPURCHASEQUANTITY");
        stgRepairOrder.setUnitOfMeasure("PURCHASEUNITSYMBOL");
        // todo: HostLastImportDate Data type Date 
        //stgRepairOrder.setHostLastImportDate("Created_Date");
        stgRepairOrder.setHostOrganization("Data_Area");
        // todo: HostLastModifiedDAte Data type Date
        //stgRepairOrder.setHostLastModifiedDate("Modified_Date");
        return stgRepairOrder;
    }

    public StgPersonnel getPersonnel(){
        StgPersonnel stgPersonnel = new StgPersonnel();
        return stgPersonnel;
    }

    public StgWorkCenter populateWorkCenterFromJSON(JsonNode workCenterObject, AgentInfoDTO agentInfo) throws Exception {
        StgWorkCenter stgWorkCenter = new StgWorkCenter();

        stgWorkCenter.generateDefaultValues(agentInfo);
        stgWorkCenter.setWorkCenter(workCenterObject.get("WRKCTRID").asText());
        stgWorkCenter.setWcDesc(workCenterObject.get("NAME").asText());
        stgWorkCenter.setHostOrganization(workCenterObject.get("LEAGALENTITY").asText());
        stgWorkCenter.setHostLastModifiedDate(new Date(workCenterObject.get("MODIFIED_DATE").asLong()));
        stgWorkCenter.setHostLastImportDate(new Date(workCenterObject.get("CREATED_DATE").asLong()));

        return stgWorkCenter;
    }

    public StgOperation populateOperationFromJSON(JsonNode operationObject, JsonNode ttQualityAssociationEntityJson, AgentInfoDTO agentInfo) throws Exception {
        StgOperation stgOperation = new StgOperation();

        stgOperation.setrStatus("A");
        stgOperation.setTransType("A");
        stgOperation.setHostMrpType(agentInfo.getMrpType());
        stgOperation.setBusinessUnit(agentInfo.getBusinessUnit());
        stgOperation.setOperationId(operationObject.get("OPERATIONID").asLong()); //TODO
        stgOperation.setHostOrganization((operationObject.get("dataAreaId")!=null) ? operationObject.get("dataAreaId").asText() : "");
        stgOperation.setOperationCode((operationObject.get("OPERATIONID")!=null) ? operationObject.get("OPERATIONID").asText() : "");
        stgOperation.setOperationDesc(operationObject.get("OPERATIONNAME").asText());
        stgOperation.setStandardOperationId(operationObject.get("OPERATIONID").asLong()); //TODO
        stgOperation.setHostLastModifiedDate(new Date(operationObject.get("Modified_Date").asLong())); //TODO
        stgOperation.setHostLastImportDate(new Date(operationObject.get("Created_Date").asLong())); //TODO
//        stgOperation.setOpControlInspection();//TODO: set using ttQualityAssociationEntityJson
//        stgOperation.setOpControlManufacturing();
//        stgOperation.setOpControlOsp();

        return stgOperation;
    }
}
