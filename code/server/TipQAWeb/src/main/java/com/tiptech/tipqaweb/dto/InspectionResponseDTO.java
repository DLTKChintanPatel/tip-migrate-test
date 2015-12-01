package com.tiptech.tipqaweb.dto;

import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import java.util.Date;
import java.util.List;

public class InspectionResponseDTO {

    // This is populated from the InspectionListingRequestDTO
    private String orderNum;
    private String operation;
    private Integer stepOrder;
    private Integer subStepOrder;
    private String[] serials;
    private String ipType;
    private Integer lotQty;
    private String location;
    private String factory;
    private String workCenter;
    private String drawingRev;
    private Integer releaseNum;
    private String warehouse;
    private String programCode;
    private String[] processCodes;

    /*
     SEE:
     Load New Criteria.   & loadSpecCrit
     IpInspectionCriteria 
     IpInspectionCriteria domain.  Fields, specMin, specMax, target, measure map to data 
     type Number(13,6) in the database.  6 decimal places without rounding errors 
     are required for these fields. 
     */
    private List<InspectionCriteriaDTO> specificCriteriaDTOList;
    
    
    /*This comes from the initial json request*/
    
    private String serialNum;
    private String mrpStatus;
    private Date dateTransact;
    private long ipTransactSn;

    
    // SEE IP Type.Each inspection is related 
    private IpType ipTypeObj;

    
    private IpSetup ipSetup;
    private List<GOperationStatus> gOperationStatusList;

    // SEE Defect Code lookup.A list of Defect Codes used to populate the Defect Code cell drop down
    
    
    private List<GSkillsToEmp> gSkillsToEmpList;

    public String getOrderNum() {
        return orderNum;
    }

    public void setOrderNum(String orderNum) {
        this.orderNum = orderNum;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public Integer getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Integer stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Integer getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(Integer subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public String[] getSerials() {
        return serials;
    }

    public void setSerials(String[] serials) {
        this.serials = serials;
    }

    public String getIpType() {
        return ipType;
    }

    public void setIpType(String ipType) {
        this.ipType = ipType;
    }

    public Integer getLotQty() {
        return lotQty;
    }

    public void setLotQty(Integer lotQty) {
        this.lotQty = lotQty;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getFactory() {
        return factory;
    }

    public void setFactory(String factory) {
        this.factory = factory;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getDrawingRev() {
        return drawingRev;
    }

    public void setDrawingRev(String drawingRev) {
        this.drawingRev = drawingRev;
    }

    public Integer getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Integer releaseNum) {
        this.releaseNum = releaseNum;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String[] getProcessCodes() {
        return processCodes;
    }

    public void setProcessCodes(String[] processCodes) {
        this.processCodes = processCodes;
    }

    public List getSpecificCriteriaDTOList() {
        return specificCriteriaDTOList;
    }

    public void setSpecificCriteriaDTOList(List specificCriteriaDTOList) {
        this.specificCriteriaDTOList = specificCriteriaDTOList;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getMrpStatus() {
        return mrpStatus;
    }

    public void setMrpStatus(String mrpStatus) {
        this.mrpStatus = mrpStatus;
    }

    public Date getDateTransact() {
        return dateTransact;
    }

    public void setDateTransact(Date dateTransact) {
        this.dateTransact = dateTransact;
    }

    public long getIpTransactSn() {
        return ipTransactSn;
    }

    public void setIpTransactSn(long ipTransactSn) {
        this.ipTransactSn = ipTransactSn;
    }

    public IpType getIpTypeObj() {
        return ipTypeObj;
    }

    public void setIpTypeObj(IpType ipTypeObj) {
        this.ipTypeObj = ipTypeObj;
    }

    public IpSetup getIpSetup() {
        if ("N//A".equals(ipSetup.getDfltKeyValue())) {
            ipSetup.setDfltKeyValue("N/A");
        }
        return ipSetup;
    }

    public void setIpSetup(IpSetup ipSetup) {
        this.ipSetup = ipSetup;
    }

    public List<GOperationStatus> getgOperationStatusList() {
        return gOperationStatusList;
    }

    public void setgOperationStatusList(List<GOperationStatus> gOperationStatusList) {
        this.gOperationStatusList = gOperationStatusList;
    }

    public List<GSkillsToEmp> getgSkillsToEmpList() {
        return gSkillsToEmpList;
    }

    public void setgSkillsToEmpList(List<GSkillsToEmp> gSkillsToEmpList) {
        this.gSkillsToEmpList = gSkillsToEmpList;
    }

}
