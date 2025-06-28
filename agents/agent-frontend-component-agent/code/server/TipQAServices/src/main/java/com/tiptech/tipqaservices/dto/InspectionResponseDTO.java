// LINT_TAG A579D8EC218C7E8A3CE73F5C2FA601853512E3ACD66B21487CB59A441022B909
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.SerialDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;


public class InspectionResponseDTO extends UserLoginResponseDTO {

    // This is populated from the InspectionListingRequestDTO
    private long ipsn;
    private String orderNum;
    private String partNumber;
    private String partDesc;
    private String partRevision;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dueDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date orderDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateInsp; 
    private String project;
    private String contract;
    private String partPlanner;
    private String workSupervisor;
    private String fracasIdentifier;
    private String productGroup;
    private String productSubgroup;
    private String hostOrganization;
    private String customerNumber;
    private String operation;
    private Long stepOrder;
    private Long subStepOrder;
    private List<SerialDTO> serialList;
    private String ipType;    //Inspection Type, ex. "L"
    private IpType ipTypeObj;
    private String typeCode;  //IP Type Code. ex. "DEFAULT"
    private Long typeRev;     //IP Type Rev. 
    private Integer lotQty;
    private String location;
    private String factoryCode;
    private String workCenter;
    private String drawingRev;
    private Integer releaseNum;
    private String warehouse;
    private String programCode;
    private List<String> processCodeList;
    private List<InspectionCriteriaDTO> specificCriteriaDTOList;
    private String serialNum;
    private String mrpStatus;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateTransact;
    private long ipTransactSn;
    private IpSetup ipSetup;
    private String partGroup;
    private String commRefNum;
    private String partCriticalityCode;
    private String inspStatus;
    private String fromHost;
    private String isSerialized;
    private String serializedFrmHst;
    private String isLotControlled;
    private Long lotResultMtsn;
    private String inspBy;
    private String startedBy;
    private String whoModified;
    private String rStatus;
    private long attachmentGrp;
    private String reinspect;
    private String usedInZ14Samp;
    private String isKeyDataModified;
    private String checkedOut;
    private String copiedOffline;
    private List<GOperationStatus> gOperationStatusList;
    private String attribute;
    private List defectCodeList;
    private BigDecimal qtyMrb;
    private BigDecimal qtyAccepted;
    private IpPwadmin ipPwadmin;
    private List<IpToolUsageDTO> ipToolUsageData;
    private String workOrder;
    private String operationCode;
    private String hostOrderNumber;
    private Long stepOrderSub;
    private String salesOrderNumber;
    private String salesOrderLineNumber;
    private String mfgProcessRef;
    private String mfgPartNumber;
    private String supplierPartNumber;
    private List<GSkillsToEmp> gSkillsToEmpList;

    public InspectionResponseDTO() {
        gOperationStatusList = new ArrayList();
        serialList = new ArrayList();
        processCodeList = new ArrayList();
        specificCriteriaDTOList = new ArrayList();
    }
            
    // SEE Defect Code lookup.A list of Defect Codes used to populate the Defect Code cell drop down
    
    
    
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

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(Long subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public List<SerialDTO> getSerialList() {
        return serialList;
    }

    public void setSerialList(List<SerialDTO> serialList) {
        this.serialList = serialList;
    }

    public List<InspectionCriteriaDTO> getSpecificCriteriaDTOList() {
        return specificCriteriaDTOList;
    }

    public String getIpType() {
        return ipType;
    }

    public void setIpType(String ipType) {
        this.ipType = ipType;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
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

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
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

    public List<String> getProcessCodeList() {
        return processCodeList;
    }

    public void setProcessCodeList(List<String> processCodeList) {
        this.processCodeList = processCodeList;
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

    public Date getDateInsp() {
        return dateInsp;
    }

    public void setDateInsp(Date dateInsp) {
        this.dateInsp = dateInsp;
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

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public Date getOrderDate() {
        return orderDate;
    }

    public void setOrderDate(Date orderDate) {
        this.orderDate = orderDate;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public String getWorkSupervisor() {
        return workSupervisor;
    }

    public void setWorkSupervisor(String workSupervisor) {
        this.workSupervisor = workSupervisor;
    }

    public String getFracasIdentifier() {
        return fracasIdentifier;
    }

    public void setFracasIdentifier(String fracasIdentifier) {
        this.fracasIdentifier = fracasIdentifier;
    }

    public String getProductGroup() {
        return productGroup;
    }

    public void setProductGroup(String productGroup) {
        this.productGroup = productGroup;
    }

    public String getProductSubgroup() {
        return productSubgroup;
    }

    public void setProductSubgroup(String productSubgroup) {
        this.productSubgroup = productSubgroup;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
    }

    public String getFromHost() {
        return fromHost;
    }

    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
    }

    public String getIsSerialized() {
        return isSerialized;
    }

    public void setIsSerialized(String isSerialized) {
        this.isSerialized = isSerialized;
    }

    public String getSerializedFrmHst() {
        return serializedFrmHst;
    }

    public void setSerializedFrmHst(String serializedFrmHst) {
        this.serializedFrmHst = serializedFrmHst;
    }

    public String getIsLotControlled() {
        return isLotControlled;
    }

    public void setIsLotControlled(String isLotControlled) {
        this.isLotControlled = isLotControlled;
    }

    public Long getLotResultMtsn() {
        return lotResultMtsn;
    }

    public void setLotResultMtsn(Long lotResultMtsn) {
        this.lotResultMtsn = lotResultMtsn;
    }

    public Long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(Long typeRev) {
        this.typeRev = typeRev;
    }

    public String getInspBy() {
        return inspBy;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }

    public String getStartedBy() {
        return startedBy;
    }

    public void setStartedBy(String startedBy) {
        this.startedBy = startedBy;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getReinspect() {
        return reinspect;
    }

    public void setReinspect(String reinspect) {
        this.reinspect = reinspect;
    }

    public String getUsedInZ14Samp() {
        return usedInZ14Samp;
    }

    public void setUsedInZ14Samp(String usedInZ14Samp) {
        this.usedInZ14Samp = usedInZ14Samp;
    }

    public String getIsKeyDataModified() {
        return isKeyDataModified;
    }

    public void setIsKeyDataModified(String isKeyDataModified) {
        this.isKeyDataModified = isKeyDataModified;
    }

    public String getCheckedOut() {
        return checkedOut;
    }

    public void setCheckedOut(String checkedOut) {
        this.checkedOut = checkedOut;
    }

    public String getCopiedOffline() {
        return copiedOffline;
    }

    public void setCopiedOffline(String copiedOffline) {
        this.copiedOffline = copiedOffline;
    }

    public String getAttribute() {
        return attribute;
    }

    public void setAttribute(String attribute) {
        this.attribute = attribute;
    }

    public List getDefectCodeList() {
        return defectCodeList;
    }

    public void setDefectCodeList(List defectCodeList) {
        this.defectCodeList = defectCodeList;
    }

    public BigDecimal getQtyMrb() {
        return qtyMrb;
    }

    public void setQtyMrb(BigDecimal qtyMrb) {
        this.qtyMrb = qtyMrb;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public long getIpsn() {
        return ipsn;
    }

    public void setIpsn(long ipsn) {
        this.ipsn = ipsn;
    }

    public IpPwadmin getIpPwadmin() {
        return ipPwadmin;
    }
    public void setIpPwadmin(IpPwadmin ipPwadmin) {
        this.ipPwadmin = ipPwadmin;
    }
    public List<IpToolUsageDTO> getIpToolUsageData() {
        return ipToolUsageData;
    }
    public void setIpToolUsageData(List<IpToolUsageDTO> ipToolUsageData) {
        this.ipToolUsageData = ipToolUsageData;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getHostOrderNumber() {
        return hostOrderNumber;
    }

    public void setHostOrderNumber(String hostOrderNumber) {
        this.hostOrderNumber = hostOrderNumber;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getSalesOrderNumber() {
        return salesOrderNumber;
    }

    public void setSalesOrderNumber(String salesOrderNumber) {
        this.salesOrderNumber = salesOrderNumber;
    }

    public String getSalesOrderLineNumber() {
        return salesOrderLineNumber;
    }

    public void setSalesOrderLineNumber(String salesOrderLineNumber) {
        this.salesOrderLineNumber = salesOrderLineNumber;
    }

    public String getMfgProcessRef() {
        return mfgProcessRef;
    }

    public void setMfgProcessRef(String mfgProcessRef) {
        this.mfgProcessRef = mfgProcessRef;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getSupplierPartNumber() {
        return supplierPartNumber;
    }

    public void setSupplierPartNumber(String supplierPartNumber) {
        this.supplierPartNumber = supplierPartNumber;
    }
    
}
